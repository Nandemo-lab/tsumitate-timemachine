import { readFile, writeFile } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

// Read-only preflight of the currently published sitemap. Never deploys,
// submits URLs, authenticates, or changes DNS. A URL outside this origin is
// never fetched, even if it appears in site HTML.
const origin = "https://tsumitate-timemachine.com";
const expectedCount = 98;
const output = process.argv[2];
const fixedManifestPath = process.argv[3];
const normalize = (path) => path === "/" ? "/" : path.replace(/\/+$/, "");
const timeout = () => AbortSignal.timeout(20000);
const attr = (tag, name) => tag.match(new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, "i"))?.[1] ?? null;
const execFileAsync = promisify(execFile);
async function get(url) {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch(url, { redirect: "manual", signal: timeout(), headers: { "User-Agent": "TsumitateReadOnlyAudit/1.0" } });
      return { status: response.status, headers: response.headers, body: await response.text() };
    } catch (error) {
      if (attempt === 1) throw error;
    }
  }
}
async function mapLimit(items, limit, fn) {
  let next = 0;
  return Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    const results = [];
    while (next < items.length) {
      const index = next++;
      try { results.push([index, await fn(items[index])]); }
      catch (error) { results.push([index, { error: error instanceof Error ? error.name : "unknown" }]); }
    }
    return results;
  })).then((groups) => groups.flat().sort((a, b) => a[0] - b[0]).map(([, value]) => value));
}

const sitemap = await get(`${origin}/sitemap.xml`);
if (sitemap.status !== 200 || !/\<urlset\b/.test(sitemap.body)) throw new Error(`Sitemap unavailable: ${sitemap.status}`);
const urls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (urls.length !== expectedCount || new Set(urls).size !== expectedCount ||
  urls.some((url) => new URL(url).origin !== origin)) throw new Error(`Expected ${expectedCount} distinct same-origin sitemap URLs, found ${urls.length}`);
