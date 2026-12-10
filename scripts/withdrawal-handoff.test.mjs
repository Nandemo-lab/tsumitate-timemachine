import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const [handoffBundle, withdrawalBundle] = await Promise.all([
  build({ entryPoints: ['lib/withdrawal-handoff.ts'], bundle: true, format: 'esm', platform: 'node', write: false }),
  build({ entryPoints: ['lib/withdrawal-simulation.ts'], bundle: true, format: 'esm', platform: 'node', write: false }),
]);
const { withdrawalHandoff, plannedWithdrawalHandoff, LOCAL_HISTORY_WITHDRAWAL_HREF, localHistoryWithdrawalHref, localHistoryWithdrawalFields } = await import(`data:text/javascript;base64,${Buffer.from(handoffBundle.outputFiles[0].text).toString('base64')}`);
const { projectWithdrawal } = await import(`data:text/javascript;base64,${Buffer.from(withdrawalBundle.outputFiles[0].text).toString('base64')}`);

test('nominal assets, net return and inflation transfer without charging fee twice', () => {
  const mapped = withdrawalHandoff(8_000_000, 4, 0.1, 2);
  const params = new URL(mapped.href, 'https://example.test').searchParams;
  assert.equal(mapped.rateNeedsInput, false);
  assert.equal(params.get('initialYen'), '8000000');
  assert.equal(params.get('annualReturnPercent'), '3.896');
  assert.equal(params.get('annualInflationPercent'), '2');
  assert.equal(params.has('annualFeePercent'), false);
  assert.equal(params.has('realYen'), false);
  assert.equal(projectWithdrawal({ initialYen: Number(params.get('initialYen')), monthlyYen: 0, years: 1,
    annualReturnPercent: Number(params.get('annualReturnPercent')), annualInflationPercent: Number(params.get('annualInflationPercent')) }).endingBalance,
    Math.floor(8_000_000 * (1 + 3.896 / 100)));
});

test('fee calculator target is handed off as future nominal yen with fee A deducted once', async () => {
  const { projectGoal } = await build({ entryPoints: ['lib/goal-fee-simulation.ts'], bundle: true, format: 'esm', platform: 'node', write: false })
    .then(result => import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`));
  const goal = projectGoal({ targetToday: 5_000_000, years: 20, grossAnnualPercent: 4,
    annualFeeLowPercent: 0.1, annualFeeHighPercent: 1, inflationAnnualPercent: 2 });
  const handoff = withdrawalHandoff(goal.nominalTarget, 4, 0.1, 2);
  const p = new URL(handoff.href, 'https://example.test').searchParams;
  assert.ok(goal.nominalTarget > 5_000_000, 'future nominal goal differs from today’s purchasing power');
  assert.equal(p.get('initialYen'), String(goal.nominalTarget));
  assert.equal(p.get('annualReturnPercent'), '3.896', 'withdrawal must not silently use its 2% default');
  assert.equal(p.get('annualInflationPercent'), '2', 'inflation after retirement is a new period, not compounded into the initial asset again');
  assert.equal(p.has('annualFeePercent'), false, 'the fee is already reflected in the net rate');
  const tooLarge = projectGoal({ targetToday: 100_000_000, years: 40, grossAnnualPercent: 4,
    annualFeeLowPercent: 0.1, annualFeeHighPercent: 1, inflationAnnualPercent: 10 });
  assert.ok(tooLarge.nominalTarget > 1_000_000_000);
  assert.throws(() => withdrawalHandoff(tooLarge.nominalTarget, 4, 0.1, 10), /範囲外/);
});

test('a changed three-goal household hands off its later pot, not the earlier baseline', async () => {
  const { compareThreeGoalBudgetChange } = await build({ entryPoints: ['lib/dual-goal-budget.ts'], bundle: true, format: 'esm', platform: 'node', write: false })
    .then(result => import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`));
  const input = { earlyTargetToday: 1_200_000, earlyYears: 2, middleTargetToday: 2_400_000, middleYears: 4,
    laterTargetToday: 5_000_000, laterYears: 6, monthlyBudgetYen: 100_000,
    earlyAllocationYen: 20_000, middleAllocationYen: 30_000,
    initialYen: 300_000, earlyInitialYen: 100_000, middleInitialYen: 50_000,
    grossAnnualPercent: 4, annualFeePercent: 0.1, inflationAnnualPercent: 2 };
  const changed = compareThreeGoalBudgetChange(input, { changeAfterYears: 1, changedBudgetYen: 50_000,
    pauseAfterYears: 2, pauseMonths: 3, expenseMonth: 0, expenseYen: 0, expenseGoal: 'later' });
  assert.ok(changed.later.projectedYen < changed.baseline.later.projectedYen);
  const mapped = withdrawalHandoff(changed.later.projectedYen, input.grossAnnualPercent, input.annualFeePercent, input.inflationAnnualPercent);
  const params = new URL(mapped.href, 'https://example.test').searchParams;
  assert.equal(params.get('initialYen'), String(changed.later.projectedYen));
  assert.notEqual(params.get('initialYen'), String(changed.baseline.later.projectedYen), 'baseline assets would overstate this household scenario');
  assert.equal(params.get('annualReturnPercent'), '3.896');
  assert.equal(params.get('annualInflationPercent'), '2');
  for (const key of ['raw', 'ownReturns', 'expenseYen', 'annualFeePercent', 'targetYen']) assert.equal(params.has(key), false);
});

