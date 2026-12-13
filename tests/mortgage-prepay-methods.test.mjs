import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { calculatePrepaymentMethods } from "../lib/mortgage-prepay-methods.ts";
import { calculateMortgagePrepayLiquidity } from "../lib/mortgage-prepay-liquidity.ts";
import { rightsSafeRoutes } from "../scripts/rights-safe-routes.mjs";

const base = {
  balanceYen: 1_000, remainingMonths: 10, annualRateBps: 0,
  prepaymentYen: 200, prepaymentFeeYen: 0, openingCashYen: 1_000,
  reserveFloorYen: 450, monthlyIncomeYen: 0, monthlyOtherBillsYen: 0,
  monthlyContributionYen: 0, horizonMonths: 4,
};

test("zero-rate schedule independently distinguishes unchanged payments and shorter payoff", () => {
  const result = calculatePrepaymentMethods(base);
  assert.equal(result.keepCash.paymentYen, 100);
  assert.equal(result.paymentReduction.paymentYen, 80);
  assert.equal(result.termShortening.originalPaymentYen, 100);
  assert.equal(result.termShortening.payoffMonth, 8);
  assert.equal(result.keepCash.endingCashYen, 600);
  assert.equal(result.paymentReduction.endingCashYen, 480);
  assert.equal(result.termShortening.endingCashYen, 400);
  assert.equal(result.paymentReduction.firstBelowFloorMonth, null);
  assert.equal(result.termShortening.firstBelowFloorMonth, 4);
  assert.deepEqual(result.interestSavedDuringHorizonYen, { paymentReduction: 0, termShortening: 0 });
});

test("after shortening payoff, payments stop; only the original prepayment reduces cash at month zero", () => {
  const result = calculatePrepaymentMethods({ ...base, horizonMonths: 10, prepaymentFeeYen: 10, reserveFloorYen: 900 });
  assert.equal(result.termShortening.payoffMonth, 8);
  assert.equal(result.termShortening.rows[7].paidYen, 100);
  assert.equal(result.termShortening.rows[8].paidYen, 0);
  assert.equal(result.termShortening.endingCashYen, -10);
  assert.equal(result.termShortening.firstBelowFloorMonth, 0);
  assert.equal(result.paymentReduction.endingCashYen, -10);
  assert.equal(result.keepCash.endingCashYen, 0);
  assert.equal(result.keepCash.cashAfterPrepaymentYen, 1_000);
  assert.equal(result.paymentReduction.cashAfterPrepaymentYen, 790);
  assert.equal(result.termShortening.cashAfterPrepaymentYen, 790);
  assert.deepEqual([result.keepCash.rows.length, result.paymentReduction.rows.length, result.termShortening.rows.length], [10, 10, 10]);
  for (const plan of [result.keepCash, result.paymentReduction, result.termShortening]) assert.equal(plan.finalBalanceYen, 0);
});

test("nominal 12% one-month interest and integer-yen calibrated annuity payments", () => {
  const result = calculatePrepaymentMethods({ ...base, balanceYen: 1_200, remainingMonths: 12,
    annualRateBps: 1200, prepaymentYen: 600, horizonMonths: 1, reserveFloorYen: 0 });
  // 1% monthly interest: 1200×1%=12, 600×1%=6. Whole-yen schedules require 108/54 yen to amortize within 12 months.
  assert.equal(result.keepCash.paymentYen, 108);
  assert.equal(result.paymentReduction.paymentYen, 54);
  assert.equal(result.termShortening.rows[0].balanceYen, 498);
  assert.equal(result.paymentReduction.rows[0].balanceYen, 552);
  assert.deepEqual(result.interestSavedDuringHorizonYen, { paymentReduction: 6, termShortening: 6 });
});

test("rejects unsupported input and keeps new route outside blocked fixed 39/137 manifest", () => {
  assert.throws(() => calculatePrepaymentMethods({ ...base, prepaymentYen: 1_001 }), RangeError);
  assert.throws(() => calculatePrepaymentMethods({ ...base, prepaymentYen: 0, prepaymentFeeYen: 1 }), RangeError);
  const release = JSON.parse(readFileSync("docs/operations/tsumitate-137-migration-manifest.json", "utf8"));
  assert.equal(release.blocked, true);
  assert.equal(release.releaseAllowed, false);
  assert.equal(release.existingPaths.length, 98);
  assert.equal(release.newPaths.length, 39);
  assert.ok(![...release.existingPaths, ...release.newPaths].some(path => path.includes("mortgage-prepay-methods")));
  assert.ok(!rightsSafeRoutes.includes("mortgage-prepay-methods"));
});

test("rounding residue is settled without rejecting valid zero-prepayment inputs", () => {
  const result = calculatePrepaymentMethods({
    ...base, balanceYen: 30_000_000, remainingMonths: 300,
    annualRateBps: 150, prepaymentYen: 0, openingCashYen: 5_000_000,
    horizonMonths: 120, reserveFloorYen: 0,
  });
  assert.equal(result.keepCash.paymentYen, 119_982);
  assert.equal(result.termShortening.payoffMonth, 300);
  assert.equal(result.paymentReduction.payoffMonth, 300);
  assert.equal(result.keepCash.payoffMonth, 300);
  assert.equal(result.keepCash.finalBalanceYen, 0);
  assert.equal(result.paymentReduction.finalBalanceYen, 0);
  assert.equal(result.termShortening.finalBalanceYen, 0);
  assert.equal(result.keepCash.endingBalanceYen, result.termShortening.endingBalanceYen);
  assert.equal(result.keepCash.endingCashYen, result.termShortening.endingCashYen);
});

