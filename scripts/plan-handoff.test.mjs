import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const bundle = await build({ entryPoints: ['lib/plan-handoff.ts'], bundle: true, format: 'esm', platform: 'node', write: false });
const { goalBudgetCashflowHref, goalBudgetReturnHref, goalCostFromPlanHref, localGoalBudgetCashflowPrefill, localPlanCashflowPrefill, planCashflowReturnHref, planReturnHref, twoGoalFromPlanHref, threeGoalFromPlanHref } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);

test('short plan handoff chooses a real early deadline before the original target date', async () => {
  const { compareDualGoalBudget } = await build({ entryPoints: ['lib/dual-goal-budget.ts'], bundle: true, format: 'esm', platform: 'node', write: false })
    .then(result => import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`));
  const input = { years: '5', monthlyBudgetYen: '50000', initialYen: '100000', targetToday: '3000000',
    grossAnnualPercent: '4', annualFeePercent: '0.1', inflationAnnualPercent: '2' };
  for (const years of ['2', '5', '10', '20']) {
    const url = new URL(twoGoalFromPlanHref({ ...input, years }), 'https://example.test');
    const p = url.searchParams;
    const earlyYears = Number(p.get('earlyYears'));
    assert.ok(earlyYears >= 1 && earlyYears < Number(years));
    assert.equal(p.get('laterYears'), years);
    assert.doesNotThrow(() => compareDualGoalBudget({ earlyTargetToday: 3000000, earlyYears,
      laterTargetToday: Number(p.get('laterTargetToday')), laterYears: Number(p.get('laterYears')),
      monthlyBudgetYen: Number(p.get('monthlyBudgetYen')), earlyAllocationYen: Number(p.get('earlyAllocationYen')),
      initialYen: Number(p.get('initialYen')), earlyInitialYen: Number(p.get('earlyInitialYen')),
      grossAnnualPercent: Number(p.get('grossAnnualPercent')), annualFeePercent: Number(p.get('annualFeePercent')),
      inflationAnnualPercent: Number(p.get('inflationAnnualPercent')) }));
  }
  assert.equal(twoGoalFromPlanHref({ ...input, years: '1' }), null, 'one-year plan cannot be split into two distinct years');
});

test('two-goal link refuses to turn plan A budget changes into an unchanged full-term budget', async () => {
  const { compareContributionPlans } = await build({ entryPoints: ['lib/plan-comparison.ts'], bundle: true, format: 'esm', platform: 'node', write: false })
    .then(result => import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`));
  const input = { years: '2', monthlyBudgetYen: '50000', monthlyAfterYen: '30000', changeAfterYears: '1', pauseMonths: '0',
    initialYen: '100000', targetToday: '3000000', grossAnnualPercent: '0', annualFeePercent: '0', inflationAnnualPercent: '0' };
  const goal = { targetToday: 3000000, years: 2, grossAnnualPercent: 0, annualFeeLowPercent: 0,
    annualFeeHighPercent: 0, inflationAnnualPercent: 0 };
  const plan = { monthlyBeforeYen: 50000, monthlyAfterYen: 30000, changeAfterMonth: 12,
    pauseStartMonth: 0, pauseMonths: 0, annualExtraYen: 0, annualExtraMonth: 12, spendingMonth: 0, spendingYen: 0 };
  const original = compareContributionPlans(goal, [plan, plan], 100000)[0];
  assert.equal(original.contributedYen, 960000);
  assert.equal(twoGoalFromPlanHref(input), null, 'otherwise the destination would contribute 1.2 million yen');
  assert.equal(twoGoalFromPlanHref({ ...input, monthlyAfterYen: '50000' })?.startsWith('/tools/two-goals?'), true,
    'a change marker with an unchanged monthly amount causes no cashflow difference');
  assert.equal(twoGoalFromPlanHref({ ...input, changeAfterYears: '2' })?.startsWith('/tools/two-goals?'), true,
    'a change after the final month has no effect');
  assert.equal(twoGoalFromPlanHref({ ...input, pauseMonths: '1', changeAfterYears: '0' }), null,
    'a one-month pause is not representable in the two-goal engine');
});

