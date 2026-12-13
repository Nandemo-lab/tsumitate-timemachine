import test from 'node:test';
import assert from 'node:assert/strict';
import { shouldRunMobile } from './mobile-gate-scope.mjs';

// Exact file lists from PR #317–#326 at the time of scope review. A content,
// calculation, or UI change must keep the complete browser gate.
const changes = new Map([
  [317, ['.github/workflows/public-health.yml', 'scripts/check-public-health.mjs', 'scripts/check-public-health.test.mjs']],
  [318, ['scripts/full-release-http-audit.mjs', 'scripts/full-release-http-audit.test.mjs']],
  [319, ['app/tools/plan/page.tsx']],
  [320, ['.github/workflows/full-emitted-rights-audit.yml', 'components/articles/ArticleBlocks.tsx', 'lib/currency-format.ts', 'lib/simulation.ts', 'scripts/rights-safe-product-routes.test.mjs', 'scripts/rights-safe-source-boundary.mjs', 'scripts/rights-safe-source-boundary.test.mjs']],
  [321, ['app/tools/withdrawal-cash-bucket/WithdrawalCashBucketClient.tsx', 'lib/withdrawal-cash-bucket.ts', 'scripts/withdrawal-cash-bucket.test.mjs']],
  [322, ['lib/housing-purchase-cash.ts', 'lib/rent-buy-education-cash.ts', 'scripts/housing-purchase-cash.test.mjs', 'scripts/rent-buy-education-cash.test.mjs']],
  [323, ['app/articles/[slug]/page.tsx']],
  [324, ['app/tools/compare-plans/PlanComparisonClient.tsx', 'scripts/planning-browser-smoke.mjs']],
  [325, ['.github/workflows/fixed98-rsc-variants-readonly.yml', 'docs/operations/phase-v-fixed98-rsc-variants-2026-12-14.md', 'scripts/audit-fixed98-rsc-variants.mjs', 'scripts/audit-fixed98-rsc-variants.test.mjs']],
  [326, ['.github/workflows/tsumitate-137-candidate-preflight.yml', 'docs/operations/live98-nine-historical-rights-2026-12-14.md', 'scripts/live98-nine-rights-hold.mjs', 'scripts/live98-nine-rights-hold.test.mjs']],
]);

test('only four observed audit-only PRs omit the browser job', () => {
  for (const [number, paths] of changes) {
    assert.equal(shouldRunMobile(paths), [319, 320, 321, 322, 323, 324].includes(number), `PR #${number}`);
  }
});

test('unknown paths, classifier edits and unavailable file lists run the full gate', () => {
  for (const paths of [undefined, [], ['app/new/page.tsx'],
    ['.github/workflows/mobile-visual-gate.yml'], ['.github/scripts/mobile-gate-scope.mjs'],
    [...changes.get(317), 'lib/simulation.ts'], ['docs/operations/new-audit.md']]) {
    assert.equal(shouldRunMobile(paths), true);
  }
});
