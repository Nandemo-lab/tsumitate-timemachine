import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const [handoffBundle, withdrawalBundle] = await Promise.all([
  build({ entryPoints: ['lib/withdrawal-handoff.ts'], bundle: true, format: 'esm', platform: 'node', write: false }),
  build({ entryPoints: ['lib/withdrawal-simulation.ts'], bundle: true, format: 'esm', platform: 'node', write: false }),
]);
const { withdrawalHandoff, LOCAL_HISTORY_WITHDRAWAL_HREF, localHistoryWithdrawalFields } = await import(`data:text/javascript;base64,${Buffer.from(handoffBundle.outputFiles[0].text).toString('base64')}`);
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
