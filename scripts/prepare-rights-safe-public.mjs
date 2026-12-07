import { rightsSafeRoutes as routes } from "./rights-safe-routes.mjs";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

// Transform only the reviewed isolated route bundle. This script prepares a
// reviewable artifact; it never deploys, changes DNS, or touches the main site.
const source = resolve("rights-safe-candidate");
const output = resolve("rights-safe-public-candidate");
const oldOrigin = "https://tsumitate-timemachine.com";
const publicOrigin = process.env.RIGHTS_SAFE_PUBLIC_ORIGIN;
if (!publicOrigin || new URL(publicOrigin).origin !== publicOrigin || !publicOrigin.startsWith("https://")) {
  throw new Error("RIGHTS_SAFE_PUBLIC_ORIGIN must be a bare HTTPS origin");
}
if (publicOrigin === oldOrigin) throw new Error("The independent release must use a separate origin");
// This release has no authorization to add or alter DNS. Keep the candidate
// bound to the dedicated Worker name until the actual account subdomain is
// verified. A different subdomain must be reviewed by changing the CI input.
if (!/^https:\/\/tsumitate-plan\.[a-z0-9-]+\.workers\.dev$/.test(publicOrigin)) {
  throw new Error("The independent release must use the dedicated workers.dev origin without a DNS change");
}

const manifest = JSON.parse(await readFile(join(source, "manifest.json"), "utf8"));
if (manifest.purpose !== "unpublished-rights-safe-candidate" ||
  JSON.stringify(manifest.routes) !== JSON.stringify(routes.map(route => `/tools/${route}/`)) ||
  manifest.noHistoricalSeries !== true) throw new Error("Unexpected isolated source manifest");

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });
for (const route of routes) {
  const file = join(output, "tools", route, "index.html");
  let html = await readFile(file, "utf8");
  const robots = /<meta\s+name="robots"\s+content="[^"]*"\s*\/?\s*>/gi;
  const matches = html.match(robots) || [];
  if (matches.length !== 1 || !/noindex/i.test(matches[0])) throw new Error(`Unexpected robots metadata: ${route}`);
  html = html.replace(robots, '<meta name="robots" content="index,follow"/>');
  const oldUrl = `${oldOrigin}/tools/${route}`;
  const newUrl = `${publicOrigin}/tools/${route}/`;
  if (!html.includes(oldUrl)) throw new Error(`Missing old canonical/OG origin: ${route}`);
  html = html.replaceAll(`${oldUrl}/`, newUrl).replaceAll(oldUrl, newUrl);
  if (html.includes(oldUrl) || /<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html) ||
    /adsbygoogle|monthlyPrices|monthlyReturns|verified\/|orukan|fang\+/i.test(html)) {
    throw new Error(`Unsafe public HTML: ${route}`);
  }
  if (!html.includes(`rel="canonical" href="${newUrl}"`) &&
    !html.includes(`href="${newUrl}" rel="canonical"`)) throw new Error(`Missing self-canonical: ${route}`);
  await writeFile(file, html);
}
await writeFile(join(output, "robots.txt"), "User-agent: *\nAllow: /\n");
await rm(join(output, "_headers"));
await writeFile(join(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(route => `  <url><loc>${publicOrigin}/tools/${route}/</loc></url>`).join("\n")}\n</urlset>\n`);
await writeFile(join(output, "manifest.json"), JSON.stringify({
  purpose: "unpublished-independent-calculator-release-candidate",
  origin: publicOrigin,
  routes: routes.map(route => `/tools/${route}/`),
  sourceManifest: manifest.purpose,
  noHistoricalSeries: true,
  requiresOwnerApproval: true,
}, null, 2));
console.log(`Prepared ${routes.length} independently indexable routes for review; no deployment`);
