import { compareOwnReturns, compareOwnReturnsOnOverlap, simulateOwnReturns, type ReturnMonth } from "./own-return-simulation";

/** Two user-owned return series, same calendar months and same total cash
 * deposited once each month. No data is persisted, transmitted or bundled.
 * Rebalancing happens at month end after the two supplied monthly returns;
 * taxes, trading costs and rounding to purchasable fund units are omitted.
 */
export function compareOwnPortfolio(first: ReturnMonth[], second: ReturnMonth[], monthlyYen: number, allocationAPercent: number, overlapOnly = false) {
  if (!Number.isSafeInteger(allocationAPercent) || allocationAPercent < 0 || allocationAPercent > 100) {
    throw new RangeError("系列Aへの配分率は0〜100%の整数にしてください");
  }
  // Validate both complete input series before discarding any non-overlap months.
  simulateOwnReturns(first, monthlyYen);
  simulateOwnReturns(second, monthlyYen);
  const samePeriod = overlapOnly
    ? compareOwnReturnsOnOverlap(first, second, monthlyYen)
    : { ...compareOwnReturns(first, second, monthlyYen), excludedA: 0, excludedB: 0 };
  const start = samePeriod.a.points[0].month, end = samePeriod.a.points.at(-1)!.month;
  const aRows = first.filter(row => row.month >= start && row.month <= end);
  const bRows = second.filter(row => row.month >= start && row.month <= end);
  // Carry integer-yen remainders across months so small budgets do not
  // silently turn a 50/50 contribution plan into 0/100 every month.
  const cumulativeA = (months: number) => Math.floor(monthlyYen * months * allocationAPercent / 100);
  const firstDepositA = cumulativeA(1);
  const firstDepositB = monthlyYen - firstDepositA;
  const run = (rebalance: boolean) => {
    let a = 0, b = 0, underwaterMonths = 0, peakPrincipalShortfallYen = 0;
    let tradedYen = 0, rebalanceCount = 0;
    let firstUnderwaterMonth: string | null = null, peakPrincipalShortfallMonth: string | null = null;
    const checkpoints = aRows.map((row, index) => {
      const depositA = cumulativeA(index + 1) - cumulativeA(index);
      const depositB = monthlyYen - depositA;
      a = (a + depositA) * (1 + row.rate);
      b = (b + depositB) * (1 + bRows[index].rate);
      const total = a + b, contributedYen = monthlyYen * (index + 1);
      if (!Number.isFinite(total) || total > Number.MAX_SAFE_INTEGER) {
        throw new RangeError("入力系列の計算額が安全な表示範囲を超えました");
      }
      if (total < contributedYen) {
        underwaterMonths++;
        if (firstUnderwaterMonth === null) firstUnderwaterMonth = row.month;
        const shortfallYen = Math.ceil(contributedYen - total);
        if (shortfallYen > peakPrincipalShortfallYen) {
          peakPrincipalShortfallYen = shortfallYen;
          peakPrincipalShortfallMonth = row.month;
        }
      }
      const record = { month: row.month, contributedYen, nominalYen: Math.round(total) };
      if (rebalance && index < aRows.length - 1) {
        const targetA = total * allocationAPercent / 100;
        const moved = Math.abs(a - targetA);
        if (moved > 0.000001) {
          tradedYen += moved; rebalanceCount++;
          if (!Number.isFinite(tradedYen) || tradedYen > Number.MAX_SAFE_INTEGER) throw new RangeError("売買額が安全な表示範囲を超えました");
        }
        a = targetA;
        b = total - targetA;
      }
      return record;
    });
    const principalYen = monthlyYen * aRows.length;
    const unroundedFinalValueYen = a + b;
    const finalValueYen = Math.round(unroundedFinalValueYen);
    const finalAYen = Math.round(a);
    return {
      principalYen, finalValueYen, unroundedFinalValueYen, profitYen: finalValueYen - principalYen,
      // Reconcile the displayed holdings to the displayed total. The actual
      // share is computed before rounding so small balances cannot skew it.
      finalAYen, finalBYen: finalValueYen - finalAYen,
      finalAllocationAPercent: finalValueYen > 0 ? Math.round(a / (a + b) * 1_000) / 10 : null,
      underwaterMonths, firstUnderwaterMonth, peakPrincipalShortfallYen, peakPrincipalShortfallMonth, checkpoints,
      // The single-side amount transferred between the two holdings, not a
      // buy+sell double count. The last month's closing trade is unnecessary.
      tradedYen: Math.round(tradedYen), rebalanceCount,
    };
  };
  return {
    firstMonth: start, lastMonth: end, months: aRows.length,
    excludedA: samePeriod.excludedA, excludedB: samePeriod.excludedB,
    allocationAPercent, allocationBPercent: 100 - allocationAPercent,
    monthlyDepositAYen: firstDepositA, monthlyDepositBYen: firstDepositB,
    cumulativeDepositAYen: cumulativeA(aRows.length),
    cumulativeDepositBYen: monthlyYen * aRows.length - cumulativeA(aRows.length),
    singleA: samePeriod.a, singleB: samePeriod.b,
    contributionsOnly: run(false), monthlyRebalanced: run(true),
  };
}

