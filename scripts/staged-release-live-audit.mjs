import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const forbidden = /adsbygoogle|monthlyPrices|monthlyReturns|verified\/|orukan|nasdaq100|fang\+|vti/i;

export async function auditStagedRelease(evidence, fetchImpl = fetch) {
  if (evidence.approvalState !== "OWNER_APPROVAL_REQUIRED" || evidence.publicationPerformed !== false ||
      evidence.indexingPerformed !== false || evidence.candidate.noHistoricalSeries !== true ||
      !/^[0-9a-f]{40}$/.test(evidence.candidate.sha)) {
    throw new Error("invalid pre-release approval evidence");
  }
  const origin = evidence.candidate.origin;
  if (!/^https:\/\/tsumitate-plan\.[a-z0-9-]+\.workers\.dev$/.test(origin)) throw new Error("invalid staged workers.dev origin");
  const routes = evidence.candidate.routes;
  const results = [];
  const get = async path => {
    const response = await fetchImpl(origin + path, { redirect: "follow" });
    const body = await response.text();
    return { response, body };
  };
  const robots = await get("/robots.txt");
  if (!robots.response.ok || !/^User-agent: \*\s+Allow: \/\s*$/m.test(robots.body)) throw new Error("staged robots does not allow crawling");
  const sitemap = await get("/sitemap.xml");
  if (!sitemap.response.ok) throw new Error("staged sitemap unavailable");
  const sitemapUrls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  if (JSON.stringify(sitemapUrls) !== JSON.stringify(routes.map(path => origin + path))) throw new Error("staged sitemap route mismatch");
  const routeSet = new Set(routes);
  const assetPaths = new Set();
  for (const path of routes) {
    const { response, body } = await get(path);
    const canonical = `${origin}${path}`;
    const xRobots = response.headers.get("x-robots-tag") ?? "";
    const links = [...body.matchAll(/href="(\/tools\/[^"?#]+)[^"\s]*"/g)].map(match => `${match[1].replace(/\/$/, "")}/`);
    const errors = [];
    if (response.status !== 200 || response.redirected) errors.push(`HTTP ${response.status} or redirect`);
    if (!body.includes(`rel="canonical" href="${canonical}"`) && !body.includes(`href="${canonical}" rel="canonical"`)) errors.push("bad canonical");
    if (!/<meta\s+name="robots"\s+content="index,follow"\s*\/?\s*>/i.test(body) || /noindex/i.test(xRobots)) errors.push("not indexable");
    if (forbidden.test(body)) errors.push("historical data or advertising marker");
    for (const link of links) if (!routeSet.has(link)) errors.push(`unpublished tool link ${link}`);
    for (const match of body.matchAll(/\/_next\/static\/[\w./-]+\.(?:js|css|woff2?|png|svg|webp|ico)/g)) assetPaths.add(match[0]);
    results.push({ path, status: response.status, canonical, internalToolLinks: [...new Set(links)], errors });
  }
  const failures = results.filter(result => result.errors.length);
  if (failures.length) throw new Error(`staged route failures: ${JSON.stringify(failures)}`);
  for (const path of assetPaths) {
    const response = await fetchImpl(origin + path, { redirect: "manual" });
    if (response.status !== 200 || response.redirected || /text\/html/i.test(response.headers.get("content-type") ?? "")) {
      throw new Error(`staged asset unavailable: ${path} HTTP ${response.status}`);
    }
  }
  for (const path of ["/tools/__phase_n_unpublished_probe__/", "/tools/product-check/"]) {
    const response = await fetchImpl(origin + path, { redirect: "manual" });
    if (response.status !== 404) throw new Error(`unpublished route must be 404: ${path} HTTP ${response.status}`);
  }
  return {
    auditedAt: new Date().toISOString(),
    candidateSha: evidence.candidate.sha,
    origin,
    routeCount: routes.length,
    sitemapRouteCount: sitemapUrls.length,
    checkedStaticAssets: assetPaths.size,
    checkedUnpublishedRoutes: 2,
    indexingSubmitted: false,
    indexingConfirmed: false,
    results,
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const evidenceFile = process.argv[2];
  const outputDir = process.argv[3];
  if (!evidenceFile || !outputDir) throw new Error("usage: node scripts/staged-release-live-audit.mjs OWNER_APPROVAL_JSON OUTPUT_DIR");
  if (process.env.OWNER_APPROVED_RELEASE_SHA !== JSON.parse(await readFile(evidenceFile, "utf8")).candidate.sha) {
    throw new Error("OWNER_APPROVED_RELEASE_SHA must exactly match the reviewed candidate");
  }
  const result = await auditStagedRelease(JSON.parse(await readFile(evidenceFile, "utf8")));
  await mkdir(outputDir, { recursive: true });
  await writeFile(resolve(outputDir, "post-release-http.json"), JSON.stringify(result, null, 2) + "\n");
  await writeFile(resolve(outputDir, "gsc-sitemap-to-submit.txt"), result.origin + "/sitemap.xml\n");
  await writeFile(resolve(outputDir, "gsc-important-urls-to-request.txt"), result.results.slice(0, 10).map(item => result.origin + item.path).join("\n") + "\n");
  console.log(JSON.stringify({ auditedRoutes: result.routeCount, indexingSubmitted: false, indexingConfirmed: false }));
}