test('plan A change and pause retain the household cashflow when handed to three goals', async () => {
  const [{ compareContributionPlans }, { compareThreeGoalBudgetChange }] = await Promise.all([
    build({ entryPoints: ['lib/plan-comparison.ts'], bundle: true, format: 'esm', platform: 'node', write: false }).then(result => import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`)),
    build({ entryPoints: ['lib/dual-goal-budget.ts'], bundle: true, format: 'esm', platform: 'node', write: false }).then(result => import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`)),
  ]);
  const input = { years: '6', monthlyBudgetYen: '90000', changedBudgetYen: '60000', changeAfterYears: '2', pauseAfterYears: '3', pauseMonths: '4',
    initialYen: '120000', targetToday: '5000000', grossAnnualPercent: '0', annualFeePercent: '0', inflationAnnualPercent: '0' };
  const href = threeGoalFromPlanHref(input);
  assert.ok(href);
  const p = new URL(href, 'https://example.test').searchParams;
  assert.equal(p.get('scenario'), '1');
  assert.equal(p.get('changeAfterYears'), '2');
  assert.equal(p.get('changedBudgetYen'), '60000');
  assert.equal(p.get('pauseAfterYears'), '3');
  assert.equal(p.get('pauseMonths'), '4');
  assert.equal(p.has('annualExtraYen'), false);
  assert.equal(p.get('expenseYen'), '0', 'one-off spending needs an explicit destination pot');
  const plan = { monthlyBeforeYen: 90000, monthlyAfterYen: 60000, changeAfterMonth: 24, pauseStartMonth: 36, pauseMonths: 4,
    annualExtraYen: 0, annualExtraMonth: 12, spendingMonth: 0, spendingYen: 0 };
  const original = compareContributionPlans({ targetToday: 5000000, years: 6, grossAnnualPercent: 0,
    annualFeeLowPercent: 0, annualFeeHighPercent: 0, inflationAnnualPercent: 0 }, [plan, plan], 120000)[0];
  const future = compareThreeGoalBudgetChange({ earlyTargetToday: 3000000, earlyYears: Number(p.get('earlyYears')),
    middleTargetToday: 10000000, middleYears: Number(p.get('middleYears')),
    laterTargetToday: Number(p.get('laterTargetToday')), laterYears: Number(p.get('laterYears')),
    monthlyBudgetYen: Number(p.get('monthlyBudgetYen')), earlyAllocationYen: Number(p.get('earlyAllocationYen')),
    middleAllocationYen: Number(p.get('middleAllocationYen')), initialYen: Number(p.get('initialYen')),
    earlyInitialYen: Number(p.get('earlyInitialYen')), middleInitialYen: Number(p.get('middleInitialYen')),
    grossAnnualPercent: 0, annualFeePercent: 0, inflationAnnualPercent: 0 }, {
      changeAfterYears: Number(p.get('changeAfterYears')), changedBudgetYen: Number(p.get('changedBudgetYen')),
      pauseAfterYears: Number(p.get('pauseAfterYears')), pauseMonths: Number(p.get('pauseMonths')),
      expenseMonth: Number(p.get('expenseMonth')), expenseYen: Number(p.get('expenseYen')), expenseGoal: 'later',
    });
  const sum = ['early', 'middle', 'later'].reduce((total, goal) => total + future[goal].contributedYen, 0);
  assert.equal(original.contributedYen, 24 * 90000 + (48 - 4) * 60000);
  assert.equal(sum, original.contributedYen, 'month of budget change and four paused months match the source plan');
  assert.equal(future.early.initialYen + future.middle.initialYen + future.later.initialYen, original.initialYen);
  assert.equal(threeGoalFromPlanHref({ ...input, monthlyBudgetYen: '0', changedBudgetYen: '60000' }), null,
    'zero starting budget cannot infer the future proportional allocation');
  assert.equal(threeGoalFromPlanHref({ ...input, years: '2' }), null);
  const noChange = new URL(threeGoalFromPlanHref({ ...input, changeAfterYears: '6', pauseMonths: '0' }), 'https://example.test');
  assert.equal(noChange.searchParams.has('scenario'), false, 'change at the end of the horizon has no funded months');
});

