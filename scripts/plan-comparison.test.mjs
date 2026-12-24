import assert from "node:assert/strict";
import { build } from "esbuild";

const result = await build({ entryPoints: ["lib/plan-comparison.ts"], bundle: true, format: "esm", platform: "node", write: false });
const { compareContributionPlans } = await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`);
const base = { targetToday: 120_000, years: 1, grossAnnualPercent: 0, inflationAnnualPercent: 0, annualFeeLowPercent: 0, annualFeeHighPercent: 0 };
const plan = { monthlyBeforeYen: 10_000, monthlyAfterYen: 10_000, changeAfterMonth: 0, pauseStartMonth: 0, pauseMonths: 0, annualExtraYen: 0, annualExtraMonth: 12 };
const equal = compareContributionPlans(base, [plan, plan]);
assert.equal(equal[0].nominalYen, 120_000);
assert.equal(equal[0].contributedYen, 120_000);
assert.equal(equal[0].reachedMonth, 12);
assert.deepEqual(equal[0], equal[1]);
const third = compareContributionPlans(base, [plan, { ...plan, monthlyBeforeYen: 5_000 }, { ...plan, monthlyBeforeYen: 15_000 }]);
assert.deepEqual(third.map(row => row.contributedYen), [120_000, 60_000, 180_000]);
assert.deepEqual(third.map(row => row.nominalYen), [120_000, 60_000, 180_000]);
assert.equal(equal[0].checkpoints.length, 1);
const pause = compareContributionPlans(base, [plan, { ...plan, pauseStartMonth: 6, pauseMonths: 3 }]);
assert.equal(pause[1].contributedYen, 90_000);
assert.equal(pause[1].shortfallYen, 30_000);
assert.equal(pause[1].reachedMonth, null);
const change = compareContributionPlans(base, [plan, { ...plan, changeAfterMonth: 6, monthlyAfterYen: 5_000, annualExtraYen: 12_000 }]);
assert.equal(change[1].contributedYen, 102_000);
const pausedBonus = compareContributionPlans(base, [plan, { ...plan, annualExtraYen: 12_000, pauseStartMonth: 11, pauseMonths: 1 }]);
assert.equal(pausedBonus[1].contributedYen, 110_000, "pause stops annual addition too");
const spending = compareContributionPlans(base, [plan, { ...plan, spendingMonth: 6, spendingYen: 50_000 }]);
assert.equal(spending[1].spentYen, 50_000);
assert.equal(spending[1].nominalYen, 70_000);
assert.equal(spending[1].contributedYen, 120_000);
const unfunded = compareContributionPlans(base, [plan, { ...plan, spendingMonth: 1, spendingYen: 50_000 }]);
assert.equal(unfunded[1].spentYen, 10_000);
assert.equal(unfunded[1].unfundedSpendingYen, 40_000);
assert.equal(unfunded[1].nominalYen, 110_000);
const fractionalExpense = compareContributionPlans({ ...base, grossAnnualPercent: -20 }, [
  { ...plan, monthlyBeforeYen: 0 },
  { ...plan, monthlyBeforeYen: 0, spendingMonth: 2, spendingYen: 1 },
], 1)[1];
assert.deepEqual([fractionalExpense.spentYen, fractionalExpense.unfundedSpendingYen], [0, 1],
  'a sub-yen invested holding cannot be reported as a partially paid one-yen expense');
assert.ok(fractionalExpense.checkpoints[0].nominalYen > 0,
  'the fractional holding stays invested rather than disappearing on the unfunded expense');
const inflation = compareContributionPlans({ ...base, years: 2, inflationAnnualPercent: 2 }, [plan, plan]);
assert.ok(inflation[0].realYen < inflation[0].nominalYen);
const fractionalTarget = compareContributionPlans({ ...base, inflationAnnualPercent: 0.00001 }, [plan, plan])[0];
assert.equal(fractionalTarget.nominalYen, 120_000);
assert.equal(fractionalTarget.shortfallYen, 1, 'rounding the displayed target must not erase a real fraction-of-yen gap');
assert.equal(fractionalTarget.subYenShortfall, true);
assert.equal(fractionalTarget.heldFromMonth, null, 'the deadline classification agrees with the unrounded shortfall');
const negligibleInflation = compareContributionPlans({ ...base, targetToday: 100_000,
  inflationAnnualPercent: 1e-12 }, [
  { ...plan, monthlyBeforeYen: 0, monthlyAfterYen: 0, annualExtraYen: 100_000 },
  { ...plan, monthlyBeforeYen: 0, monthlyAfterYen: 0, annualExtraYen: 100_000 },
])[0];
assert.deepEqual([negligibleInflation.reachedMonth, negligibleInflation.heldFromMonth,
  negligibleInflation.atOrAboveTargetMonths, negligibleInflation.shortfallYen], [12, 12, 1, 0],
  'the last-month target check agrees with a zero-yen shortfall after discarding only floating-point noise');
assert.equal(equal[0].shortfallYen, 0, 'an exact target remains fully funded');
const withAssets = compareContributionPlans(base, [plan, { ...plan, spendingMonth: 1, spendingYen: 50_000 }], 100_000);
assert.equal(withAssets[0].nominalYen, 220_000);
assert.equal(withAssets[0].contributedYen, 120_000, "existing assets are not new deposits");
assert.equal(withAssets[0].reachedMonth, 2);
assert.equal(withAssets[1].nominalYen, 170_000);
assert.equal(withAssets[1].unfundedSpendingYen, 0);
assert.equal(withAssets[1].initialYen, 100_000);
const crossedThenSpent = compareContributionPlans(base, [plan, { ...plan, spendingMonth: 3, spendingYen: 50_000 }], 100_000)[1];
assert.equal(crossedThenSpent.reachedMonth, 2, "first crossing remains a historical fact");
assert.equal(crossedThenSpent.heldFromMonth, 7, "expense breaks the initial crossing until recovery");
assert.equal(crossedThenSpent.atOrAboveTargetMonths, 7);
const crossedThenFell = compareContributionPlans(base, [plan, { ...plan, spendingMonth: 12, spendingYen: 110_000 }], 100_000)[1];
assert.equal(crossedThenFell.reachedMonth, 2);
assert.equal(crossedThenFell.heldFromMonth, null, "first crossing does not imply the goal is met at deadline");
assert.equal(crossedThenFell.shortfallYen, 10_000);
assert.equal(equal[0].heldFromMonth, 12);
assert.equal(equal[0].atOrAboveTargetMonths, 1);
const decliningFromTarget = compareContributionPlans({ ...base, grossAnnualPercent: -20 },
  [{ ...plan, monthlyBeforeYen: 0 }, { ...plan, monthlyBeforeYen: 0 }], 120_000)[0];
assert.equal(decliningFromTarget.metAtStart, true,
  'the initial asset already meets the goal before any month-end return');
assert.equal(decliningFromTarget.reachedMonth, null,
  'later monthly checks can all fail without erasing the starting achievement');
assert.equal(decliningFromTarget.heldFromMonth, null);
assert.equal(equal[0].metAtStart, false);
assert.throws(() => compareContributionPlans(base, [plan, plan], -1));
assert.throws(() => compareContributionPlans(base, [plan, plan], 1_000_000_001));
assert.throws(() => compareContributionPlans(base, [plan, plan], Number.NaN));
assert.throws(() => compareContributionPlans(base, [plan]));
assert.throws(() => compareContributionPlans(base, [plan, { ...plan, monthlyBeforeYen: Number.NaN }]));
assert.throws(() => compareContributionPlans(base, [plan, { ...plan, pauseStartMonth: 12, pauseMonths: 1 }]));
assert.throws(() => compareContributionPlans(base, [plan, { ...plan, changeAfterMonth: 12, monthlyAfterYen: 20_000 }]), /積立終了より前/,
  'a change after the final month cannot be silently ignored');
assert.equal(compareContributionPlans(base, [plan, { ...plan, changeAfterMonth: 12 }])[1].contributedYen, 120_000,
  'legacy same-amount plans at the horizon remain valid');
assert.throws(() => compareContributionPlans(base, [plan, { ...plan, annualExtraMonth: 13 }]));
assert.throws(() => compareContributionPlans(base, [plan, { ...plan, spendingMonth: 6, spendingYen: 0 }]));
assert.throws(() => compareContributionPlans(base, [plan, { ...plan, spendingMonth: 6, spendingYen: Number.NaN }]));
console.log("Plan comparison arithmetic: passed");
