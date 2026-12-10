#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { auditStatic137Release } from "./static-137-release-audit.mjs";

// Examine *emitted* files, including server chunks and assets that no static
// page references. Raw source ledgers in data/verified are not themselves a
// deployment, but their serialized copies in these output directories are.
const args = process.argv.slice(2);
const option = (key, fallback) => {
  const index = args.indexOf(key);
  return index === -1 ? fallback : args[index + 1];
};
const nextRoot = resolve(option("--next", ".next"));
const publicRoot = resolve(option("--public", "public"));
const ogSource = resolve(option("--og-source", "app/api/og/route.tsx"));
for (const directory of [join(nextRoot, "static"), join(nextRoot, "server"), publicRoot]) {
  if (!existsSync(directory)) throw new Error(`Missing emitted asset directory: ${directory}`);
}
if (!existsSync(ogSource)) throw new Error(`Missing OG route source: ${ogSource}`);

const roots = [
  ["static", join(nextRoot, "static")],
  ["server", join(nextRoot, "server")],
  ["public", publicRoot],
];
const firstMarker = Buffer.from("observationCount");
const secondMarker = Buffer.from("monthlyReturn");
const categoryCounts = { static: 0, server: 0, public: 0 };
const rawBundleFiles = [];
let scannedFiles = 0;
let scannedBytes = 0;
let opaqueAssets = 0;
function walk(category, directory, base) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isSymbolicLink()) throw new Error(`Symlink inside emitted bundle: ${file}`);
    if (entry.isDirectory()) { walk(category, file, base); continue; }
    if (!entry.isFile()) continue;
    const bytes = readFileSync(file);
    scannedFiles++;
    scannedBytes += bytes.length;
    if (/\.(?:png|jpe?g|webp|gif|ico|woff2?|pdf)$/i.test(entry.name)) opaqueAssets++;
    if (bytes.includes(firstMarker) && bytes.includes(secondMarker)) {
      categoryCounts[category]++;
      rawBundleFiles.push(`${category}/${relative(base, file).replaceAll("\\", "/")}`);
    }
  }
}
for (const [category, directory] of roots) walk(category, directory, directory);

const og = readFileSync(ogSource, "utf8");
const dynamicOgHistoricalDependency = /@\/lib\/(?:simulation|return-series|verified-return-series|funds)|simulate\(/.test(og);
const fixedOgPastGain = /\+110万円|\+56\.0%|もし2020年から積み立てていたら/.test(og);
// Reuse the route-aware scanner rather than silently treating an emitted
// bundle referenced from 101 URLs as an unreferenced asset.
const routeScanner = resolve("scripts/compare-shared-series-boundary.mjs");
const routes = spawnSync(process.execPath, [routeScanner, nextRoot], { encoding: "utf8" });
if (routes.status !== 0) throw new Error(`Route scanner failed: ${routes.stderr.slice(0, 300)}`);
const routeReport = JSON.parse(routes.stdout.trim().split("\n").at(-1));
const report = {
  scannedFiles, scannedBytes, opaqueAssets,
  rawBundleFileCount: rawBundleFiles.length,
  rawBundleFiles: rawBundleFiles.slice(0, 30),
  rawBundleFilesByArea: categoryCounts,
  referencedRawRouteCount: routeReport.leakedStaticRouteCount,
  referencedRawStaticChunkCount: routeReport.leakedAssetCount,
  homeRawReferences: routeReport.homeLeakedReferences,
  comparisonRawReferences: routeReport.comparisonLeakedReferences,
  fundMetadataHistoricalDependency: routeReport.fundMetadataHistoricalDependency,
  dynamicOgHistoricalDependency, fixedOgPastGain,
  // Binary images are inspected for embedded marker bytes. A visual claim
  // inside pixels still needs the separate OG image test/manual review.
  binaryPixelClaimsRequireVisualReview: opaqueAssets > 0,
};
if (args.includes("--strict-release")) {
  for (const flag of ["--release-assets", "--release-manifest", "--release-route-map", "--release-wrangler"]) {
    if (!args.includes(flag) || !option(flag)) throw new Error(`Missing ${flag} for strict release audit`);
  }
  report.static137Release = auditStatic137Release({
    assets: option("--release-assets"), manifest: option("--release-manifest"),
    routeMap: option("--release-route-map"), wrangler: option("--release-wrangler"),
  });
  if (!report.static137Release.valid) process.exitCode = 1;
}
console.log(JSON.stringify(report));
const blocked = rawBundleFiles.length > 0 || routeReport.leakedStaticRouteCount > 0 ||
  routeReport.fundMetadataHistoricalDependency || dynamicOgHistoricalDependency || fixedOgPastGain;
if (args.includes("--strict") && blocked) process.exitCode = 1;
if (args.includes("--expect-blocked") && !blocked) process.exitCode = 1;
