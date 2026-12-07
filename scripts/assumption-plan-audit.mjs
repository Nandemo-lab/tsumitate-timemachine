import assert from 'node:assert/strict';
import { calculateAssumptionPlan } from '../lib/assumption-plan.ts';

// Arithmetic contract for the independent assumption calculator. It intentionally
// has no fund ID, no fallback rate, and no import of a historical ledger.
const zero = calculateAssumptionPlan({ monthlyYen: 30_000, months: 12, assumedAnnualPercent: 0 });
assert.equal(zero.principalYen, 360_000);
assert.equal(zero.projectedYen, 360_000);
assert.equal(zero.differenceYen, 0);
assert.equal(zero.points.length, 12);

const onePercentMonthly = calculateAssumptionPlan({ monthlyYen: 10_000, months: 2, assumedAnnualPercent: (1.01 ** 12 - 1) * 100 });
assert.equal(onePercentMonthly.projectedYen, 20_301);
assert.deepEqual(onePercentMonthly.points.map((point) => point.projectedYen), [10_100, 20_301]);

const loss = calculateAssumptionPlan({ monthlyYen: 10_000, months: 12, assumedAnnualPercent: -50 });
assert.ok(loss.projectedYen < loss.principalYen);
for (const value of [undefined, Number.NaN, Infinity, -100, 101]) {
  assert.throws(() => calculateAssumptionPlan({ monthlyYen: 10_000, months: 12, assumedAnnualPercent: value }));
}
for (const months of [0, 1.5, 1201]) {
  assert.throws(() => calculateAssumptionPlan({ monthlyYen: 10_000, months, assumedAnnualPercent: 0 }));
}
console.log('Assumption plan: zero, positive, loss, and invalid input contracts passed');
