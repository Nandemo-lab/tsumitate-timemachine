import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateNisaYearRoom } from "../lib/nisa-year-room.ts";

const limits = { tsumitateAnnual: 1_200_000, growthAnnual: 2_400_000,
  lifetimeTotal: 18_000_000, lifetimeGrowthOnly: 12_000_000 };
const base = { boughtTsumitateYen: 0, boughtGrowthYen: 0, heldTotalYen: 0,
  heldGrowthYen: 0, soldThisYearTotalYen: 0, soldThisYearGrowthYen: 0,
  monthlyTsumitateYen: 100_000, monthlyGrowthYen: 200_000, remainingMonths: 12 };
const calculate = partial => calculateNisaYearRoom({ ...base, ...partial }, limits);

test("both annual frames can be used without confusing yearly and book-value limits", () => {
  const result = calculate({});
  assert.equal(result.sameAllocation, true);
  assert.deepEqual(result.tsumitateFirst.months[11], {
    month: 12, tsumitateYen: 100_000, growthYen: 200_000, outsideRoomYen: 0,
  });
  assert.equal(result.tsumitateFirst.acceptedTsumitateYen, 1_200_000);
  assert.equal(result.tsumitateFirst.acceptedGrowthYen, 2_400_000);
});

test("already purchased amounts consume this year's limits even after a sale", () => {
  const result = calculate({ boughtTsumitateYen: 1_100_000, boughtGrowthYen: 2_300_000,
    monthlyTsumitateYen: 100_000, monthlyGrowthYen: 100_000, remainingMonths: 2 });
  assert.deepEqual(result.tsumitateFirst.months.map(row => row.outsideRoomYen), [0, 200_000]);
  assert.equal(result.tsumitateFirst.acceptedTsumitateYen, 100_000);
  assert.equal(result.tsumitateFirst.acceptedGrowthYen, 100_000);
});

test("shared book-value room changes allocation by order, not total available yen", () => {
  const result = calculate({ heldTotalYen: 17_900_000, heldGrowthYen: 11_000_000,
    monthlyTsumitateYen: 100_000, monthlyGrowthYen: 100_000, remainingMonths: 1 });
  assert.equal(result.sameAllocation, false);
  assert.deepEqual(result.tsumitateFirst.months[0], {
    month: 1, tsumitateYen: 100_000, growthYen: 0, outsideRoomYen: 100_000,
  });
  assert.deepEqual(result.growthFirst.months[0], {
    month: 1, tsumitateYen: 0, growthYen: 100_000, outsideRoomYen: 100_000,
  });
});

test("a sale this year does not restore lifetime room during the same year", () => {
  const result = calculate({ heldTotalYen: 17_900_000, heldGrowthYen: 11_000_000,
    soldThisYearTotalYen: 100_000, remainingMonths: 2 });
  assert.equal(result.tsumitateFirst.acceptedTsumitateYen, 0);
  assert.equal(result.tsumitateFirst.acceptedGrowthYen, 0);
  assert.equal(result.tsumitateFirst.outsideRoomYen, 600_000);
});

test("growth lifetime sublimit can bind while the total still has room", () => {
  const result = calculate({ heldTotalYen: 12_000_000, heldGrowthYen: 12_000_000,
    remainingMonths: 1 });
  assert.equal(result.tsumitateFirst.months[0].tsumitateYen, 100_000);
  assert.equal(result.tsumitateFirst.months[0].growthYen, 0);
});

test("reject inconsistent book balances, out-of-range purchases and invalid months", () => {
  for (const invalid of [
    { heldTotalYen: 10, heldGrowthYen: 11 },
    { soldThisYearTotalYen: 10, soldThisYearGrowthYen: 11 },
    { heldTotalYen: 18_000_000, soldThisYearTotalYen: 1 },
    { boughtGrowthYen: 2_400_001 },
    { remainingMonths: 0 },
    { monthlyTsumitateYen: Number.NaN },
  ]) assert.throws(() => calculate(invalid), RangeError);
});
