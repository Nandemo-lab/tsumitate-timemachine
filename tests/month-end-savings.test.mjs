import assert from "node:assert/strict";
import test from "node:test";
import { projectMonthlyEndSavings } from "../lib/month-end-savings.ts";
import { formatManEn } from "../lib/nisa.ts";

// 18年216回・月末拠出・実効年率からの12乗根を、反復計算と閉形式で独立照合。
const cases = [
  { monthlyYen: 10_000, principal: "216万円", values: ["285万円", "345万円", "421万円"] },
  { monthlyYen: 30_000, principal: "648万円", values: ["854万円", "1,036万円", "1,263万円"] },
  { monthlyYen: 50_000, principal: "1,080万円", values: ["1,424万円", "1,726万円", "2,105万円"] },
];
const annualRates = [3, 5, 7];
const months = 18 * 12;

test("month-end contribution is not grown before the first monthly close", () => {
  for (const rate of annualRates) {
    assert.deepEqual(projectMonthlyEndSavings(10_000, 1, rate), {
      principalYen: 10_000,
      projectedYen: 10_000,
    });
  }
});

test("zero assumed return equals the exact contributed principal", () => {
  for (const { monthlyYen, principal } of cases) {
    const result = projectMonthlyEndSavings(monthlyYen, months, 0);
    assert.equal(result.projectedYen, monthlyYen * months);
    assert.equal(result.principalYen, monthlyYen * months);
    assert.equal(formatManEn(result.principalYen), principal);
  }
});

test("all nine displayed hypotheses agree with independently calculated month-end annuity", () => {
  for (const { monthlyYen, principal, values } of cases) {
    for (let index = 0; index < annualRates.length; index++) {
      const annualRatePercent = annualRates[index];
      const q = Math.pow(1 + annualRatePercent / 100, 1 / 12);
      const closedFormYen = Math.round(monthlyYen * (Math.pow(q, months) - 1) / (q - 1));
      const result = projectMonthlyEndSavings(monthlyYen, months, annualRatePercent);
      assert.equal(result.principalYen, monthlyYen * months);
      assert.equal(formatManEn(result.principalYen), principal);
      assert.ok(Math.abs(result.projectedYen - closedFormYen) <= 1);
      assert.equal(formatManEn(result.projectedYen), values[index]);
    }
  }
});

test("rejects invalid assumptions", () => {
  assert.throws(() => projectMonthlyEndSavings(-1, 216, 5), RangeError);
  assert.throws(() => projectMonthlyEndSavings(10_000, 0, 5), RangeError);
  assert.throws(() => projectMonthlyEndSavings(10_000, 216, -101), RangeError);
  assert.throws(() => projectMonthlyEndSavings(Number.MAX_SAFE_INTEGER, 2, 5), RangeError);
});
