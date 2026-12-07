import test from "node:test";
import assert from "node:assert/strict";
import { calculateOwnRecord } from "../lib/year-own-record.ts";

test("paid months and extra principal are counted exactly once", () => {
  const result = calculateOwnRecord({ monthlyContributionYen: 30_000, paidMonths: 59,
    additionalContributionsYen: 100_000, accountValueYen: 1_700_000 });
  assert.equal(result.principalYen, 1_870_000);
  assert.equal(result.differenceYen, -170_000);
  assert.equal(result.differencePercent, -9.09);
});

test("no statement valuation means no fabricated market return", () => {
  const result = calculateOwnRecord({ monthlyContributionYen: 30_000, paidMonths: 35,
    additionalContributionsYen: 0 });
  assert.equal(result.principalYen, 1_050_000);
  assert.equal(result.differenceYen, null);
  assert.equal(result.differencePercent, null);
});

test("zero principal does not produce a meaningless percentage", () => {
  const result = calculateOwnRecord({ monthlyContributionYen: 0, paidMonths: 0,
    additionalContributionsYen: 0, accountValueYen: 0 });
  assert.equal(result.differenceYen, 0);
  assert.equal(result.differencePercent, null);
});

test("rejects invalid input and totals beyond the arithmetic limit", () => {
  const base = { monthlyContributionYen: 30_000, paidMonths: 35, additionalContributionsYen: 0 };
  assert.throws(() => calculateOwnRecord({ ...base, paidMonths: -1 }), RangeError);
  assert.throws(() => calculateOwnRecord({ ...base, accountValueYen: NaN }), RangeError);
  assert.throws(() => calculateOwnRecord({ ...base, monthlyContributionYen: 200_000_000, paidMonths: 6 }), RangeError);
});
