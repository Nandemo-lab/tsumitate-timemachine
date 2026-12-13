#!/usr/bin/env node
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const SOURCE_SHA = "e3567040cb15c096d869f5c69c1fdfda5ef954b5";
const LIVE_ORIGIN = "https://tsumitate-timemachine.com";
const LOCAL_ORIGIN = "http://127.0.0.1:3000";
const LEDGER = "docs/operations/phase-v-live98-dependency-digests-2026-12-14.json";
const OUTPUT = "rollback-evidence/fixed98-rsc-variants.json";

const sha256 = data => createHash("sha256").update(data).digest("hex");
const isRsc = type => /^text\/x-component(?:\s*;|$)/i.test(type ?? "");

async function readResponse(fetcher, url) {
  const response = await fetcher(url, { headers: { RSC: "1" }, redirect: "manual",
    signal: AbortSignal.timeout(20000) });
  const body = Buffer.from(await response.arrayBuffer());
  return { status: response.status, contentType: response.headers.get("content-type"),
    location: response.headers.get("location"), bytes: body.length, sha256: sha256(body) };
}

function safeRscLocation(location, requested, localOrigin) {
  if (!location) throw new Error("307 without Location");
  const target = new URL(location, requested);
  const source = new URL(requested);
  if (target.origin !== localOrigin || target.pathname !== source.pathname || target.hash ||
      target.searchParams.size !== 1 || !target.searchParams.has("_rsc")) {
    throw new Error("307 target is not the same path with only _rsc");
  }
  return target.href;
}

// Read-only diagnostic. Normalizing a Next.js 307 does not prove that the
// local deployment routes, caches, client navigation or calculations match.
export async function auditFixed98Rsc(ledger, liveFetch = fetch, localFetch = fetch,
  localOrigin = LOCAL_ORIGIN) {
  assert.equal(ledger.origin, LIVE_ORIGIN);
  assert.equal(ledger.pages?.length, 98);
  assert.equal(new Set(ledger.pages.map(page => page.path)).size, 98);
  assert.ok(ledger.pages.every(page => page.rsc?.status === 200 &&
    /^[a-f0-9]{64}$/.test(page.rsc.sha256) && Number.isSafeInteger(page.rsc.bytes)));

  const pages = Array(98);
  for (let start = 0; start < 98; start += 4) {
    await Promise.all(ledger.pages.slice(start, start + 4).map(async (saved, offset) => {
      const result = { path: saved.path, failures: [] };
      pages[start + offset] = result;
      try {
        const live = await readResponse(liveFetch, LIVE_ORIGIN + saved.path);
        result.live = live;
        result.liveMatchesSaved = live.status === 200 && isRsc(live.contentType) &&
          !live.location && live.bytes === saved.rsc.bytes && live.sha256 === saved.rsc.sha256;
        if (!result.liveMatchesSaved) result.failures.push("live RSC differs from later 98-route ledger");
      } catch (error) { result.failures.push(`live RSC request: ${error.message}`); }
      try {
        const requested = localOrigin + saved.path;
        const first = await readResponse(localFetch, requested);
        result.localBare = first;
        let local = first;
        if (first.status === 307) {
          const target = safeRscLocation(first.location, requested, localOrigin);
          result.localFollowedPath = new URL(target).pathname + new URL(target).search;
          local = await readResponse(localFetch, target);
        }
        result.localNormalized = local;
        result.localMatchesSaved = local.status === 200 && isRsc(local.contentType) &&
          !local.location && local.bytes === saved.rsc.bytes && local.sha256 === saved.rsc.sha256;
        result.bareRoutingMatchesLive = first.status === 200 && isRsc(first.contentType) &&
          !first.location;
        if (!result.bareRoutingMatchesLive) result.failures.push("bare-path RSC routing differs from live");
        if (!result.localMatchesSaved) result.failures.push("normalized local RSC differs from saved live body");
      } catch (error) { result.failures.push(`local RSC request: ${error.message}`); }
    }));
  }
  return {
    purpose: "read-only-fixed98-rsc-diagnostic-not-rollback-approval",
    pinnedSourceSha: SOURCE_SHA,
    ledgerCapturedUtc: ledger.capturedUtc,
    ledgerProvenance: "Actions run 49151702613, collected after the earlier #281 HTML-only ledger",
    summary: {
      checkedPaths: pages.length,
      liveMatchesSaved: pages.filter(page => page.liveMatchesSaved).length,
      localBare200: pages.filter(page => page.localBare?.status === 200).length,
      localBare307: pages.filter(page => page.localBare?.status === 307).length,
      localNormalizedRscMatchesSaved: pages.filter(page => page.localMatchesSaved).length,
      bareRoutingMatchesLive: pages.filter(page => page.bareRoutingMatchesLive).length,
      failedPaths: pages.filter(page => page.failures.length).length,
      fullRollbackEquivalenceProven: false,
    },
    limitations: [
      "A 307 to _rsc is expected Next.js cache-key validation; following it does not make the bare-path routing equal.",
      "RSC body identity does not establish HTML, static assets, OG, calculations, browser navigation, CDN or DNS equivalence.",
      "This diagnostic cannot authorize the held 98+39 release or assert third-party data rights.",
    ],
    pages,
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const ledger = JSON.parse(await readFile(LEDGER, "utf8"));
  const report = await auditFixed98Rsc(ledger);
  await mkdir("rollback-evidence", { recursive: true });
  await writeFile(OUTPUT, JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify(report.summary));
  if (report.summary.failedPaths) process.exitCode = 1;
}