test('local household budget conditions hand off only exact year boundaries to three goals', () => {
  const source = new URLSearchParams({ threeGoals: '1', laterYears: '25', earlyAllocationYen: '20000', middleAllocationYen: '20000', monthlyBudgetYen: '60000', annualFeePercent: '0.1', inflationAnnualPercent: '2', initialYen: '300000', scenario: '1', expenseGoal: 'early', expenseMonth: '13', expenseYen: '200000', ownReturns: '2025-01,10', historyBalance: '99999' });
  const change = { changeAfterMonth: 12, monthlyAfterYen: 90000, pauseStartMonth: 25, pauseMonths: 3 };
  const href = goalBudgetCashflowHref(source.toString(), 60000, change);
  assert.ok(href);
  const params = new URL(href, 'https://example.test').searchParams;
  assert.equal(params.get('monthlyBudgetYen'), '60000');
  assert.equal(params.get('changeAfterYears'), '1');
  assert.equal(params.get('changedBudgetYen'), '90000');
  assert.equal(params.get('pauseAfterYears'), '2');
  assert.equal(params.get('pauseMonths'), '3');
  assert.equal(params.get('expenseMonth'), '0', 'local expense is not assigned to an arbitrary goal');
  assert.equal(params.get('expenseYen'), '0', 'preexisting future expense is not silently doubled');
  assert.equal(params.get('initialYen'), '300000', 'assets are passed once, not historical ending balance');
  assert.equal(params.get('annualFeePercent'), '0.1');
  assert.equal(params.get('inflationAnnualPercent'), '2');
  assert.equal(params.has('ownReturns'), false);
  assert.equal(params.has('historyBalance'), false);
  assert.equal(goalBudgetCashflowHref(source.toString(), 60000, { ...change, changeAfterMonth: 13 }), null);
  assert.equal(goalBudgetCashflowHref(source.toString(), 60000, { ...change, pauseStartMonth: 24 }), null);
  assert.equal(goalBudgetCashflowHref(source.toString(), 60000, { ...change, pauseStartMonth: -11 }), null,
    'a negative start is not a valid month even if the modulo check accepts its year boundary');
  assert.equal(goalBudgetCashflowHref(source.toString(), 30000, change), null, 'existing goal allocations exceed revised budget');
  assert.equal(goalBudgetCashflowHref(source.toString().replace('threeGoals=1', 'threeGoals=0'), 60000, change), null);
  assert.equal(goalBudgetCashflowHref(source.toString(), 60000, { ...change, pauseStartMonth: 301 }), null);
  const unchanged = goalBudgetCashflowHref(source.toString(), 60000, { changeAfterMonth: 0, monthlyAfterYen: 0, pauseStartMonth: 0, pauseMonths: 0 });
  assert.equal(new URL(unchanged, 'https://example.test').searchParams.get('changedBudgetYen'), '0');
});

test('three-goal household schedule prefills only cashflow inputs in the private historical tool', () => {
  const source = new URLSearchParams({ threeGoals: '1', scenario: '1', laterYears: '3', monthlyBudgetYen: '60000', changeAfterYears: '1',
    changedBudgetYen: '75000', pauseAfterYears: '2', pauseMonths: '12', expenseMonth: '25', expenseYen: '100000',
    ownReturns: '2025-01,10', historyBalance: '99999' }).toString();
  assert.deepEqual(localGoalBudgetCashflowPrefill(source, 'total', '60000'), {
    changeAfterMonth: '12', monthlyAfterYen: '75000', pauseStartMonth: '25', pauseMonths: '12',
  }, 'year boundary starts pausing at month 25 and may continue through the final month 36');
  assert.equal(localGoalBudgetCashflowPrefill(source, 'early', '60000'), null, 'a single goal allocation is not the total household budget');
  assert.equal(localGoalBudgetCashflowPrefill(source, 'total', '30000'), null, 'a mismatched starting budget is not silently associated with the plan');
  assert.equal(localGoalBudgetCashflowPrefill(source.replace('scenario=1', 'scenario=0'), 'total', '60000'), null);
  assert.equal(localGoalBudgetCashflowPrefill(source.replace('changedBudgetYen=75000', 'changedBudgetYen=1000001'), 'total', '60000'), null,
    'the historical calculator has a lower maximum monthly deposit');
  assert.equal(localGoalBudgetCashflowPrefill(source.replace('pauseMonths=12', 'pauseMonths=13'), 'total', '60000'), null);
  assert.equal(localGoalBudgetCashflowPrefill('threeGoals=1&scenario=1&laterYears=3&monthlyBudgetYen=60000&changeAfterYears=0&changedBudgetYen=0&pauseAfterYears=0&pauseMonths=0', 'total', '60000'), null);
});

