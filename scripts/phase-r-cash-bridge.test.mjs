import test from "node:test";
import assert from "node:assert/strict";
import { calculateMortgageResetCash } from "../lib/mortgage-reset-cash.ts";
import { calculatePensionStartCash } from "../lib/pension-start-cash.ts";

const mortgage = { balanceYen: 12_000_000, remainingMonths: 120, currentRateBps: 0, resetRateBps: 0,
  resetAfterMonths: 7, horizonMonths: 12, openingCashYen: 1_000_000, reserveFloorYen: 500_000,
  monthlyIncomeYen: 200_000, monthlyNonLoanBillsYen: 50_000, monthlyContributionYen: 50_000 };

test("zero interest amortizes principal once; rate reset at same rate changes nothing", () => {
  const r = calculateMortgageResetCash(mortgage);
  assert.equal(r.unchanged.initialPaymentYen, 100_000);
  assert.equal(r.unchanged.endingBalanceYen, 10_800_000);
  assert.equal(r.unchanged.endingCashYen, 1_000_000);
  assert.equal(r.reset.endingCashYen, r.unchanged.endingCashYen);
  assert.equal(r.additionalLoanPaidYen, 0);
});
test("reset is based on reduced balance and remaining term; cash tracks the actual payments", () => {
  const r = calculateMortgageResetCash({ ...mortgage, resetRateBps: 400, monthlyNonLoanBillsYen: 100_000 });
  assert.ok(r.reset.paymentAtResetYen > r.unchanged.initialPaymentYen);
  assert.equal(r.reset.rows[5].cashYen, r.unchanged.rows[5].cashYen);
  assert.ok(r.reset.rows[6].cashYen < r.unchanged.rows[6].cashYen);
  assert.equal(r.endingCashDifferenceYen, -r.additionalLoanPaidYen);
  assert.equal(r.reset.additionalOpeningCashToProtectFloorYen,
    Math.max(0, mortgage.reserveFloorYen - r.reset.minimumCashYen));
});
test("mortgage rejects invalid rate and a comparison extending past repayment", () => {
  assert.throws(() => calculateMortgageResetCash({ ...mortgage, currentRateBps: NaN }), RangeError);
  assert.throws(() => calculateMortgageResetCash({ ...mortgage, remainingMonths: 6 }), RangeError);
  assert.throws(() => calculateMortgageResetCash({ ...mortgage, resetAfterMonths: 13 }), RangeError);
});

const pension = { months: 6, firstDepositMonth: 3, delayMonths: 2, openingCashYen: 200_000, reserveFloorYen: 100_000,
  beforeDepositIncomeYen: 0, afterDepositIncomeYen: 100_000, monthlyBillsYen: 100_000,
  oneTimeBillYen: 50_000, oneTimeBillMonth: 2 };
test("first actual deposit starts income only in its entered month, one-time bill is paid once", () => {
  const r = calculatePensionStartCash(pension);
  assert.deepEqual(r.planned.rows.map(row => row.cashYen), [100_000, -50_000, -50_000, -50_000, -50_000, -50_000]);
  assert.equal(r.planned.additionalOpeningCashToProtectFloorYen, 150_000);
  assert.equal(r.planned.firstNegativeMonth, 2);
  assert.equal(r.delayedFirstDepositMonth, 5);
  assert.equal(r.delayed.additionalOpeningCashToProtectFloorYen, 350_000);
  assert.equal(r.addedCashNeededForDelayYen, 200_000);
});
test("deposit after the horizon remains pre-deposit income throughout, no future money counted", () => {
  const r = calculatePensionStartCash({ ...pension, months: 3, firstDepositMonth: 3, delayMonths: 5 });
  assert.equal(r.delayedFirstDepositMonth, 8);
  assert.deepEqual(r.delayed.rows.map(row => row.incomeYen), [0, 0, 0]);
});
test("pension bridge rejects unknown or impossible inputs", () => {
  assert.throws(() => calculatePensionStartCash({ ...pension, firstDepositMonth: 7 }), RangeError);
  assert.throws(() => calculatePensionStartCash({ ...pension, monthlyBillsYen: -1 }), RangeError);
  assert.throws(() => calculatePensionStartCash({ ...pension, oneTimeBillMonth: 0 }), RangeError);
});
