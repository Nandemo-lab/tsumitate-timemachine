import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { heldHistoricalPaths, auditLive98NineHold } from "./live98-nine-rights-hold.mjs";
import { compareFixedSeoParity } from "./fixed-public-seo-parity.mjs";

const manifest = JSON.parse(readFileSync("docs/operations/tsumitate-137-migration-manifest.json"));
const live = JSON.parse(readFileSync("docs/operations/phase-r-live-98-readonly-2026-12-08.json"));
const held = new Set(heldHistoricalPaths);
const inventory = { releaseAllowed: false, counts: { existing: 98, proposed: 39 },
  existingRoutes: live.pages.map(page => ({ path: page.path, htmlExists: true, rscExists: true,
    robots: held.has(page.path) ? "noindex, follow" : page.robots,
    canonical: held.has(page.path) ? null : page.canonical[0] })),
  proposedRoutes: manifest.newPaths.map(path => ({ path, robots: "noindex, nofollow",
    canonical: manifest.origin + path })),
};

test("exact nine indexed historical URLs are held in the development candidate", () => {
  const report = auditLive98NineHold(manifest, live, compareFixedSeoParity(inventory, live));
  assert.equal(report.liveIndexedHistoricalPaths.length, 9);
  assert.equal(report.seoRegressionCount, 18);
  assert.equal(report.releaseAllowed, false);
});

test("indexing one without a rights decision cannot make the blocker disappear", () => {
  const changed = structuredClone(inventory);
  changed.existingRoutes.find(page => page.path === "/ranking").robots = "index, follow";
  changed.existingRoutes.find(page => page.path === "/ranking").canonical = manifest.origin + "/ranking";
  assert.throws(() => auditLive98NineHold(manifest, live, compareFixedSeoParity(changed, live)), /holds changed/);
});

test("an extra SEO regression or missing live baseline fails closed", () => {
  const extra = structuredClone(inventory);
  extra.existingRoutes.find(page => page.path === "/about").robots = "noindex, follow";
  assert.throws(() => auditLive98NineHold(manifest, live, compareFixedSeoParity(extra, live)), /holds changed/);
  const missing = structuredClone(live);
  missing.pages.find(page => page.path === "/from/2019").canonical = [];
  assert.throws(() => auditLive98NineHold(manifest, missing, compareFixedSeoParity(inventory, live)), /Missing live indexed baseline/);
});
