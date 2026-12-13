import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const fixed = JSON.parse(readFileSync("docs/operations/tsumitate-137-migration-manifest.json"));
const nine = new Set([...Array.from({ length: 6 }, (_, index) => `/from/${2019 + index}`),
  "/orukan/monthly/30000", "/ranking", "/ranking/high-return"]);
const lines = readFileSync("docs/operations/live98-remaining89-rights-ledger-2026-12-14.csv", "utf8").trim().split(/\r?\n/);
const rows = lines.slice(1).map(line => line.split(","));

test("rights review inventory covers every other existing URL without claiming permission", () => {
  assert.equal(lines[0], "path,route_family,pinned_main_e356_source_signal,live_content_observation,rights_release_status");
  assert.equal(fixed.blocked, true);
  assert.equal(fixed.releaseAllowed, false);
  assert.equal(rows.length, 89);
  assert.equal(new Set(rows.map(row => row[0])).size, 89);
  assert.deepEqual(new Set(rows.map(row => row[0])), new Set(fixed.existingPaths.filter(path => !nine.has(path))));
  assert.equal(rows.filter(row => row[3].startsWith("web-open")).length, 5);
  for (const row of rows) {
    assert.equal(row.length, 5);
    assert.equal(row[4], "permission not confirmed; route review required");
  }
});
