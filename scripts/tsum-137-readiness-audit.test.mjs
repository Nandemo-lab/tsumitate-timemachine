import test from "node:test";
import assert from "node:assert/strict";
import { assess137Manifest, historicalHoldPaths } from "./tsum-137-readiness-audit.mjs";

const sha = "a".repeat(40);
const manifest = () => ({
  schemaVersion: 1, origin: "https://tsumitate-timemachine.com",
  existingVercelSourceSha: sha, isolatedCandidateSha: "b".repeat(40),
  existingPaths: ["/", ...Array.from({ length: 97 }, (_, i) => `/old/${i}`)],
  newPaths: Array.from({ length: 39 }, (_, i) => `/tools/${i}/`),
  blocked: true,
});
const baseline = { origin: "https://tsumitate-timemachine.com", sourceSha: sha, verifiedDate: "2026-12-07" };

test("historical hold inventory remains explicit even when no routes are published", () => {
  assert.equal(historicalHoldPaths.length, 10);
  assert.deepEqual(historicalHoldPaths.slice(-6), [2019, 2020, 2021, 2022, 2023, 2024].map((year) => `/from/${year}`));
  const known = manifest();
  known.existingPaths.splice(1, 9, ...historicalHoldPaths.slice(1));
  const result = assess137Manifest(known, baseline);
  assert.equal(result.releaseAllowed, false);
  assert.equal(result.historicalHoldPaths.length, 10);
});

test("98+39 manifest cannot claim release readiness without independent evidence", () => {
  const result = assess137Manifest(manifest(), baseline);
  assert.equal(result.manifestValid, true);
  assert.deepEqual(result.counts, { existing: 98, added: 39, total: 137, overlap: 0 });
  assert.equal(result.releaseAllowed, false);
  assert.ok(result.blockers.some((item) => item.includes("MX/TXT")));
  assert.ok(result.blockers.some((item) => item.includes("Full zone")));
  assert.ok(result.blockers.some((item) => item.includes("第三者9系列")));
});

test("normalizes duplicate paths and detects a removed block", () => {
  const unsafe = manifest();
  unsafe.newPaths[0] = "/old/0/";
  unsafe.blocked = false;
  const result = assess137Manifest(unsafe, baseline);
  assert.equal(result.manifestValid, false);
  assert.equal(result.counts.overlap, 1);
  assert.equal(result.manifestBlocked, false);
});

test("stale production source evidence remains a blocker", () => {
  const result = assess137Manifest(manifest(), { ...baseline, sourceSha: "c".repeat(40) });
  assert.ok(result.blockers.some((item) => item.includes("Source SHA")));
});
