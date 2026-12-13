import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const sourceSha = "e3567040cb15c096d869f5c69c1fdfda5ef954b5";
const baselinePath = "audit/docs/operations/phase-s-live-98-body-digests-2026-12-14.json";
const origin = "http://127.0.0.1:3000";
const baseline = JSON.parse(await readFile(baselinePath, "utf8"));
assert.equal(baseline.observedSourceSha, sourceSha);
assert.equal(baseline.routes.length, 98);
assert.equal(new Set(baseline.routes.map(route => route.path)).size, 98);
assert.ok(baseline.routes.every(route => route.status === 200 && /^[a-f0-9]{64}$/.test(route.sha256)));

const sha256 = bytes => createHash("sha256").update(bytes).digest("hex");
const get = async (path, headers = {}) => {
  const response = await fetch(origin + path, {
    headers,
    redirect: "manual",
    signal: AbortSignal.timeout(20000),
  });
  const bytes = Buffer.from(await response.arrayBuffer());
  return { response, bytes };
};
const countTags = (html, tag, attribute, value) =>
  [...html.matchAll(new RegExp("<" + tag + "\\b[^>]*>", "gi"))]
    .filter(match => new RegExp("\\b" + attribute + "=[\"']" + value + "[\"']", "i").test(match[0])).length;

const routes = [];
const assetPaths = new Set();
for (const expected of baseline.routes) {
  try {
    const { response, bytes } = await get(expected.path);
    const html = bytes.toString("utf8");
    for (const match of html.matchAll(/\/_next\/static\/[A-Za-z0-9_./%?=&-]+/g)) {
      assetPaths.add(match[0].replace(/&amp;/g, "&"));
    }
    routes.push({
      path: expected.path,
      status: response.status,
      bytes: bytes.length,
      sha256: sha256(bytes),
      exactBodyMatch: bytes.length === expected.bytes && sha256(bytes) === expected.sha256,
      canonicalCount: countTags(html, "link", "rel", "canonical"),
      robotsCount: countTags(html, "meta", "name", "robots"),
      embeddedRsc: html.includes("self.__next_f"),
      structuralMatch: response.status === expected.status
        && countTags(html, "link", "rel", "canonical") === expected.canonicalCount
        && countTags(html, "meta", "name", "robots") === expected.robotsCount
        && html.includes("self.__next_f") === expected.rscPayload,
    });
  } catch (error) {
    routes.push({ path: expected.path, structuralMatch: false, error: String(error) });
  }
}
const assets = [];
for (const path of [...assetPaths].sort()) {
  try {
    const { response, bytes } = await get(path);
    assets.push({ path, status: response.status, bytes: bytes.length, sha256: sha256(bytes) });
  } catch (error) {
    assets.push({ path, error: String(error) });
  }
}
const probe = async (path, headers = {}) => {
  try {
    const { response, bytes } = await get(path, headers);
    return {
      path, status: response.status, contentType: response.headers.get("content-type"),
      bytes: bytes.length, sha256: sha256(bytes),
    };
  } catch (error) { return { path, error: String(error) }; }
};
const rsc = await probe("/from/2019", { RSC: "1" });
const og = await probe("/api/og?static=1");
const summary = {
  routeCount: routes.length,
  html200: routes.filter(route => route.status === 200).length,
  structuralMatches: routes.filter(route => route.structuralMatch).length,
  exactHtmlBodyMatches: routes.filter(route => route.exactBodyMatch).length,
  referencedStaticAssets: assets.length,
  assetHttp200: assets.filter(asset => asset.status === 200).length,
  assetCountMatchesRecorded22: assets.length === baseline.summary.uniqueStaticAssetsReferenced,
  rscHttp200: rsc.status === 200 && (rsc.contentType || "").includes("text/x-component"),
  ogHttp200: og.status === 200 && (og.contentType || "").startsWith("image/"),
  fullRollbackEquivalenceProven: false,
};
const report = {
  purpose: "read-only-isolated-rebuild-diagnostic-not-release-approval",
  sourceSha,
  baselineCapturedThroughUtc: baseline.capturedThroughUtc,
  baselineDeploymentId: baseline.observedDeploymentId,
  comparisonLimitations: [
    "The saved production baseline contains HTML body digests but no RSC, OG or static asset body digests.",
    "Production build environment and byte-for-byte determinism are not established.",
    "A local Next server is not a production-equivalent routing, CDN, or DNS test.",
    "A successful structural check does not authorize publishing or prove a full rollback.",
  ],
  summary, routes, assets, rsc, og,
};
await mkdir("rollback-evidence", { recursive: true });
await writeFile("rollback-evidence/fixed98-rebuild-comparison.json", JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify(summary, null, 2));
assert.equal(summary.html200, 98, "some pinned-source routes are missing");
assert.equal(summary.structuralMatches, 98, "pinned-source HTML structure differs from live snapshot");
assert.equal(summary.assetHttp200, summary.referencedStaticAssets, "referenced static asset unavailable");
assert.ok(summary.rscHttp200, "RSC probe failed");
assert.ok(summary.ogHttp200, "OG probe failed");
