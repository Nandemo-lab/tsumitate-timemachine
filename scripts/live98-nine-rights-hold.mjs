#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// These live URLs used historical product results; the development versions
// instead calculate from visitor-owned inputs. Do not turn off their hold just
// because the old indexed URLs exist or an SEO parity report has fewer deltas.
export const heldHistoricalPaths = [
  ...[2019, 2020, 2021, 2022, 2023, 2024].map(year => `/from/${year}`),
  "/orukan/monthly/30000",
  "/ranking",
  "/ranking/high-return",
];
const origin = "https://tsumitate-timemachine.com";
const indexReason = "live indexable, candidate noindex or unspecified";
const canonicalReason = "live self canonical missing or changed in candidate";
const sameSet = (left, right) => left.length === right.length && new Set(left).size === left.length &&
  new Set(right).size === right.length && left.every(value => right.includes(value));

export function auditLive98NineHold(manifest, live, parity) {
  if (manifest.origin !== origin || manifest.blocked !== true || manifest.releaseAllowed !== false ||
      manifest.existingPaths?.length !== 98 || manifest.newPaths?.length !== 39 ||
      live.origin !== origin || live.pages?.length !== 98 || live.sitemap?.count !== 98 ||
      parity.releaseAllowed !== false || parity.existingCompared !== 98 || parity.proposedCompared !== 39 ||
      parity.proposedNoindex !== 39) throw new Error("The blocked 98+39 evidence is incomplete");
  if (new Set(manifest.existingPaths).size !== 98 || !sameSet(manifest.existingPaths, live.pages.map(page => page.path))) {
    throw new Error("Live 98 and the fixed path inventory differ");
  }
  const pages = new Map(live.pages.map(page => [page.path, page]));
  for (const path of heldHistoricalPaths) {
    const page = pages.get(path);
    if (!page || page.status !== 200 || /noindex/i.test(page.robots ?? "") ||
        page.canonical?.length !== 1 || page.canonical[0] !== origin + path) {
      throw new Error(`Missing live indexed baseline for held historical path ${path}`);
    }
  }
  const expected = heldHistoricalPaths.flatMap(path => [
    { path, reason: indexReason }, { path, reason: canonicalReason },
  ]);
  const regressions = parity.seoRegressions ?? [];
  if (!sameSet(regressions.map(row => `${row.path}|${row.reason}`), expected.map(row => `${row.path}|${row.reason}`))) {
    throw new Error("The nine historical SEO holds changed; resolve rights and search intent before release");
  }
  return { liveIndexedHistoricalPaths: heldHistoricalPaths, heldDevelopmentPaths: heldHistoricalPaths,
    seoRegressionCount: regressions.length, historicalRightsCleared: false, releaseAllowed: false };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [manifestPath, livePath, parityPath, reportPath] = process.argv.slice(2);
  if (!manifestPath || !livePath || !parityPath || !reportPath) throw new Error("usage: live98-nine-rights-hold.mjs MANIFEST LIVE PARITY REPORT");
  const report = auditLive98NineHold(
    JSON.parse(readFileSync(manifestPath)), JSON.parse(readFileSync(livePath)), JSON.parse(readFileSync(parityPath)),
  );
  writeFileSync(reportPath, JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify({ liveIndexed: report.liveIndexedHistoricalPaths.length,
    heldInDevelopment: report.heldDevelopmentPaths.length, seoRegressionCount: report.seoRegressionCount,
    historicalRightsCleared: false, releaseAllowed: false }));
}
