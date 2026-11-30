import { readFile, readdir } from "node:fs/promises";
import { join, relative, resolve } from "node:path";

// Run on the isolated artifact before any proposed publication. No network or
// credentials are needed, and this script never changes the artifact.
const root = resolve(process.argv[2] || "rights-safe-public-candidate");
const manifest = JSON.parse(await readFile(join(root, "manifest.json"), "utf8"));
const routes = ["plan", "goal-cost", "withdrawal", "education", "retirement", "inflation", "lump-sum-vs-monthly", "fee-impact", "contribution-changes", "education-two-deadlines", "nisa-budget", "annual-bonus", "target-arrival", "budget-shortfall", "start-five-years", "monthly-budget-options"];
const expectedRoutes = routes.map(route => `/tools/${route}/`);
if (manifest.purpose !== "unpublished-independent-calculator-release-candidate" ||
    manifest.requiresOwnerApproval !== true || manifest.noHistoricalSeries !== true ||
    JSON.stringify(manifest.routes) !== JSON.stringify(expectedRoutes)) {
  throw new Error("Unexpected public candidate manifest");
}
const origin = manifest.origin;
if (!origin || new URL(origin).origin !== origin || !origin.startsWith("https://")) {
  throw new Error("Invalid candidate origin");
}
const files = [];
async function collect(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await collect(path);
    else if (entry.isFile()) files.push(relative(root, path).replaceAll("\\", "/"));
    else throw new Error(`Unexpected artifact entry: ${path}`);
  }
}
await collect(root);
const names = new Set(files);
if (names.has("_headers")) throw new Error("Preview-only headers leaked into public candidate");
const allowed = /^(index\.html|robots\.txt|sitemap\.xml|manifest\.json|manifest\.webmanifest|apple-icon\.png|favicon\.ico|icon\.png|tools\/(plan|goal-cost|withdrawal|education|retirement|inflation|lump-sum-vs-monthly|fee-impact|contribution-changes|education-two-deadlines|nisa-budget|annual-bonus|target-arrival|budget-shortfall|start-five-years|monthly-budget-options)\/index\.html|_next\/static\/[\w./-]+)$/;
for (const name of names) if (!allowed.test(name) || name.includes("..")) throw new Error(`Unexpected file: ${name}`);
const required = ["index.html", "robots.txt", "sitemap.xml", "manifest.json", "manifest.webmanifest", "apple-icon.png", "favicon.ico", "icon.png", ...routes.map(route => `tools/${route}/index.html`)];
for (const name of required) if (!names.has(name)) throw new Error(`Missing file: ${name}`);
const rootHtml = await readFile(join(root, "index.html"), "utf8");
if (!/noindex/i.test(rootHtml)) throw new Error("Unreviewed landing page must remain noindex");
if ((await readFile(join(root, "robots.txt"), "utf8")).trim() !== "User-agent: *\nAllow: /") throw new Error("Unexpected robots.txt");
const sitemap = await readFile(join(root, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
if (JSON.stringify(locs) !== JSON.stringify(expectedRoutes.map(route => origin + route))) throw new Error("Sitemap differs from approved candidate routes");
const forbidden = /adsbygoogle|monthlyPrices|monthlyReturns|verified\/|orukan|nasdaq100|fang\+|vti|2018-01.*2018-02/i;
const assetRefs = new Set();
for (const route of routes) {
  const html = await readFile(join(root, "tools", route, "index.html"), "utf8");
  const url = `${origin}/tools/${route}/`;
  const canonicals = [...html.matchAll(/<link\s+[^>]*rel="canonical"[^>]*>/g)];
  if (canonicals.length !== 1 || !canonicals[0][0].includes(`href="${url}"`)) throw new Error(`Bad canonical: ${route}`);
  if (!/<meta\s+name="robots"\s+content="index,follow"\s*\/?\s*>/i.test(html)) throw new Error(`Bad robots meta: ${route}`);
  if (forbidden.test(html)) throw new Error(`Historical data or ad marker: ${route}`);
  // Bundle-only tools must not send readers to an absent route after release.
  for (const match of html.matchAll(/href="(\/tools\/[^"?#]+)[^"\s]*"/g)) {
    const destination = `${match[1].replace(/\/$/, "")}/`;
    if (!expectedRoutes.includes(destination)) throw new Error(`Broken tool link from ${route}: ${destination}`);
  }
  for (const match of html.matchAll(/\/_next\/static\/[\w./-]+/g)) assetRefs.add(match[0].slice(1));
}
for (const asset of assetRefs) if (!names.has(asset)) throw new Error(`Missing referenced asset: ${asset}`);
for (const name of names) {
  if (name.startsWith("_next/static/") && !assetRefs.has(name)) throw new Error(`Unreferenced bundled asset: ${name}`);
}
for (const name of names) {
  if (!/\.(?:js|json|html|webmanifest)$/.test(name)) continue;
  const content = await readFile(join(root, name), "utf8");
  if (forbidden.test(content)) throw new Error(`Historical data or ad marker: ${name}`);
}
console.log(`Public candidate audit passed: ${routes.length} routes, ${files.length} files, ${assetRefs.size} referenced assets; no deployment`);
