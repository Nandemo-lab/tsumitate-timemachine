import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import { rightsSafeRoutes } from "./rights-safe-routes.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const origin = process.argv[2] ?? "http://127.0.0.1:4179";
const reportPath = process.argv[3] ?? "independent39-rsc-browser-evidence.json";
const manifest = JSON.parse(await readFile("rights-safe-rsc-preview/manifest.json", "utf8"));
if (manifest.releaseAllowed !== false || manifest.metadataUnrewritten !== true || manifest.routes.length !== 39) {
  throw new Error("Unpublished noindex manifest required");
}
const failures = [];
let html = 0, rsc = 0, staticAssets = 0;
let requestFailureSummary = null;
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
try {
  for (const route of rightsSafeRoutes) {
    const path = "/tools/" + route + "/";
    const htmlResponse = await context.request.get(origin + path);
    const body = await htmlResponse.text();
    const robotsTag = [...body.matchAll(/<meta\b[^>]*>/gi)].map(match => match[0]).find(tag => /\bname=["']robots["']/i.test(tag));
    const robotsContent = robotsTag?.match(/\bcontent=["']([^"']*)/i)?.[1] ?? "";
    const canonicalTag = [...body.matchAll(/<link\b[^>]*>/gi)].map(match => match[0]).find(tag => /\brel=["']canonical["']/i.test(tag));
    const canonical = canonicalTag?.match(/\bhref=["']([^"']*)/i)?.[1] ?? "";
    if (htmlResponse.status() !== 200 || !(htmlResponse.headers()["content-type"] || "").startsWith("text/html") || !robotsContent.includes("noindex") || canonical !== "https://tsumitate-timemachine.com/tools/" + route + "/") {
      failures.push(path + " HTML status/MIME/robots/held canonical " + JSON.stringify({ status: htmlResponse.status(), mime: htmlResponse.headers()["content-type"], robotsContent, canonical }));
    } else html++;
    const payload = await context.request.get(origin + path + "?_rsc=isolated-audit", { headers: { RSC: "1" } });
    const contentType = payload.headers()["content-type"] || "";
    const robots = payload.headers()["x-robots-tag"] || "";
    if (payload.status() !== 200 || !contentType.startsWith("text/x-component") || !robots.includes("noindex") || !(await payload.body()).length) {
      failures.push(path + " RSC status/MIME/robots/body " + payload.status() + " " + contentType);
    } else rsc++;
  }
  for (const asset of manifest.assets) {
    const response = await context.request.get(origin + "/" + asset);
    if (response.status() !== 200 || !(await response.body()).length) failures.push("/" + asset + " missing static asset");
    else staticAssets++;
  }
  const page = await context.newPage();
  const observedRsc = [], runtimeFailures = [];
  const responseStatusByRequest = new WeakMap();
  const failedRequestGroups = new Map();
  let canceledRscPrefetches = 0;
  page.on("response", response => {
    responseStatusByRequest.set(response.request(), response.status());
    if (response.url().includes("_rsc=")) observedRsc.push({ path: new URL(response.url()).pathname, status: response.status(), mime: response.headers()["content-type"] || "" });
    if (response.url().startsWith(origin) && response.status() >= 400) runtimeFailures.push("HTTP " + response.status() + " " + new URL(response.url()).pathname);
  });
  page.on("requestfailed", request => {
    if (!request.url().startsWith(origin)) return;
    const url = new URL(request.url());
    const reason = request.failure()?.errorText || "unknown";
    const rsc = url.searchParams.has("_rsc");
    const method = request.method();
    const resource = request.resourceType();
    const responseStatus = responseStatusByRequest.get(request) ?? null;
    const group = JSON.stringify({ reason, method, resource, rsc, responseStatus });
    failedRequestGroups.set(group, (failedRequestGroups.get(group) || 0) + 1);
    if (reason === "net::ERR_ABORTED" && method === "GET" && resource === "fetch" && rsc) {
      canceledRscPrefetches++;
      return;
    }
    runtimeFailures.push("request failed " + group + " " + url.pathname);
  });
  page.on("pageerror", error => runtimeFailures.push("pageerror " + error.message));
  const initial = await page.goto(origin + "/tools/plan/", { waitUntil: "load", timeout: 30000 });
  await page.waitForTimeout(1000);
  if (initial?.status() !== 200) failures.push("plan browser initial HTTP status");
  await page.evaluate(() => { window.__heldRscNavigationToken = "persist-across-next-link"; });
  await page.getByRole("link", { name: "積立額を計算する →" }).click();
  await page.waitForURL(/\/tools\/goal-cost\/?$/, { timeout: 20000 });
  await page.getByRole("button", { name: "必要な月額を比較する" }).waitFor();
  const state = await page.evaluate(() => ({
    retainedClientState: window.__heldRscNavigationToken === "persist-across-next-link",
    canonical: document.querySelector('link[rel="canonical"]')?.href,
    robots: document.querySelector('meta[name="robots"]')?.content,
  }));
  if (!state.retainedClientState) failures.push("Next Link fell back to full document reload");
  if (!state.canonical?.startsWith("https://tsumitate-timemachine.com/tools/goal-cost")) failures.push("unmodified held canonical not observed after Link");
  if (!state.robots?.includes("noindex")) failures.push("held noindex missing after Link");
  if (!observedRsc.some(row => row.path.startsWith("/tools/goal-cost") && row.status === 200 && row.mime.startsWith("text/x-component"))) {
    failures.push("actual Next Link did not receive a valid goal-cost RSC response");
  }
  await page.waitForTimeout(400);
  for (const issue of runtimeFailures) failures.push(issue);
  requestFailureSummary = { canceledRscPrefetches, groups: Object.fromEntries(failedRequestGroups) };
} catch (error) { failures.push("browser navigation: " + error.message); }
finally { await browser.close(); }
const report = {
  purpose: "held-local-Worker-RSC-HTTP-and-Link-only",
  routeCount: rightsSafeRoutes.length,
  observedHtmlHttp200: html, observedRscHttp200AndMime: rsc,
  referencedStaticAssetsHttp200: staticAssets, expectedReferencedStaticAssets: manifest.assets.length,
  actualLinkTarget: "/tools/plan/ → /tools/goal-cost/",
  releaseAllowed: false, metadataUnrewritten: true, productionChanged: false,
  failureCount: failures.length,
  requestFailureSummary,
  failures,
};
await writeFile(reportPath, JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify({ ...report, failures: failures.length > 10 ? [...failures.slice(0, 3), ...failures.slice(-7)] : failures }));
if (failures.length || html !== 39 || rsc !== 39 || staticAssets !== manifest.assets.length) process.exitCode = 1;
