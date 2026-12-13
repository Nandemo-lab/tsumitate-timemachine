import test from "node:test";
import assert from "node:assert/strict";
import { calculateEducationDeadlines } from "../lib/education-deadlines-cash.ts";

const input = { firstYears: 1, secondYears: 2, firstTodayYen: 120_000,
  secondTodayYen: 240_000, firstSavedYen: 0, secondSavedYen: 0,
  monthlyBudgetYen: 15_000, inflationPercent: 2 };

test("the two deadlines get separate funds and an earlier bill cannot use later savings", () => {
  const { currentPrice, inflation } = calculateEducationDeadlines(input);
  assert.equal(currentPrice.firstRequiredMonthlyYen, 10_000);
  assert.equal(currentPrice.secondRequiredMonthlyYen, 10_000);
  assert.equal(currentPrice.firstShortfallYen, 0);
  assert.equal(currentPrice.secondShortfallYen, 120_000);
  assert.ok(inflation.firstRequiredMonthlyYen > currentPrice.firstRequiredMonthlyYen);
  assert.ok(inflation.secondShortfallYen > currentPrice.secondShortfallYen);
  const saved = calculateEducationDeadlines({ ...input, firstSavedYen: 120_000 });
  assert.equal(saved.currentPrice.firstRequiredMonthlyYen, 0);
  assert.equal(saved.currentPrice.secondShortfallYen, 0);
});

test("invalid dates, money, and inflation are rejected", () => {
  assert.throws(() => calculateEducationDeadlines({ ...input, secondYears: 1 }), RangeError);
  assert.throws(() => calculateEducationDeadlines({ ...input, firstSavedYen: 1.5 }), RangeError);
  assert.throws(() => calculateEducationDeadlines({ ...input, inflationPercent: 10 }), RangeError);
});

test("exact future cash goals do not add one yen of floating-point noise", () => {
  const result = calculateEducationDeadlines({ ...input,
    firstYears: 3, secondYears: 4, firstTodayYen: 1_000_000,
    secondTodayYen: 1_000_000, firstSavedYen: 1_030_301,
    monthlyBudgetYen: 0, inflationPercent: 1 });
  assert.equal(result.inflation.firstTargetYen, 1_030_301); // 1,000,000 × 1.01³ exactly.
  assert.equal(result.inflation.firstRequiredMonthlyYen, 0);
  assert.equal(result.inflation.firstShortfallYen, 0);
  assert.equal(result.inflation.secondTargetYen, 1_040_605);
  assert.equal(result.currentPrice.firstTargetYen, 1_000_000);

  const ninePercent = calculateEducationDeadlines({ ...input,
    firstTodayYen: 1_000_000, secondTodayYen: 1_000_000,
    inflationPercent: 9 });
  assert.equal(ninePercent.inflation.secondTargetYen, 1_188_100);
  assert.equal(calculateEducationDeadlines({ ...input, firstYears: 39,
    secondYears: 40, firstTodayYen: 100_000_000, secondTodayYen: 100_000_000,
    inflationPercent: 9 }).inflation.secondTargetYen, 3_140_942_006);
});

test("two-decimal inflation inputs remain accepted without admitting a third decimal", () => {
  assert.equal(calculateEducationDeadlines({ ...input, inflationPercent: 0.29 }).inflation.inflationPercent, 0.29);
  assert.equal(calculateEducationDeadlines({ ...input, inflationPercent: 0.57 }).inflation.inflationPercent, 0.57);
  assert.throws(() => calculateEducationDeadlines({ ...input, inflationPercent: 0.291 }), RangeError);
});
