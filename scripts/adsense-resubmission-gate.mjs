import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = process.cwd();
const defaultGatePath = path.join(root, "config/adsense-resubmission-gate.json");
const defaultEvidencePath = path.join(root, "config/adsense-production-evidence.json");

function isIsoDate(value) {
  return typeof value === "string" && !Number.isNaN(Date.parse(value));
}

export function evaluateResubmissionGate(gate, evidence, options = {}) {
  const exists = options.exists ?? (file => fs.existsSync(path.join(root, file)));
  const monetization = options.monetization ?? JSON.parse(fs.readFileSync(path.join(root, "config/monetization.json"), "utf8"));
  const unsafe = [];

  if (gate.purpose !== "owner-review-gate-not-google-approval-prediction") unsafe.push("gate purpose must not predict Google approval");
  if (!Array.isArray(gate.criteria) || gate.criteria.length !== 5) unsafe.push("exactly five internal criteria are required");
  for (const source of gate.officialPolicyReferences ?? []) {
    if (source.classification !== "official_policy") unsafe.push(`${source.id}: official source classification missing`);
    try {
      if (new URL(source.url).hostname !== "support.google.com") unsafe.push(`${source.id}: non-official policy host`);
    } catch {
      unsafe.push(`${source.id}: invalid policy URL`);
    }
  }

  const missingDevelopmentEvidence = [];
  const pendingProductionChecks = [];
  for (const criterion of gate.criteria ?? []) {
    if (criterion.classification !== "internal_quality_gate") unsafe.push(`${criterion.id}: must be labelled internal_quality_gate`);
    for (const file of criterion.evidenceFiles ?? []) if (!exists(file)) missingDevelopmentEvidence.push(`${criterion.id}:${file}`);
    for (const check of criterion.productionChecks ?? []) if (evidence.checks?.[check] !== true) pendingProductionChecks.push(`${criterion.id}:${check}`);
  }

  const evidenceStarted = evidence.releaseSha !== null || evidence.observedAt !== null || evidence.stagedRouteCount > 0 ||
    Object.values(evidence.checks ?? {}).some(Boolean);
  if (evidenceStarted) {
    if (!/^[0-9a-f]{40}$/.test(evidence.releaseSha ?? "")) unsafe.push("production evidence requires a full release SHA");
    if (!isIsoDate(evidence.observedAt)) unsafe.push("production evidence requires an ISO observation time");
    if (evidence.stagedRouteCount < gate.minimumStagedRoutes) unsafe.push(`production evidence must cover at least ${gate.minimumStagedRoutes} staged routes`);
  }

  const rightsDecisions = new Set(["unverified", "excluded_and_public_scope_verified", "licensed_or_permission_confirmed"]);
  if (!rightsDecisions.has(evidence.thirdPartySeriesCommercialRightsDecision)) unsafe.push("unknown third-party rights decision");
  const unresolved = [];
  if (evidence.thirdPartySeriesCommercialRightsDecision === "unverified") unresolved.push("third-party historical series commercial rights are unverified");
  if (!isIsoDate(evidence.adsenseConsoleReasonRecheckedAt)) unresolved.push("current AdSense console rejection reason is not rechecked after publication");

  if (monetization.globalEnabled !== false) unsafe.push("monetization must remain globally disabled before OWNER approval");
  for (const offer of monetization.offers ?? []) {
    if (offer.status !== "disabled" || offer.href !== null) unsafe.push(`${offer.id}: unapproved offer must stay disabled with no URL`);
  }
  if (evidence.resubmissionPerformed !== false) unsafe.push("this gate must not record an AdSense resubmission");

  const developmentComplete = missingDevelopmentEvidence.length === 0;
  const productionComplete = pendingProductionChecks.length === 0 && evidenceStarted;
  const ownerReviewReady = unsafe.length === 0 && developmentComplete && productionComplete && unresolved.length === 0;
  return {
    decision: ownerReviewReady ? "OWNER_REVIEW_READY" : "OWNER_REVIEW_BLOCKED",
    googleApprovalGuaranteed: false,
    resubmissionAuthorized: false,
    developmentComplete,
    productionComplete,
    missingDevelopmentEvidence,
    pendingProductionChecks,
    unresolved,
    unsafe,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const gate = JSON.parse(fs.readFileSync(process.argv[2] ?? defaultGatePath, "utf8"));
  const evidence = JSON.parse(fs.readFileSync(process.argv[3] ?? defaultEvidencePath, "utf8"));
  const result = evaluateResubmissionGate(gate, evidence);
  console.log(JSON.stringify(result, null, 2));
  if (result.unsafe.length || result.missingDevelopmentEvidence.length) process.exit(1);
}
