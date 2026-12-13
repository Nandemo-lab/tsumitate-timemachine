import test from "node:test";
import assert from "node:assert/strict";
import { calculateMoveOverlapCash } from "../lib/move-overlap-cash.ts";

const input = {
  months: 6, openingCashYen: 1_000_000, reserveFloorYen: 500_000,
  monthlyConfirmedIncomeYen: 400_000, monthlyLivingExHousingYen: 200_000,
  monthlyContributionYen: 100_000, oldRentYen: 120_000, oldRentLastMonth: 3,
  newHousingYen: 150_000, newHousingFirstMonth: 2, moveMonth: 3,
  movingCostYen: 200_000, upfrontCostYen: 300_000, upfrontCostMonth: 2,
  confirmedDepositRefundYen: 120_000, depositRefundMonth: 4,
  pauseContributionFromMonth: 2, pauseContributionThroughMonth: 3,
};

test("old rent, new housing, one-time move fees and confirmed refund appear only in their months", () => {
  const result = calculateMoveOverlapCash(input);
  assert.deepEqual(result.continuePlan.rows.map(row => row.endingCashYen),
    [980_000, 510_000, 140_000, 210_000, 160_000, 110_000]);
  assert.deepEqual(result.continuePlan.rows.map(row => [row.oldRentYen, row.newHousingYen]),
    [[120_000, 0], [120_000, 150_000], [120_000, 150_000], [0, 150_000], [0, 150_000], [0, 150_000]]);
  assert.equal(result.continuePlan.rows[1].upfrontCostYen, 300_000);
  assert.equal(result.continuePlan.rows[2].movingCostYen, 200_000);
  assert.equal(result.continuePlan.rows[3].depositRefundYen, 120_000);
  assert.equal(result.continuePlan.rows[2].depositRefundYen, 0);
  assert.equal(result.overlapMonths, 2);
  assert.equal(result.extraOldRentDuringOverlapYen, 240_000);
});

test("pause preserves cash once, without counting foregone investments as an extra receipt", () => {
  const result = calculateMoveOverlapCash(input);
  assert.deepEqual(result.pausePlan.rows.map(row => row.endingCashYen),
    [980_000, 610_000, 340_000, 410_000, 360_000, 310_000]);
  assert.deepEqual(result.pausePlan.rows.map(row => row.contributionYen),
    [100_000, 0, 0, 100_000, 100_000, 100_000]);
  assert.equal(result.preservedCashAtEndYen, 200_000);
  assert.equal(result.continuePlan.contributedPrincipalYen - result.pausePlan.contributedPrincipalYen, 200_000);
  assert.equal(result.continuePlan.additionalOpeningCashForReserveYen, 390_000);
  assert.equal(result.pausePlan.additionalOpeningCashForReserveYen, 190_000);
});

test("a later deposit refund cannot erase an earlier cash gap", () => {
  const result = calculateMoveOverlapCash({ ...input, movingCostYen: 400_000 });
  assert.equal(result.continuePlan.firstNegativeMonth, 3);
  assert.equal(result.continuePlan.rows[2].endingCashYen, -60_000);
  assert.equal(result.continuePlan.rows[3].depositRefundYen, 120_000);
  assert.equal(result.continuePlan.additionalOpeningCashForReserveYen, 590_000);
});

test("upfront costs paid before the first mortgage cannot be postponed by the projection", () => {
  const result = calculateMoveOverlapCash({ ...input, upfrontCostMonth: 1 });
  assert.equal(result.continuePlan.rows[0].upfrontCostYen, 300_000);
  assert.equal(result.continuePlan.rows[1].upfrontCostYen, 0);
  assert.equal(result.continuePlan.rows[0].endingCashYen, 680_000);
  assert.equal(result.continuePlan.rows[1].endingCashYen, 510_000);
  assert.throws(() => calculateMoveOverlapCash({ ...input, upfrontCostMonth: 0 }), RangeError);
});

test("unconfirmed or premature refunds and invalid months are rejected or kept at zero", () => {
  const zero = calculateMoveOverlapCash({ ...input, confirmedDepositRefundYen: 0 });
  assert.ok(zero.continuePlan.rows.every(row => row.depositRefundYen === 0));
  assert.throws(() => calculateMoveOverlapCash({ ...input, depositRefundMonth: 3 }), RangeError);
  assert.throws(() => calculateMoveOverlapCash({ ...input, pauseContributionThroughMonth: 1 }), RangeError);
  assert.throws(() => calculateMoveOverlapCash({ ...input, oldRentLastMonth: 7 }), RangeError);
  assert.throws(() => calculateMoveOverlapCash({ ...input, monthlyContributionYen: 0.5 }), RangeError);
});
