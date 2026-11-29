import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";

// Run after RIGHTS_SAFE_CANDIDATE=1 npm run build. This is an isolated, noindex
// release candidate; it never modifies the existing published site or its data.
const root = process.cwd();
const output = resolve(root, "rights-safe-candidate");
const routes = ["plan", "goal-cost", "withdrawal"];
const assetNames = new Set();
const assetPattern = /\/_next\/static\/[\w./-]+/g;
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const route of routes) {
  const html = await readFile(join(root, ".next/server/app/tools", `${route}.html`), "utf8");
  if (!html.includes("noindex") || /adsbygoogle|過去実績を使い、|\/api\/og/.test(html)) {
    throw new Error(`Unsafe candidate HTML: ${route}`);
  }
  const dest = join(output, "tools", route, "index.html");
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, html);
  for (const asset of html.match(assetPattern) || []) assetNames.add(asset.slice(1));
}
// Bundle only resources actually referenced by these routes. Never ship the
// complete Next output, where the existing nine historical series are present.
for (const asset of assetNames) {
  const source = resolve(root, ".next", asset.replace(/^_next\//, ""));
  if (!source.startsWith(resolve(root, ".next/static") + "/")) throw new Error(`Unexpected asset: ${asset}`);
  const contents = await readFile(source);
  if (/\.js$/.test(asset) && /orukan|nasdaq100|fang\+|monthlyPrices|monthlyReturns|verified\/|2018-01.*2018-02/i.test(contents.toString())) {
    throw new Error(`Historical-data marker in candidate script: ${asset}`);
  }
  const dest = join(output, asset);
  await mkdir(dirname(dest), { recursive: true });
  await copyFile(source, dest);
}
await writeFile(join(output, "index.html"),
  '<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>資産計画 | 積立タイムマシン</title><a href="/tools/plan/">資産計画を開く</a></html>');
await writeFile(join(output, "robots.txt"), "User-agent: *\nDisallow: /\n");
await writeFile(join(output, "_headers"), "/*\n  X-Robots-Tag: noindex, nofollow\n");
await writeFile(join(output, "manifest.json"), JSON.stringify({
  purpose: "unpublished-rights-safe-candidate",
  routes: routes.map(route => `/tools/${route}/`),
  assets: [...assetNames].sort(),
  noHistoricalSeries: true,
}, null, 2));
console.log(`Packaged ${routes.length} calculator routes and ${assetNames.size} referenced static assets into ${output}`);
