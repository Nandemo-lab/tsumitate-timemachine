import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, resolve } from "node:path";

// All of these pages have a dedicated, user-assumption-only comparison. The
// old history-backed client must not even be referenced in their HTML/RSC:
// browser JS chunks can otherwise redistribute the nine third-party ledgers.
const pairSource = readFileSync(new URL("../app/compare/[slug]/RightsSafeComparison.tsx", import.meta.url), "utf8");
const slugs = [...pairSource.matchAll(/^  "([a-z0-9-]+)": \{/gm)].map((match) => match[1]);
if (slugs.length !== 15 || new Set(slugs).size !== slugs.length) throw new Error("Comparison scope changed; review the rights boundary");

const root = resolve(process.argv.slice(2).find((arg) => !arg.startsWith("--")) ?? ".next");
const strictAll = process.argv.includes("--strict-all");
const requireHomeSafe = process.argv.includes("--require-home-safe");
const staticPrefix = "/_next/static/";
const rawMarkers = ["observationCount", "monthlyReturn"];
const assetPattern = /\/_next\/static\/[^"'<>\s\\?]+\.js/g;
const assetLeakCache = new Map();

function renderedFiles(route, required = true) {
  const base = join(root, "server/app", route);
  const files = [`${base}.html`, `${base}.rsc`];
  const segments = `${base}.segments`;
  if (existsSync(segments)) {
    for (const entry of readdirSync(segments)) if (entry.endsWith(".rsc")) files.push(join(segments, entry));
  }
  if (required) for (const file of files.slice(0, 2)) if (!existsSync(file)) throw new Error(`Missing rendered route: ${file}`);
  return files.filter(existsSync);
}

function evaluate(route, required = true) {
  const files = renderedFiles(route, required);
  const contents = files.map((file) => readFileSync(file, "utf8"));
  const scripts = new Set(contents.flatMap((content) => [...content.matchAll(assetPattern)].map((match) => match[0])));
  const leaks = [];
  for (const [index, content] of contents.entries()) {
    if (rawMarkers.every((marker) => content.includes(marker))) leaks.push(files[index].slice(root.length + 1));
  }
  for (const url of scripts) {
    if (!url.startsWith(staticPrefix)) throw new Error(`Unexpected asset URL: ${url}`);
    const relative = decodeURIComponent(url.replace(/^\/_next\//, ""));
    if (relative.split("/").includes("..")) throw new Error(`Unsafe asset URL: ${url}`);
    const file = join(root, relative);
    if (!existsSync(file)) throw new Error(`Missing referenced asset: ${url}`);
    if (!assetLeakCache.has(file)) {
      const content = readFileSync(file, "utf8");
      assetLeakCache.set(file, rawMarkers.every((marker) => content.includes(marker)));
    }
    if (assetLeakCache.get(file)) leaks.push(url);
  }
  return { scriptCount: scripts.size, leaks: [...new Set(leaks)] };
}

let scriptRefs = 0;
const failures = [];
for (const slug of slugs) {
  const result = evaluate(`compare/${slug}`);
  scriptRefs += result.scriptCount;
  for (const asset of result.leaks) failures.push({ route: `/compare/${slug}`, asset });
}
const home = evaluate("index");
function allHtmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((item) => {
    const file = join(dir, item.name);
    if (item.isDirectory()) return allHtmlFiles(file);
    return item.name.endsWith(".html") ? [file] : [];
  });
}
const allRoutes = allHtmlFiles(join(root, "server/app"));
const leakedRoutes = [];
const leakedAssets = new Set();
for (const file of allRoutes) {
  const route = relative(join(root, "server/app"), file).replace(/\.html$/, "");
  const { leaks } = evaluate(route, false);
  if (leaks.length) {
    leakedRoutes.push(route === "index" ? "/" : `/${route}`);
    for (const asset of leaks) leakedAssets.add(asset);
  }
}
const report = { comparisonPages: slugs.length, comparisonScriptReferences: scriptRefs,
  comparisonLeakedReferences: failures.length, homeLeakedReferences: home.leaks.length,
  scannedStaticRoutes: allRoutes.length, leakedStaticRouteCount: leakedRoutes.length,
  leakedAssetCount: leakedAssets.size, leakedRouteSamples: leakedRoutes.slice(0, 20),
  homeRemediationPending: home.leaks.length > 0,
  // This source import still emits the raw series on other routes. Keep it
  // visible in the release report until the remaining pages are rewritten.
  fundMetadataHistoricalDependency: /from ["']@\/lib\/verified-return-series["']/.test(
    readFileSync(new URL("../lib/funds.ts", import.meta.url), "utf8")),
};
console.log(JSON.stringify(report));
if (failures.length || (requireHomeSafe && home.leaks.length) ||
    (strictAll && (leakedRoutes.length || report.fundMetadataHistoricalDependency))) {
  // Only route and asset identifiers are printed, never copied return values.
  console.error(JSON.stringify({ failures: failures.slice(0, 20), leakedRoutes: strictAll ? leakedRoutes.slice(0, 20) : undefined }));
  process.exitCode = 1;
}
