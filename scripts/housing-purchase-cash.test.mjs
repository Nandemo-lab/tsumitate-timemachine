import test from "node:test";
import assert from "node:assert/strict";
import { calculateHousingPurchaseCash } from "../lib/housing-purchase-cash.ts";

const input = {
  priceYen: 50_000_000, downPaymentYen: 5_000_000, upfrontFeesYen: 2_000_000,
  openingCashYen: 10_000_000, reserveFloorYen: 2_000_000, termYears: 35,
  annualRateBpsA: 150, annualRateBpsB: 200,
  monthlyIncomeYen: 600_000, monthlyOtherBillsYen: 300_000,
  monthlyHomeCostsYen: 30_000, monthlyContributionYen: 50_000,
};

test("down payment and closing fees each leave cash once, not borrowed by default", () => {
  const result = calculateHousingPurchaseCash(input);
  assert.equal(result.principalYen, 45_000_000);
  assert.equal(result.closingCashYen, 3_000_000);
  assert.equal(result.closingReserveGapYen, 0);
  assert.equal(result.scenarios[0].monthlyCashAfterBillsYen,
    600_000 - 300_000 - 30_000 - 50_000 - result.scenarios[0].monthlyLoanPaymentYen);
  assert.equal(result.scenarios[0].cashAfterFirstMonthYen,
    3_000_000 + result.scenarios[0].monthlyCashAfterBillsYen);
});

test("two hypothetical fixed rates produce an interpretable monthly difference", () => {
  const result = calculateHousingPurchaseCash(input);
  assert.ok(result.scenarios[1].monthlyLoanPaymentYen > result.scenarios[0].monthlyLoanPaymentYen);
  assert.equal(result.monthlyPaymentDifferenceYen,
    result.scenarios[1].monthlyLoanPaymentYen - result.scenarios[0].monthlyLoanPaymentYen);
  assert.equal(result.scenarios[0].estimatedInterestYen,
    result.scenarios[0].estimatedTotalLoanPaymentsYen - 45_000_000);
  assert.ok(result.scenarios[0].estimatedInterestYen > 0);
});

test("zero interest and cash purchase boundaries have finite payments", () => {
  const zero = calculateHousingPurchaseCash({ ...input, priceYen: 1_200_000, downPaymentYen: 0,
    termYears: 1, annualRateBpsA: 0, annualRateBpsB: 0 });
  assert.equal(zero.scenarios[0].monthlyLoanPaymentYen, 100_000);
  assert.equal(zero.scenarios[0].estimatedInterestYen, 0);
  const uneven = calculateHousingPurchaseCash({ ...input, priceYen: 1_000_000, downPaymentYen: 0,
    termYears: 1, annualRateBpsA: 0, annualRateBpsB: 0 });
  assert.equal(uneven.scenarios[0].monthlyLoanPaymentYen, 83_334);
  assert.equal(uneven.scenarios[0].estimatedTotalLoanPaymentsYen, 1_000_000);
  assert.equal(uneven.scenarios[0].estimatedInterestYen, 0);
  const cash = calculateHousingPurchaseCash({ ...input, downPaymentYen: input.priceYen });
  assert.equal(cash.scenarios[0].monthlyLoanPaymentYen, 0);
  assert.equal(cash.closingCashYen, -42_000_000);
  assert.equal(cash.closingReserveGapYen, 44_000_000);
});

test("higher closing fees can breach reserve despite a positive monthly surplus", () => {
  const result = calculateHousingPurchaseCash({ ...input, openingCashYen: 6_000_000,
    upfrontFeesYen: 3_000_000 });
  assert.equal(result.closingCashYen, -2_000_000);
  assert.equal(result.closingReserveGapYen, 4_000_000);
  assert.ok(result.scenarios[0].monthlyCashAfterBillsYen > 0);
  assert.ok(result.scenarios[0].firstMonthReserveGapYen > 0);
});

test("rejects invalid values and does not silently borrow fees", () => {
  assert.throws(() => calculateHousingPurchaseCash({ ...input, downPaymentYen: 51_000_000 }), RangeError);
  assert.throws(() => calculateHousingPurchaseCash({ ...input, annualRateBpsA: 1000.5 }), RangeError);
  assert.throws(() => calculateHousingPurchaseCash({ ...input, termYears: 0 }), RangeError);
});

test("the reserve can fail later than the first payment in a year of flat income", () => {
  const result = calculateHousingPurchaseCash({ ...input, openingCashYen: 9_500_000,
    monthlyIncomeYen: 300_000 });
  const row = result.scenarios[0];
  assert.equal(result.closingCashYen, 2_500_000);
  assert.ok(row.firstBelowReserveMonth !== null && row.firstBelowReserveMonth > 1);
  assert.equal(row.extraCashToKeepReserveTwelveMonthsYen, row.reserveGapAfterTwelveMonthsYen);
  const surplus = calculateHousingPurchaseCash(input).scenarios[0];
  assert.equal(surplus.firstBelowReserveMonth, null);
  assert.equal(surplus.extraCashToKeepReserveTwelveMonthsYen, 0);
});
