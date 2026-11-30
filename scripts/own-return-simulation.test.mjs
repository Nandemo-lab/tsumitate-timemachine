import test from 'node:test';
import assert from 'node:assert/strict';
import { compareOwnReturns, parseOwnReturns, simulateOwnReturns } from '../lib/own-return-simulation.ts';

test('month-start contribution and rounding match existing simulator semantics', () => {
  const rows = parseOwnReturns('2025-01,10\n2025-02,-10');
  const r = simulateOwnReturns(rows, 30000);
  assert.equal(r.principal, 60000);
  assert.equal(r.finalValue, 56700);
  assert.equal(r.profit, -3300);
  assert.equal(r.underwaterMonths, 1);
  assert.ok(Math.abs(r.maxDrawdown - 0.1) < 1e-12);
});
test('amount and date gaps are rejected, not silently filled', () => {
  assert.throws(() => parseOwnReturns('2025-01,1\n2025-03,2'), /連続/);
  assert.throws(() => parseOwnReturns('2025-01,not-a-number'), /形式/);
  assert.throws(() => simulateOwnReturns([{month:'2025-01',rate:0}], 0), /積立額/);
  assert.throws(() => simulateOwnReturns(Array.from({ length: 30 }, (_, index) => ({ month: `${2025 + Math.floor(index / 12)}-${String(index % 12 + 1).padStart(2, '0')}`, rate: 10 })), 1_000_000), /安全な表示範囲/);
});
test('two series use the same deposits and reject different calendar windows', () => {
  const a = parseOwnReturns('2025-01,10\n2025-02,-10');
  const b = parseOwnReturns('2025-01,0\n2025-02,0');
  const compared = compareOwnReturns(a, b, 30000);
  assert.equal(compared.a.principal, compared.b.principal);
  assert.equal(compared.finalDifferenceYen, -3300);
  assert.deepEqual(compared.points.map(point => point.differenceYen), [3000, -3300]);
  assert.throws(() => compareOwnReturns(a, parseOwnReturns('2025-02,0\n2025-03,0'), 30000), /同じ月/);
  assert.throws(() => compareOwnReturns(a, b.slice(0, 1), 30000), /同じ月/);
});
test('the same two monthly rates in reverse order yield different accumulation', () => {
  const first = parseOwnReturns('2025-01,10\n2025-02,-10');
  const reversed = parseOwnReturns('2025-01,-10\n2025-02,10');
  const compared = compareOwnReturns(first, reversed, 10_000);
  assert.equal(compared.a.principal, 20_000);
  assert.equal(compared.a.finalValue, 18_900);
  assert.equal(compared.b.finalValue, 20_900);
  assert.equal(compared.finalDifferenceYen, -2_000);
});
