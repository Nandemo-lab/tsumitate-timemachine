import test from "node:test";
import assert from "node:assert/strict";
import { auditFullRelease } from "./full-release-http-audit.mjs";

const origin = "https://tsumitate-timemachine.com";
const manifest = { origin, blocked: true, releaseAllowed: false,
  existingPaths: ["/", ...Array.from({ length: 97 }, (_, i) => `/existing-${i}`)],
  newPaths: Array.from({ length: 39 }, (_, i) => `/tools/verified-${i}/`) };
const routes = [...manifest.existingPaths, ...manifest.newPaths];

function fakeSite({ redirectPath, missingStatus = 404, removeSitemapPath, badCanonicalPath,
  badContentTypePath, badSitemapType = false } = {}) {
  const visited = [];
  return { visited, fetcher: async (url, options) => {
    assert.equal(options.redirect, "manual");
    const path = new URL(url).pathname;
    visited.push(path);
    if (path === "/sitemap.xml") return new Response(`<urlset>${routes.filter(route => route !== removeSitemapPath)
      .map(route => `<loc>${origin}${route}</loc>`).join("")}</urlset>`, {
        status: 200, headers: { "content-type": badSitemapType ? "text/html" : "application/xml" },
      });
    if (path === "/__tsumitate_release_404_probe__") return new Response("missing", { status: missingStatus });
    if (path === redirectPath) return new Response(null, { status: 308, headers: { Location: "/" } });
    return new Response(`<link rel="canonical" href="${origin}${path}${path === badCanonicalPath ? "?wrong=1" : ""}"><meta name="robots" content="index,follow">`, {
      status: 200, headers: { "content-type": path === badContentTypePath ? "application/json" : "text/html; charset=utf-8" },
    });
  } };
}

test("checks all 137 fixed URLs and a missing route without authorizing release", async () => {
  const site = fakeSite();
  const report = await auditFullRelease(manifest, site.fetcher);
  assert.deepEqual(report.failures, []);
  assert.equal(report.checkedPaths, 137);
  assert.equal(site.visited.length, 139);
  assert.equal(report.releaseAllowedByThisAudit, false);
});

test("does not accept a redirect or an incomplete sitemap", async () => {
  const site = fakeSite({ redirectPath: "/existing-8" });
  const report = await auditFullRelease(manifest, site.fetcher);
  assert.deepEqual(report.failures.filter(item => item.path === "/existing-8"), [{ path: "/existing-8", reason: "HTTP 308" }]);
  await assert.rejects(() => auditFullRelease(manifest, fakeSite({ removeSitemapPath: "/existing-8" }).fetcher), /sitemap differs/);
});

test("rejects a parameterized canonical and a home-page fallback for 404", async () => {
  const report = await auditFullRelease(manifest, fakeSite({ badCanonicalPath: "/existing-2", missingStatus: 200 }).fetcher);
  assert.deepEqual(report.failures.map(item => item.path).sort(), ["/existing-2", "/__tsumitate_release_404_probe__"].sort());
});

test("rejects a 200 non-HTML route and a non-XML sitemap", async () => {
  const report = await auditFullRelease(manifest, fakeSite({ badContentTypePath: "/existing-2" }).fetcher);
  assert.deepEqual(report.failures, [{ path: "/existing-2", reason: "response is not HTML" }]);
  await assert.rejects(() => auditFullRelease(manifest, fakeSite({ badSitemapType: true }).fetcher), /sitemap is not XML/);
});
