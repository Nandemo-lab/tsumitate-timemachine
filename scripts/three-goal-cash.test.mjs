import assert from 'node:assert/strict';
import { build } from 'esbuild';

const source = (await build({ entryPoints: ['lib/three-goal-cash.ts'], bundle: true, format: 'esm', platform: 'node', write: false })).outputFiles[0].text;
const { calculateThreeGoalCash } = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);

const base = {
  months: 3, openingCashYen: 100, openingEducationYen: 20,
  openingHousingYen: 30, openingReserveYen: 40,
  monthlySurplusYen: 10, monthlyEducationYen: 4,
  monthlyHousingYen: 3, monthlyReserveYen: 2,
  reserveFloorYen: 50,
  educationPayments: [{ month: 1, yen: 20 }, { month: 1, yen: 10 }],
  housingPayments: [{ month: 2, yen: 50 }],
  emergencyPayments: [{ month: 3, yen: 80 }],
};

const result = calculateThreeGoalCash(base);
assert.equal(result.freeMonthlyYen, 1);
assert.equal(result.firstReserveBelowFloorMonth, 0, 'opening reserve below chosen floor is not postponed');
assert.equal(result.firstEarmarkGapMonth, 1, 'same-month education bills are aggregated');
assert.equal(result.firstTotalGapMonth, 3, 'free or other earmarks may cover a bucket gap only by explicit transfer');
assert.equal(result.additionalOpeningCashForTotalYen, 30);
assert.deepEqual(result.rows.map(row => row.totalYen), [80, 40, -30]);
assert.deepEqual(result.rows.map(row => row.educationPaymentYen), [30, 0, 0]);
assert.equal(result.rows[0].educationGapYen, 6);
assert.equal(result.rows[0].totalGapYen, 0, 'earmarked shortage differs from household total shortage');
for (const row of result.rows) {
  const paid = [...base.educationPayments, ...base.housingPayments, ...base.emergencyPayments]
    .filter(payment => payment.month <= row.month).reduce((sum, payment) => sum + payment.yen, 0);
  assert.equal(row.totalYen, base.openingCashYen + base.monthlySurplusYen * row.month - paid,
    'monthly allocation cannot create extra cash');
}

const exact = calculateThreeGoalCash({ ...base, months: 1, openingCashYen: 100, openingEducationYen: 0,
  openingHousingYen: 0, openingReserveYen: 0, reserveFloorYen: 0,
  monthlySurplusYen: 0, monthlyEducationYen: 0, monthlyHousingYen: 0,
  monthlyReserveYen: 0, educationPayments: [], housingPayments: [], emergencyPayments: [] });
assert.equal(exact.rows[0].freeYen, 100);
assert.equal(exact.firstEarmarkGapMonth, null);
assert.equal(exact.firstReserveBelowFloorMonth, null);

for (const invalid of [
  { openingEducationYen: 40 }, // opening partitions exceed 100
  { monthlyEducationYen: 8 }, // allocations exceed monthly surplus
  { educationPayments: [{ month: 0, yen: 1 }] },
  { housingPayments: [{ month: 4, yen: 1 }] },
  { emergencyPayments: [{ month: 1, yen: -1 }] },
  { months: 61 },
  { monthlySurplusYen: 1.5 },
]) assert.throws(() => calculateThreeGoalCash({ ...base, ...invalid }), RangeError);

console.log('PASS: three-goal cash conservation, deadlines, reserve floor and input bounds');
