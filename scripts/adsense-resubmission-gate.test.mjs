import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { evaluateResubmissionGate } from "./adsense-resubmission-gate.mjs";

const gate = JSON.parse(fs.readFileSync(new URL("../config/adsense-resubmission-gate.json", import.meta.url), "utf8"));
const productionEvidence = JSON.parse(fs.readFileSync(new URL("../config/adsense-production-evidence.json", import.meta.url), "utf8"));
const disabledMonetization = {
  globalEnabled: false,
  offers: [
    { id: "brokerage", status: "disabled", href: null },
    { id: "household", status: "disabled", href: null },
    { id: "planning", status: "disabled", href: null }
  ]
};

test("unpublished candidate stays blocked without calling development work incomplete", () => {
  const result = evaluateResubmissionGate(gate, productionEvidence, { exists: () => true, monetization: disabledMonetization });
  assert.equal(result.decision, "OWNER_REVIEW_BLOCKED");
  assert.equal(result.developmentComplete, true);
  assert.equal(result.productionComplete, false);
  assert.ok(result.pendingProductionChecks.length > 0);
  assert.ok(result.unresolved.some(value => value.includes("rights")));
  assert.equal(result.googleApprovalGuaranteed, false);
  assert.equal(result.resubmissionAuthorized, false);
});

test("verified production evidence only reaches OWNER review, never auto-resubmission", () => {
  const verified = structuredClone(productionEvidence);
  verified.releaseSha = "a".repeat(40);
  verified.observedAt = "2026-12-04T00:00:00.000Z";
  verified.stagedRouteCount = 39;
  for (const key of Object.keys(verified.checks)) verified.checks[key] = true;
  verified.thirdPartySeriesCommercialRightsDecision = "excluded_and_public_scope_verified";
  verified.adsenseConsoleReasonRecheckedAt = "2026-12-04T00:10:00.000Z";
  const result = evaluateResubmissionGate(gate, verified, { exists: () => true, monetization: disabledMonetization });
  assert.equal(result.decision, "OWNER_REVIEW_READY");
  assert.equal(result.googleApprovalGuaranteed, false);
  assert.equal(result.resubmissionAuthorized, false);
});

test("unsafe advertising configuration fails the gate", () => {
  const enabled = structuredClone(disabledMonetization);
  enabled.globalEnabled = true;
  enabled.offers[0].status = "enabled";
  enabled.offers[0].href = "https://example.invalid";
  const result = evaluateResubmissionGate(gate, productionEvidence, { exists: () => true, monetization: enabled });
  assert.ok(result.unsafe.length >= 2);
});
