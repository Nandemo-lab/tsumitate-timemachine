import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const bundle = await build({ entryPoints: ['lib/own-return-simulation.ts'], bundle: true, format: 'esm', platform: 'node', write: false });
const { compareOwnCashflowChange, compareOwnContributionEnd, compareOwnContributionEndEqualPrincipal, compareOwnLumpSumVsMonthly, compareOwnReturns, compareOwnReturnsOnOverlap, compareOwnRollingDurations, compareOwnRollingFeeInflation, compareOwnRollingSeries, compareOwnStartMonths, compareOwnStartMonthsEqualPrincipal, compareOwnWithdrawalStarts, parseOwnReturns, simulateOwnReturns, summarizeOwnRollingStarts } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);

test('completed historical months use the Japanese calendar across UTC month boundaries', () => {
  const ActualDate = globalThis.Date;
  const at = (instant) => {
    globalThis.Date = class extends ActualDate {
      constructor(...args) { super(...(args.length ? args : [instant])); }
      static now() { return ActualDate.parse(instant); }
    };
  };
  const previousTZ = process.env.TZ;
  try {
    process.env.TZ = 'UTC';
    at('2026-12-31T14:59:00Z'); // Still December in Japan.
    assert.throws(() => parseOwnReturns('2026-12,0'), /当月/);
    at('2026-12-31T15:01:00Z'); // January 1 in Japan, December 31 in UTC.
    assert.equal(parseOwnReturns('2026-12,0')[0].month, '2026-12');
    assert.throws(() => parseOwnReturns('2027-01,0'), /当月/);
    at('2027-02-28T15:01:00Z'); // March 1 in Japan, February 28 in UTC.
    assert.equal(parseOwnReturns('2027-02,0')[0].month, '2027-02');
    assert.throws(() => parseOwnReturns('2027-03,0'), /当月/);
  } finally {
    globalThis.Date = ActualDate;
    if (previousTZ === undefined) delete process.env.TZ;
    else process.env.TZ = previousTZ;
  }
});