test('plan A relative budget change and pause prefill the private historical inputs without assets or bonus', async () => {
  const [{ compareContributionPlans }, { compareOwnCashflowChange, parseOwnReturns }] = await Promise.all([
    build({ entryPoints: ['lib/plan-comparison.ts'], bundle: true, format: 'esm', platform: 'node', write: false }).then(result => import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`)),
    build({ entryPoints: ['lib/own-return-simulation.ts'], bundle: true, format: 'esm', platform: 'node', write: false }).then(result => import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`)),
  ]);
  const source = new URLSearchParams({ years: '3', aMonthly: '60000', aChangeYear: '1', aLater: '40000',
    aPauseYear: '2', aPauseMonths: '3', aBonus: '120000', aSpendingMonth: '13', aSpending: '100000',
    initialYen: '500000', ownReturns: '2025-01,10' }).toString();
  const prefill = localPlanCashflowPrefill(source, '60000');
  assert.deepEqual(prefill, { changeAfterMonth: '12', monthlyAfterYen: '40000', pauseStartMonth: '25', pauseMonths: '3' });
  assert.deepEqual(Object.keys(prefill).sort(), ['changeAfterMonth', 'monthlyAfterYen', 'pauseMonths', 'pauseStartMonth'],
    'current assets, bonus, spending and pasted returns are not transferred into historical inputs');
  const originalPlan = { monthlyBeforeYen: 60000, monthlyAfterYen: 40000, changeAfterMonth: 12,
    pauseStartMonth: 24, pauseMonths: 3, annualExtraYen: 0, annualExtraMonth: 12, spendingMonth: 0, spendingYen: 0 };
  const original = compareContributionPlans({ targetToday: 1000000, years: 3, grossAnnualPercent: 0,
    annualFeeLowPercent: 0, annualFeeHighPercent: 0, inflationAnnualPercent: 0 }, [originalPlan, originalPlan], 500000)[0];
  const rows = parseOwnReturns(Array.from({ length: 36 }, (_, index) => `${2022 + Math.floor(index / 12)}-${String(index % 12 + 1).padStart(2, '0')},0`).join('\n'));
  const local = compareOwnCashflowChange(rows, 60000, { ...Object.fromEntries(Object.entries(prefill).map(([key, value]) => [key, Number(value)])),
    spendingMonth: 0, spendingYen: 0 });
  assert.equal(local.scenario.contributedYen, original.contributedYen);
  assert.equal(local.scenario.contributedYen, 12 * 60000 + (24 - 3) * 40000);
  assert.equal(local.scenario.endingBalanceYen + 500000, original.nominalYen, 'assets remain separate, not silently counted twice');
  assert.equal(localPlanCashflowPrefill(source, '30000'), null, 'the starting household budget must match');
  assert.equal(localPlanCashflowPrefill(source.replace('aLater=40000', 'aLater=1000001'), '60000'), null);
  assert.equal(localPlanCashflowPrefill(source.replace('aPauseMonths=3', 'aPauseMonths=13'), '60000'), null);
  assert.equal(localPlanCashflowPrefill(source.replace('aChangeYear=1', 'aChangeYear=3').replace('aPauseMonths=3', 'aPauseMonths=0'), '60000'), null);
});

