import assert from "node:assert/strict";
import { build } from "esbuild";

const built = await build({ entryPoints: ["lib/withdrawal-simulation.ts"], bundle: true, format: "esm", platform: "node", write: false });
const { compareWithdrawalShockTiming, projectWithdrawal, requiredStartingAssets, requiredStartingAssetsUnderShock, sustainableMonthlyWithdrawal, sustainableMonthlyWithdrawalUnderShock } = await import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString("base64")}`);

const base = { initialYen: 1_200_000, monthlyYen: 100_000, years: 1, annualReturnPercent: 0, annualInflationPercent: 0 };
assert.deepEqual(projectWithdrawal(base).shortfallMonth, null);
assert.equal(projectWithdrawal(base).endingBalance, 0);
assert.equal(projectWithdrawal(base).endingBalanceTodayYen, 0);
assert.equal(projectWithdrawal(base).totalWithdrawn, 1_200_000);
assert.deepEqual(projectWithdrawal(base).yearly[0], { year: 1, balance: 0, withdrawn: 1_200_000,
  incomeAppliedYen: 0, regularUnfundedYen: 0, expenseUnfundedYen: 0 });
const flatBalance = projectWithdrawal({ ...base, initialYen: 1_000_000, monthlyYen: 0, years: 2, annualInflationPercent: 2 });
assert.equal(flatBalance.endingBalance, 1_000_000);
assert.equal(flatBalance.endingBalanceTodayYen, Math.floor(1_000_000 / 1.02 ** 2),
  'the nominal balance is deflated over the selected horizon without changing the cash balance');
const fallingPrices = projectWithdrawal({ ...base, initialYen: 1_000_000, monthlyYen: 0, years: 2, annualInflationPercent: -2 });
assert.ok(fallingPrices.endingBalanceTodayYen > fallingPrices.endingBalance,
  'negative inflation increases purchasing power while leaving nominal balance intact');
assert.equal(projectWithdrawal(base).regularUnfundedYen, 0);
assert.deepEqual(projectWithdrawal({ ...base, expenseYear: 0, expenseYen: 0 }), projectWithdrawal(base), 'disabled one-off expense preserves old results');
assert.deepEqual(projectWithdrawal({ ...base, incomeStartYear: 0, incomeEndYear: 0, monthlyIncomeYen: 0 }), projectWithdrawal(base),
  'disabled outside income preserves all prior results');
assert.equal(projectWithdrawal({ ...base, monthlyYen: 100_001 }).shortfallMonth, 12);
assert.deepEqual([
  projectWithdrawal({ ...base, monthlyYen: 100_001 }).firstRegularShortfallMonth,
  projectWithdrawal({ ...base, monthlyYen: 100_001 }).firstExpenseShortfallMonth,
], [12, null], 'regular-spending shortage identifies its own first month');
assert.equal(projectWithdrawal({ ...base, monthlyYen: 100_001 }).regularUnfundedYen, 12);
assert.equal(sustainableMonthlyWithdrawal(base), 100_000);
const monthlyPlan = Object.fromEntries(Object.entries(base).filter(([key]) => key !== "initialYen"));
assert.equal(requiredStartingAssets(monthlyPlan), 1_200_000, 'zero-return regular withdrawals require exactly the nominal sum');
assert.equal(requiredStartingAssets({ ...monthlyPlan, expenseYear: 1, expenseYen: 120_000 }), 1_320_000,
  'an extra payment is funded in addition to twelve regular withdrawals');
assert.equal(requiredStartingAssets({ ...monthlyPlan, monthlyYen: 0 }), 0);
assert.equal(requiredStartingAssets({ ...monthlyPlan, monthlyYen: 10_000_000, years: 50 }), null,
  'the 10億円 input ceiling must not be misreported as sufficient');
const ratePlan = { ...monthlyPlan, years: 5, annualReturnPercent: 3, annualInflationPercent: 2 };
const minimum = requiredStartingAssets(ratePlan);
assert.ok(minimum !== null && minimum > 0);
assert.equal(projectWithdrawal({ ...ratePlan, initialYen: minimum }).shortfallMonth, null);
assert.notEqual(projectWithdrawal({ ...ratePlan, initialYen: minimum - 1 }).shortfallMonth, null,
  'binary search returns the least whole-yen balance that funds every requested month');
assert.equal(projectWithdrawal({ ...base, annualInflationPercent: 2 }).shortfallMonth, 12);
assert.equal(projectWithdrawal({ ...base, initialYen: 0, monthlyYen: 1 }).shortfallMonth, 1);
assert.equal(projectWithdrawal({ ...base, annualReturnPercent: -10 }).shortfallMonth, 12);
const fractionalShortfall = { initialYen: 12, monthlyYen: 1, years: 1, annualReturnPercent: 0, annualInflationPercent: 0.00001 };
assert.equal(projectWithdrawal(fractionalShortfall).regularUnfundedYen, 1, 'fractional yen shortage rounds up to a whole-yen unmet amount');
assert.equal(projectWithdrawal(fractionalShortfall).shortfallMonth, 12, 'an unmet withdrawal must name its first shortfall month');
assert.equal(sustainableMonthlyWithdrawal(fractionalShortfall), 0, 'the one-yen starting amount cannot be labeled fully funded');
const harmlessNoise = { ...fractionalShortfall, annualInflationPercent: 0.000001 };
assert.equal(projectWithdrawal(harmlessNoise).regularUnfundedYen, 0, 'less than rounding tolerance is not an unpaid yen');
assert.equal(projectWithdrawal(harmlessNoise).shortfallMonth, null, 'floating point noise does not become a shortfall month');
const tinyExpenseNoise = projectWithdrawal({ initialYen: 101, monthlyYen: 0, years: 2,
  annualReturnPercent: -0.00000001, annualInflationPercent: 0, expenseYear: 2, expenseYen: 101 });
assert.deepEqual([tinyExpenseNoise.expensePaidYen, tinyExpenseNoise.expenseUnfundedYen,
  tinyExpenseNoise.totalWithdrawn, tinyExpenseNoise.shortfallMonth], [101, 0, 101, null], 'rounding noise cannot display a paid expense as 100 yen without a shortfall');
const actualExpenseShortfall = projectWithdrawal({ initialYen: 101, monthlyYen: 0, years: 2,
  annualReturnPercent: -0.000001, annualInflationPercent: 0, expenseYear: 2, expenseYen: 101 });
assert.deepEqual([actualExpenseShortfall.expensePaidYen, actualExpenseShortfall.expenseUnfundedYen,
  actualExpenseShortfall.shortfallMonth], [100, 1, 13], 'a real fractional expense shortfall reconciles to the requested yen amount');
const fractionalHoldingAfterExpense = projectWithdrawal({ initialYen: 1, monthlyYen: 0, years: 50,
  annualReturnPercent: 20, annualInflationPercent: 0, expenseYear: 2, expenseYen: 2 });
assert.deepEqual([fractionalHoldingAfterExpense.expensePaidYen, fractionalHoldingAfterExpense.expenseUnfundedYen,
  fractionalHoldingAfterExpense.totalWithdrawn, fractionalHoldingAfterExpense.shortfallMonth], [1, 1, 1, 13]);
assert.equal(fractionalHoldingAfterExpense.endingBalance, 1_516,
  'paying one whole yen from a 1.2-yen holding must leave 0.2 yen invested for later growth');
assert.throws(() => projectWithdrawal({ ...base, years: 0 }), RangeError);
assert.throws(() => projectWithdrawal({ ...base, annualReturnPercent: Number.NaN }), RangeError);
const stressInputs = { ...base, initialYen: 2_000_000, monthlyYen: 30_000, years: 3, annualReturnPercent: 8 };
const stress = compareWithdrawalShockTiming(stressInputs);
assert.ok(stress.early.endingBalance < stress.late.endingBalance, "same returns ordered early/late differ during withdrawals");
assert.deepEqual(compareWithdrawalShockTiming(stressInputs, 8).early, projectWithdrawal(stressInputs));
assert.deepEqual(compareWithdrawalShockTiming(stressInputs, 8).late, projectWithdrawal(stressInputs));
const stressCeiling = sustainableMonthlyWithdrawalUnderShock(stressInputs);
assert.ok(stressCeiling < sustainableMonthlyWithdrawal(stressInputs), 'the two-order shock ceiling is more conservative than the constant-return ceiling');
for (const scenario of Object.values(compareWithdrawalShockTiming({ ...stressInputs, monthlyYen: stressCeiling }))) {
  assert.equal(scenario.shortfallMonth, null);
}
assert.ok(Object.values(compareWithdrawalShockTiming({ ...stressInputs, monthlyYen: stressCeiling + 1 })).some(row => row.shortfallMonth !== null));
assert.equal(sustainableMonthlyWithdrawalUnderShock({ ...stressInputs, expenseYear: 1, expenseYen: 3_000_000 }), null);
assert.equal(sustainableMonthlyWithdrawalUnderShock({ ...stressInputs, annualReturnPercent: 8 }, 8), sustainableMonthlyWithdrawal(stressInputs));
const stressPlan = Object.fromEntries(Object.entries(stressInputs).filter(([key]) => key !== 'initialYen'));
const shockMinimum = requiredStartingAssetsUnderShock(stressPlan);
assert.ok(shockMinimum !== null && shockMinimum > requiredStartingAssets(stressPlan));
for (const scenario of Object.values(compareWithdrawalShockTiming({ ...stressPlan, initialYen: shockMinimum }))) {
  assert.equal(scenario.shortfallMonth, null, 'the stress-bound starting balance funds both orders');
}
assert.ok(Object.values(compareWithdrawalShockTiming({ ...stressPlan, initialYen: shockMinimum - 1 })).some(row => row.shortfallMonth !== null),
  'one yen less must fail in at least one order');
assert.equal(requiredStartingAssetsUnderShock(stressPlan, 8), requiredStartingAssets(stressPlan),
  'identical rates make the shock-order bound equal the constant-return bound');
assert.equal(requiredStartingAssetsUnderShock({ ...stressPlan, monthlyYen: 0, expenseYear: 0, expenseYen: 0 }), 0);
assert.equal(requiredStartingAssetsUnderShock({ ...stressPlan, monthlyYen: 10_000_000, years: 50 }), null,
  'the supported starting-balance limit remains explicit');
assert.throws(() => requiredStartingAssetsUnderShock(stressPlan, Number.NaN), RangeError);
assert.throws(() => sustainableMonthlyWithdrawalUnderShock(base), RangeError);
assert.throws(() => compareWithdrawalShockTiming(base), RangeError);
assert.throws(() => compareWithdrawalShockTiming(stressInputs, Number.NaN), RangeError);
const delayedIncome = projectWithdrawal({ ...base, initialYen: 1_200, monthlyYen: 100, years: 2,
  incomeStartYear: 2, monthlyIncomeYen: 100 });
assert.deepEqual([delayedIncome.shortfallMonth, delayedIncome.endingBalance, delayedIncome.totalWithdrawn,
  delayedIncome.incomeAppliedYen], [null, 0, 1_200, 1_200],
  'income beginning in year two offsets only regular spending from month 13 onward');
assert.deepEqual(delayedIncome.yearly.map(row => [row.withdrawn, row.incomeAppliedYen]), [[1_200, 0], [1_200, 1_200]],
  'annual rows reconcile asset withdrawals and outside income separately');
// The retirement guide's gross-spending example: 25万円 for all 72 months,
// with 10万円 of outside income only from the start of year six.
const retirementExample = { initialYen: 16_800_000, monthlyYen: 250_000, years: 6,
  annualReturnPercent: 0, annualInflationPercent: 0, incomeStartYear: 6, monthlyIncomeYen: 100_000 };
const retirementResult = projectWithdrawal(retirementExample);
assert.deepEqual([retirementResult.shortfallMonth, retirementResult.endingBalance,
  retirementResult.totalWithdrawn, retirementResult.incomeAppliedYen], [null, 0, 16_800_000, 1_200_000],
  'the year-six income reduces withdrawals only after the first five years');
assert.deepEqual(retirementResult.yearly.map(row => row.withdrawn),
  [3_000_000, 6_000_000, 9_000_000, 12_000_000, 15_000_000, 16_800_000],
  'the example distinguishes gross regular spending from assets actually withdrawn');
assert.equal(requiredStartingAssets(retirementExample), 16_800_000,
  'the income handoff must not be subtracted twice from gross spending');
const incomeStartsTooLate = projectWithdrawal({ ...base, initialYen: 1_100, monthlyYen: 100, years: 2,
  incomeStartYear: 2, monthlyIncomeYen: 100 });
assert.deepEqual([incomeStartsTooLate.firstRegularShortfallMonth, incomeStartsTooLate.regularUnfundedYen], [12, 100],
  'later income cannot retroactively fund a shortage before its start month');
const excessIncome = projectWithdrawal({ ...base, initialYen: 500, monthlyYen: 100, years: 1,
  incomeStartYear: 1, monthlyIncomeYen: 150 });
assert.deepEqual([excessIncome.endingBalance, excessIncome.totalWithdrawn, excessIncome.incomeAppliedYen], [500, 0, 1_200],
  'income above spending is capped at that month’s need and is never deposited into assets');
assert.equal(requiredStartingAssets({ ...monthlyPlan, incomeStartYear: 1, monthlyIncomeYen: 100_000 }), 0,
  'outside income reduces required assets without becoming an investment deposit');
assert.equal(sustainableMonthlyWithdrawal({ ...base, initialYen: 0, incomeStartYear: 1, monthlyIncomeYen: 100_000 }), 100_000,
  'the sustainable amount is the gross regular spending that income and assets can jointly fund');
const fixedIncomeAgainstInflation = projectWithdrawal({ ...base, initialYen: 0, monthlyYen: 100, years: 2,
  annualInflationPercent: 2, incomeStartYear: 1, monthlyIncomeYen: 100 });
assert.equal(fixedIncomeAgainstInflation.firstRegularShortfallMonth, 2,
  'fixed nominal income does not silently rise with inflation-adjusted spending');
const temporaryIncome = projectWithdrawal({ ...base, initialYen: 1_200, monthlyYen: 100, years: 3,
  incomeStartYear: 2, incomeEndYear: 2, monthlyIncomeYen: 100 });
assert.deepEqual([temporaryIncome.incomeAppliedYen, temporaryIncome.totalWithdrawn,
  temporaryIncome.firstRegularShortfallMonth, temporaryIncome.regularUnfundedYen], [1_200, 1_200, 25, 1_200],
  'income end year covers only its inclusive calendar years and never funds later spending');
assert.deepEqual(temporaryIncome.yearly.map(row => row.incomeAppliedYen), [0, 1_200, 1_200],
  'annual cumulative income stops increasing after the selected final year');
const temporaryIncomePlan = { ...monthlyPlan, monthlyYen: 100, years: 3,
  incomeStartYear: 2, incomeEndYear: 2, monthlyIncomeYen: 100 };
assert.equal(requiredStartingAssets(temporaryIncomePlan), 2_400,
  'the starting-asset solver subtracts temporary income only during its inclusive year');
assert.equal(sustainableMonthlyWithdrawal({ ...temporaryIncomePlan, initialYen: 2_400 }), 100,
  'the gross-spending ceiling remains funded when assets cover years before and after temporary income');
assert.equal(sustainableMonthlyWithdrawal({ ...temporaryIncomePlan, initialYen: 2_399 }), 99,
  'one missing yen cannot be hidden by income that ended in the prior year');
assert.throws(() => projectWithdrawal({ ...base, years: 3, incomeStartYear: 2, incomeEndYear: 1, monthlyIncomeYen: 1 }), /定額収入/);
assert.throws(() => projectWithdrawal({ ...base, years: 3, incomeStartYear: 0, incomeEndYear: 2, monthlyIncomeYen: 0 }), /定額収入/);
assert.throws(() => projectWithdrawal({ ...base, years: 3, incomeStartYear: 1, incomeEndYear: 4, monthlyIncomeYen: 1 }), /定額収入/);
assert.throws(() => projectWithdrawal({ ...base, incomeStartYear: 1, monthlyIncomeYen: 0 }), /定額収入/);
assert.throws(() => projectWithdrawal({ ...base, incomeStartYear: 0, monthlyIncomeYen: 1 }), /定額収入/);
assert.throws(() => projectWithdrawal({ ...base, incomeStartYear: 2, monthlyIncomeYen: 1 }), /定額収入/);
const oneOff = projectWithdrawal({ ...base, initialYen: 2_400_000, years: 2, expenseYear: 2, expenseYen: 120_000 });
assert.equal(oneOff.expensePaidYen, 120_000);
assert.equal(oneOff.expenseUnfundedYen, 0);
assert.equal(oneOff.shortfallMonth, 23);
assert.equal(oneOff.totalWithdrawn, 2_400_000, 'one-off expense appears once in the total');
assert.equal(oneOff.endingBalance, 0);
const insufficient = projectWithdrawal({ ...base, initialYen: 300, monthlyYen: 100, expenseYear: 1, expenseYen: 500 });
assert.equal(insufficient.shortfallMonth, 1);
assert.deepEqual([insufficient.firstRegularShortfallMonth, insufficient.firstExpenseShortfallMonth], [2, 1],
  'the combined first shortage does not hide that the expense and regular spending fail in different months');
assert.deepEqual([insufficient.expensePaidYen, insufficient.expenseUnfundedYen, insufficient.totalWithdrawn], [200, 300, 300]);
assert.equal(insufficient.regularUnfundedYen, 1_100, 'unpaid regular months are not counted as paid or mixed with the expense');
assert.equal(oneOff.regularUnfundedYen, 120_000, 'the one-off payment leaves exactly one regular month unfunded');
assert.deepEqual(oneOff.yearly.map(row => [row.regularUnfundedYen, row.expenseUnfundedYen]), [[0, 0], [120_000, 0]],
  'the unpaid regular withdrawal first appears in year two, without counting the paid expense again');
assert.deepEqual(insufficient.yearly.map(row => [row.regularUnfundedYen, row.expenseUnfundedYen]), [[1_100, 300]],
  'one-off and regular shortages remain separate in the annual view');
assert.equal(projectWithdrawal(fractionalShortfall).yearly.at(-1).regularUnfundedYen,
  projectWithdrawal(fractionalShortfall).regularUnfundedYen, 'annual rounding reconciles to the total shortfall');
assert.equal(sustainableMonthlyWithdrawal({ ...base, initialYen: 300, expenseYear: 1, expenseYen: 500 }), null, 'no feasible regular amount if the one-off payment itself is unfunded');
assert.equal(sustainableMonthlyWithdrawal({ ...base, initialYen: 1_200_000, expenseYear: 1, expenseYen: 120_000 }), 90_000);
const inflated = { ...base, initialYen: 5_000_000, monthlyYen: 10_000, years: 2, annualReturnPercent: 4, annualInflationPercent: 2, expenseYear: 2, expenseYen: 200_000 };
let expectedBalance = inflated.initialYen, expectedWithdrawn = 0;
for (let month = 1; month <= inflated.years * 12; month++) {
  const monthly = inflated.monthlyYen * Math.pow(1 + inflated.annualInflationPercent / 100, (month - 1) / 12);
  const expense = month === 13 ? inflated.expenseYen : 0;
  expectedBalance = (expectedBalance - monthly - expense) * Math.pow(1 + inflated.annualReturnPercent / 100, 1 / 12);
  expectedWithdrawn += monthly + expense;
}
const inflatedResult = projectWithdrawal(inflated);
assert.equal(inflatedResult.endingBalance, Math.floor(expectedBalance));
assert.equal(inflatedResult.endingBalanceTodayYen, Math.floor(expectedBalance / 1.02 ** 2),
  'the purchasing power conversion also applies after inflation-adjusted withdrawals and a one-off expense');
assert.equal(inflatedResult.totalWithdrawn, Math.floor(expectedWithdrawn));
assert.equal(inflatedResult.regularUnfundedYen, 0);
assert.equal(inflatedResult.expensePaidYen, 200_000, 'one-off nominal amount does not inflate again');
assert.deepEqual(compareWithdrawalShockTiming({ ...inflated, annualReturnPercent: -20 }, -20).early, projectWithdrawal({ ...inflated, annualReturnPercent: -20 }), 'one-off amount is shared between shock scenarios');
assert.throws(() => projectWithdrawal({ ...base, expenseYear: 2, expenseYen: 1 }), /一時支出/);
assert.throws(() => projectWithdrawal({ ...base, expenseYear: 0, expenseYen: 1 }), /一時支出/);
assert.throws(() => projectWithdrawal({ ...base, expenseYear: 1, expenseYen: 0 }), /一時支出/);
const phased = { ...base, initialYen: 3_000, monthlyYen: 100, years: 2,
  spendingChangeYear: 2, monthlySpendingAfterYen: 50 };
assert.deepEqual([projectWithdrawal(phased).totalWithdrawn, projectWithdrawal(phased).endingBalance], [1_800, 1_200],
  'the second-year amount replaces rather than adds to first-year spending');
assert.deepEqual(projectWithdrawal({ ...phased, spendingChangeYear: 0, monthlySpendingAfterYen: 0 }),
  projectWithdrawal({ ...base, initialYen: 3_000, monthlyYen: 100, years: 2 }),
  'disabled phase inputs preserve prior outputs');
assert.deepEqual([projectWithdrawal({ ...phased, monthlySpendingAfterYen: 0 }).totalWithdrawn,
  projectWithdrawal({ ...phased, monthlySpendingAfterYen: 0 }).endingBalance], [1_200, 1_800],
  'zero spending after a valid boundary is distinct from disabled phase');
assert.equal(requiredStartingAssets({ ...phased, initialYen: undefined }), 1_800,
  'starting assets solver respects the later spending phase');
const pensionAndExpense = projectWithdrawal({ ...phased, incomeStartYear: 2, monthlyIncomeYen: 20,
  expenseYear: 2, expenseYen: 200 });
assert.deepEqual([pensionAndExpense.incomeAppliedYen, pensionAndExpense.expensePaidYen,
  pensionAndExpense.totalWithdrawn, pensionAndExpense.endingBalance], [240, 200, 1_760, 1_240],
  'year-two pension offsets only gross monthly spending while the separate bill is paid once');
const inflatedPhase = { ...phased, initialYen: 100_000, annualInflationPercent: 10 };
const inflatedResultPhase = projectWithdrawal(inflatedPhase);
const factor = Math.pow(1.1, 1 / 12);
const expectedSecondYear = Array.from({ length: 12 }, (_, index) => 50 * Math.pow(factor, 12 + index))
  .reduce((sum, amount) => sum + amount, 0);
assert.ok(Math.abs((inflatedResultPhase.yearly[1].withdrawn - inflatedResultPhase.yearly[0].withdrawn) - expectedSecondYear) <= 1,
  'the new amount uses the same month-one purchasing power and exactly one elapsed inflation factor');
assert.deepEqual(compareWithdrawalShockTiming({ ...phased, annualReturnPercent: -20 }, -20).early,
  projectWithdrawal({ ...phased, annualReturnPercent: -20 }),
  'the phased amount also applies in the one-year shock ordering');
assert.throws(() => projectWithdrawal({ ...phased, spendingChangeYear: 1 }), /支出変更年/);
assert.throws(() => projectWithdrawal({ ...phased, spendingChangeYear: 3 }), /支出変更年/);
assert.throws(() => projectWithdrawal({ ...phased, spendingChangeYear: 0, monthlySpendingAfterYen: 50 }), /支出変更年/);
assert.throws(() => projectWithdrawal({ ...phased, monthlySpendingAfterYen: -1 }), /支出変更年/);
console.log("withdrawal-simulation: phased gross spending, pension, expense and prior cases pass");