test('local cash-flow changes apply deposits and expense before each observed monthly return', () => {
  const rows = parseOwnReturns('2025-01,10\n2025-02,0\n2025-03,-10\n2025-04,20');
  const change = { changeAfterMonth: 2, monthlyAfterYen: 50, pauseStartMonth: 2, pauseMonths: 1, spendingMonth: 3, spendingYen: 100 };
  const compared = compareOwnCashflowChange(rows, 100, change);
  assert.deepEqual(compared.scenario.points.map(p => [p.contributedYen, p.withdrawnYen, p.nominalYen]), [
    [100, 0, 110], [100, 0, 110], [150, 100, 54], [200, 100, 125],
  ]);
  assert.equal(compared.scenario.endingBalanceYen, 125);
  assert.equal(compared.scenario.unfundedYen, 0);
  assert.equal(compared.differenceInContributionsYen, -200);
  assert.equal(compared.differenceInEndingBalanceYen, 125 - compared.baseline.finalValue);
  const noChange = { changeAfterMonth: 0, monthlyAfterYen: 0, pauseStartMonth: 0, pauseMonths: 0, spendingMonth: 0, spendingYen: 0 };
  assert.equal(compareOwnCashflowChange(rows, 100, noChange).scenario.endingBalanceYen, simulateOwnReturns(rows, 100).finalValue);
  const shortfall = compareOwnCashflowChange(rows, 100, { ...noChange, spendingMonth: 1, spendingYen: 1000 });
  assert.equal(shortfall.scenario.unfundedYen, 900);
  assert.equal(shortfall.scenario.withdrawnYen, 100);
  assert.equal(shortfall.scenario.firstShortfallMonth, '2025-01');
  assert.equal(shortfall.scenario.endingBalanceYen, 336);
  const fractionalCash = compareOwnCashflowChange(parseOwnReturns('2025-01,-50\n2025-02,0'), 1,
    { ...noChange, spendingMonth: 2, spendingYen: 2 });
  assert.deepEqual([fractionalCash.scenario.withdrawnYen, fractionalCash.scenario.unfundedYen,
    fractionalCash.scenario.endingBalanceYen, fractionalCash.scenario.firstShortfallMonth],
    [1, 1, 1, '2025-02'],
    'a 1.5-yen holding cannot pay a 2-yen cash expense with a fractional yen');
  const nearNextYen = compareOwnCashflowChange(parseOwnReturns('2025-01,-0.000005\n2025-02,0'), 1,
    { ...noChange, spendingMonth: 2, spendingYen: 2 });
  assert.deepEqual([nearNextYen.scenario.withdrawnYen, nearNextYen.scenario.unfundedYen,
    nearNextYen.scenario.firstShortfallMonth], [1, 1, '2025-02'],
    'a balance just below 2 yen must not be rounded up to fund a 2-yen expense');
  const finalMonthsPaused = compareOwnCashflowChange(rows, 100, { ...noChange, pauseStartMonth: 3, pauseMonths: 2 });
  assert.deepEqual(finalMonthsPaused.scenario.points.map(point => point.contributedYen), [100, 200, 200, 200],
    'pause through the final month is valid and excludes both contributions');
  const fullPeriodPaused = compareOwnCashflowChange(rows, 100, { ...noChange, pauseStartMonth: 1, pauseMonths: rows.length });
  assert.equal(fullPeriodPaused.scenario.contributedYen, 0, 'a first-to-last-month pause excludes every deposit');
  assert.throws(() => compareOwnCashflowChange(rows, 100, { ...noChange, pauseStartMonth: 3, pauseMonths: 3 }), /入力期間内/);
  assert.throws(() => compareOwnCashflowChange(rows, 100, { ...noChange, spendingMonth: 2 }), /両方指定/);
  assert.throws(() => compareOwnCashflowChange(rows, 100, { ...noChange, changeAfterMonth: 1.5 }), /整数/);
  assert.throws(() => compareOwnCashflowChange(rows, 100, { ...noChange, monthlyAfterYen: 1_000_001 }), /1000000/);
  assert.throws(() => compareOwnCashflowChange(rows, 100, { ...noChange, pauseStartMonth: 2, pauseMonths: 0 }), /両方指定/);
});

test('rolling starts keep duration and principal fixed, with distinct end months', () => {
  const rows = parseOwnReturns('2025-01,0\n2025-02,10\n2025-03,-10\n2025-04,0');
  const summary = summarizeOwnRollingStarts(rows, 100, 2);
  assert.equal(summary.count, 3);
  assert.deepEqual(summary.windows.map(row => [row.startMonth, row.endMonth, row.principalYen, row.finalValueYen]), [
    ['2025-01', '2025-02', 200, 220],
    ['2025-02', '2025-03', 200, 189],
    ['2025-03', '2025-04', 200, 190],
  ]);
  assert.equal(summary.worst.startMonth, '2025-02');
  assert.equal(summary.best.startMonth, '2025-01');
  assert.equal(summary.medianFinalValueYen, 190);
  assert.deepEqual([summary.lowerQuartileFinalValueYen, summary.upperQuartileFinalValueYen], [190, 205]);
  assert.deepEqual([summary.lowerQuartileProfitYen, summary.upperQuartileProfitYen], [-10, 5]);
  assert.equal(summary.lossCount, 2);
  assert.equal(summary.spreadYen, 31);
  assert.equal(summary.anyUnderwaterCount, 2);
  assert.equal(summary.medianLongestUnderwaterStreakMonths, 1);
  assert.deepEqual(summary.windows.map(row => [row.underwaterMonths, row.longestUnderwaterStreakMonths, row.ongoingUnderwaterStreakMonths]), [
    [0, 0, 0], [1, 1, 1], [2, 2, 2],
  ]);
  assert.equal(summary.longestUnderwater.startMonth, '2025-03');
  assert.ok(Math.abs(summary.windows[1].unitMaxDrawdownPercent - 10) < 1e-10);
  assert.equal(summary.unrecoveredUnitDrawdownCount, 2);
  assert.ok(Math.abs(summary.medianUnitMaxDrawdownPercent - 10) < 1e-10);
  assert.equal(summary.medianSavingsBalanceMaxDrawdownPercent, 0);
  assert.equal(summary.noFirstSavingsRecoveryCount, 2);
  assert.equal(summary.windows[0].firstUnderwaterMonth, null);
  assert.equal(summary.windows[1].firstSavingsRecoveryMonth, null);
  assert.throws(() => summarizeOwnRollingStarts(rows, 100, 4), /比較期間/);
  assert.throws(() => summarizeOwnRollingStarts(rows, 100, 1.5), /比較期間/);
  assert.throws(() => summarizeOwnRollingStarts(rows, 0, 2), /積立額/);
});

