import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { auditFixed98Rsc } from "./audit-fixed98-rsc-variants.mjs";

const sha256 = text => createHash("sha256").update(text).digest("hex");
const pages = Array.from({ length: 98 }, (_, i) => ({
  path: i ? `/from/${i}` : "/", rsc: { status: 200, bytes: 7, sha256: sha256("payload") },
}));
const ledger = { origin: "https://tsumitate-timemachine.com", capturedUtc: "2026-12-13T19:16:29.702Z", pages };
const response = (body, status = 200, headers = { "content-type": "text/x-component" }) =>
  new Response(body, { status, headers });

test("safe local _rsc redirect remains a measured bare-path mismatch", async () => {
  const live = async () => response("payload");
  const local = async url => url.includes("?_rsc=") ? response("payload") :
    response(null, 307, { location: `${new URL(url).pathname}?_rsc=hash` });
  const report = await auditFixed98Rsc(ledger, live, local);
  assert.equal(report.summary.checkedPaths, 98);
  assert.equal(report.summary.liveMatchesSaved, 98);
  assert.equal(report.summary.localBare307, 98);
  assert.equal(report.summary.localNormalizedRscMatchesSaved, 98);
  assert.equal(report.summary.failedPaths, 98);
  assert.equal(report.summary.fullRollbackEquivalenceProven, false);
});

test("rejects a cross-origin redirect and detects a changed live RSC body", async () => {
  const live = async url => response(url.endsWith("/from/1") ? "changed" : "payload");
  const local = async url => url.endsWith("/from/2") ? response(null, 307,
    { location: "https://example.com/from/2?_rsc=hash" }) : response("payload");
  const report = await auditFixed98Rsc(ledger, live, local);
  assert.equal(report.summary.liveMatchesSaved, 97);
  assert.equal(report.summary.failedPaths, 2);
  assert.match(report.pages[2].failures.join(" "), /same path/);
  assert.equal(report.summary.fullRollbackEquivalenceProven, false);
});

test("even identical RSC responses cannot independently prove a rollback", async () => {
  const same = async () => response("payload");
  const report = await auditFixed98Rsc(ledger, same, same);
  assert.equal(report.summary.failedPaths, 0);
  assert.equal(report.summary.fullRollbackEquivalenceProven, false);
});
