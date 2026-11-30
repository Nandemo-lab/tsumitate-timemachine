import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const bundle = await build({ entryPoints: ['lib/plan-handoff.ts'], bundle: true, format: 'esm', platform: 'node', write: false });
const { planReturnHref } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);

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