test('paired rolling comparisons match both calendar endpoints and the same principal', () => {
  const a = parseOwnReturns('2025-01,0\n2025-02,10\n2025-03,-10\n2025-04,0');
  const b = parseOwnReturns('2025-01,0\n2025-02,0\n2025-03,0\n2025-04,0');
  const r = compareOwnRollingSeries(a, b, 100, 2);
  assert.equal(r.count, 3);
  assert.deepEqual(r.pairs.map(p => [p.startMonth, p.endMonth, p.differenceYen]), [
    ['2025-01', '2025-02', 20], ['2025-02', '2025-03', -11], ['2025-03', '2025-04', -10],
  ]);
  assert.deepEqual([r.aHigherCount, r.bHigherCount, r.equalCount], [1, 2, 0]);
  assert.deepEqual([r.lowerQuartileDifferenceYen, r.medianDifferenceYen, r.upperQuartileDifferenceYen], [-10, -10, 5]);
  assert.equal(r.a.principalYen, r.b.principalYen);
  assert.equal(r.a.lossCount, 2);
  assert.equal(r.b.lossCount, 0);
  assert.deepEqual(r.pairedLosses, { both: 0, aOnly: 2, bOnly: 0, neither: 1 });
  const reversed = compareOwnRollingSeries(b, a, 100, 2);
  assert.deepEqual(reversed.pairedLosses, { both: 0, aOnly: 0, bOnly: 2, neither: 1 });
  const bothLose = compareOwnRollingSeries(a, a, 100, 2);
  assert.deepEqual(bothLose.pairedLosses, { both: 2, aOnly: 0, bOnly: 0, neither: 1 });
  assert.throws(() => compareOwnRollingSeries(a, b.slice(1), 100, 2), /同じ月/);
  const overlap = compareOwnRollingSeries(a, parseOwnReturns('2025-02,0\n2025-03,0\n2025-04,0\n2025-05,99'), 100, 2, true);
  assert.deepEqual([overlap.excludedA, overlap.excludedB, overlap.count], [1, 1, 2]);
  assert.equal(Object.values(overlap.pairedLosses).reduce((sum, count) => sum + count, 0), overlap.count);
  assert.deepEqual(overlap.pairs.map(p => p.startMonth), ['2025-02', '2025-03']);
  assert.throws(() => compareOwnRollingSeries(a, parseOwnReturns('2026-01,0\n2026-02,0'), 100, 2, true), /共通する年月/);
});

test('duration comparison exposes different deposits and observation counts, never a matched-end claim', () => {
  const rows = parseOwnReturns('2025-01,0\n2025-02,10\n2025-03,-10\n2025-04,0');
  const r = compareOwnRollingDurations(rows, 100, 2, 3);
  assert.deepEqual([r.shorter.count, r.longer.count], [3, 2]);
  assert.deepEqual([r.shorter.principalYen, r.longer.principalYen], [200, 300]);
  assert.throws(() => compareOwnRollingDurations(rows, 100, 3, 2), /より長い/);
  assert.throws(() => compareOwnRollingDurations(rows, 100, 2, 4), /比較期間/);
});

