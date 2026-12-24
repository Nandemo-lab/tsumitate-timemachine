import assert from "node:assert/strict";
import { build } from "esbuild";

const result = await build({ entryPoints: ["lib/dual-goal-budget.ts"], bundle: true, format: "esm", platform: "node", write: false });
const { compareDualGoalBudget, compareThreeGoalBudget, compareThreeGoalBudgetChange, compareThreeGoalBudgetReallocations } = await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`);
const input = { earlyTargetToday: 1_200_000, earlyYears: 2, laterTargetToday: 2_400_000, laterYears: 4, monthlyBudgetYen: 100_000, earlyAllocationYen: 50_000, grossAnnualPercent: 0, annualFeePercent: 0, inflationAnnualPercent: 0 };
const both = compareDualGoalBudget(input);
assert.equal(both.early.projectedYen, 1_200_000);
assert.equal(both.later.projectedYen, 3_600_000); // 2y at 50k, 2y at 100k
assert.equal(both.early.shortfallYen, 0);
assert.equal(both.later.shortfallYen, 0);
const singleRounding = compareDualGoalBudget({ ...input, earlyTargetToday: 120_000, earlyYears: 2,
  laterTargetToday: 200_000, laterYears: 4, monthlyBudgetYen: 2, earlyAllocationYen: 1,
  initialYen: 26, earlyInitialYen: 13, grossAnnualPercent: 1, annualFeePercent: 0 });
assert.equal(singleRounding.early.projectedYen, 38, 'initial asset and deposits compound together before rounding');
const laterRounding = compareDualGoalBudget({ ...input, earlyTargetToday: 120_000, earlyYears: 2,
  laterTargetToday: 200_000, laterYears: 4, monthlyBudgetYen: 2, earlyAllocationYen: 1,
  initialYen: 200_000, earlyInitialYen: 100_000, grossAnnualPercent: 1, annualFeePercent: 0 });
assert.equal(laterRounding.later.projectedYen, 104_134, 'late pot keeps the fractional growth of deposits and assets until its deadline');
const precision = compareDualGoalBudget({ ...input, earlyTargetToday: 100_012, earlyYears: 2,
  laterTargetToday: 100_044, laterYears: 3, grossAnnualPercent: 1, annualFeePercent: 0.1,
  inflationAnnualPercent: 1.7, monthlyBudgetYen: 10_000, earlyAllocationYen: 5_000 });
assert.equal(precision.early.targetYen, 103_441);
assert.equal(precision.early.requiredMonthlyYen, 4_271, 'display rounding must not understate the actual monthly requirement');
assert.equal(precision.later.requiredMonthlyIfConstantYen, 2_884, 'the later deadline uses its own unrounded target');
const roundedEqual = compareDualGoalBudget({ ...input, earlyTargetToday: 100_000,
  laterTargetToday: 100_000, earlyYears: 1, laterYears: 2, monthlyBudgetYen: 0,
  earlyAllocationYen: 0, initialYen: 100_000, earlyInitialYen: 100_000,
  inflationAnnualPercent: 0.0001 });
assert.deepEqual([roundedEqual.early.targetYen, roundedEqual.early.projectedYen,
  roundedEqual.early.shortfallYen], [100_000, 100_000, 1],
  'equal rounded labels must not hide a fractional-yen miss of the exact deadline target');
const allocated = compareDualGoalBudget({ ...input, initialYen: 300_000, earlyInitialYen: 100_000 });
assert.equal(allocated.early.initialYen, 100_000);
assert.equal(allocated.later.initialYen, 200_000);
assert.equal(allocated.early.projectedYen, 1_300_000);
assert.equal(allocated.later.projectedYen, 3_800_000);
assert.equal(allocated.early.projectedYen + allocated.later.projectedYen - both.early.projectedYen - both.later.projectedYen, 300_000, "total current assets counted once");
const growing = compareDualGoalBudget({ ...input, grossAnnualPercent: 4, initialYen: 300_000, earlyInitialYen: 100_000 });
const noAssetsGrowing = compareDualGoalBudget({ ...input, grossAnnualPercent: 4 });
assert.equal(growing.early.projectedYen - noAssetsGrowing.early.projectedYen, Math.round(100_000 * 1.04 ** 2));
assert.ok(Math.abs(growing.later.projectedYen - noAssetsGrowing.later.projectedYen - Math.round(200_000 * 1.04 ** 4)) <= 1,
  'subtracting two independently rounded final balances can differ by one yen');
const shortage = compareDualGoalBudget({ ...input, monthlyBudgetYen: 50_000, earlyAllocationYen: 40_000 });
assert.equal(shortage.early.shortfallYen, 240_000);
assert.equal(shortage.later.shortfallYen, 960_000); // 2y at 10k, 2y at 50k = 1.44m
assert.throws(() => compareDualGoalBudget({ ...input, earlyAllocationYen: 110_000 }));
assert.throws(() => compareDualGoalBudget({ ...input, earlyYears: 4 }));
assert.throws(() => compareDualGoalBudget({ ...input, monthlyBudgetYen: Number.NaN }));
assert.throws(() => compareDualGoalBudget({ ...input, initialYen: 100_000, earlyInitialYen: 100_001 }));
assert.throws(() => compareDualGoalBudget({ ...input, initialYen: Number.NaN }));
const three = { ...input, earlyTargetToday: 1_200_000, earlyYears: 2, middleTargetToday: 2_400_000, middleYears: 4,
  laterTargetToday: 5_000_000, laterYears: 6, monthlyBudgetYen: 100_000,
  earlyAllocationYen: 20_000, middleAllocationYen: 30_000,
  initialYen: 300_000, earlyInitialYen: 100_000, middleInitialYen: 50_000 };
const triple = compareThreeGoalBudget({ ...three, grossAnnualPercent: 0, annualFeePercent: 0, inflationAnnualPercent: 0 });
const threeRoundedEqualInput = { ...three, earlyTargetToday: 100_000,
  middleTargetToday: 100_000, laterTargetToday: 100_000,
  earlyYears: 1, middleYears: 2, laterYears: 3, monthlyBudgetYen: 0,
  earlyAllocationYen: 0, middleAllocationYen: 0, initialYen: 100_000,
  earlyInitialYen: 100_000, middleInitialYen: 0, inflationAnnualPercent: 0.0001 };
const threeRoundedEqual = compareThreeGoalBudget(threeRoundedEqualInput);
assert.deepEqual([threeRoundedEqual.early.targetYen, threeRoundedEqual.early.projectedYen,
  threeRoundedEqual.early.shortfallYen], [100_000, 100_000, 1]);
assert.equal(compareThreeGoalBudgetChange(threeRoundedEqualInput, {
  changeAfterYears: 0, changedBudgetYen: 0, pauseAfterYears: 0, pauseMonths: 0,
  expenseMonth: 0, expenseYen: 0, expenseGoal: 'early',
}).early.shortfallYen, 1, 'changed-household comparison uses the same unrounded deadline');
assert.deepEqual(triple.firstPeriod, [20_000, 30_000, 50_000]);
assert.deepEqual(triple.secondPeriod, [0, 50_000, 50_000]);
assert.deepEqual(triple.thirdPeriod, [0, 0, 100_000]);
assert.equal(triple.early.contributedYen, 480_000);
assert.equal(triple.middle.contributedYen, 1_920_000);
assert.equal(triple.later.contributedYen, 4_800_000);
assert.equal(triple.early.initialYen + triple.middle.initialYen + triple.later.initialYen, 300_000);
assert.equal(triple.early.contributedYen + triple.middle.contributedYen + triple.later.contributedYen, 100_000 * 72, "whole budget is contributed exactly once each month");
assert.equal(triple.early.projectedYen, 580_000);
assert.equal(triple.middle.projectedYen, 1_970_000);
assert.equal(triple.later.projectedYen, 4_950_000);
const shifted = compareThreeGoalBudget({ ...three, grossAnnualPercent: 0, annualFeePercent: 0, inflationAnnualPercent: 0, earlyAllocationYen: 30_000 });
assert.equal(shifted.early.projectedYen - triple.early.projectedYen, 240_000);
assert.equal(shifted.middle.projectedYen - triple.middle.projectedYen, 240_000, "early allocation moves to middle at first deadline");
assert.equal(shifted.later.projectedYen - triple.later.projectedYen, -480_000);
assert.throws(() => compareThreeGoalBudget({ ...three, middleYears: 2 }), /期限/);
assert.throws(() => compareThreeGoalBudget({ ...three, middleYears: 6 }), /期限/);
assert.throws(() => compareThreeGoalBudget({ ...three, middleAllocationYen: 90_000 }), /配分合計/);
assert.throws(() => compareThreeGoalBudget({ ...three, middleInitialYen: 250_000 }), /資産総額/);
const noChange = { changeAfterYears: 0, changedBudgetYen: 0, pauseAfterYears: 0, pauseMonths: 0,
  expenseMonth: 0, expenseYen: 0, expenseGoal: 'middle' };
const unchanged = compareThreeGoalBudgetChange({ ...three, grossAnnualPercent: 0, annualFeePercent: 0 }, noChange);
for (const goal of ['early', 'middle', 'later']) {
  assert.equal(unchanged[goal].projectedYen, triple[goal].projectedYen, `baseline for ${goal}`);
  assert.equal(unchanged[goal].contributedYen, triple[goal].contributedYen);
  assert.deepEqual([unchanged[goal].projectedDifferenceYen, unchanged[goal].shortfallDifferenceYen, unchanged[goal].contributedDifferenceYen], [0, 0, 0]);
}
const withFee = compareThreeGoalBudget(three);
const unchangedWithFee = compareThreeGoalBudgetChange(three, noChange);
for (const goal of ['early', 'middle', 'later']) assert.equal(unchangedWithFee[goal].projectedYen, withFee[goal].projectedYen, `fee applied once for ${goal}`);
const changed = compareThreeGoalBudgetChange({ ...three, grossAnnualPercent: 0, annualFeePercent: 0 }, {
  changeAfterYears: 1, changedBudgetYen: 50_000, pauseAfterYears: 1, pauseMonths: 3,
  expenseMonth: 13, expenseYen: 100_000, expenseGoal: 'middle',
});
const tinyAllocation = compareThreeGoalBudgetChange({ ...three, grossAnnualPercent: 0, annualFeePercent: 0,
  initialYen: 0, earlyInitialYen: 0, middleInitialYen: 0, monthlyBudgetYen: 3,
  earlyAllocationYen: 1, middleAllocationYen: 1 }, {
  ...noChange, changeAfterYears: 1, changedBudgetYen: 1,
});
assert.deepEqual([tinyAllocation.early.contributedYen, tinyAllocation.middle.contributedYen,
  tinyAllocation.later.contributedYen], [16, 32, 48],
  'a one-yen revised monthly budget must circulate across all active goals, not flow entirely to the late pot');
assert.equal(tinyAllocation.early.contributedYen + tinyAllocation.middle.contributedYen + tinyAllocation.later.contributedYen,
  12 * 3 + 60, 'the monthly household budget is conserved after the change');
assert.equal(changed.early.initialYen + changed.middle.initialYen + changed.later.initialYen, 300_000);
assert.equal(changed.early.contributedYen + changed.middle.contributedYen + changed.later.contributedYen,
  12 * 100_000 + (60 - 3) * 50_000, 'household monthly budget counted once, paused months excluded');
assert.equal(changed.middle.extraExpensePaidYen, 100_000);
assert.equal(changed.middle.extraExpenseUnfundedYen, 0);
assert.equal(changed.early.extraExpensePaidYen + changed.later.extraExpensePaidYen, 0, 'expense subtracted from exactly one pot');
assert.equal(changed.middle.projectedYen, changed.middle.initialYen + changed.middle.contributedYen - 100_000);
for (const goal of ['early', 'middle', 'later']) {
  assert.equal(changed[goal].projectedDifferenceYen, changed[goal].projectedYen - triple[goal].projectedYen);
  assert.equal(changed[goal].shortfallDifferenceYen, changed[goal].shortfallYen - triple[goal].shortfallYen);
}
assert.equal(['early', 'middle', 'later'].reduce((sum, goal) => sum + changed[goal].projectedDifferenceYen, 0),
  -3_250_000, 'budget reductions, pause and one expense are counted once across separate pots');
const unavailable = compareThreeGoalBudgetChange({ ...three, grossAnnualPercent: 0, annualFeePercent: 0 }, {
  ...noChange, expenseMonth: 1, expenseYen: 250_000, expenseGoal: 'early',
});
assert.equal(unavailable.early.extraExpensePaidYen, 100_000, 'expense before that month contribution');
assert.equal(unavailable.early.extraExpenseUnfundedYen, 150_000);
const fractionalHolding = compareThreeGoalBudgetChange({ ...three, earlyTargetToday: 100_000,
  middleTargetToday: 100_000, laterTargetToday: 100_000, grossAnnualPercent: -20,
  annualFeePercent: 0, monthlyBudgetYen: 0, earlyAllocationYen: 0,
  middleAllocationYen: 0, initialYen: 1, earlyInitialYen: 1, middleInitialYen: 0 }, {
  ...noChange, expenseMonth: 13, expenseYen: 1, expenseGoal: 'early',
});
assert.equal(fractionalHolding.early.extraExpensePaidYen, 0,
  'a sub-yen holding after a loss cannot pay a whole-yen expense');
assert.equal(fractionalHolding.early.extraExpenseUnfundedYen, 1,
  'unfunded cash spending remains a whole-yen amount');
assert.equal(fractionalHolding.early.projectedYen, 1,
  'the fractional holding is retained and continues accruing after an unpaid expense');
const almostOneYen = compareThreeGoalBudgetChange({ ...three, earlyTargetToday: 100_000,
  middleTargetToday: 100_000, laterTargetToday: 100_000, grossAnnualPercent: -0.000001,
  annualFeePercent: 0, monthlyBudgetYen: 0, earlyAllocationYen: 0,
  middleAllocationYen: 0, initialYen: 1, earlyInitialYen: 1, middleInitialYen: 0 }, {
  ...noChange, expenseMonth: 2, expenseYen: 1, expenseGoal: 'early',
});
assert.deepEqual([almostOneYen.early.extraExpensePaidYen, almostOneYen.early.extraExpenseUnfundedYen], [0, 1],
  'a holding infinitesimally below one yen still cannot settle a whole-yen cash expense');
assert.throws(() => compareThreeGoalBudgetChange(three, { ...noChange, expenseMonth: 30, expenseYen: 1, expenseGoal: 'early' }), /支払期限/);
assert.throws(() => compareThreeGoalBudgetChange(three, { ...noChange, expenseMonth: 13, expenseYen: 0 }), /年月と金額/,
  'a dated one-off expense cannot silently disappear because its amount is zero');
assert.throws(() => compareThreeGoalBudgetChange(three, { ...noChange, expenseMonth: 0, expenseYen: 1 }), /年月と金額/,
  'a positive expense needs a month within the horizon');
assert.throws(() => compareThreeGoalBudgetChange(three, { ...noChange, changeAfterYears: 1, changedBudgetYen: 10_000_001 }), /年月と金額/);
assert.throws(() => compareThreeGoalBudgetChange(three, { ...noChange, changedBudgetYen: 50_000 }), /年月と金額/, 'year zero cannot silently ignore a changed budget');
const changedConditions = { changeAfterYears: 1, changedBudgetYen: 50_000, pauseAfterYears: 1, pauseMonths: 3,
  expenseMonth: 13, expenseYen: 100_000, expenseGoal: 'middle' };
const reallocations = compareThreeGoalBudgetReallocations({ ...three, grossAnnualPercent: 0, annualFeePercent: 0 }, changedConditions, 10_000);
assert.deepEqual(reallocations.current, changed, 'current row must reproduce the original changed-household scenario');
for (const goal of ['early', 'middle']) {
  const option = reallocations[goal];
  assert.equal(option.early.contributedYen + option.middle.contributedYen + option.later.contributedYen,
    changed.early.contributedYen + changed.middle.contributedYen + changed.later.contributedYen,
    `${goal}: allocation changes do not change the household budget or the paused months`);
  assert.equal(option.early.initialYen + option.middle.initialYen + option.later.initialYen, 300_000);
  assert.equal(option.middle.extraExpensePaidYen + option.middle.extraExpenseUnfundedYen, 100_000,
    `${goal}: the one-off expense stays in the chosen pot and is not hidden by a reallocation`);
}
assert.equal(reallocations.early.early.contributedYen - changed.early.contributedYen, 165_000,
  '10k shift for the first year, 5k shift after a halved budget, excluding three paused months');
assert.equal(reallocations.early.middle.contributedYen - changed.middle.contributedYen, 120_000,
  'only the early monthly contribution redirects to middle after the early deadline');
assert.equal(reallocations.early.later.contributedYen - changed.later.contributedYen, -285_000);
assert.equal(reallocations.middle.early.contributedYen, changed.early.contributedYen);
assert.equal(reallocations.middle.middle.contributedYen - changed.middle.contributedYen, 285_000);
assert.equal(reallocations.middle.later.contributedYen - changed.later.contributedYen, -285_000);
assert.throws(() => compareThreeGoalBudgetReallocations(three, changedConditions, 50_001), /初期配分の残額/);
assert.throws(() => compareThreeGoalBudgetReallocations(three, changedConditions, Number.NaN), /月額振替/);
console.log("Dual goal budget arithmetic: passed");
