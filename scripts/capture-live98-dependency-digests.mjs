import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const baseline = JSON.parse(await readFile("docs/operations/phase-s-live-98-body-digests-2026-12-14.json", "utf8"));
const origin = "https://tsumitate-timemachine.com";
assert.equal(baseline.origin, origin);
assert.equal(baseline.observedSourceSha, "e3567040cb15c096d869f5c69c1fdfda5ef954b5");
assert.equal(baseline.routes.length, 98);
assert.equal(new Set(baseline.routes.map(row => row.path)).size, 98);
const digest = bytes => createHash("sha256").update(bytes).digest("hex");

async function request(path, headers = {}) {
  const response = await fetch(origin + path, {
    headers, redirect: "manual", signal: AbortSignal.timeout(20000),
  });
  const body = Buffer.from(await response.arrayBuffer());
  return { response, body };
}
function safeLocation(raw) {
  if (!raw) return null;
  try {
    const target = new URL(raw, origin);
    if (target.origin !== origin) return "[cross-origin-redirect]";
    if (!/^\/[A-Za-z0-9/_\-.%]+$/.test(target.pathname)) return "[other-same-origin-path]";
    return target.pathname;
  } catch { return "[invalid-location]"; }
}
function safeMatchedPath(raw) {
  if (!raw) return null;
  return /^\/[A-Za-z0-9/_\-.%]+$/.test(raw) ? raw : "[redacted-matched-path]";
}
function responseRecord(path, response, body) {
  return {
    path, status: response.status, contentType: response.headers.get("content-type"),
    location: safeLocation(response.headers.get("location")),
    matchedPath: safeMatchedPath(response.headers.get("x-matched-path")),
    bytes: body.length, sha256: digest(body),
  };
}
function countTag(html, tag, attribute, value) {
  return [...html.matchAll(new RegExp("<" + tag + "\\b[^>]*>", "gi"))]
    .filter(match => new RegExp("\\b" + attribute + "=[\"']" + value + "[\"']", "i").test(match[0])).length;
}
const pages = [];
const assetReferences = new Map();
for (const previous of baseline.routes) {
  const row = { path: previous.path };
  try {
    const { response, body } = await request(previous.path);
    const html = body.toString("utf8");
    Object.assign(row, responseRecord(previous.path, response, body), {
      matchesSavedBody: digest(body) === previous.sha256 && body.length === previous.bytes,
      canonicalCount: countTag(html, "link", "rel", "canonical"),
      robotsCount: countTag(html, "meta", "name", "robots"),
      hasEmbeddedRsc: html.includes("self.__next_f"),
    });
    for (const match of html.matchAll(/\/_next\/static\/[A-Za-z0-9_./%-]+/g)) {
      const path = match[0];
      if (!assetReferences.has(path)) assetReferences.set(path, []);
      assetReferences.get(path).push(previous.path);
    }
    const { response: rscResponse, body: rscBody } = await request(previous.path, { RSC: "1" });
    row.rsc = responseRecord(previous.path, rscResponse, rscBody);
  } catch (error) {
    row.error = String(error);
  }
  pages.push(row);
}
const assets = [];
for (const [path, refs] of [...assetReferences.entries()].sort(([a], [b]) => a.localeCompare(b))) {
  try {
    const { response, body } = await request(path);
    assets.push({ ...responseRecord(path, response, body), referencedByCount: refs.length });
  } catch (error) { assets.push({ path, referencedByCount: refs.length, error: String(error) }); }
}
let og;
try {
  const { response, body } = await request("/api/og?static=1");
  og = responseRecord("/api/og?static=1", response, body);
} catch (error) { og = { path: "/api/og?static=1", error: String(error) }; }

const summary = {
  previousSnapshotUtc: baseline.capturedThroughUtc,
  htmlCount: pages.length,
  html200: pages.filter(row => row.status === 200 && (row.contentType || "").startsWith("text/html")).length,
  htmlExactBodyMatchesSaved: pages.filter(row => row.matchesSavedBody).length,
  htmlCanonicalCountsMatchSaved: pages.filter(row => row.canonicalCount === baseline.routes.find(old => old.path === row.path)?.canonicalCount).length,
  htmlRobotsCountsMatchSaved: pages.filter(row => row.robotsCount === baseline.routes.find(old => old.path === row.path)?.robotsCount).length,
  rsc200: pages.filter(row => row.rsc?.status === 200 && (row.rsc.contentType || "").includes("text/x-component")).length,
  rscRedirects: pages.filter(row => row.rsc?.status >= 300 && row.rsc?.status < 400).length,
  assetCount: assets.length,
  asset200: assets.filter(row => row.status === 200).length,
  og200: og.status === 200 && (og.contentType || "").startsWith("image/"),
  sourceShaObservedPreviously: baseline.observedSourceSha,
  completeRollbackEquivalenceProven: false,
};
const report = {
  purpose: "read-only-live-98-dependency-body-digests-not-release-approval",
  capturedUtc: new Date().toISOString(),
  origin,
  summary,
  limitations: [
    "These HTTP responses are a snapshot, not a preserved executable deployment or rollback proof.",
    "Only one OG query variant is checked; browser interactions, calculation outputs and all CDN variants are not audited.",
    "The saved previous baseline had only HTML body digests; new asset and RSC digests cannot be compared with an older known-good body.",
    "No rights clearance, new 39 routes, or 137-route same-origin delivery is established.",
    "Redirect locations omit query and fragment; unexpected route headers are redacted before persistence.",
  ],
  pages, assets, og,
};
await mkdir("live98-dependency-evidence", { recursive: true });
await writeFile("live98-dependency-evidence/digest-ledger.json", JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify(summary, null, 2));
assert.equal(summary.html200, 98);
assert.equal(summary.htmlExactBodyMatchesSaved, 98, "the production HTML baseline has changed");
assert.equal(summary.htmlCanonicalCountsMatchSaved, 98);
assert.equal(summary.htmlRobotsCountsMatchSaved, 98);
assert.equal(summary.rsc200, 98, "one or more production RSC responses differ");
assert.equal(summary.assetCount, 22, "referenced asset path set count differs from saved snapshot");
assert.equal(summary.asset200, 22);
assert.ok(summary.og200);