test('rolling starts disclose the deepest interim principal deficit even after a recovery', () => {
  const rows = parseOwnReturns('2025-01,0\n2025-02,-50\n2025-03,100\n2025-04,0');
  const summary = summarizeOwnRollingStarts(rows, 100, 2);
  assert.deepEqual(summary.windows.map(window => window.peakPrincipalShortfallYen), [100, 50, 0]);
  assert.equal(summary.medianPeakPrincipalShortfallYen, 50);
  assert.equal(summary.worstInterimShortfall.startMonth, '2025-01');
  assert.equal(summary.worstInterimShortfall.peakPrincipalShortfallMonth, '2025-02');
  assert.equal(summary.windows[1].profitYen, 100, 'the worst interim deficit need not be the final loss');
  assert.equal(summary.windows[2].peakPrincipalShortfallMonth, null);
});

test('a fractional-yen principal loss remains visible before point rounding', () => {
  const rows = parseOwnReturns('2025-01,-1\n2025-02,0\n2025-03,0');
  const single = simulateOwnReturns(rows, 1);
  assert.equal(single.points[0].value, single.points[0].principal,
    'the displayed January balance rounds up to the one-yen principal');
  assert.equal(single.underwaterMonths, 3);
  assert.deepEqual([single.peakPrincipalShortfallYen, single.peakPrincipalShortfallMonth], [1, '2025-01']);
  const rolling = summarizeOwnRollingStarts(rows, 1, 2);
  assert.equal(rolling.windows[0].peakPrincipalShortfallYen, 1);
  assert.equal(rolling.windows[0].peakPrincipalShortfallMonth, '2025-01');
  assert.equal(rolling.windows[1].peakPrincipalShortfallYen, 0);
  assert.equal(rolling.windows[0].profitYen, 0, 'the rounded display can show a zero-yen profit');
  assert.equal(rolling.lossCount, 1, 'the fractional-yen loss still counts as a loss at the window end');
  const paired = compareOwnRollingSeries(rows, parseOwnReturns('2025-01,0\n2025-02,0\n2025-03,0'), 1, 2);
  assert.deepEqual(paired.pairedLosses, { both: 0, aOnly: 1, bOnly: 0, neither: 1 },
    'paired loss totals use the same unrounded threshold as the individual series');
  assert.deepEqual(paired.pairs.map(pair => pair.differenceYen), [0, 0],
    'both differences round to zero yen for display');
  assert.deepEqual([paired.aHigherCount, paired.bHigherCount, paired.equalCount], [0, 1, 1],
    'a real fractional-yen difference remains a B-higher window before display rounding');
});

test('rolling extrema keep the correct calendar window before yen rounding', () => {
  const summary = summarizeOwnRollingStarts(parseOwnReturns('2025-01,0\n2025-02,0\n2025-03,-1'), 1, 2);
  assert.deepEqual(summary.windows.map(window => [window.startMonth, window.finalValueYen]), [
    ['2025-01', 2], ['2025-02', 2],
  ], 'both windows have the same whole-yen display');
  assert.ok(summary.windows[0].unroundedFinalValueYen > summary.windows[1].unroundedFinalValueYen);
  assert.deepEqual([summary.worst.startMonth, summary.best.startMonth], ['2025-02', '2025-01'],
    'the precise 1.98-yen window is the minimum and the precise 2-yen window is the maximum');
});

test('additional fee and hypothetical inflation are separate from nominal principal', () => {
  const rows = parseOwnReturns(Array.from({ length: 24 }, (_, index) =>
    `${2024 + Math.floor(index / 12)}-${String(index % 12 + 1).padStart(2, '0')},0`).join('\n'));
  const zero = compareOwnRollingFeeInflation(rows, 100, 12, 0, 0);
  assert.equal(zero.baseline.count, 13);
  assert.equal(zero.baseline.principalYen, 1200);
  assert.equal(zero.withFee.medianFinalValueYen, 1200);
  assert.equal(zero.medianAfterFeeStartMonthValueYen, 1200);
  assert.equal(zero.medianAdditionalFeeDifferenceYen, 0);
  const changed = compareOwnRollingFeeInflation(rows, 100, 12, 1.2, 2);
  assert.equal(changed.windows.length, 13);
  assert.ok(changed.withFee.medianFinalValueYen < 1200);
  assert.ok(changed.medianAfterFeeStartMonthValueYen < changed.withFee.medianFinalValueYen);
  assert.ok(changed.medianAdditionalFeeDifferenceYen > 0);
  assert.equal(changed.baseline.principalYen, changed.withFee.principalYen);
  assert.throws(() => compareOwnRollingFeeInflation(rows, 100, 12, -1, 2), /追加費用/);
  assert.throws(() => compareOwnRollingFeeInflation(rows, 100, 12, 1, 16), /物価/);
});

