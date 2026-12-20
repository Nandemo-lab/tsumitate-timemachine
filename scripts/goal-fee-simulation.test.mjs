import assert from "node:assert/strict";
import { transform } from "esbuild";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const source = await readFile(new URL("../lib/goal-fee-simulation.ts", import.meta.url), "utf8");
const { code } = await transform(source, { loader: "ts", format: "cjs" });
const context = { exports: {}, module: { exports: {} }, RangeError, Math, Number };
vm.runInNewContext(code, context);
const { projectGoal, compareStartDelay, evaluateMonthlyBudget, compareReturnScenarios, compareFeeHorizons, projectContributionSchedule, projectAnnualBonus } = context.module.exports;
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
// Independent integer-ratio oracle: the 32-year target is just over half a yen.
// Binary Math.pow formerly yielded ...858.4999995 and rounded one yen too low.
const halfYenGoal = { ...base, targetToday: 95_053_570, years: 32,
  inflationAnnualPercent: 9.7 };
const targetNumerator = 95_053_570n * 10_970n ** 32n;
const targetDenominator = 10_000n ** 32n;
assert.ok(targetNumerator % targetDenominator * 2n > targetDenominator);
assert.equal(targetNumerator / targetDenominator, 1_838_994_858n);
assert.equal(projectGoal(halfYenGoal).nominalTarget, 1_838_994_859);
const finerRate = { ...base, targetToday: 100_000, inflationAnnualPercent: 0.00001 };
assert.equal(projectGoal(finerRate).nominalTarget,
  Math.round(100_000 * (1 + 0.00001 / 100)),
  'rates finer than 0.01% retain their entered precision');
const delayed = compareStartDelay({ ...base, targetToday: 1_200_000, years: 10 });
assert.equal(delayed.monthlyNow, 10_000);
assert.equal(delayed.monthlyDelayed, 20_000);
assert.equal(delayed.increasePerMonth, 10_000);
assert.equal(compareStartDelay(base), null);
assert.throws(() => compareStartDelay(base, 0));
const preciseDelay = compareStartDelay({ ...base, targetToday: 100_072, years: 2, grossAnnualPercent: 4, inflationAnnualPercent: 2.7, annualFeeLowPercent: 0.1 }, 1);
assert.equal(preciseDelay.monthlyDelayed, 8_615, 'display rounding must not increase the required contribution by a yen');
const budget = evaluateMonthlyBudget({ ...base, years: 10, targetToday: 1_200_000 }, 9_000);
assert.equal(budget.projectedA, 1_080_000);
assert.equal(budget.shortfallA, 120_000);
assert.equal(budget.projectedB, 1_080_000);
assert.equal(evaluateMonthlyBudget(base, 10_000).shortfallA, 0);
const fractionalBoundary = { ...base, targetToday: 100_000, grossAnnualPercent: 2.9 };
const nearGoal = evaluateMonthlyBudget(fractionalBoundary, 8_205);
assert.equal(nearGoal.projectedA, nearGoal.target, 'rounding the displayed balances makes them appear equal');
assert.equal(nearGoal.shortfallA, 1, 'the unrounded future balance is still below the unrounded goal');
assert.equal(nearGoal.subYenShortfallA, true);
assert.equal(evaluateMonthlyBudget(fractionalBoundary, 8_206).shortfallA, 0,
  'the next whole-yen monthly amount actually reaches the target');
assert.throws(() => evaluateMonthlyBudget(base, -1));
const rates = compareReturnScenarios({ ...base, years: 10, targetToday: 1_200_000, inflationAnnualPercent: 2 }, 10_000);
assert.deepEqual(Array.from(rates, item => item.grossAnnualPercent), [0, 2, 4]);
assert.ok(rates[0].nominalYen < rates[1].nominalYen && rates[1].nominalYen < rates[2].nominalYen);
assert.equal(rates[0].nominalYen, 1_200_000);
assert.equal(rates[0].contributedYen, 1_200_000);
assert.equal(rates[0].realYen, Math.round(1_200_000 / Math.pow(1.02, 10)));
const fractionalReal = compareReturnScenarios({ ...base, targetToday: 100_000,
  inflationAnnualPercent: 2 }, 1, [-5, 0]);
assert.deepEqual([fractionalReal[0].nominalYen, fractionalReal[0].realYen], [12, 11],
  'deflate the unrounded 11.67-yen balance before rounding to whole-yen purchasing power');
assert.equal(fractionalReal[0].realYen,
  projectContributionSchedule({ ...base, targetToday: 100_000,
    grossAnnualPercent: -5, inflationAnnualPercent: 2 }, {
    initialMonthlyYen: 1, laterMonthlyYen: 1, changeAfterYears: 0,
    pauseAfterYears: 0, pauseMonths: 0,
  }).realYen, 'constant monthly deposits must agree across both planning views');
