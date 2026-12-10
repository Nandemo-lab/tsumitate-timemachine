import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateReceiptDelayStress } from "../lib/receipt-delay-stress.ts";

const input = {
  months: 8, openingCashYen: 500_000, reserveFloorYen: 100_000,
  monthlyIncomeYen: 30_000, monthlyBillsYen: 40_000,
  deadlines: [{ label: "学費", month: 3, yen: 350_000 }, { label: "住宅", month: 6, yen: 150_000 }],
  expectedReceiptMonth: 5, expectedReceiptYen: 300_000,
};

test("a delayed receipt exposes the earlier invoice and reserve floor", () => {
  const [onTime, oneLate, threeLate, absent] = calculateReceiptDelayStress(input);
  assert.equal(onTime.additionalOpeningCashYen, 0);
  assert.equal(onTime.firstBelowFloorMonth, null);
  assert.equal(oneLate.additionalOpeningCashYen, 0);
  assert.equal(threeLate.firstCashGapMonth, 6);
  assert.equal(threeLate.rows[5].balanceYen, -60_000);
  assert.equal(threeLate.additionalOpeningCashYen, 170_000);
  assert.equal(absent.additionalOpeningCashYen, 180_000);
  assert.equal(threeLate.rows[7].receiptYen, 300_000);
  assert.equal(absent.rows[7].receiptYen, 0);
});

test("a receipt beyond the horizon cannot erase a prior peak", () => {
  const result = calculateReceiptDelayStress({ ...input, months: 6, expectedReceiptMonth: 5 });
  assert.equal(result[2].receiptMonth, null);
  assert.deepEqual(result[2].rows, result[3].rows);
  assert.equal(result[0].rows[5].balanceYen, 240_000);
  assert.equal(result[2].rows[5].balanceYen, -60_000);
});

test("invalid dates, labels and amounts are rejected", () => {
  assert.throws(() => calculateReceiptDelayStress({ ...input, deadlines: [{ label: "", month: 2, yen: 1 }] }), RangeError);
  assert.throws(() => calculateReceiptDelayStress({ ...input, expectedReceiptMonth: 9 }), RangeError);
  assert.throws(() => calculateReceiptDelayStress({ ...input, reserveFloorYen: -1 }), RangeError);
  assert.throws(() => calculateReceiptDelayStress({ ...input, monthlyIncomeYen: 0.5 }), RangeError);
});
