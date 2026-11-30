import assert from "node:assert/strict";
import { transform } from "esbuild";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const source = await readFile(new URL("../lib/goal-fee-simulation.ts", import.meta.url), "utf8");
const { code } = await transform(source, { loader: "ts", format: "cjs" });
const context = { exports: {}, module: { exports: {} }, RangeError, Math, Number };
vm.runInNewContext(code, context);
const { projectGoal, compareStartDelay, evaluateMonthlyBudget, compareReturnScenarios, compareFeeHorizons } = context.module.exports;
const base = { targetToday: 120000, years: 1, grossAnnualPercent: 0, inflationAnnualPercent: 0, annualFeeLowPercent: 0, annualFeeHighPercent: 0 };
assert.deepEqual(JSON.parse(JSON.stringify(projectGoal(base))), { nominalTarget: 120000, monthlyA: 10000, monthlyB: 10000, monthlyDifference: 0, months: 12, contributionA: 120000, contributionB: 120000 });
const higherFee = projectGoal({ ...base, years: 20, annualFeeHighPercent: 1 });
assert.ok(higherFee.monthlyB > higherFee.monthlyA);
const inflation = projectGoal({ ...base, years: 20, inflationAnnualPercent: 2 });
assert.ok(inflation.nominalTarget > base.targetToday);
for (const [rate, roundedYen] of [[0, 5_000_000], [2, 7_429_737], [3, 9_030_556]]) {
  const example = projectGoal({ ...base, targetToday: 5_000_000, years: 20, inflationAnnualPercent: rate });
  assert.equal(Math.round(example.nominalTarget), roundedYen, `inflation example ${rate}%`);
  assert.equal(Math.round(example.nominalTarget / Math.pow(1 + rate / 100, 20)), 5_000_000);
}
const delayed = compareStartDelay({ ...base, targetToday: 1_200_000, years: 10 });
assert.equal(delayed.monthlyNow, 10_000);
assert.equal(delayed.monthlyDelayed, 20_000);
assert.equal(delayed.increasePerMonth, 10_000);
assert.equal(compareStartDelay(base), null);
assert.throws(() => compareStartDelay(base, 0));
const budget = evaluateMonthlyBudget({ ...base, years: 10, targetToday: 1_200_000 }, 9_000);
assert.equal(budget.projectedA, 1_080_000);
assert.equal(budget.shortfallA, 120_000);
assert.equal(budget.projectedB, 1_080_000);
assert.equal(evaluateMonthlyBudget(base, 10_000).shortfallA, 0);
assert.throws(() => evaluateMonthlyBudget(base, -1));
const rates = compareReturnScenarios({ ...base, years: 10, targetToday: 1_200_000, inflationAnnualPercent: 2 }, 10_000);
assert.deepEqual(Array.from(rates, item => item.grossAnnualPercent), [0, 2, 4]);
assert.ok(rates[0].nominalYen < rates[1].nominalYen && rates[1].nominalYen < rates[2].nominalYen);
assert.equal(rates[0].nominalYen, 1_200_000);
assert.equal(rates[0].contributedYen, 1_200_000);
assert.equal(rates[0].realYen, Math.round(1_200_000 / Math.pow(1.02, 10)));
assert.throws(() => compareReturnScenarios(base, 10_000, [0, Number.NaN]));
const noFee = compareFeeHorizons({ ...base, years: 20, targetToday: 1_200_000 }, 10_000);
assert.deepEqual(Array.from(noFee, row => row.years), [10, 20, 30]);
assert.equal(noFee[0].a.nominalYen, 1_200_000);
assert.equal(noFee[0].b.directFeesYen, 0);
assert.equal(noFee[2].differenceYen, 0);
const withFees = compareFeeHorizons({ ...base, years: 20, targetToday: 1_200_000, grossAnnualPercent: 4, inflationAnnualPercent: 2, annualFeeLowPercent: 0.1, annualFeeHighPercent: 1 }, 10_000);
assert.ok(withFees.every(row => row.a.nominalYen > row.b.nominalYen && row.b.directFeesYen > row.a.directFeesYen));
assert.ok(withFees[0].differenceYen < withFees[1].differenceYen && withFees[1].differenceYen < withFees[2].differenceYen);
assert.ok(withFees[1].a.realYen < withFees[1].a.nominalYen);
assert.ok(Math.abs(withFees[1].a.totalFeeImpactYen - withFees[1].a.directFeesYen - withFees[1].a.compoundingEffectYen) <= 1);
assert.throws(() => compareFeeHorizons(base, 10_000, [0]));
assert.throws(() => compareFeeHorizons(base, -1));
for (const bad of [{ ...base, years: 0 }, { ...base, grossAnnualPercent: Number.NaN }, { ...base, annualFeeLowPercent: -1 }]) {
  assert.throws(() => projectGoal(bad));
}
console.log("assumption-only goal calculator cases pass");