const highGoal = { ...base, targetToday: 100_000_000, grossAnnualPercent: 20,
  inflationAnnualPercent: 10, annualFeeLowPercent: 5, annualFeeHighPercent: 5 };
assert.ok(projectGoal(highGoal).monthlyA < 10_000_000);
assert.throws(() => projectGoal({ ...highGoal, grossAnnualPercent: -20 }), /月額1,000万円/);
const highGoalRates = compareReturnScenarios(highGoal, 100_000, [-20, 20]);
assert.equal(highGoalRates.length, 2, 'an affordable budget comparison must include a weak-return row even when the required deposit exceeds the input cap');
assert.ok(highGoalRates[0].nominalYen > 0 && highGoalRates[0].nominalYen < highGoalRates[1].nominalYen);
assert.equal(highGoalRates[0].contributedYen, 1_200_000);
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
assert.equal(withFees[1].a.totalFeeImpactYen,
  withFees[1].a.directFeesYen + withFees[1].a.compoundingEffectYen);
const roundingFeeRows = compareFeeHorizons({ ...base, targetToday: 100_000, years: 5,
  grossAnnualPercent: -20, annualFeeLowPercent: 0, annualFeeHighPercent: 0.5 }, 1, [1, 2, 5]);
assert.deepEqual([roundingFeeRows[2].a.nominalYen, roundingFeeRows[2].b.nominalYen, roundingFeeRows[2].differenceYen], [36, 35, 1],
  'displayed fee A minus fee B must equal the displayed difference, even at whole-yen rounding boundaries');
for (const row of [...withFees, ...roundingFeeRows]) {
  assert.equal(row.differenceYen, row.a.nominalYen - row.b.nominalYen);
  for (const scenario of [row.a, row.b]) {
    assert.equal(scenario.totalFeeImpactYen, row.noFeeYen - scenario.nominalYen);
    assert.equal(scenario.totalFeeImpactYen, scenario.directFeesYen + scenario.compoundingEffectYen);
  }
}
assert.throws(() => compareFeeHorizons(base, 10_000, [0]));
assert.throws(() => compareFeeHorizons(base, -1));
const scheduleBase = { ...base, targetToday: 1_200_000, years: 2 };
const schedule = { initialMonthlyYen: 10_000, laterMonthlyYen: 20_000, changeAfterYears: 1, pauseAfterYears: 1, pauseMonths: 3 };
const altered = projectContributionSchedule(scheduleBase, schedule);
assert.equal(altered.contributedYen, 10_000 * 12 + 20_000 * 9);
assert.equal(altered.nominalYen, altered.contributedYen);
assert.equal(altered.activeMonths, 21);
assert.equal(altered.shortfallYen, 1_200_000 - altered.nominalYen);
const sameAmount = { ...schedule, laterMonthlyYen: 10_000, pauseMonths: 0 };
const unchanged = projectContributionSchedule({ ...scheduleBase, grossAnnualPercent: 4, annualFeeLowPercent: 0.1, inflationAnnualPercent: 2 }, sameAmount);
const existing = evaluateMonthlyBudget({ ...scheduleBase, grossAnnualPercent: 4, annualFeeLowPercent: 0.1, inflationAnnualPercent: 2 }, 10_000);
assert.equal(unchanged.nominalYen, existing.projectedA);
const fractionalSchedule = projectContributionSchedule(fractionalBoundary, {
  initialMonthlyYen: 8_205, laterMonthlyYen: 8_205, changeAfterYears: 0,
  pauseAfterYears: 0, pauseMonths: 0,
});
assert.equal(fractionalSchedule.nominalYen, fractionalSchedule.targetYen,
  'whole-yen displays can match although the unrounded future value misses the target');
assert.equal(fractionalSchedule.shortfallYen, nearGoal.shortfallA,
  'a constant contribution schedule must agree with the monthly budget result at the same boundary');
assert.equal(fractionalSchedule.shortfallYen, 1);
assert.equal(projectContributionSchedule(scheduleBase, { ...schedule, changeAfterYears: 0, pauseMonths: 0 }).contributedYen, 240_000);
assert.ok(unchanged.realYen < unchanged.nominalYen);
assert.throws(() => projectContributionSchedule(scheduleBase, { ...schedule, pauseAfterYears: 2 }));
assert.throws(() => projectContributionSchedule(scheduleBase, { ...schedule, initialMonthlyYen: -1 }));
assert.throws(() => projectContributionSchedule(scheduleBase, { ...schedule, changeAfterYears: 1.5 }));
assert.throws(() => projectContributionSchedule(scheduleBase, { ...schedule, changeAfterYears: 2 }), /積立終了より前/,
  'a changed monthly amount cannot start after the final deposit');
assert.equal(projectContributionSchedule(scheduleBase, { ...sameAmount, changeAfterYears: 2 }).nominalYen,
  projectContributionSchedule(scheduleBase, { ...sameAmount, changeAfterYears: 0 }).nominalYen,
  'legacy same-amount plans at the horizon remain valid');
