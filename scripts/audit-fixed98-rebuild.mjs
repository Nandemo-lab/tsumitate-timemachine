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
      location: response.headers.get("location"),
      bytes: bytes.length, sha256: sha256(bytes),
    };
  } catch (error) { return { path, error: String(error) }; }
};
const rsc = await probe("/from/2019", { RSC: "1" });
const og = await probe("/api/og?static=1");
const rscCanonical = await probe("/from/2019?_rsc", { RSC: "1" });
const liveRsc = await (async () => {
  try {
    const response = await fetch("https://tsumitate-timemachine.com/from/2019", {
      headers: { RSC: "1" }, redirect: "manual", signal: AbortSignal.timeout(20000),
    });
    const bytes = Buffer.from(await response.arrayBuffer());
    return { path: "/from/2019", status: response.status,
      contentType: response.headers.get("content-type"), location: response.headers.get("location"),
      bytes: bytes.length, sha256: sha256(bytes) };
  } catch (error) { return { path: "/from/2019", error: String(error) }; }
})();
const fingerprint = html => {
  const text = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || "";
  const tags = [...html.matchAll(/<meta\b[^>]*>/gi)].map(match => match[0]);
  const meta = name => tags.find(tag => new RegExp("\\bname=[\"']" + name + "[\"']", "i").test(tag)) || "";
  return {
    visibleTextSha256: sha256(Buffer.from(text)),
    visibleTextCharacters: text.length,
    titleSha256: sha256(Buffer.from(title)),
    descriptionTagSha256: sha256(Buffer.from(meta("description"))),
    robotsTagSha256: sha256(Buffer.from(meta("robots"))),
    scriptTags: (html.match(/<script\b/gi) || []).length,
  };
};
let representative = { path: "/", status: "not-observed" };
try {
  const local = await get("/");
  const liveResponse = await fetch("https://tsumitate-timemachine.com/", {
    redirect: "manual", signal: AbortSignal.timeout(20000),
  });
  const liveBytes = Buffer.from(await liveResponse.arrayBuffer());
  const localText = local.bytes.toString("utf8");
  const liveText = liveBytes.toString("utf8");
  let firstDifference = 0;
  while (firstDifference < Math.min(localText.length, liveText.length)
    && localText[firstDifference] === liveText[firstDifference]) firstDifference++;
  const localFingerprint = fingerprint(localText);
  const liveFingerprint = fingerprint(liveText);
  representative = {
    path: "/", status: liveResponse.status, liveBytes: liveBytes.length,
    liveSha256: sha256(liveBytes),
    savedLiveSha256: baseline.routes.find(route => route.path === "/")?.sha256,
    freshLiveMatchesSaved: sha256(liveBytes) === baseline.routes.find(route => route.path === "/")?.sha256,
    localBytes: local.bytes.length, localSha256: sha256(local.bytes),
    firstDifferenceCharacter: firstDifference,
    fingerprints: { live: liveFingerprint, rebuild: localFingerprint },
    visibleTextMatches: localFingerprint.visibleTextSha256 === liveFingerprint.visibleTextSha256,
    titleMatches: localFingerprint.titleSha256 === liveFingerprint.titleSha256,
    descriptionTagMatches: localFingerprint.descriptionTagSha256 === liveFingerprint.descriptionTagSha256,
    robotsTagMatches: localFingerprint.robotsTagSha256 === liveFingerprint.robotsTagSha256,
    conclusion: "Diagnostic fingerprints only; no functional or asset-byte equivalence claim.",
  };
} catch (error) { representative = { path: "/", error: String(error) }; }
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
  rscCanonicalHttp200: rscCanonical.status === 200 && (rscCanonical.contentType || "").includes("text/x-component"),
  liveRscHttp200: liveRsc.status === 200 && (liveRsc.contentType || "").includes("text/x-component"),
  initialRscRoutingMatchesLive: rsc.status === liveRsc.status && rsc.contentType === liveRsc.contentType,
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
  summary, representative, routes, assets, rsc, rscCanonical, liveRsc, og,
};
await mkdir("rollback-evidence", { recursive: true });
await writeFile("rollback-evidence/fixed98-rebuild-comparison.json", JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify({ summary, rsc, rscCanonical, liveRsc, og, representative }, null, 2));
assert.equal(summary.html200, 98, "some pinned-source routes are missing");
assert.equal(summary.structuralMatches, 98, "pinned-source HTML structure differs from live snapshot");
assert.equal(summary.assetHttp200, summary.referencedStaticAssets, "referenced static asset unavailable");
assert.ok(summary.rscCanonicalHttp200, "explicit local RSC query probe failed");
assert.ok(summary.liveRscHttp200, "live RSC baseline probe failed");
assert.ok(summary.initialRscRoutingMatchesLive, "initial RSC routing differs from live production");
assert.ok(summary.ogHttp200, "OG probe failed");
