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