const yearlyBonus = projectAnnualBonus({ ...base, years: 2, targetToday: 120_000 }, 5_000, 60_000, 12);
assert.equal(yearlyBonus.contributedYen, 240_000);
assert.equal(yearlyBonus.nominalYen, 240_000);
assert.equal(yearlyBonus.reachedMonth, 12);
assert.equal(projectAnnualBonus(base, 10_000, 0, 12).reachedMonth, 12);
assert.equal(projectAnnualBonus({ ...base, inflationAnnualPercent: 10 }, 10_000, 0, 12).reachedMonth, null);
const firstMonth = projectAnnualBonus(base, 0, 120_000, 1);
assert.equal(firstMonth.reachedMonth, 1);
assert.equal(projectAnnualBonus(base, 0, 120_000, 12).reachedMonth, 12);
const fractionalBonusGoal = projectAnnualBonus({ ...base, targetToday: 100_000, inflationAnnualPercent: 0.00001 },
  0, 100_000, 12);
assert.deepEqual([fractionalBonusGoal.nominalYen, fractionalBonusGoal.targetYen,
  fractionalBonusGoal.heldFromMonth, fractionalBonusGoal.shortfallYen], [100_000, 100_000, null, 1],
  'a rounded equal final balance still needs one whole yen to cover the inflation-adjusted goal');
const negligibleInflation = projectAnnualBonus({ ...base, targetToday: 100_000, inflationAnnualPercent: 1e-12 },
  0, 100_000, 12);
assert.deepEqual([negligibleInflation.reachedMonth, negligibleInflation.heldFromMonth, negligibleInflation.shortfallYen],
  [12, 12, 0], 'floating-point noise below the shortage tolerance cannot mark an otherwise funded deadline as missed');
const crossedThenLost = projectAnnualBonus({ ...base, targetToday: 100_000, years: 40,
  grossAnnualPercent: -20, inflationAnnualPercent: 10 }, 0, 110_000, 1);
assert.equal(crossedThenLost.reachedMonth, 1, 'a large early deposit initially reaches the contemporaneous target');
assert.equal(crossedThenLost.heldFromMonth, null, 'a past crossing is not a deadline achievement');
assert.ok(crossedThenLost.shortfallYen > 0, 'the period-end shortage is still visible after a past crossing');
assert.equal(firstMonth.heldFromMonth, 1, 'a maintained target records the beginning of its unbroken streak');
assert.throws(() => projectAnnualBonus(base, 10_000, -1, 12));
assert.throws(() => projectAnnualBonus(base, 10_000, 0, 0));
assert.throws(() => projectAnnualBonus(base, 10_000, 0, 12.5));
for (const bad of [{ ...base, years: 0 }, { ...base, grossAnnualPercent: Number.NaN }, { ...base, annualFeeLowPercent: -1 }]) {
  assert.throws(() => projectGoal(bad));
}
console.log("assumption-only goal calculator cases pass");

// An exact monthly amount must not be rounded 1 yen up by binary inflation.
// The budget solver already found no shortage at 10,075; keep the two tools consistent.
const exactInflation = { ...base, inflationAnnualPercent: 0.75 };
assert.equal(projectGoal(exactInflation).monthlyA, 10_075);
assert.equal(projectGoal(exactInflation).monthlyB, 10_075);
assert.equal(evaluateMonthlyBudget(exactInflation, 10_075).shortfallA, 0);
assert.equal(evaluateMonthlyBudget(exactInflation, 10_074).shortfallA, 12);
const fineExactMonth = { ...base, inflationAnnualPercent: 0.00001 };
assert.equal(projectGoal(fineExactMonth).monthlyA, 10_001, 'retain real sub-basis-point inflation');

// Exact positive/negative rates, many lengths and principals, including
// start-delay. Independent BigInt oracle for zero-return, zero-fee rows.
let exactRatioCases=0;
for(let years=1;years<=40;years++) for(let bp=-200;bp<=1000;bp+=25) for(let amount=120_000;amount<2_000_000;amount+=120_000){
  const numerator=BigInt(amount)*BigInt(10_000+bp)**BigInt(years);
  const denominator=10_000n**BigInt(years)*BigInt(years*12);
  const expected=Number((numerator+denominator-1n)/denominator);
  const input={...base,targetToday:amount,years,inflationAnnualPercent:bp/100};
  const result=projectGoal(input);
  assert.equal(result.monthlyA,expected);
  assert.equal(result.monthlyB,expected);
  if(years>5){
    const delayedDenominator=10_000n**BigInt(years)*BigInt((years-5)*12);
    const delayedExpected=Number((numerator+delayedDenominator-1n)/delayedDenominator);
    assert.equal(compareStartDelay(input,5)?.monthlyDelayed,delayedExpected);
  }
  exactRatioCases++;
}
console.log(`Exact no-return inflation oracle: ${exactRatioCases} combinations (monthly A/B and start delay)`);
