#!/usr/bin/env node
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const apex = "https://tsumitate-timemachine.com";
const candidates = [
  "https://tsumitate-timemachine-87n63rdi9-nandemo-labs-projects.vercel.app",
  "https://tsumitate-timemachine.vercel.app",
  "https://tsumitate-timemachine-nandemo-labs-projects.vercel.app",
  "https://tsumitate-timemachine-git-main-nandemo-labs-projects.vercel.app",
];
const ledgerPath = "docs/operations/phase-v-live98-dependency-digests-2026-12-14.json";

function safeLocation(raw, requested) {
  if (!raw) return null;
  try {
    const parsed = new URL(raw, requested);
    // No query, fragment or credential from redirects is recorded.
    return { origin: parsed.origin, pathname: parsed.pathname };
  } catch { return { malformed: true }; }
}

async function probe(fetcher, url, headers = {}) {
  const response = await fetcher(url, { method: "HEAD", redirect: "manual", headers,
    signal: AbortSignal.timeout(15000) });
  return { status: response.status, contentType: response.headers.get("content-type"),
    location: safeLocation(response.headers.get("location"), url) };
}

const hasType = (response, prefix) => response?.status === 200 &&
  response.contentType?.toLowerCase().startsWith(prefix);

// Read-only metadata triage. A matching HEAD is insufficient to prove actual
// GET bodies, RSC client navigation, assets, OG, rights or rollback readiness.
export async function auditRollbackOrigins(ledger, fetcher = fetch, origins = candidates) {
  assert.equal(ledger.origin, apex);
  assert.equal(ledger.pages?.length, 98);
  assert.equal(ledger.assets?.length, 22);
  assert.ok(ledger.assets[0]?.path?.startsWith("/_next/static/"));
  assert.equal(ledger.og?.path, "/api/og?static=1");
  const results = [];
  for (const origin of origins) {
    assert.ok(origin.startsWith("https://") && origin !== apex);
    const row = { origin, reasons: [] };
    results.push(row);
    try {
      row.html = await probe(fetcher, origin + "/from/2019");
      if (!hasType(row.html, "text/html")) {
        row.reasons.push(row.html.location?.origin === apex ? "redirects back to current apex" :
          "not a public HTML 200 on independent host");
        continue;
      }
      row.rsc = await probe(fetcher, origin + "/from/2019", { RSC: "1" });
      row.og = await probe(fetcher, origin + ledger.og.path);
      row.asset = await probe(fetcher, origin + ledger.assets[0].path);
      if (!hasType(row.rsc, "text/x-component")) row.reasons.push("RSC HEAD is not 200 component");
      if (!row.og || row.og.status !== 200 || !row.og.contentType?.startsWith("image/"))
        row.reasons.push("OG HEAD is not 200 image");
      if (!row.asset || row.asset.status !== 200 ||
          !/^(?:application\/javascript|text\/javascript|text\/css)/i.test(row.asset.contentType ?? ""))
        row.reasons.push("referenced asset HEAD is not 200 JS/CSS");
    } catch (error) { row.reasons.push(`HEAD probe failed: ${error.message}`); }
    row.singleRouteMetadataCandidate = row.reasons.length === 0;
  }
  return {
    purpose: "read-only-origin-metadata-preflight-not-a-rollback-or-deployment-approval",
    observedDeploymentId: "dpl_HphcVq2gQv7qTvoax9fuApxWbxW9",
    ledgerCapturedUtc: ledger.capturedUtc,
    candidateCount: results.length,
    singleRouteMetadataCandidates: results.filter(row => row.singleRouteMetadataCandidate).length,
    all98GetAndBrowserNavigationProven: false,
    independentRollbackOriginReady: false,
    limitations: [
      "Only HEAD metadata for one HTML route is checked before probing RSC, OG and a referenced asset.",
      "A 200 HEAD never proves 98 GET bodies, calculations, browser hydration or click navigation.",
      "Deployment aliases can change; Vercel protection, domain mapping and DNS must be rechecked immediately before any cutover.",
      "Third-party historical data rights and Cloudflare same-origin 137 delivery remain blocked.",
    ],
    candidates: results,
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const ledger = JSON.parse(await readFile(ledgerPath, "utf8"));
  const report = await auditRollbackOrigins(ledger);
  await mkdir("rollback-evidence", { recursive: true });
  await writeFile("rollback-evidence/origin-head-preflight.json", JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify({ candidateCount: report.candidateCount,
    singleRouteMetadataCandidates: report.singleRouteMetadataCandidates,
    independentRollbackOriginReady: false,
    candidates: report.candidates.map(row => ({ origin: row.origin, status: row.html?.status,
      location: row.html?.location, reasons: row.reasons })) }));
  process.exitCode = 1; // A metadata-only preflight can never approve a cutover.
}
