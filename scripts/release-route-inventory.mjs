#!/usr/bin/env node
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const normalize = path => path === "/" ? path : path.replace(/\/+$/, "");
const unique = paths => paths.length === new Set(paths).size;

// Inventory only: a passing audit never authorizes a deploy or changes sitemap.
export function inventoryReleaseRoutes(manifest, prerender, appDir) {
  const existing = manifest.existingPaths.map(normalize);
  const proposed = manifest.newPaths.map(normalize);
  const errors = [];
  if (manifest.blocked !== true || manifest.releaseAllowed !== false ||
      existing.length !== 98 || proposed.length !== 39 ||
      !unique(existing) || !unique(proposed) || !unique([...existing, ...proposed])) {
    errors.push("fixed blocked 98+39 manifest is invalid");
  }
  const rendered = Object.entries(prerender.routes)
    .filter(([, info]) => info.routeType === "page" && info.compute === "static")
    .map(([path]) => normalize(path));
  if (!unique(rendered)) errors.push("duplicate static paths after slash normalization");
  const renderedSet = new Set(rendered);
  const existingSet = new Set(existing);
  const proposedSet = new Set(proposed);
  const missing = [...existing, ...proposed].filter(path => !renderedSet.has(path));
  if (missing.length) errors.push(`${missing.length} fixed paths absent from build`);
  const unreleased = rendered.filter(path => !existingSet.has(path) && !proposedSet.has(path));
  const classify = paths => paths.map(path => {
    const stem = path === "/" ? "index" : path.slice(1);
    const htmlFile = join(appDir, `${stem}.html`);
    const rscFile = join(appDir, `${stem}.rsc`);
    const htmlExists = existsSync(htmlFile);
    const rscExists = existsSync(rscFile);
    const html = htmlExists ? readFileSync(htmlFile, "utf8") : "";
    const robots = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i)?.[1] ?? null;
    const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1] ?? null;
    if (!htmlExists || !rscExists) errors.push(`missing emitted HTML/RSC for ${path}`);
    return { path, htmlExists, rscExists, robots, canonical };
  });
  const existingRoutes = classify(existing);
  const proposedRoutes = classify(proposed);
  const unreleasedRoutes = classify(unreleased);
  return {
    releaseAllowed: false,
    counts: { staticRoutes: rendered.length, existing: existing.length, proposed: proposed.length,
      unreleased: unreleased.length,
      excludedIndexableOrUnspecified: unreleasedRoutes.filter(route => !route.robots || !/noindex/i.test(route.robots)).length },
    existingRoutes, proposedRoutes, unreleasedRoutes, errors,
    blockers: ["third-party historical series rights and complete emitted asset audit",
      "live 98 URL preservation and exact source SHA", "same-domain delivery and DNS owner review",
      "OWNER approval and protected production deployment"],
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const manifestPath = process.argv[2] ?? "docs/operations/tsumitate-137-migration-manifest.json";
  const outputPath = process.argv[3];
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  const prerender = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8"));
  const result = inventoryReleaseRoutes(manifest, prerender, ".next/server/app");
  if (outputPath) writeFileSync(outputPath, JSON.stringify(result, null, 2) + "\n");
  console.log(JSON.stringify({ counts: result.counts, releaseAllowed: false, errors: result.errors }));
  if (result.errors.length) process.exitCode = 1;
}
