import test from "node:test";
import assert from "node:assert/strict";
import { calculateTuitionPaymentChoice } from "../lib/tuition-payment-choice.ts";

const input = {
  months: 12, openingCashYen: 1_200_000, reserveFloorYen: 500_000,
  monthlyConfirmedIncomeYen: 400_000, monthlyLivingExTuitionYen: 300_000,
  monthlyContributionYen: 50_000, depositYen: 100_000, depositMonth: 1,
  confirmedRefundYen: 0, refundMonth: 8, lumpPaymentYen: 800_000, lumpMonth: 2,
  installments: [{ month: 2, yen: 300_000 }, { month: 4, yen: 300_000 }, { month: 7, yen: 250_000 }],
};

test("compare actual lump and installment invoices with one common deposit", () => {
  const result = calculateTuitionPaymentChoice(input);
  assert.equal(result.lump.rows[0].depositYen, 100_000);
  assert.equal(result.installments.rows[0].depositYen, 100_000);
  assert.equal(result.lump.rows[1].endingCashYen, 400_000);
  assert.equal(result.installments.rows[1].endingCashYen, 900_000);
  assert.equal(result.lump.firstBelowReserveMonth, 2);
  assert.equal(result.installments.firstBelowReserveMonth, null);
  assert.equal(result.lump.additionalOpeningCashForReserveYen, 100_000);
  assert.equal(result.installments.additionalOpeningCashForReserveYen, 0);
  assert.equal(result.lump.paidYen, 900_000);
  assert.equal(result.installments.paidYen, 950_000);
  assert.equal(result.extraPaymentForInstallmentsYen, 50_000);
  assert.equal(result.largestInstallmentCashAdvantageYen, 500_000);
  assert.equal(result.largestAdvantageMonth, 2);
});

test("a confirmed later refund does not conceal the earlier school payment gap", () => {
  const result = calculateTuitionPaymentChoice({ ...input, confirmedRefundYen: 100_000 });
  assert.equal(result.lump.rows[1].endingCashYen, 400_000);
  assert.equal(result.lump.rows[7].refundYen, 100_000);
  assert.equal(result.lump.firstBelowReserveMonth, 2);
  assert.equal(result.lump.additionalOpeningCashForReserveYen, 100_000);
});

test("reject invented refund and duplicate payment months", () => {
  assert.throws(() => calculateTuitionPaymentChoice({ ...input, refundMonth: 1, confirmedRefundYen: 10_000 }), RangeError);
  assert.throws(() => calculateTuitionPaymentChoice({ ...input, confirmedRefundYen: 110_000 }), RangeError);
  assert.throws(() => calculateTuitionPaymentChoice({ ...input, installments: [{ month: 2, yen: 1 }, { month: 2, yen: 1 }] }), RangeError);
  assert.throws(() => calculateTuitionPaymentChoice({ ...input, installments: [{ month: 2, yen: 1 }] }), RangeError);
  assert.throws(() => calculateTuitionPaymentChoice({ ...input, lumpPaymentYen: 0 }), RangeError);
});