test('an unfunded early expense blocks a later positive plan balance from automatic withdrawal', async () => {
  const { compareContributionPlans } = await build({ entryPoints: ['lib/plan-comparison.ts'], bundle: true, format: 'esm', platform: 'node', write: false })
    .then(result => import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`));
  const plan = { monthlyBeforeYen: 1000, monthlyAfterYen: 1000, changeAfterMonth: 0,
    pauseStartMonth: 0, pauseMonths: 0, annualExtraYen: 0, annualExtraMonth: 12,
    spendingMonth: 1, spendingYen: 5000 };
  const [unfunded, funded] = compareContributionPlans({ targetToday: 100000, years: 1,
    grossAnnualPercent: 0, annualFeeLowPercent: 0, annualFeeHighPercent: 0, inflationAnnualPercent: 0 },
    [plan, { ...plan, spendingMonth: 0, spendingYen: 0 }]);
  assert.equal(unfunded.unfundedSpendingYen, 4000);
  assert.equal(unfunded.nominalYen, 11000, 'later contributions can make the balance positive while the bill remains unpaid');
  assert.equal(plannedWithdrawalHandoff(unfunded, 4, 0.1, 2), null);
  const mapped = plannedWithdrawalHandoff(funded, 4, 0.1, 2);
  assert.equal(new URL(mapped.href, 'https://example.test').searchParams.get('initialYen'), String(funded.nominalYen));
  assert.equal(new URL(mapped.href, 'https://example.test').searchParams.get('annualReturnPercent'), '3.896');
  assert.equal(plannedWithdrawalHandoff({ nominalYen: 1_000_000_001, unfundedSpendingYen: 0 }, 4, 0.1, 2), null);
});

test('a rounded plan valuation cannot increase the withdrawal starting assets', async () => {
  const { compareContributionPlans } = await build({ entryPoints: ['lib/plan-comparison.ts'], bundle: true, format: 'esm', platform: 'node', write: false })
    .then(result => import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`));
  const plan = { monthlyBeforeYen: 0, monthlyAfterYen: 0, changeAfterMonth: 0,
    pauseStartMonth: 0, pauseMonths: 0, annualExtraYen: 0, annualExtraMonth: 12 };
  const [row] = compareContributionPlans({ targetToday: 100_000, years: 1,
    grossAnnualPercent: -20, annualFeeLowPercent: 0, annualFeeHighPercent: 0,
    inflationAnnualPercent: 0 }, [plan, plan], 2);
  assert.equal(row.nominalYen, 2, '1.6 yen is displayed as a rounded two-yen valuation');
  assert.equal(row.withdrawalStartYen, 1, 'only whole yen can seed the withdrawal calculator');
  const mapped = plannedWithdrawalHandoff(row, -20, 0, 0);
  const params = new URL(mapped.href, 'https://example.test').searchParams;
  assert.equal(params.get('initialYen'), '1');
  for (const key of ['raw', 'ownReturns', 'historicalBalance', 'monthlyReturns']) assert.equal(params.has(key), false,
    'the handoff contains planning assumptions only, never local return data');
});

test('a malformed plan cannot create withdrawal assets at the handoff boundary', () => {
  const assumptions = [4, 0.1, 2];
  assert.equal(plannedWithdrawalHandoff({ nominalYen: 1_000_000, withdrawalStartYen: 1_000_001,
    unfundedSpendingYen: 0 }, ...assumptions), null,
  'an explicit withdrawal floor cannot exceed the source plan balance');
  assert.equal(plannedWithdrawalHandoff({ nominalYen: Number.NaN, withdrawalStartYen: 500_000,
    unfundedSpendingYen: 0 }, ...assumptions), null,
  'an explicit withdrawal amount cannot bypass an invalid source valuation');
  assert.equal(plannedWithdrawalHandoff({ nominalYen: 1_000_000, withdrawalStartYen: 999_999.5,
    unfundedSpendingYen: 0 }, ...assumptions), null,
  'only whole yen can cross from an accumulation plan into withdrawal');
  assert.throws(() => plannedWithdrawalHandoff({ nominalYen: 1_000_000,
    unfundedSpendingYen: 0.5 }, ...assumptions), /未払の一時支出額が不正/,
  'a fractional unpaid bill is not silently rounded away');
});

