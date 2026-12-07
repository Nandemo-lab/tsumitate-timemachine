import assert from "node:assert/strict";
import { test } from "node:test";
import { calculatePaydayDebitOrder } from "../lib/payday-debit-order.ts";

const sample = {
  startMonth: "2027-04", months: 2, openingYen: 150_000, reserveFloorYen: 100_000,
  repeating: [
    { label: "住宅費", day: 10, yen: 120_000, kind: "payment" },
    { label: "給与", day: 25, yen: 200_000, kind: "income" },
    { label: "積立", day: 27, yen: 50_000, kind: "payment" },
  ],
  dated: [{ label: "学費", date: "2027-04-15", yen: 80_000, kind: "payment" }],
};

test("a monthly surplus cannot retroactively cover a prior school debit", () => {
  const result = calculatePaydayDebitOrder(sample);
  assert.equal(result.firstBelowFloorDate, "2027-04-10");
  assert.equal(result.firstCashGapDate, "2027-04-15");
  assert.equal(result.lowestBalanceYen, -50_000);
  assert.equal(result.additionalOpeningYen, 150_000);
  assert.equal(result.rows[3].balanceYen, 100_000);
  assert.equal(result.endingBalanceYen, 130_000);
});

test("same-day debit is conservatively processed before income", () => {
  const result = calculatePaydayDebitOrder({ ...sample, months: 1, openingYen: 40_000, reserveFloorYen: 0,
    repeating: [{ label: "給与", day: 10, yen: 200_000, kind: "income" },
      { label: "返済", day: 10, yen: 100_000, kind: "payment" }], dated: [] });
  assert.deepEqual(result.rows.map(row => row.kind), ["payment", "income"]);
  assert.equal(result.additionalOpeningYen, 60_000);
  assert.equal(result.endingBalanceYen, 140_000);
});

test("year boundary, leap day, invalid date and out-of-period entries are explicit", () => {
  const result = calculatePaydayDebitOrder({ ...sample, startMonth: "2028-02", months: 1, dated: [
    { label: "学費", date: "2028-02-29", yen: 1, kind: "payment" }], repeating: [] });
  assert.equal(result.rows[0].date, "2028-02-29");
  assert.throws(() => calculatePaydayDebitOrder({ ...sample, dated: [{ label: "学費", date: "2027-02-29", yen: 1, kind: "payment" }] }), RangeError);
  assert.throws(() => calculatePaydayDebitOrder({ ...sample, dated: [{ label: "学費", date: "2027-03-31", yen: 1, kind: "payment" }] }), RangeError);
  assert.throws(() => calculatePaydayDebitOrder({ ...sample, repeating: [{ label: "月末", day: 31, yen: 1, kind: "payment" }] }), RangeError);
  assert.throws(() => calculatePaydayDebitOrder({ ...sample, openingYen: 0.1 }), RangeError);
});
