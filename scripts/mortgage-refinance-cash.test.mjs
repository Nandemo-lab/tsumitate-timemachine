import test from "node:test";
import assert from "node:assert/strict";
import { calculateMortgageRefinanceCash } from "../lib/mortgage-refinance-cash.ts";

const input = {
  months: 36, openingCashYen: 1_200_000, reserveFloorYen: 1_000_000,
  monthlyConfirmedIncomeYen: 400_000, monthlyLivingExHousingYen: 200_000,
  monthlyContributionYen: 50_000, currentMonthlyPaymentYen: 120_000,
  newMonthlyPaymentYen: 90_000, switchMonth: 3,
  upfrontFeesYen: 300_000, upfrontFeesMonth: 2,
};

test("upfront fee precedes lower payments; later savings do not hide the initial reserve gap", () => {
  const result = calculateMortgageRefinanceCash(input);
  assert.equal(result.keep.rows[0].endingCashYen, 1_230_000);
  assert.equal(result.refinance.rows[1].endingCashYen, 960_000);
  assert.equal(result.refinance.rows[1].upfrontFeesYen, 300_000);
  assert.equal(result.refinance.rows[2].monthlyPaymentYen, 90_000);
  assert.equal(result.refinance.firstBelowReserveMonth, 2);
  assert.equal(result.refinance.additionalOpeningCashForReserveYen, 40_000);
  assert.equal(result.keep.firstBelowReserveMonth, null);
  assert.equal(result.monthlyPaymentDifferenceYen, 30_000);
  assert.equal(result.breakEvenMonth, 12);
  assert.equal(result.totalLoanCashOutDifferenceYen, -720_000);
});

test("no break-even is invented when new monthly payment is higher", () => {
  const result = calculateMortgageRefinanceCash({ ...input, newMonthlyPaymentYen: 130_000 });
  assert.equal(result.breakEvenMonth, null);
  assert.ok(result.totalLoanCashOutDifferenceYen > 0);
});

test("zero fees break even on first lower payment; invalid timing and amounts are rejected", () => {
  const result = calculateMortgageRefinanceCash({ ...input, upfrontFeesYen: 0 });
  assert.equal(result.breakEvenMonth, 3);
  assert.throws(() => calculateMortgageRefinanceCash({ ...input, upfrontFeesMonth: 4 }), RangeError);
  assert.throws(() => calculateMortgageRefinanceCash({ ...input, switchMonth: 37 }), RangeError);
  assert.throws(() => calculateMortgageRefinanceCash({ ...input, newMonthlyPaymentYen: 0.5 }), RangeError);
});

test("fee due now reduces cash before month-one income and is never charged again", () => {
  const result = calculateMortgageRefinanceCash({ ...input, upfrontFeesMonth: 0 });
  assert.equal(result.refinance.initialFeesYen, 300_000);
  assert.equal(result.refinance.firstBelowReserveMonth, 0);
  assert.equal(result.refinance.additionalOpeningCashForReserveYen, 100_000);
  assert.equal(result.refinance.rows[0].endingCashYen, 930_000);
  assert.ok(result.refinance.rows.every(row => row.upfrontFeesYen === 0));
  assert.equal(result.refinance.totalLoanCashOutYen - result.keep.totalLoanCashOutYen, -720_000);
  const shortage = calculateMortgageRefinanceCash({ ...input, openingCashYen: 100_000,
    reserveFloorYen: 0, upfrontFeesMonth: 0 });
  assert.equal(shortage.refinance.firstNegativeMonth, 0);
  assert.equal(shortage.refinance.additionalOpeningCashForReserveYen, 200_000);
  assert.throws(() => calculateMortgageRefinanceCash({ ...input, upfrontFeesMonth: -1 }), RangeError);
});
