import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const bundle = await build({ entryPoints: ['lib/plan-handoff.ts'], bundle: true, format: 'esm', platform: 'node', write: false });
const { goalBudgetReturnHref, goalCostFromPlanHref, planReturnHref } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);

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
