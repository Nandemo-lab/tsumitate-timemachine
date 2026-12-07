import test from "node:test";
import assert from "node:assert/strict";
import { approvalMarkdown, createApprovalEvidence, sitemapPaths } from "./write-release-approval.mjs";

const sitemap = (...paths) => `<urlset>${paths.map(path => `<url><loc>https://tsumitate-timemachine.com${path}</loc></url>`).join("")}</urlset>`;
const manifest = {
  purpose: "unpublished-independent-calculator-release-candidate",
  requiresOwnerApproval: true,
  noHistoricalSeries: true,
  origin: "https://tsumitate-plan.nandemomail24.workers.dev",
  routes: ["/tools/plan/", "/tools/withdrawal/"],
};
const baseline = {
  schemaVersion: 1,
  verifiedDate: "2026-12-04",
  origin: "https://tsumitate-timemachine.com",
  alias: "tsumitate-timemachine.com",
  deploymentId: "dpl_current123",
  deploymentState: "READY",
  deploymentTarget: "production",
  deploymentSource: "cli",
  sourceSha: null,
  sourceShaStatus: "UNAVAILABLE_FOR_CLI_DEPLOYMENT",
};

test("normalizes and validates live sitemap paths", () => {
  assert.deepEqual(sitemapPaths(sitemap("/", "/about")), ["/", "/about/"]);
  assert.throws(() => sitemapPaths("<loc>https://example.com/</loc>"), /unexpected live sitemap URL/);
});

test("creates an approval-only staged release packet", () => {
  const evidence = createApprovalEvidence(manifest, sitemap("/", "/tools/plan/"), "a".repeat(40), baseline);
  assert.equal(evidence.production.urlCount, 2);
  assert.deepEqual(evidence.candidate.newPaths, ["/tools/withdrawal/"]);
  assert.equal(evidence.publicationPerformed, false);
  assert.equal(evidence.candidate.noHistoricalSeries, true);
  assert.equal(evidence.production.deploymentId, "dpl_current123");
  assert.equal(evidence.production.sourceSha, null);
  assert.match(approvalMarkdown(evidence), /本番公開・DNS変更・広告掲載・インデックス申請: 未実施/);
});

test("does not allow a CLI deployment SHA to be inferred", () => {
  assert.throws(() => createApprovalEvidence(manifest, sitemap("/"), "a".repeat(40), {
    ...baseline,
    sourceSha: "b".repeat(40),
  }), /must not be inferred/);
});

test("records the verified Git SHA in the owner review packet", () => {
  const sha = "1".repeat(40);
  const evidence = createApprovalEvidence(manifest, sitemap("/"), "a".repeat(40), {
    ...baseline, deploymentSource: "git", sourceSha: sha, sourceShaStatus: "VERIFIED_GIT_SOURCE",
  });
  assert.equal(evidence.production.sourceSha, sha);
  assert.match(approvalMarkdown(evidence), new RegExp(`source SHA ${sha}`));
  assert.throws(() => createApprovalEvidence(manifest, sitemap("/"), "a".repeat(40), {
    ...baseline, deploymentSource: "git", sourceSha: null,
  }), /verified full source SHA/);
});

test("rejects candidates without the rights-safe approval contract", () => {
  assert.throws(() => createApprovalEvidence({ ...manifest, noHistoricalSeries: false }, sitemap("/"), "a".repeat(40)), /unexpected independent candidate manifest/);
  assert.throws(() => createApprovalEvidence({ ...manifest, origin: "https://plan.tsumitate-timemachine.com" }, sitemap("/"), "a".repeat(40)), /without DNS changes/);
});