const paths = new Set(urls.map((url) => normalize(new URL(url).pathname)));
const fixedManifest = fixedManifestPath ? JSON.parse(await readFile(fixedManifestPath, "utf8")) : null;
const fixedPaths = fixedManifest ? new Set(fixedManifest.existingPaths.map(normalize)) : null;
const fixedSetComparison = fixedPaths ? {
  fixedCount: fixedManifest.existingPaths.length, uniqueCount: fixedPaths.size,
  missingFromLive: [...fixedPaths].filter((path) => !paths.has(path)),
  missingFromFixed: [...paths].filter((path) => !fixedPaths.has(path)),
  fixedCandidateSha: fixedManifest.isolatedCandidateSha,
  fixedExistingSourceSha: fixedManifest.existingVercelSourceSha,
} : null;
const pages = await mapLimit(urls, 4, async (url) => {
  const response = await get(url);
  const links = [...response.body.matchAll(/<link\b[^>]*>/gi)]
    .map((match) => match[0]).filter((tag) => /(?:^|\s)rel\s*=\s*["']canonical["']/i.test(tag))
    .map((tag) => attr(tag, "href"));
  const internal = new Set();
  for (const match of response.body.matchAll(/<a\b[^>]*>/gi)) {
    const href = attr(match[0], "href");
    if (!href || href.startsWith("#") || /^(?:mailto|tel|javascript):/i.test(href)) continue;
    try {
      const target = new URL(href, url);
      if (["tsumitate-timemachine.com", "www.tsumitate-timemachine.com"].includes(target.hostname) && /^https?:$/.test(target.protocol)) {
        internal.add(normalize(target.pathname));
      }
    } catch { /* An invalid href is recorded by the source QA, not followed. */ }
  }
  return { path: normalize(new URL(url).pathname), status: response.status,
    canonical: links, robots: attr(response.body.match(/<meta\b[^>]*\bname=["']robots["'][^>]*>/i)?.[0] ?? "", "content"),
    links: [...internal].sort(), hsts: response.headers.get("strict-transport-security") !== null };
});
const listedErrors = pages.flatMap((page, index) => {
  const problems = [];
  if (page.error) return [`${new URL(urls[index]).pathname}: ${page.error}`];
  if (page.status !== 200) problems.push(`HTTP ${page.status}`);
  if (page.canonical.length !== 1 || !page.canonical[0] ||
    new URL(page.canonical[0], origin).origin !== origin ||
    normalize(new URL(page.canonical[0], origin).pathname) !== page.path) problems.push(`canonical ${page.canonical.join(" | ") || "missing"}`);
  if (/noindex/i.test(page.robots ?? "")) problems.push("noindex in sitemap");
  return problems.map((problem) => `${page.path}: ${problem}`);
});
const allLinks = [...new Set(pages.flatMap((page) => page.links ?? []))].sort();
const unlisted = allLinks.filter((path) => !paths.has(path));
const unlistedResults = await mapLimit(unlisted, 4, async (path) => {
  const response = await get(origin + path);
  const robotsTag = response.body.match(/<meta\b[^>]*\bname=["']robots["'][^>]*>/i)?.[0] ?? "";
  const canonicalTag = [...response.body.matchAll(/<link\b[^>]*>/gi)].map((match) => match[0])
    .find((tag) => /(?:^|\s)rel\s*=\s*["']canonical["']/i.test(tag));
  return { path, status: response.status, location: response.headers.get("location"),
    robots: attr(robotsTag, "content"), canonical: canonicalTag ? attr(canonicalTag, "href") : null };
});
const extraErrors = unlistedResults.filter((result) => result.error || ![200, 301, 302, 307, 308].includes(result.status));
const unlistedIndexable = unlistedResults.filter((result) => result.status === 200 && !/noindex/i.test(result.robots ?? ""));
const edgeRead = async (url) => get(url).catch((error) => ({ status: null, headers: new Headers(), body: "", error: error instanceof Error ? error.name : "unknown" }));
// Some proxy environments close undici's plain HTTP socket. A fixed-target
// curl HEAD verifies that redirect independently; it follows no redirects.
const httpHead = async () => {
  try {
    const { stdout } = await execFileAsync("curl", ["--head", "--silent", "--show-error", "--max-time", "12", "--output", "/dev/null", "--write-out", "%{http_code}\\n%{redirect_url}", "http://tsumitate-timemachine.com/"]);
    const [code, location] = stdout.trim().split("\n");
    return { status: Number(code), headers: new Headers({ location: location ?? "" }), method: "curl HEAD" };
  } catch (error) { return { status: null, headers: new Headers(), error: error instanceof Error ? error.name : "unknown" }; }
};
const [robots, www, http] = await Promise.all([
  edgeRead(`${origin}/robots.txt`), edgeRead("https://www.tsumitate-timemachine.com/"), httpHead(),
]);
const report = { checkedAt: new Date().toISOString(), origin, sitemap: { status: sitemap.status, count: urls.length }, fixedSetComparison,
  pages: pages.map(({ path, status, canonical, robots, hsts, links }) => ({ path, status, canonical, robots, hsts, internalLinks: links?.length ?? null })),
  pageErrors: listedErrors, internalLinks: { unique: allLinks.length, inSitemap: allLinks.length - unlisted.length,
    outsideSitemap: unlistedResults, indexableOutsideSitemap: unlistedIndexable.map((result) => result.path), errors: extraErrors },
  edge: { robots: { status: robots.status, error: robots.error ?? null, sitemapDirective: robots.body.includes(`Sitemap: ${origin}/sitemap.xml`), disallowAll: /Disallow:\s*\//i.test(robots.body) },
    www: { status: www.status, error: www.error ?? null, location: www.headers.get("location") },
    http: { status: http.status, method: http.method ?? null, error: http.error ?? null, location: http.headers.get("location") } },
};
if (output) await writeFile(output, JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify({ checkedAt: report.checkedAt, sitemap: report.sitemap, fixedSetComparison, pageErrors: report.pageErrors,
  pageHsts: pages.filter((page) => page.hsts).length, internalLinks: { unique: allLinks.length, outsideSitemap: unlisted.length, indexableOutsideSitemap: report.internalLinks.indexableOutsideSitemap, errors: extraErrors }, edge: report.edge }, null, 2));
if (listedErrors.length || extraErrors.length || robots.status !== 200 || !report.edge.robots.sitemapDirective ||
  report.edge.robots.disallowAll || www.status !== 308 || new URL(www.headers.get("location") ?? "", origin).origin !== origin ||
  ![301, 308].includes(http.status) || (fixedSetComparison && (fixedSetComparison.fixedCount !== 98 || fixedSetComparison.uniqueCount !== 98 ||
    fixedSetComparison.missingFromLive.length || fixedSetComparison.missingFromFixed.length))) process.exitCode = 1;