/** Historical entry-date windows have identical duration, nominal deposits and
 * paired calendar endpoints. Overlapping windows are observations, not trials
 * or future success probabilities. No private monthly data leaves the client.
 */
export function summarizeOwnPortfolioRolling(first: ReturnMonth[], second: ReturnMonth[], monthlyYen: number,
  allocationAPercent: number, windowMonths: number, overlapOnly = false) {
  const full = compareOwnPortfolio(first, second, monthlyYen, allocationAPercent, overlapOnly);
  if (!Number.isSafeInteger(windowMonths) || windowMonths < 2 || windowMonths >= full.months) {
    throw new RangeError("配分比較の各積立期間は2か月以上、共通する入力期間より短くしてください");
  }
  const aRows = first.filter(row => row.month >= full.firstMonth && row.month <= full.lastMonth);
  const bRows = second.filter(row => row.month >= full.firstMonth && row.month <= full.lastMonth);
  const windows = Array.from({ length: full.months - windowMonths + 1 }, (_, index) => {
    const compared = compareOwnPortfolio(aRows.slice(index, index + windowMonths), bRows.slice(index, index + windowMonths), monthlyYen, allocationAPercent);
    return {
      startMonth: aRows[index].month, endMonth: aRows[index + windowMonths - 1].month,
      noRebalanceYen: compared.contributionsOnly.finalValueYen,
      rebalancedYen: compared.monthlyRebalanced.finalValueYen,
      noRebalancePreciseYen: compared.contributionsOnly.unroundedFinalValueYen,
      rebalancedPreciseYen: compared.monthlyRebalanced.unroundedFinalValueYen,
      noRebalancePeakShortfallYen: compared.contributionsOnly.peakPrincipalShortfallYen,
      rebalancedPeakShortfallYen: compared.monthlyRebalanced.peakPrincipalShortfallYen,
      rebalancingDifferenceYen: compared.monthlyRebalanced.finalValueYen - compared.contributionsOnly.finalValueYen,
      tradedYen: compared.monthlyRebalanced.tradedYen,
    };
  });
  const percentile = (values: number[], fraction: number) => {
    const ordered = [...values].sort((a, b) => a - b);
    const position = (ordered.length - 1) * fraction;
    const lower = Math.floor(position), upper = Math.ceil(position);
    return Math.round(ordered[lower] + (ordered[upper] - ordered[lower]) * (position - lower));
  };
  const principalYen = monthlyYen * windowMonths;
  return {
    ...full, windowMonths, windows, count: windows.length, principalYen,
    medianNoRebalanceYen: percentile(windows.map(row => row.noRebalanceYen), 0.5),
    medianRebalancedYen: percentile(windows.map(row => row.rebalancedYen), 0.5),
    lowerQuartileNoRebalanceYen: percentile(windows.map(row => row.noRebalanceYen), 0.25),
    upperQuartileNoRebalanceYen: percentile(windows.map(row => row.noRebalanceYen), 0.75),
    lowerQuartileRebalancedYen: percentile(windows.map(row => row.rebalancedYen), 0.25),
    upperQuartileRebalancedYen: percentile(windows.map(row => row.rebalancedYen), 0.75),
    medianPairedDifferenceYen: percentile(windows.map(row => row.rebalancingDifferenceYen), 0.5),
    // Loss classification precedes yen display rounding, matching the local
    // single-series window summary for the same contribution schedule.
    noRebalanceLossCount: windows.filter(row => row.noRebalancePreciseYen < principalYen).length,
    rebalancedLossCount: windows.filter(row => row.rebalancedPreciseYen < principalYen).length,
    medianNoRebalancePeakShortfallYen: percentile(windows.map(row => row.noRebalancePeakShortfallYen), 0.5),
    medianRebalancedPeakShortfallYen: percentile(windows.map(row => row.rebalancedPeakShortfallYen), 0.5),
    rebalancedHigherCount: windows.filter(row => row.rebalancingDifferenceYen > 0).length,
    noRebalanceHigherCount: windows.filter(row => row.rebalancingDifferenceYen < 0).length,
    equalCount: windows.filter(row => row.rebalancingDifferenceYen === 0).length,
    medianTradedYen: percentile(windows.map(row => row.tradedYen), 0.5),
  };
}