test('valid plan can produce a withdrawal-ineligible net rate without silent clipping', () => {
  const mapped = withdrawalHandoff(1_000_000, -20, 5, 2);
  const params = new URL(mapped.href, 'https://example.test').searchParams;
  assert.equal(mapped.rateNeedsInput, true);
  assert.equal(params.get('initialYen'), '1000000');
  assert.equal(params.get('annualReturnPercent'), '', 'blank forces an explicit new planning assumption');
  assert.equal(params.get('annualInflationPercent'), '2');
  assert.throws(() => withdrawalHandoff(1_000_000_001, 4, 0.1, 2), /範囲外/);
  assert.throws(() => withdrawalHandoff(1000, 4, 5.1, 2), /範囲外/);
});

test('local history handoff requires actual balance and a new rate, ignoring even appended historical fields', () => {
  const parsed = new URL(LOCAL_HISTORY_WITHDRAWAL_HREF, 'https://example.test');
  assert.equal(parsed.pathname, '/tools/withdrawal');
  for (const key of ['initialYen', 'annualReturnPercent', 'raw', 'ownReturns', 'finalValue']) assert.equal(parsed.searchParams.has(key), false);
  const injected = `${parsed.search}&initialYen=999999999&annualReturnPercent=12&raw=2025-01%2C10&finalValue=5000000`;
  assert.deepEqual(localHistoryWithdrawalFields(injected, { monthlyYen: 100000, years: 30, annualInflationPercent: 2 }), {
    initialYen: '', monthlyYen: '100000', years: '30', annualReturnPercent: '', annualInflationPercent: '2',
  });
  assert.equal(localHistoryWithdrawalFields('?initialYen=5000000', { monthlyYen: 100000, years: 30, annualInflationPercent: 2 }), null);
});

test('only future plan inflation survives the private history to withdrawal route', () => {
  const plan = new URLSearchParams({ inflationAnnualPercent: '3.5', initialYen: '9000000', grossAnnualPercent: '7', raw: '2025-01,0.1' });
  const url = new URL(localHistoryWithdrawalHref(plan.toString(), null), 'https://example.test');
  assert.deepEqual([...url.searchParams.keys()], ['fromLocalHistory', 'futureInflationPercent']);
  assert.equal(url.searchParams.get('futureInflationPercent'), '3.5');
  assert.deepEqual(localHistoryWithdrawalFields(url.search, { monthlyYen: 100000, years: 30, annualInflationPercent: 2 }), {
    initialYen: '', monthlyYen: '100000', years: '30', annualReturnPercent: '', annualInflationPercent: '3.5',
  });
  const household = new URLSearchParams({ inflationAnnualPercent: '-1', initialYen: '4000000', ownReturns: '2025-02,0.2' });
  assert.equal(new URL(localHistoryWithdrawalHref(plan.toString(), household.toString()), 'https://example.test').searchParams.get('futureInflationPercent'), '-1');
  const staleHousehold = new URLSearchParams({ inflationAnnualPercent: 'NaN', ownReturns: '2025-02,0.2', initialYen: '9999999' });
  const recovered = new URL(localHistoryWithdrawalHref(plan.toString(), staleHousehold.toString()), 'https://example.test');
  assert.deepEqual([...recovered.searchParams.keys()], ['fromLocalHistory', 'futureInflationPercent']);
  assert.equal(recovered.searchParams.get('futureInflationPercent'), '3.5',
    'a malformed household query must not silently discard the valid future-plan inflation assumption');
  assert.equal(new URL(localHistoryWithdrawalHref(plan.toString(), ''), 'https://example.test').searchParams.get('futureInflationPercent'), '3.5');
  for (const invalid of ['-2.1', '10.1', 'NaN', '2025-01,0.1']) {
    assert.equal(localHistoryWithdrawalHref(`inflationAnnualPercent=${encodeURIComponent(invalid)}`, null), LOCAL_HISTORY_WITHDRAWAL_HREF);
    assert.equal(localHistoryWithdrawalFields(`?fromLocalHistory=1&futureInflationPercent=${encodeURIComponent(invalid)}&initialYen=9999&annualReturnPercent=8`, { monthlyYen: 100000, years: 30, annualInflationPercent: 2 })?.annualInflationPercent, '2');
  }
});