test('explicit local cashflow return replaces plan A schedule without transferring observed returns or its balance', async () => {
  const [{ compareContributionPlans }, { compareOwnCashflowChange, parseOwnReturns }] = await Promise.all([
    build({ entryPoints: ['lib/plan-comparison.ts'], bundle: true, format: 'esm', platform: 'node', write: false }).then(result => import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`)),
    build({ entryPoints: ['lib/own-return-simulation.ts'], bundle: true, format: 'esm', platform: 'node', write: false }).then(result => import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`)),
  ]);
  const source = new URLSearchParams({ years: '3', aMonthly: '60000', aChangeYear: '2', aLater: '20000',
    aPauseYear: '0', aPauseMonths: '0', aSpendingMonth: '1', aSpending: '50000', aBonus: '0',
    bMonthly: '30000', initialYen: '500000', grossAnnualPercent: '0', annualFeeLowPercent: '0',
    inflationAnnualPercent: '0', targetToday: '1000000', ownReturns: '2025-01,10', historyBalance: '99999' }).toString();
  const change = { changeAfterMonth: 12, monthlyAfterYen: 40000, pauseStartMonth: 25, pauseMonths: 3,
    spendingMonth: 13, spendingYen: 100000 };
  const href = planCashflowReturnHref(source, '60000', change);
  assert.ok(href);
  const p = new URL(href, 'https://example.test').searchParams;
  assert.deepEqual(['aMonthly', 'aChangeYear', 'aLater', 'aPauseYear', 'aPauseMonths', 'aSpendingMonth', 'aSpending'].map(key => p.get(key)),
    ['60000', '1', '40000', '2', '3', '13', '100000']);
  assert.equal(p.get('bMonthly'), '30000');
  assert.equal(p.get('initialYen'), '500000', 'only the existing current asset input survives; historical ending balance is not copied');
  for (const key of ['ownReturns', 'historyBalance']) assert.equal(p.has(key), false);
  const rows = parseOwnReturns(Array.from({ length: 36 }, (_, index) => `${2022 + Math.floor(index / 12)}-${String(index % 12 + 1).padStart(2, '0')},0`).join('\n'));
  const local = compareOwnCashflowChange(rows, 60000, change);
  const plan = { monthlyBeforeYen: Number(p.get('aMonthly')), monthlyAfterYen: Number(p.get('aLater')),
    changeAfterMonth: Number(p.get('aChangeYear')) * 12, pauseStartMonth: Number(p.get('aPauseYear')) * 12,
    pauseMonths: Number(p.get('aPauseMonths')), annualExtraYen: 0, annualExtraMonth: 12,
    spendingMonth: Number(p.get('aSpendingMonth')), spendingYen: Number(p.get('aSpending')) };
  const future = compareContributionPlans({ targetToday: 1000000, years: 3, grossAnnualPercent: 0,
    annualFeeLowPercent: 0, annualFeeHighPercent: 0, inflationAnnualPercent: 0 }, [plan, plan], 500000)[0];
  assert.equal(future.contributedYen, local.scenario.contributedYen);
  assert.equal(future.spentYen, local.scenario.withdrawnYen);
  assert.equal(future.nominalYen, local.scenario.endingBalanceYen + 500000);
  assert.equal(planCashflowReturnHref(source, '60000', { ...change, changeAfterMonth: 13 }), null);
  assert.equal(planCashflowReturnHref(source, '60000', { ...change, pauseStartMonth: 24 }), null);
  assert.equal(planCashflowReturnHref(source, '60000', { ...change, pauseStartMonth: -11 }), null,
    'negative month cannot become a negative pause year in the destination URL');
  assert.equal(planCashflowReturnHref(source, '60000', { ...change, spendingYen: 10000001 }), null);
});