test('own-data purchasing power deflates the precise balance before rounding to yen', () => {
  const rows = parseOwnReturns('2024-01,51\n2024-02,0\n2024-03,0');
  const compared = compareOwnRollingFeeInflation(rows, 1, 2, 0, 15);
  assert.equal(compared.windows[0].afterFeeNominalYen, 3);
  const preciseNominal = (1 * 1.51) + 1;
  assert.equal(Math.round(preciseNominal / compared.inflationFactor), 2);
  assert.equal(compared.windows[0].afterFeeStartMonthValueYen, 2);
});

test('month-start contribution and rounding match existing simulator semantics', () => {
  const rows = parseOwnReturns('2025-01,10\n2025-02,-10');
  const r = simulateOwnReturns(rows, 30000);
  assert.equal(r.principal, 60000);
  assert.equal(r.finalValue, 56700);
  assert.equal(r.profit, -3300);
  assert.equal(r.underwaterMonths, 1);
  assert.ok(Math.abs(r.unitGrowthPercent + 1) < 1e-12, 'unit holding loses 1%, monthly deposits lose 5.5%');
  assert.ok(Math.abs(r.maxDrawdown - 0.1) < 1e-12);
  assert.equal(r.savingsBalanceMaxDrawdown, 0, 'new contributions can hide a falling unit price in the balance path');
  const severe = simulateOwnReturns(parseOwnReturns('2025-01,0\n2025-02,-90'), 100);
  assert.ok(Math.abs(severe.maxDrawdown - 0.9) < 1e-12);
  assert.ok(Math.abs(severe.savingsBalanceMaxDrawdown - 0.8) < 1e-12);
  assert.deepEqual([severe.savingsBalanceDrawdownPeakMonth, severe.savingsBalanceDrawdownTroughMonth], ['2025-01', '2025-02']);
});
test('amount and date gaps are rejected, not silently filled', () => {
  assert.throws(() => parseOwnReturns('2025-01,1\n2025-03,2'), /連続/);
  assert.throws(() => parseOwnReturns('2025-01,not-a-number'), /形式/);
  assert.throws(() => simulateOwnReturns([{month:'2025-01',rate:0}], 0), /積立額/);
  assert.throws(() => summarizeOwnRollingStarts([{month:'2025-01',rate:0},{month:'2025-03',rate:0},{month:'2025-04',rate:0}], 100, 2), /年月が連続/);
  assert.throws(() => simulateOwnReturns(Array.from({ length: 30 }, (_, index) => ({ month: `${2025 + Math.floor(index / 12)}-${String(index % 12 + 1).padStart(2, '0')}`, rate: 10 })), 1_000_000), /安全な表示範囲/);
});
test('private historical input cannot label current or future monthly returns as completed history', () => {
  const now = new Date();
  const month = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
  assert.equal(parseOwnReturns(`${month(new Date(now.getFullYear(), now.getMonth() - 1, 1))},0`).length, 1,
    'the previous completed calendar month remains valid');
  assert.throws(() => parseOwnReturns(`${month(now)},0`), /確定済みの月/,
    'an incomplete current month cannot be presented as historical month-end data');
  assert.throws(() => parseOwnReturns('2099-01,0'), /確定済みの月/,
    'a future month cannot become a historical return result');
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
test('explicit common window resets principal and excludes out-of-window returns', () => {
  const a = parseOwnReturns('2025-01,1000\n2025-02,10\n2025-03,-10');
  const b = parseOwnReturns('2025-02,0\n2025-03,0\n2025-04,1000');
  const result = compareOwnReturnsOnOverlap(a, b, 10_000);
  assert.equal(result.excludedA, 1);
  assert.equal(result.excludedB, 1);
  assert.deepEqual(result.points.map(point => point.month), ['2025-02', '2025-03']);
  assert.equal(result.a.principal, 20_000);
  assert.equal(result.a.finalValue, 18_900);
  assert.equal(result.b.finalValue, 20_000);
  assert.throws(() => compareOwnReturnsOnOverlap(a, parseOwnReturns('2026-01,0'), 10_000), /共通する年月/);
  assert.equal(compareOwnReturnsOnOverlap(a, a, 10_000).excludedA, 0);
  assert.throws(() => compareOwnReturnsOnOverlap([{ ...a[0], rate: 11 }, ...a.slice(1)], b, 10_000), /月次データが不正/,
    'an out-of-range return excluded by the overlap must still invalidate the supplied history');
  assert.throws(() => compareOwnReturnsOnOverlap(a, [b[0], b[1], { ...b[2], rate: Number.NaN }], 10_000), /月次データが不正/,
    'a malformed trailing month outside the intersection must not be ignored');
  assert.throws(() => compareOwnReturnsOnOverlap([a[0], a[2]], b, 10_000), /連続していません/,
    'a calendar gap before the shared window must not be silently discarded');
});
test('entry-month comparison uses the same end date and discloses different principal', () => {
  const rows = parseOwnReturns('2025-01,10\n2025-02,-10');
  const result = compareOwnStartMonths(rows, 10_000, 1);
  assert.deepEqual([result.earlyStart, result.laterStart, result.end], ['2025-01', '2025-02', '2025-02']);
  assert.equal(result.early.finalValue, 18_900);
  assert.equal(result.later.finalValue, 9_000);
  assert.equal(result.principalDifferenceYen, 10_000);
  assert.equal(result.finalDifferenceYen, 9_900);
  assert.equal(result.profitDifferenceYen, -100);
  assert.equal(result.finalDifferenceYen, result.principalDifferenceYen + result.profitDifferenceYen);
  assert.throws(() => compareOwnStartMonths(rows, 10_000, 0), /開始を遅らせる月数/);
  assert.throws(() => compareOwnStartMonths(rows, 10_000, 2), /開始を遅らせる月数/);
});
test('later entry can match principal with different monthly cash flow and exact one-yen remainder', () => {
  const rows = parseOwnReturns('2025-01,10\n2025-02,0\n2025-03,0');
  const result = compareOwnStartMonthsEqualPrincipal(rows, 10_000, 1);
  assert.equal(result.early.principal, 30_000);
  assert.equal(result.later.principal, 30_000);
  assert.equal(result.monthlyFloorYen, 15_000);
  assert.equal(result.extraOneYenMonths, 0);
  assert.equal(result.early.finalValue, 31_000);
  assert.equal(result.later.finalValue, 30_000);
  assert.equal(result.finalDifferenceYen, result.profitDifferenceYen);
  const remainder = compareOwnStartMonthsEqualPrincipal(parseOwnReturns('2025-01,0\n2025-02,0\n2025-03,0\n2025-04,0'), 2, 1);
  assert.equal(remainder.monthlyFloorYen, 2);
  assert.equal(remainder.monthlyCeilingYen, 3);
  assert.equal(remainder.extraOneYenMonths, 2);
  assert.equal(remainder.later.principal, 8);
  assert.throws(() => compareOwnStartMonthsEqualPrincipal(parseOwnReturns('2025-01,0\n2025-02,0'), 1_000_000, 1), /100万円/);
});
test('one-off and monthly use the same capital but different payment timing', () => {
  const rows = parseOwnReturns('2025-01,10\n2025-02,-10');
  const compared = compareOwnLumpSumVsMonthly(rows, 10_000);
  assert.equal(compared.monthly.principal, 20_000);
  assert.equal(compared.lumpSum.principal, 20_000);
  assert.equal(compared.monthly.finalValue, 18_900);
  assert.equal(compared.lumpSum.finalValue, 19_800);
  assert.equal(compared.finalDifferenceYen, 900);
  assert.deepEqual(compared.lumpSum.points.map(p => p.principal), [20_000, 20_000]);
  assert.equal(compareOwnLumpSumVsMonthly(parseOwnReturns('2025-01,0'), 500).finalDifferenceYen, 0);
  assert.equal(compareOwnLumpSumVsMonthly(Array.from({length:600}, (_,i)=>({month:`${2025+Math.floor(i/12)}-${String(i%12+1).padStart(2,'0')}`,rate:0})), 1_000_000).lumpSum.principal, 600_000_000);
});
test('monthly closing drawdown recovery and below-cost streak have different definitions', () => {
  const rows = parseOwnReturns('2025-01,-10\n2025-02,20\n2025-03,-20\n2025-04,30');
  const result = simulateOwnReturns(rows, 100);
  assert.equal(result.underwaterMonths, 2);
  assert.equal(result.longestUnderwaterStreakMonths, 1);
  assert.equal(result.ongoingUnderwaterStreakMonths, 0);
  assert.equal(result.maxDrawdownPeakMonth, '2025-02');
  assert.equal(result.maxDrawdownTroughMonth, '2025-03');
  assert.equal(result.maxDrawdownRecoveryMonth, '2025-04');
  assert.equal(result.firstUnderwaterMonth, '2025-01');
  assert.equal(result.firstSavingsRecoveryMonth, '2025-02');
  assert.equal(result.monthsToFirstSavingsRecovery, 1);
  const unrecovered = simulateOwnReturns(parseOwnReturns('2025-01,-20\n2025-02,5'), 100);
  assert.equal(unrecovered.maxDrawdownRecoveryMonth, null);
  assert.equal(unrecovered.ongoingUnderwaterStreakMonths, 2);
  assert.equal(unrecovered.firstSavingsRecoveryMonth, null);
  assert.equal(simulateOwnReturns(parseOwnReturns('2025-01,0'), 100).maxDrawdownTroughMonth, null);
});
test('stopping deposits retains prior holdings to a common final month', () => {
  const rows = parseOwnReturns('2025-01,10\n2025-02,0\n2025-03,-10\n2025-04,20');
  const compared = compareOwnContributionEnd(rows, 100, 1);
  assert.equal(compared.lastContributionMonth, '2025-03');
  assert.equal(compared.firstHoldMonth, '2025-04');
  assert.equal(compared.end, '2025-04');
  assert.deepEqual(compared.stopped.points.map(row => row.principal), [100, 200, 300, 300]);
  assert.equal(compared.full.finalValue, 455);
  assert.equal(compared.stopped.finalValue, 335);
  assert.equal(compared.principalDifferenceYen, 100);
  assert.equal(compared.profitDifferenceYen, 20);
  assert.equal(compared.finalDifferenceYen, compared.principalDifferenceYen + compared.profitDifferenceYen);
  assert.throws(() => compareOwnContributionEnd(rows, 100, 0), /停止する月数/);
  assert.throws(() => compareOwnContributionEnd(rows, 100, rows.length), /停止する月数/);
  assert.throws(() => compareOwnContributionEnd(rows, 100, 1.5), /停止する月数/);
  assert.throws(() => compareOwnContributionEnd(rows, 0, 1), /積立額/);
});
test('an earlier stop can match principal with a higher early cash requirement', () => {
  const rows = parseOwnReturns('2025-01,10\n2025-02,0\n2025-03,-10\n2025-04,20');
  const compared = compareOwnContributionEndEqualPrincipal(rows, 100, 1);
  assert.equal(compared.monthlyFloorYen, 133);
  assert.equal(compared.monthlyCeilingYen, 134);
  assert.equal(compared.extraOneYenMonths, 1);
  assert.deepEqual(compared.stopped.points.map(row => row.principal), [134, 267, 400, 400]);
  assert.equal(compared.full.principal, compared.stopped.principal);
  assert.equal(compared.stopped.finalValue, 446);
  assert.equal(compared.principalDifferenceYen, 0);
  assert.equal(compared.finalDifferenceYen, compared.profitDifferenceYen);
  assert.throws(() => compareOwnContributionEndEqualPrincipal(parseOwnReturns('2025-01,0\n2025-02,0'), 1_000_000, 1), /100万円/);
});
test('withdrawal start timing shows cash received and shortfall alongside ending balance', () => {
  const rows = parseOwnReturns('2025-01,10\n2025-02,0\n2025-03,-10\n2025-04,20');
  const compared = compareOwnWithdrawalStarts(rows, 100, 2, 100, 1);
  assert.equal(compared.principalYen, 200);
  assert.equal(compared.lastContributionMonth, '2025-02');
  assert.equal(compared.end, '2025-04');
  assert.deepEqual(compared.immediate, { firstWithdrawalMonth: '2025-03', requestedWithdrawalMonths: 2,
    fullyFundedWithdrawalMonths: 1, requestedTotalYen: 200,
    actualWithdrawnYen: 199, unfundedYen: 1, endingBalanceYen: 0, firstShortfallMonth: '2025-04' });
  assert.deepEqual(compared.later, { firstWithdrawalMonth: '2025-04', requestedWithdrawalMonths: 1,
    fullyFundedWithdrawalMonths: 1, requestedTotalYen: 100,
    actualWithdrawnYen: 100, unfundedYen: 0, endingBalanceYen: 107, firstShortfallMonth: null });
  assert.throws(() => compareOwnWithdrawalStarts(rows, 100, 1, 100, 1), /差は1か月/);
  assert.throws(() => compareOwnWithdrawalStarts(rows, 100, 2, 100, 2), /差は1か月/);
  assert.throws(() => compareOwnWithdrawalStarts(rows, 100, 2, 0, 1), /取崩額/);
  assert.throws(() => compareOwnWithdrawalStarts(rows, 100, 2, Number.NaN, 1), /取崩額/);
  const fractional = compareOwnWithdrawalStarts(parseOwnReturns('2025-01,0\n2025-02,-0.2\n2025-03,0'), 200, 2, 100, 1);
  assert.deepEqual([fractional.immediate.requestedTotalYen, fractional.immediate.actualWithdrawnYen,
    fractional.immediate.unfundedYen, fractional.immediate.firstShortfallMonth],
  [200, 199, 1, '2025-03'], '199.8 yen received cannot round up to 200 yen and erase the unmet request');
  assert.equal(fractional.immediate.actualWithdrawnYen + fractional.immediate.unfundedYen,
    fractional.immediate.requestedTotalYen, 'whole-yen paid and unmet amounts reconcile');
  assert.equal(fractional.later.unfundedYen, 0, 'later withdrawal remains fully funded under the same returns');
  assert.equal(fractional.immediate.fullyFundedWithdrawalMonths, 1,
    'a fractional-yen unpaid final month does not count as a fully met withdrawal');
  assert.equal(fractional.immediate.endingBalanceYen, 1,
    'the final fractional holding remains invested instead of being spent as cash');
  const retained = compareOwnWithdrawalStarts(parseOwnReturns('2025-01,-50\n2025-02,0\n2025-03,100\n2025-04,0'),
    1, 3, 1, 1);
  assert.deepEqual([retained.immediate.actualWithdrawnYen, retained.immediate.unfundedYen,
    retained.immediate.fullyFundedWithdrawalMonths, retained.immediate.firstShortfallMonth], [1, 2, 1, '2025-02'],
    'half a yen cannot be paid in February but can grow to one yen and be withdrawn in April');
  const nearOneYen = compareOwnWithdrawalStarts(parseOwnReturns(
    '2025-01,-0.000005\n2025-02,0\n2025-03,0\n2025-04,0'), 1, 3, 1, 1);
  assert.deepEqual([nearOneYen.immediate.actualWithdrawnYen, nearOneYen.immediate.unfundedYen,
    nearOneYen.immediate.fullyFundedWithdrawalMonths, nearOneYen.immediate.firstShortfallMonth],
    [0, 3, 0, '2025-02'], 'a sub-yen holding cannot fund repeated whole-yen withdrawals');
});
