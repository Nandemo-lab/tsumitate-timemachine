import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { rightsSafeRoutes } from "./rights-safe-routes.mjs";

const output = process.argv[2] || "independent39-rsc-evidence.json";
const maxStaticAssetBytes = 25 * 1024 * 1024; // Workers Free individual static-asset cap.
const historicalPattern = /adsbygoogle|monthlyPrices|monthlyReturns|verified\/|2018-01.*2018-02|orukan|nasdaq100|fang\+|vti/i;
const seen = new Set();
const rows = [];
const blockers = [];
for (const route of rightsSafeRoutes) {
  if (seen.has(route)) blockers.push(`duplicate route: ${route}`);
  seen.add(route);
  const path = join(".next", "server", "app", "tools", `${route}.rsc`);
  try {
    const bytes = await readFile(path);
    const body = bytes.toString("utf8");
    const historical = historicalPattern.test(body);
    const tooLarge = bytes.length > maxStaticAssetBytes;
    const row = {
      route: `/tools/${route}/`,
      relativeBuildPath: path.replaceAll("\\", "/"),
      bytes: bytes.length,
      sha256: createHash("sha256").update(bytes).digest("hex"),
      sourceOriginMentions: (body.match(/https:\/\/tsumitate-timemachine\.com/g) || []).length,
      noindexMentions: (body.match(/noindex/gi) || []).length,
      historicalMarker: historical,
      overFreeStaticAssetLimit: tooLarge,
    };
    rows.push(row);
    if (!bytes.length || historical || tooLarge) blockers.push(`invalid RSC emitted for ${route}`);
  } catch (error) {
    blockers.push(`missing or unreadable RSC for ${route}: ${error.code || "unknown"}`);
  }
}
if (rows.length !== 39) blockers.push(`expected 39 RSC files, found ${rows.length}`);
const report = {
  purpose: "read-only-inventory-not-a-release-approval",
  sourceMode: "RIGHTS_SAFE_CANDIDATE=1 isolated Next build",
  routeCount: rightsSafeRoutes.length,
  rscCount: rows.length,
  rscTotalBytes: rows.reduce((sum, row) => sum + row.bytes, 0),
  rows,
  blockers,
  releaseAllowed: false,
  navigationAndMimeVerified: false,
  productionChanged: false,
};
await writeFile(output, JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify({ ...report, rows: `${rows.length} digest-only entries in ${output}` }));
if (blockers.length) process.exitCode = 1;