test("full prepayment has zero future monthly loan payment in both methods", () => {
  const result = calculatePrepaymentMethods({
    ...base, prepaymentYen: 1_000, openingCashYen: 1_000, reserveFloorYen: 0,
  });
  assert.equal(result.paymentReduction.paymentYen, 0);
  assert.equal(result.termShortening.originalPaymentYen, 0);
  assert.equal(result.termShortening.payoffMonth, 0);
  assert.equal(result.termShortening.lastLoanPaymentYen, 0);
  assert.equal(result.paymentReduction.lastLoanPaymentYen, 0);
  assert.ok(result.termShortening.rows.every(row => row.paidYen === 0));
});

test("comparison horizon beyond original repayment term is rejected", () => {
  assert.throws(() => calculatePrepaymentMethods({ ...base, remainingMonths: 6, horizonMonths: 12 }), RangeError);
});

test("small principal and long high-rate term does not create a final-payment balloon", () => {
  const result = calculatePrepaymentMethods({ ...base, balanceYen: 10_000,
    remainingMonths: 600, annualRateBps: 1000, prepaymentYen: 0,
    openingCashYen: 12_000, reserveFloorYen: 0, horizonMonths: 120 });
  assert.equal(result.keepCash.paymentYen, 85);
  assert.equal(result.keepCash.payoffMonth, 523);
  assert.equal(result.termShortening.payoffMonth, 523);
  assert.equal(result.keepCash.lastLoanPaymentYen <= 85, true);
  assert.equal(result.keepCash.endingBalanceYen, result.termShortening.endingBalanceYen);
  assert.equal(result.paymentReduction.paymentYen, 85);
});

test("maximum allowed annual rate and term still amortize without unsafe integer balances", () => {
  const result = calculatePrepaymentMethods({ ...base, balanceYen: 200_000_000,
    remainingMonths: 600, annualRateBps: 1500, prepaymentYen: 0,
    openingCashYen: 0, reserveFloorYen: 0, horizonMonths: 120 });
  assert.equal(result.keepCash.paymentYen, 2_501_450);
  assert.equal(result.keepCash.payoffMonth, 600);
  for (const plan of [result.keepCash, result.paymentReduction, result.termShortening]) {
    assert.equal(plan.finalBalanceYen, 0);
    assert.ok(plan.rows.every(row => Number.isSafeInteger(row.cashYen) && Number.isSafeInteger(row.balanceYen)));
  }
});

test("legacy reduction and three-way comparison share yen-rounded amortization and horizon cash", () => {
  for (const input of [
    { ...base, balanceYen: 1_200, remainingMonths: 12, annualRateBps: 1200, prepaymentYen: 600, horizonMonths: 12 },
    { ...base, balanceYen: 30_000_000, remainingMonths: 300, annualRateBps: 150,
      prepaymentYen: 0, openingCashYen: 5_000_000, horizonMonths: 120, reserveFloorYen: 0 },
    { ...base, balanceYen: 10_000, remainingMonths: 600, annualRateBps: 1000,
      prepaymentYen: 0, openingCashYen: 12_000, horizonMonths: 120, reserveFloorYen: 0 },
  ]) {
    const legacy = calculateMortgagePrepayLiquidity(input);
    const methods = calculatePrepaymentMethods(input);
    for (const [left, right] of [[legacy.keepCash, methods.keepCash], [legacy.prepay, methods.paymentReduction]]) {
      assert.equal(left.paymentYen, right.paymentYen);
      assert.equal(left.endingBalanceYen, right.endingBalanceYen);
      assert.equal(left.endingCashYen, right.endingCashYen);
      assert.deepEqual(left.rows.map(row => row.loanPaidYen), right.rows.map(row => row.paidYen));
    }
    if (input.horizonMonths === input.remainingMonths) {
      assert.equal(legacy.keepCash.endingBalanceYen, 0);
      assert.equal(legacy.prepay.endingBalanceYen, 0);
    }
  }
});

test("no prepayment has no fee; both calculators reject a fee without a prepayment", () => {
  const valid = { ...base, prepaymentYen: 0, prepaymentFeeYen: 0, horizonMonths: 10 };
  const old = calculateMortgagePrepayLiquidity(valid);
  const methods = calculatePrepaymentMethods(valid);
  assert.deepEqual(old.prepay.rows, old.keepCash.rows);
  assert.equal(old.prepay.endingCashYen, methods.paymentReduction.endingCashYen);
  const invalid = { ...valid, prepaymentFeeYen: 1 };
  const expected = { name: "RangeError", message: "繰上返済額が0円の場合、手数料も0円にしてください。" };
  assert.throws(() => calculateMortgagePrepayLiquidity(invalid), expected);
  assert.throws(() => calculatePrepaymentMethods(invalid), expected);
});
