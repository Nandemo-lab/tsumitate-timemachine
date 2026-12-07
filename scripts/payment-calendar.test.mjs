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
  assert.equal(baseline.rows[5].balanceYen, -160_000);
  const laterReceipt = calculatePaymentCalendar({ ...inputs, months: 7, confirmedIncome: [{ month: 7, yen: 200_000 }] });
  assert.equal(laterReceipt.additionalOpeningCashYen, 160_000);
  assert.equal(laterReceipt.endingBalanceYen, 30_000);
  const timelyReceipt = calculatePaymentCalendar({ ...inputs, confirmedIncome: [{ month: 6, yen: 200_000 }] });
  assert.equal(timelyReceipt.firstGapMonth, null);
});

test("invalid month, fractional cash, and out-of-range amounts cannot silently enter the plan", () => {
  const base = { months: 12, openingCashYen: 0, monthlyIncomeYen: 0, monthlyBillsYen: 0,
    payments: [], confirmedIncome: [] };
  assert.throws(() => calculatePaymentCalendar({ ...base, payments: [{ month: 13, yen: 1 }] }), RangeError);
  assert.throws(() => calculatePaymentCalendar({ ...base, monthlyBillsYen: 0.5 }), RangeError);
  assert.throws(() => calculatePaymentCalendar({ ...base, confirmedIncome: [{ month: 1, yen: 100_000_001 }] }), RangeError);
});
