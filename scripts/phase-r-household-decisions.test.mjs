import test from "node:test";
import assert from "node:assert/strict";
import { calculateEmergencyFundRebuild } from "../lib/emergency-fund-rebuild.ts";
import { calculateChildcareReturnBudget } from "../lib/childcare-return-budget.ts";
import { calculateMortgagePrepayLiquidity } from "../lib/mortgage-prepay-liquidity.ts";

test("emergency expense is charged once; paused principal stays in cash, never counted twice", () => {
  const r = calculateEmergencyFundRebuild({ openingCashYen: 500_000, shockYen: 300_000,
    reserveTargetYen: 400_000, monthlyIncomeYen: 200_000, monthlyBillsYen: 150_000,
    plannedContributionYen: 50_000, reducedContributionYen: 0, months: 6 });
  assert.equal(r.afterShockCashYen, 200_000);
  assert.equal(r.continuePlan.recoveredMonth, null);
  assert.equal(r.reducePlan.recoveredMonth, 4);
  assert.deepEqual(r.resumePlan.rows.map(row => row.contributionYen), [0, 0, 0, 0, 50_000, 50_000]);
  assert.equal(r.resumePlan.endingCashYen, 400_000);
  assert.equal(r.resumePlan.contributedPrincipalYen, 100_000);
  assert.equal(r.resumePlan.reducedMonths, 4);
  assert.equal(r.cashPreservedYen, 300_000);
  assert.equal(r.contributedPrincipalDifferenceYen, 300_000);
});
test("adaptive plan reduces again if regular contributions lower cash below reserve", () => {
  const r = calculateEmergencyFundRebuild({ openingCashYen: 300_000, shockYen: 100_000,
    reserveTargetYen: 200_000, monthlyIncomeYen: 130_000, monthlyBillsYen: 100_000,
    plannedContributionYen: 50_000, reducedContributionYen: 0, months: 4 });
  assert.deepEqual(r.resumePlan.rows.map(row => row.contributionYen), [50_000, 0, 50_000, 0]);
  assert.deepEqual(r.resumePlan.rows.map(row => row.cashYen), [180_000, 210_000, 190_000, 220_000]);
  assert.equal(r.resumePlan.recoveredMonth, 0);
  assert.equal(r.resumePlan.minimumCashYen, 180_000);
});
test("emergency gap is visible immediately even if later monthly cash improves", () => {
  const r = calculateEmergencyFundRebuild({ openingCashYen: 100_000, shockYen: 200_000,
    reserveTargetYen: 0, monthlyIncomeYen: 200_000, monthlyBillsYen: 0,
    plannedContributionYen: 0, reducedContributionYen: 0, months: 1 });
  assert.equal(r.reducePlan.firstNegativeMonth, 0);
  assert.equal(r.reducePlan.additionalOpeningCashToAvoidNegativeYen, 100_000);
  assert.throws(() => calculateEmergencyFundRebuild({ openingCashYen: 0, shockYen: 0, reserveTargetYen: 0,
    monthlyIncomeYen: 0, monthlyBillsYen: 0, plannedContributionYen: 0, reducedContributionYen: 1, months: 1 }), RangeError);
});

const childcare = { months: 4, returnMonth: 2, openingCashYen: 200_000, reserveFloorYen: 100_000,
  otherHouseholdIncomeYen: 100_000, beforeReturnIncomeYen: 0,
  fullWorkIncomeYen: 200_000, shortWorkIncomeYen: 150_000,
  fullCareCostYen: 80_000, shortCareCostYen: 50_000,
  fullCommuteCostYen: 20_000, shortCommuteCostYen: 10_000,
  monthlyOtherBillsYen: 100_000, monthlyContributionYen: 10_000, returnUpfrontYen: 50_000 };
test("childcare costs and commute are charged only from the return month", () => {
  const r = calculateChildcareReturnBudget(childcare);
  assert.equal(r.full.rows[0].cashYen, 190_000);
  assert.equal(r.short.rows[0].cashYen, 190_000);
  assert.equal(r.full.rows[1].expenseYen, 260_000);
  assert.equal(r.short.rows[1].expenseYen, 220_000);
  assert.equal(r.monthlySpendableDifferenceYen, 10_000);
  assert.equal(r.endingCashDifferenceYen, 30_000);
});
test("a childcare work pattern may preserve cash better despite a lower salary", () => {
  const r = calculateChildcareReturnBudget({ ...childcare, fullCareCostYen: 150_000 });
  assert.ok(r.monthlySpendableDifferenceYen < 0);
  assert.ok(r.full.endingCashYen < r.short.endingCashYen);
  assert.throws(() => calculateChildcareReturnBudget({ ...childcare, returnMonth: 0 }), RangeError);
});

const mortgage = { balanceYen: 12_000_000, remainingMonths: 120, annualRateBps: 0,
  prepaymentYen: 1_200_000, prepaymentFeeYen: 0, openingCashYen: 2_000_000,
  reserveFloorYen: 1_000_000, monthlyIncomeYen: 200_000,
  monthlyOtherBillsYen: 50_000, monthlyContributionYen: 0, horizonMonths: 12 };
test("prepayment reduces principal and monthly payment without creating external income", () => {
  const r = calculateMortgagePrepayLiquidity(mortgage);
  assert.equal(r.keepCash.paymentYen, 100_000);
  assert.equal(r.prepay.paymentYen, 90_000);
  assert.equal(r.paymentReductionYen, 10_000);
  assert.equal(r.interestSavedDuringHorizonYen, 0);
  assert.equal(r.keepCash.endingCashYen, 2_600_000);
  assert.equal(r.prepay.endingCashYen, 1_520_000);
  assert.equal(r.cashDifferenceYen, -1_080_000);
  assert.equal(r.prepay.firstBelowFloorMonth, 0);
});
test("interest savings and liquidity gap are separate; invalid funding is rejected", () => {
  const r = calculateMortgagePrepayLiquidity({ ...mortgage, annualRateBps: 300, prepaymentFeeYen: 20_000 });
  assert.ok(r.interestSavedDuringHorizonYen > 0);
  assert.equal(r.prepay.additionalOpeningCashToProtectFloorYen,
    Math.max(0, mortgage.reserveFloorYen - r.prepay.minimumCashYen));
  assert.throws(() => calculateMortgagePrepayLiquidity({ ...mortgage, prepaymentYen: 3_000_000 }), RangeError);
  assert.throws(() => calculateMortgagePrepayLiquidity({ ...mortgage, annualRateBps: -1 }), RangeError);
});
