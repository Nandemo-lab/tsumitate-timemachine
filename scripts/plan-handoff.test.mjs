import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const bundle = await build({ entryPoints: ['lib/plan-handoff.ts'], bundle: true, format: 'esm', platform: 'node', write: false });
const { goalBudgetCashflowHref, goalBudgetReturnHref, goalCostFromPlanHref, localGoalBudgetCashflowPrefill, planReturnHref, twoGoalFromPlanHref, threeGoalFromPlanHref } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);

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
  const months = Array.from({ length: years * 12 }, (_, index) => `${2025 + Math.floor(index / 12)}-${String(index % 12 + 1).padStart(2, '0')},0`).join('\n');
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