test('mapped three-goal budget uses the same monthly contribution timing as the local scenario', async () => {
  const [{ compareOwnCashflowChange, parseOwnReturns }, { compareThreeGoalBudgetChange }] = await Promise.all([
    build({ entryPoints: ['lib/own-return-simulation.ts'], bundle: true, format: 'esm', platform: 'node', write: false }).then(result => import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`)),
    build({ entryPoints: ['lib/dual-goal-budget.ts'], bundle: true, format: 'esm', platform: 'node', write: false }).then(result => import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`)),
  ]);
  const years = 3;
  const input = { earlyTargetToday: 1_000_000, earlyYears: 1, middleTargetToday: 1_000_000, middleYears: 2,
    laterTargetToday: 1_000_000, laterYears: years, monthlyBudgetYen: 60000,
    earlyAllocationYen: 20000, middleAllocationYen: 20000, initialYen: 0, earlyInitialYen: 0, middleInitialYen: 0,
    grossAnnualPercent: 0, annualFeePercent: 0, inflationAnnualPercent: 0 };
  const localChange = { changeAfterMonth: 12, monthlyAfterYen: 90000, pauseStartMonth: 25, pauseMonths: 3, spendingMonth: 0, spendingYen: 0 };
  const source = new URLSearchParams({ threeGoals: '1', laterYears: String(years), earlyAllocationYen: '20000', middleAllocationYen: '20000' });
  const href = goalBudgetCashflowHref(source.toString(), 60000, localChange);
  assert.ok(href);
  const params = new URL(href, 'https://example.test').searchParams;
  const future = compareThreeGoalBudgetChange(input, {
    changeAfterYears: Number(params.get('changeAfterYears')), changedBudgetYen: Number(params.get('changedBudgetYen')),
    pauseAfterYears: Number(params.get('pauseAfterYears')), pauseMonths: Number(params.get('pauseMonths')),
    expenseMonth: 0, expenseYen: 0, expenseGoal: 'later',
  });
  const months = Array.from({ length: years * 12 }, (_, index) => `${2022 + Math.floor(index / 12)}-${String(index % 12 + 1).padStart(2, '0')},0`).join('\n');
  const historical = compareOwnCashflowChange(parseOwnReturns(months), 60000, localChange);
  assert.equal(future.early.contributedYen + future.middle.contributedYen + future.later.contributedYen, historical.scenario.contributedYen);
  assert.equal(historical.scenario.contributedYen, 2_610_000);
});

test('return link keeps numeric plan conditions but never a pasted return series', () => {
  const source = new URLSearchParams({ initialYen: '100000', bSpending: '50000', aMonthly: '30000', grossAnnualPercent: '4', ownReturns: '2025-01,10', source: 'https://outside.example' });
  const url = new URL(planReturnHref(source.toString(), '50000'), 'https://example.test');
  assert.equal(url.pathname, '/tools/compare-plans');
  assert.equal(url.searchParams.get('initialYen'), '100000');
  assert.equal(url.searchParams.get('bSpending'), '50000');
  assert.equal(url.searchParams.get('aMonthly'), '50000');
  assert.equal(url.searchParams.get('grossAnnualPercent'), '4');
  assert.equal(url.searchParams.has('ownReturns'), false);
  assert.equal(url.searchParams.has('source'), false);
});

test('non-numeric fields and excessive return payload are discarded', () => {
  const url = planReturnHref('initialYen=private&years=20&bBonusMonth=13&token=x', '40000');
  assert.doesNotMatch(url, /private|token/);
  assert.match(url, /years=20/);
  assert.match(url, /aMonthly=40000/);
  assert.equal(planReturnHref('x'.repeat(4001), '40000'), '/tools/compare-plans?aMonthly=40000');
});

test('monthly handoff rejects malformed or out-of-range values before forming shareable URLs', () => {
  for (const amount of ['2025-01,10', '-1', '0', '1000001', '1e5', '1&ownReturns=private']) {
    const plan = new URL(planReturnHref('aMonthly=30000&years=20', amount), 'https://example.test');
    const goal = new URL(goalCostFromPlanHref('years=20', amount), 'https://example.test');
    assert.equal(plan.searchParams.has('aMonthly'), false);
    assert.equal(goal.searchParams.has('monthlyBudget'), false);
    assert.doesNotMatch(plan.href + goal.href, /2025-01|private|ownReturns/);
  }
  assert.equal(planReturnHref(null, 'private'), '/tools/compare-plans');
  assert.equal(goalCostFromPlanHref(null, 'private'), '/tools/goal-cost');
});

