import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateMortgageResetCash } from '../lib/mortgage-reset-cash.ts';

const input = {
  balanceYen: 1_200_000, remainingMonths: 12, currentRateBps: 0, resetRateBps: 0,
  resetAfterMonths: 2, horizonMonths: 6, openingCashYen: 1_000_000,
  reserveFloorYen: 500_000, monthlyIncomeYen: 200_000,
  monthlyNonLoanBillsYen: 100_000, monthlyContributionYen: 0,
};

test('a later receipt never finances the earlier home bill, even in the same month', () => {
  const result = calculateMortgageResetCash({ ...input,
    oneTimeHomeBillYen: 600_000, oneTimeHomeBillMonth: 2,
    laterReceiptYen: 400_000, laterReceiptMonth: 2 });
  assert.deepEqual(result.unchanged.rows.map(row => row.cashYen),
    [1_000_000, 800_000, 800_000, 800_000, 800_000, 800_000]);
  assert.equal(result.unchanged.rows[1].cashBeforeReceiptYen, 400_000);
  assert.equal(result.unchanged.minimumCashYen, 400_000);
  assert.equal(result.unchanged.firstBelowFloorMonth, 2);
  assert.equal(result.unchanged.additionalOpeningCashToProtectFloorYen, 100_000);
  assert.equal(result.unchanged.endingBalanceYen, 600_000);
});

test('an incoming amount after the horizon stays unavailable and loan comparison remains isolated', () => {
  const result = calculateMortgageResetCash({ ...input, resetRateBps: 400,
    oneTimeHomeBillYen: 600_000, oneTimeHomeBillMonth: 2,
    laterReceiptYen: 400_000, laterReceiptMonth: 8 });
  assert.equal(result.unchanged.rows[1].cashYen, 400_000);
  assert.ok(result.unchanged.rows.every(row => row.receiptYen === 0));
  assert.equal(result.endingCashDifferenceYen, -result.additionalLoanPaidYen);
  assert.ok(result.reset.paymentAtResetYen > result.unchanged.initialPaymentYen);
  assert.ok(result.reset.rows[1].cashYen < result.unchanged.rows[1].cashYen);
});

test('timed amounts and months reject invalid values; optional zeros preserve old callers', () => {
  assert.equal(calculateMortgageResetCash(input).unchanged.rows[1].homeBillYen, 0);
  assert.throws(() => calculateMortgageResetCash({ ...input, oneTimeHomeBillYen: -1 }), RangeError);
  assert.throws(() => calculateMortgageResetCash({ ...input, laterReceiptYen: NaN }), RangeError);
  assert.throws(() => calculateMortgageResetCash({ ...input, oneTimeHomeBillMonth: 0 }), RangeError);
  assert.throws(() => calculateMortgageResetCash({ ...input, laterReceiptMonth: 121 }), RangeError);
});
