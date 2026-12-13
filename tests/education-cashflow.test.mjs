import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateEducationCashflow as calculate } from "../lib/education-cashflow.ts";

test("earlier payment sets minimum even if a later balance recovers", () => {
  const payments = [
    { label: "later", month: 24, amountYen: 120_000 },
    { label: "earlier", month: 6, amountYen: 90_000 },
  ];
  const result = calculate(0, 10_000, payments);
  assert.equal(result.minimumMonthlyYen, 15_000);
  assert.equal(result.firstShortfall?.label, "earlier");
  assert.deepEqual(result.payments.map((p) => p.balanceYen), [-30_000, 30_000]);
  assert.equal(calculate(0, result.minimumMonthlyYen, payments).firstShortfall, null);
});

test("same-month payments both count and ceil to a whole yen", () => {
  const payments = [
    { label: "fee", month: 3, amountYen: 500 },
    { label: "supplies", month: 3, amountYen: 501 },
  ];
  assert.equal(calculate(0, 333, payments).minimumMonthlyYen, 334);
  assert.equal(calculate(0, 333, payments).firstShortfall?.label, "supplies");
  assert.equal(calculate(0, 334, payments).firstShortfall, null);
});

test("existing cash can cover all payments without saving", () => {
  assert.equal(calculate(1_000_000, 0, [{ label: "school", month: 1, amountYen: 900_000 }]).minimumMonthlyYen, 0);
});

test("rejects noninteger, negative, out-of-range and unsafe amounts", () => {
  assert.throws(() => calculate(0, 0, []), RangeError);
  assert.throws(() => calculate(0, -1, [{ label: "x", month: 1, amountYen: 1 }]), RangeError);
  assert.throws(() => calculate(0, 0, [{ label: "x", month: 0, amountYen: 1 }]), RangeError);
  assert.throws(() => calculate(0, 0, [{ label: "x", month: 1, amountYen: .5 }]), RangeError);
  assert.throws(() => calculate(Number.MAX_SAFE_INTEGER, 1, [{ label: "x", month: 1, amountYen: 1 }]), RangeError);
});

test("minimum monthly deposit covers every milestone and one yen less does not", () => {
  for (let initial = 0; initial <= 1_000; initial += 200) {
    for (let first = 0; first <= 1_000; first += 137) {
      const payments = [
        { label: "first", month: 3, amountYen: first },
        { label: "second", month: 7, amountYen: 1_241 },
        { label: "third", month: 7, amountYen: 539 },
      ];
      const required = calculate(initial, 0, payments).minimumMonthlyYen;
      assert.equal(calculate(initial, required, payments).firstShortfall, null);
      if (required > 0) assert.notEqual(calculate(initial, required - 1, payments).firstShortfall, null);
    }
  }
});
