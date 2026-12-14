import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { assess39Coexistence } from "./39-coexistence-audit.mjs";

const manifest = JSON.parse(readFileSync("docs/operations/tsumitate-137-migration-manifest.json", "utf8"));
const baseline = JSON.parse(readFileSync("docs/operations/phase-r-live-98-readonly-2026-12-08.json", "utf8"));
const url = path => `https://tsumitate-timemachine.com${path.replace(/\/+$/, "")}`;
const canonical = path => `${url(path)}${process.env.RIGHTS_SAFE_CANDIDATE === "1" ? "/" : ""}`;
const html = path => `<html><head><meta name="robots" content="noindex, nofollow"/><link rel="canonical" href="${canonical(path)}"/></head><body><a href="/guide">案内</a></body></html>`;
const sitemap = `<urlset>${manifest.existingPaths.map(path => `<loc>${url(path)}</loc>`).join("")}</urlset>`;
const audit = (overrides = {}) => assess39Coexistence({ manifest, baseline, htmlFor: html,
  sitemapXml: sitemap, sourceSha: "test", ...overrides });

test("fixed 39 classification prepares only three reviewed routes, without permitting release", () => {
  const result = audit();
  assert.equal(result.auditValid, true);
  assert.equal(result.releaseAllowed, false);
  assert.equal(result.artifactCreated, false);
  assert.equal(result.classified, 39);
  assert.deepEqual(result.categories, { A: 0, B: 3, C: 36, D: 0 });
  assert.equal(new Set(result.hypotheticalSameOriginSitemapPaths).size, 101);
  assert.equal(result.globalBlockers.length, 5);
});

test("a reviewed route pointing at an excluded calculator remains a recorded release blocker", () => {
  const result = audit({ htmlFor: path => path === "/tools/goal-cost"
    ? html(path).replace("</body>", '<a href="/tools/retirement">未公開</a></body>') : html(path) });
  assert.equal(result.auditValid, true);
  assert.deepEqual(result.subsetLinkBlockers, [{ path: "/tools/goal-cost", excludedLinks: ["/tools/retirement"] }]);
  assert.equal(result.releaseAllowed, false);
});

test("canonical, noindex, sitemap and the recorded 98 baseline cannot silently drift", () => {
  const wrongHtml = audit({ htmlFor: path => path === "/tools/nisa-budget"
    ? html(path).replace("noindex, nofollow", "index, follow").replace(canonical(path), "https://example.org/tools/nisa-budget")
    : html(path) });
  assert.ok(wrongHtml.errors.some(error => error.includes("noindex hold")));
  assert.ok(wrongHtml.errors.some(error => error.includes("canonical differs")));
  const wrongSitemap = audit({ sitemapXml: sitemap + `<loc>${url("/tools/goal-cost/")}</loc>` });
  assert.ok(wrongSitemap.errors.some(error => error.includes("development sitemap")));
  const wrongBaseline = audit({ baseline: { ...baseline, pages: baseline.pages.slice(1) } });
  assert.ok(wrongBaseline.errors.some(error => error.includes("Recorded 98 HTTP baseline")));
});