test('goal-cost handoff keeps future assumptions and budget but no historical rows or balances', () => {
  const source = new URLSearchParams({ targetToday: '8000000', years: '15', grossAnnualPercent: '4', inflationAnnualPercent: '2', annualFeeLowPercent: '0.1', initialYen: '900000', bSpending: '50000', ownReturns: '2025-01,10' });
  const url = new URL(goalCostFromPlanHref(source.toString(), '30000'), 'https://example.test');
  assert.equal(url.pathname, '/tools/goal-cost');
  assert.equal(url.searchParams.get('monthlyBudget'), '30000');
  for (const key of ['targetToday', 'years', 'grossAnnualPercent', 'inflationAnnualPercent', 'annualFeeLowPercent']) assert.equal(url.searchParams.get(key), source.get(key));
  assert.equal(url.searchParams.has('initialYen'), false);
  assert.equal(url.searchParams.has('bSpending'), false);
  assert.equal(url.searchParams.has('ownReturns'), false);
  assert.equal(goalCostFromPlanHref('x'.repeat(4001), '50000'), '/tools/goal-cost?monthlyBudget=50000');
});

test('goal budget return restores numeric three-goal conditions without a pasted return series', () => {
  const source = new URLSearchParams({ threeGoals: '1', monthlyBudgetYen: '60000', earlyAllocationYen: '20000', middleAllocationYen: '20000', middleYears: '15', initialYen: '300000', annualFeePercent: '0.1', ownReturns: '2025-01,10', historyBalance: '99999', redirect: 'https://outside.example' });
  const url = new URL(goalBudgetReturnHref(source.toString()), 'https://example.test');
  assert.equal(url.pathname, '/tools/two-goals');
  for (const key of ['threeGoals', 'monthlyBudgetYen', 'earlyAllocationYen', 'middleAllocationYen', 'middleYears', 'initialYen', 'annualFeePercent']) assert.equal(url.searchParams.get(key), source.get(key));
  for (const key of ['ownReturns', 'historyBalance', 'redirect']) assert.equal(url.searchParams.has(key), false);
  assert.doesNotMatch(url.href, /2025-01|outside\.example/);
});

test('goal budget return discards invalid values, false mode and excessive payload', () => {
  assert.equal(goalBudgetReturnHref('x'.repeat(4001)), '/tools/two-goals');
  const url = goalBudgetReturnHref('threeGoals=0&initialYen=private&monthlyBudgetYen=50000&raw=2025-01%2C10');
  assert.equal(url, '/tools/two-goals?monthlyBudgetYen=50000');
  assert.equal(goalBudgetReturnHref(null), '/tools/two-goals');
});

test('three-goal household changes survive local-history detour without historical rows', () => {
  const source = new URLSearchParams({ threeGoals: '1', scenario: '1', changeAfterYears: '5', changedBudgetYen: '40000', pauseAfterYears: '6', pauseMonths: '12', expenseMonth: '85', expenseYen: '500000', expenseGoal: 'middle', ownReturns: '2025-01,10' });
  const url = new URL(goalBudgetReturnHref(source.toString()), 'https://example.test');
  for (const key of ['scenario', 'changeAfterYears', 'changedBudgetYen', 'pauseAfterYears', 'pauseMonths', 'expenseMonth', 'expenseYen', 'expenseGoal']) assert.equal(url.searchParams.get(key), source.get(key));
  assert.equal(url.searchParams.has('ownReturns'), false);
  assert.equal(new URL(goalBudgetReturnHref('scenario=0&expenseGoal=private&expenseYen=100'), 'https://example.test').searchParams.has('scenario'), false);
  assert.equal(new URL(goalBudgetReturnHref('expenseGoal=private'), 'https://example.test').searchParams.has('expenseGoal'), false);
});
