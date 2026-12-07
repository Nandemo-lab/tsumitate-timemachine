import assert from "node:assert/strict";
import { test } from "node:test";
import { calculatePaymentCalendar } from "../lib/payment-calendar.ts";

test("two bills expose the peak cash gap even after a later confirmed receipt", () => {
  const inputs = { months: 6, openingCashYen: 600_000, monthlyIncomeYen: 20_000,
    monthlyBillsYen: 30_000, payments: [{ month: 3, yen: 400_000 }, { month: 6, yen: 300_000 }],
    confirmedIncome: [] };
  const baseline = calculatePaymentCalendar(inputs);
  assert.equal(baseline.firstGapMonth, 6);
  assert.equal(baseline.additionalOpeningCashYen, 160_000);
  assert.equal(baseline.additionalMonthlyYen, 26_667);
  assert.equal(baseline.rows[5].balanceYen, -160_000);
  const laterReceipt = calculatePaymentCalendar({ ...inputs, months: 7, confirmedIncome: [{ month: 7, yen: 200_000 }] });
  assert.equal(laterReceipt.additionalOpeningCashYen, 160_000);
  assert.equal(laterReceipt.endingBalanceYen, 30_000);
  const timelyReceipt = calculatePaymentCalendar({ ...inputs, confirmedIncome: [{ month: 6, yen: 200_000 }] });
  assert.equal(timelyReceipt.firstGapMonth, null);
  assert.equal(timelyReceipt.additionalMonthlyYen, 0);
});

test("early deadline sets the monthly addition even if a later receipt clears the ending balance", () => {
  const result = calculatePaymentCalendar({ months: 12, openingCashYen: 0, monthlyIncomeYen: 0,
    monthlyBillsYen: 0, payments: [{ month: 2, yen: 100_001 }], confirmedIncome: [{ month: 12, yen: 200_000 }] });
  assert.equal(result.firstGapMonth, 2);
  assert.equal(result.additionalOpeningCashYen, 100_001);
  assert.equal(result.additionalMonthlyYen, 50_001);
  assert.equal(result.endingBalanceYen, 99_999);
});

test("invalid month, fractional cash, and out-of-range amounts cannot silently enter the plan", () => {
  const base = { months: 12, openingCashYen: 0, monthlyIncomeYen: 0, monthlyBillsYen: 0,
    payments: [], confirmedIncome: [] };
  assert.throws(() => calculatePaymentCalendar({ ...base, payments: [{ month: 13, yen: 1 }] }), RangeError);
  assert.throws(() => calculatePaymentCalendar({ ...base, monthlyBillsYen: 0.5 }), RangeError);
  assert.throws(() => calculatePaymentCalendar({ ...base, confirmedIncome: [{ month: 1, yen: 100_000_001 }] }), RangeError);
});

test("a temporary income loss exposes the earliest payment gap without inventing benefits", () => {
  const input = { months: 4, openingCashYen: 20_000, monthlyIncomeYen: 50_000,
    monthlyBillsYen: 40_000, payments: [{ month: 3, yen: 10_000 }], confirmedIncome: [] };
  assert.equal(calculatePaymentCalendar(input).firstGapMonth, null);
  const reduced = calculatePaymentCalendar({ ...input, incomeReduction: {
    startMonth: 2, endMonth: 3, reducedMonthlyIncomeYen: 0 } });
  assert.equal(reduced.firstGapMonth, 2);
  assert.equal(reduced.additionalOpeningCashYen, 60_000);
  assert.equal(reduced.rows[3].incomeYen, 50_000);
  assert.throws(() => calculatePaymentCalendar({ ...input, incomeReduction: {
    startMonth: 3, endMonth: 2, reducedMonthlyIncomeYen: 0 } }), RangeError);
});
