/** A local-only alternative to bundled third-party return series. No data is uploaded. */
export type ReturnMonth = { month: string; rate: number };
export type OwnReturnPoint = { month: string; principal: number; value: number; profit: number };

const monthPattern = /^(\d{4})-(0[1-9]|1[0-2])$/;
const MAX_MONTHS = 600;
const MAX_MONTHLY_AMOUNT = 1_000_000;
const YEN_ROUNDING_TOLERANCE = 1e-7;

/** Linear interpolation at (n - 1) × p, rounded only for displayed yen. */
function percentileYen(sorted: number[], p: number): number {
  const position = (sorted.length - 1) * p;
  const lower = Math.floor(position), upper = Math.ceil(position);
  return Math.round(sorted[lower] + (sorted[upper] - sorted[lower]) * (position - lower));
}

function nextMonth(month: string): string {
  const [, year, part] = monthPattern.exec(month) ?? [];
  const y = Number(year), m = Number(part);
  return `${m === 12 ? y + 1 : y}-${String(m === 12 ? 1 : m + 1).padStart(2, "0")}`;
}

export function parseOwnReturns(raw: string): ReturnMonth[] {
  const lines = raw.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length < 1 || lines.length > MAX_MONTHS) throw new RangeError("1〜600か月の月次データを入力してください");
  const rows = lines.map((line, index) => {
    const cells = line.split(",").map((cell) => cell.trim());
    if (cells.length !== 2 || !monthPattern.test(cells[0]) || !/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(cells[1])) {
      throw new RangeError(`${index + 1}行目は YYYY-MM,月次騰落率(%) の形式で入力してください`);
    }
    const rate = Number(cells[1]) / 100;
    if (!Number.isFinite(rate) || rate < -1 || rate > 10) throw new RangeError(`${index + 1}行目の騰落率は-100%〜1000%の範囲にしてください`);
    return { month: cells[0], rate };
  });
  // This Japanese-language tool treats a month as completed on the Japanese
  // calendar, regardless of the device or CI server time zone. Around 00:00
  // JST on the first day, UTC is still in the previous month.
  const currentParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit",
  }).formatToParts(new Date());
  const currentYear = currentParts.find(part => part.type === "year")!.value;
  const currentNumber = currentParts.find(part => part.type === "month")!.value;
  const currentMonth = `${currentYear}-${currentNumber}`;
  if (rows.at(-1)!.month >= currentMonth) {
    throw new RangeError("月次騰落率は確定済みの月までを入力してください。当月と未来月は過去実績に含められません");
  }
  for (let i = 1; i < rows.length; i++) {
    if (rows[i].month !== nextMonth(rows[i - 1].month)) throw new RangeError(`${i + 1}行目の月が連続していません`);
  }
  return rows;
}

function simulateContributions(rows: ReturnMonth[], contributionAt: (index: number) => number) {
  if (!rows.length || rows.length > MAX_MONTHS) throw new RangeError("1〜600か月のデータが必要です");
  let principal = 0, value = 0, growthIndex = 1, peakIndex = 1, maxDrawdown = 0, underwaterMonths = 0;
  let underwaterStreak = 0, longestUnderwaterStreakMonths = 0;
  let firstUnderwaterMonth: string | null = null, firstSavingsRecoveryMonth: string | null = null;
  let firstUnderwaterIndex = -1, monthsToFirstSavingsRecovery: number | null = null;
  let peakMonth = "開始直前", maxDrawdownPeakMonth: string | null = null;
  let maxDrawdownTroughMonth: string | null = null, maxDrawdownRecoveryMonth: string | null = null, drawdownPeakIndex = 1;
  let savingsPeakYen = 0, savingsPeakMonth: string | null = null, savingsBalanceMaxDrawdown = 0;
  let peakPrincipalShortfallYen = 0, peakPrincipalShortfallMonth: string | null = null;
  let savingsBalanceDrawdownPeakMonth: string | null = null, savingsBalanceDrawdownTroughMonth: string | null = null;
  const points: OwnReturnPoint[] = [];
  rows.forEach(({ month, rate }, index) => {
    if (!monthPattern.test(month) || !Number.isFinite(rate) || rate < -1 || rate > 10) throw new RangeError("月次データが不正です");
    if (index && month !== nextMonth(rows[index - 1].month)) throw new RangeError("月次データの年月が連続していません");
    const contribution = contributionAt(index);
    if (!Number.isSafeInteger(contribution) || contribution < 0 || contribution > MAX_MONTHS * MAX_MONTHLY_AMOUNT) {
      throw new RangeError("拠出額が安全な計算範囲を超えました");
    }
    principal += contribution;
    value = (value + contribution) * (1 + rate); // contribute before that month's return
    // Drawdown uses a unit investment index; new contributions must not hide a fall.
    growthIndex *= 1 + rate;
    if (!Number.isFinite(value) || !Number.isFinite(growthIndex) || value > Number.MAX_SAFE_INTEGER) {
      throw new RangeError("入力系列の計算額が安全な表示範囲を超えました。期間か騰落率を確認してください");
    }
    if (value > savingsPeakYen) { savingsPeakYen = value; savingsPeakMonth = month; }
    else if (savingsPeakYen > 0 && (savingsPeakYen - value) / savingsPeakYen > savingsBalanceMaxDrawdown) {
      savingsBalanceMaxDrawdown = (savingsPeakYen - value) / savingsPeakYen;
      savingsBalanceDrawdownPeakMonth = savingsPeakMonth;
      savingsBalanceDrawdownTroughMonth = month;
    }
    if (growthIndex > peakIndex) { peakIndex = growthIndex; peakMonth = month; }
    const drawdown = (peakIndex - growthIndex) / peakIndex;
    if (drawdown > maxDrawdown) {
      maxDrawdown = drawdown; maxDrawdownPeakMonth = peakMonth; maxDrawdownTroughMonth = month;
      maxDrawdownRecoveryMonth = null; drawdownPeakIndex = peakIndex;
    } else if (maxDrawdownTroughMonth && !maxDrawdownRecoveryMonth && month > maxDrawdownTroughMonth && growthIndex >= drawdownPeakIndex) {
      maxDrawdownRecoveryMonth = month;
    }
    if (value < principal) {
      // A rounded monthly display can equal principal despite a real
      // fractional-yen deficit. Round the amount needed to close it upward.
      const shortfallYen = Math.ceil(principal - value);
      if (shortfallYen > peakPrincipalShortfallYen) {
        peakPrincipalShortfallYen = shortfallYen; peakPrincipalShortfallMonth = month;
      }
      underwaterMonths++; underwaterStreak++;
      if (firstUnderwaterIndex < 0) { firstUnderwaterIndex = index; firstUnderwaterMonth = month; }
    } else {
      underwaterStreak = 0;
      if (firstUnderwaterIndex >= 0 && firstSavingsRecoveryMonth === null) {
        firstSavingsRecoveryMonth = month;
        monthsToFirstSavingsRecovery = index - firstUnderwaterIndex;
      }
    }
    longestUnderwaterStreakMonths = Math.max(longestUnderwaterStreakMonths, underwaterStreak);
    points.push({ month, principal, value: Math.round(value), profit: Math.round(value - principal) });
  });
  return {
    principal, finalValue: Math.round(value), profit: Math.round(value) - principal,
    unroundedFinalValueYen: value,
    // One unit held throughout the input period, without the monthly deposits.
    // This is a cumulative change, never an annualized investor return.
    unitGrowthPercent: (growthIndex - 1) * 100,
    maxDrawdown, underwaterMonths, longestUnderwaterStreakMonths,
    peakPrincipalShortfallYen, peakPrincipalShortfallMonth,
    // This is the observed balance path INCLUDING new cash contributions. It
    // can hide a price fall and must not be labeled as the fund's drawdown.
    savingsBalanceMaxDrawdown, savingsBalanceDrawdownPeakMonth, savingsBalanceDrawdownTroughMonth,
    ongoingUnderwaterStreakMonths: underwaterStreak,
    firstUnderwaterMonth, firstSavingsRecoveryMonth, monthsToFirstSavingsRecovery,
    maxDrawdownPeakMonth, maxDrawdownTroughMonth, maxDrawdownRecoveryMonth, points,
  };
}

export function simulateOwnReturns(rows: ReturnMonth[], monthlyAmount: number) {
  if (!Number.isSafeInteger(monthlyAmount) || monthlyAmount < 1 || monthlyAmount > MAX_MONTHLY_AMOUNT) {
    throw new RangeError("毎月の積立額は1円〜100万円の整数にしてください");
  }
  return simulateContributions(rows, () => monthlyAmount);
}

export type OwnCashflowChange = {
  changeAfterMonth: number;
  monthlyAfterYen: number;
  pauseStartMonth: number;
  pauseMonths: number;
  spendingMonth: number;
  spendingYen: number;
};

/** Apply a household cash-flow change to a user-owned series, in the browser.
 * Deposits and a one-time expense occur at the start of each month, then the
 * input return applies. A shortfall is reported, never borrowed from the fund.
 * The outcome is historical arithmetic, not an estimate of future returns.
 */
export function compareOwnCashflowChange(rows: ReturnMonth[], monthlyAmount: number, change: OwnCashflowChange) {
  const baseline = simulateOwnReturns(rows, monthlyAmount); // validates rows, dates and the original amount
  const integerIn = (value: number, lower: number, upper: number, name: string) => {
    if (!Number.isSafeInteger(value) || value < lower || value > upper) throw new RangeError(`${name}は${lower}〜${upper}の整数にしてください`);
  };
  integerIn(change.changeAfterMonth, 0, rows.length - 1, "月額変更時期");
  integerIn(change.monthlyAfterYen, 0, MAX_MONTHLY_AMOUNT, "変更後月額");
  integerIn(change.pauseStartMonth, 0, rows.length, "停止開始時期");
  integerIn(change.pauseMonths, 0, rows.length, "停止月数");
  // The first paused month is 1-based and included in the pause duration.
  // Starting at month 1 for a full-length pause ends at month rows.length.
  if ((change.pauseStartMonth === 0) !== (change.pauseMonths === 0) ||
      (change.pauseMonths > 0 && change.pauseStartMonth + change.pauseMonths - 1 > rows.length)) {
    throw new RangeError("停止開始月と停止月数を両方指定し、入力期間内に収めてください");
  }
  integerIn(change.spendingMonth, 0, rows.length, "一時支出月");
  integerIn(change.spendingYen, 0, 100_000_000, "一時支出額");
  if ((change.spendingMonth === 0) !== (change.spendingYen === 0)) throw new RangeError("一時支出月と金額を両方指定してください");

  let balance = 0, contributedYen = 0, withdrawnYen = 0, unfundedYen = 0;
  let firstShortfallMonth: string | null = null;
  const points = rows.map(({ month, rate }, index) => {
    const monthNumber = index + 1;
    const paused = change.pauseMonths > 0 && monthNumber >= change.pauseStartMonth && monthNumber < change.pauseStartMonth + change.pauseMonths;
    const deposit = paused ? 0 : change.changeAfterMonth > 0 && monthNumber > change.changeAfterMonth ? change.monthlyAfterYen : monthlyAmount;
    const requested = monthNumber === change.spendingMonth ? change.spendingYen : 0;
    // A holding can include fractional yen after a return, but cash spending
    // is settled in whole yen. The new deposit is already an integer; floor
    // the existing holding before adding it, never rounding an insufficient
    // fractional balance up into a spendable yen.
    const paid = Math.min(Math.floor(balance) + deposit, requested);
    if (paid < requested) { unfundedYen += requested - paid; firstShortfallMonth = month; }
    contributedYen += deposit;
    withdrawnYen += paid;
    balance = Math.max(0, balance + deposit - paid) * (1 + rate);
    if (!Number.isFinite(balance) || balance > Number.MAX_SAFE_INTEGER) throw new RangeError("計算額が安全な表示範囲を超えました");
    return { month, contributedYen, withdrawnYen, nominalYen: Math.round(balance) };
  });
  const endingBalanceYen = Math.round(balance);
  return {
    baseline,
    scenario: { endingBalanceYen, contributedYen, withdrawnYen, unfundedYen, firstShortfallMonth, points },
    differenceInEndingBalanceYen: endingBalanceYen - baseline.finalValue,
    differenceInContributionsYen: contributedYen - baseline.principal,
  };
}

/** Both plans invest exactly the same nominal principal, on the same input
 * months and at the same month-end. The lump sum must already be available in
 * the first month; the monthly plan's future cash is not assigned interest.
 */
export function compareOwnLumpSumVsMonthly(rows: ReturnMonth[], monthlyAmount: number) {
  const monthly = simulateOwnReturns(rows, monthlyAmount);
  const lumpSum = simulateContributions(rows, index => index === 0 ? monthly.principal : 0);
  return {
    monthly, lumpSum, firstMonth: rows[0].month, endMonth: rows.at(-1)!.month,
    finalDifferenceYen: lumpSum.finalValue - monthly.finalValue,
  };
}

/** Compare two user-supplied series over identical calendar months and deposits.
 * Both series stay in memory; no third-party history is bundled or transmitted.
 */
export function compareOwnReturns(first: ReturnMonth[], second: ReturnMonth[], monthlyAmount: number) {
  if (first.length !== second.length || first.some((row, index) => row.month !== second[index]?.month)) {
    throw new RangeError("比較する2系列は開始月・終了月を含め同じ月を入力してください");
  }
  const a = simulateOwnReturns(first, monthlyAmount);
  const b = simulateOwnReturns(second, monthlyAmount);
  return {
    a, b,
    finalDifferenceYen: a.finalValue - b.finalValue,
    points: a.points.map((point, index) => ({
      month: point.month, aYen: point.value, bYen: b.points[index].value,
      differenceYen: point.value - b.points[index].value,
    })),
  };
}

/** Explicitly compare only the shared calendar window. The caller must opt in and
 * disclose the discarded months; the initial contribution starts at that window.
 */
export function compareOwnReturnsOnOverlap(first: ReturnMonth[], second: ReturnMonth[], monthlyAmount: number) {
  if (!first.length || !second.length) throw new RangeError("比較する月次データを両方入力してください");
  // Do not let malformed months outside the intersection disappear before
  // validation. Both supplied histories must be continuous and in range.
  simulateOwnReturns(first, monthlyAmount);
  simulateOwnReturns(second, monthlyAmount);
  const start = first[0].month > second[0].month ? first[0].month : second[0].month;
  const end = first.at(-1)!.month < second.at(-1)!.month ? first.at(-1)!.month : second.at(-1)!.month;
  if (start > end) throw new RangeError("共通する年月がありません。期間を確認してください");
  const aRows = first.filter(row => row.month >= start && row.month <= end);
  const bRows = second.filter(row => row.month >= start && row.month <= end);
  const comparison = compareOwnReturns(aRows, bRows, monthlyAmount);
  return {
    ...comparison,
    excludedA: first.length - aRows.length,
    excludedB: second.length - bRows.length,
  };
}

/** Same user-supplied series, shared end month, different entry months. The
 * principal and exposure periods differ and must be disclosed together.
 */
export function compareOwnStartMonths(rows: ReturnMonth[], monthlyAmount: number, delayedMonths: number) {
  if (!Number.isSafeInteger(delayedMonths) || delayedMonths < 1 || delayedMonths >= rows.length) {
    throw new RangeError("開始を遅らせる月数は1か月以上、入力期間より短くしてください");
  }
  const early = simulateOwnReturns(rows, monthlyAmount);
  const later = simulateOwnReturns(rows.slice(delayedMonths), monthlyAmount);
  return {
    early, later, delayedMonths,
    earlyStart: rows[0].month, laterStart: rows[delayedMonths].month, end: rows.at(-1)!.month,
    principalDifferenceYen: early.principal - later.principal,
    finalDifferenceYen: early.finalValue - later.finalValue,
    profitDifferenceYen: early.profit - later.profit,
  };
}

/** Every contiguous window uses the same number of deposits and the same
 * nominal principal. End months necessarily differ, so this is a historical
 * distribution of entry dates, not a forecast or a common-end comparison.
 */
export function summarizeOwnRollingStarts(rows: ReturnMonth[], monthlyAmount: number, windowMonths: number) {
  if (!Number.isSafeInteger(windowMonths) || windowMonths < 2 || windowMonths >= rows.length || rows.length > MAX_MONTHS) {
    throw new RangeError("比較期間は2か月以上、入力月数より短くしてください");
  }
  // Validate the full input as well as each window (including chronology).
  simulateOwnReturns(rows, monthlyAmount);
  const windows = Array.from({ length: rows.length - windowMonths + 1 }, (_, index) => {
    const result = simulateOwnReturns(rows.slice(index, index + windowMonths), monthlyAmount);
    // The worst interim cash shortfall is based on the unrounded balance, so
    // an underwater month cannot disappear when a point rounds to principal.
    return {
      startMonth: rows[index].month,
      endMonth: rows[index + windowMonths - 1].month,
      principalYen: result.principal,
      finalValueYen: result.finalValue,
      unroundedFinalValueYen: result.unroundedFinalValueYen,
      profitYen: result.profit,
      peakPrincipalShortfallYen: result.peakPrincipalShortfallYen,
      peakPrincipalShortfallMonth: result.peakPrincipalShortfallMonth,
      underwaterMonths: result.underwaterMonths,
      longestUnderwaterStreakMonths: result.longestUnderwaterStreakMonths,
      ongoingUnderwaterStreakMonths: result.ongoingUnderwaterStreakMonths,
      firstUnderwaterMonth: result.firstUnderwaterMonth,
      firstSavingsRecoveryMonth: result.firstSavingsRecoveryMonth,
      monthsToFirstSavingsRecovery: result.monthsToFirstSavingsRecovery,
      // A unit held from this window's first month, not the changing savings balance.
      unitMaxDrawdownPercent: result.maxDrawdown * 100,
      unitDrawdownRecoveryMonth: result.maxDrawdownRecoveryMonth,
      savingsBalanceMaxDrawdownPercent: result.savingsBalanceMaxDrawdown * 100,
    };
  });
  // Choose the actual lowest and highest window before whole-yen display
  // rounding. Two windows can both display as 2 yen while their precise
  // balances are 1.98 and 2.00 yen; a calendar tie-break would then name the
  // wrong period as the minimum or maximum.
  const ordered = [...windows].sort((a, b) =>
    a.unroundedFinalValueYen - b.unroundedFinalValueYen || a.startMonth.localeCompare(b.startMonth));
  const middle = Math.floor(ordered.length / 2);
  const finalValues = ordered.map(window => window.finalValueYen);
  const medianFinalValueYen = percentileYen(finalValues, 0.5);
  const streaks = [...windows].sort((a, b) => a.longestUnderwaterStreakMonths - b.longestUnderwaterStreakMonths);
  const sortedUnitDrawdowns = windows.map(window => window.unitMaxDrawdownPercent).sort((a, b) => a - b);
  const sortedBalanceDrawdowns = windows.map(window => window.savingsBalanceMaxDrawdownPercent).sort((a, b) => a - b);
  const sortedInterimShortfalls = windows.map(window => window.peakPrincipalShortfallYen).sort((a, b) => a - b);
  const medianLongestUnderwaterStreakMonths = streaks.length % 2
    ? streaks[middle].longestUnderwaterStreakMonths
    : (streaks[middle - 1].longestUnderwaterStreakMonths + streaks[middle].longestUnderwaterStreakMonths) / 2;
  return {
    windowMonths, windows, count: windows.length, principalYen: windows[0].principalYen,
    worst: ordered[0], best: ordered.at(-1)!, medianFinalValueYen,
    lowerQuartileFinalValueYen: percentileYen(finalValues, 0.25),
    upperQuartileFinalValueYen: percentileYen(finalValues, 0.75),
    // The principal is identical for every fixed-duration window.
    lowerQuartileProfitYen: percentileYen(finalValues, 0.25) - windows[0].principalYen,
    upperQuartileProfitYen: percentileYen(finalValues, 0.75) - windows[0].principalYen,
    spreadYen: ordered.at(-1)!.finalValueYen - ordered[0].finalValueYen,
    // A 1.99-yen balance still falls short of 2 yen of principal, even if the
    // displayed whole-yen balance and profit round to 2 yen and 0 yen.
    lossCount: windows.filter(window => window.unroundedFinalValueYen < window.principalYen).length,
    medianPeakPrincipalShortfallYen: percentileYen(sortedInterimShortfalls, 0.5),
    worstInterimShortfall: [...windows].sort((a, b) => b.peakPrincipalShortfallYen - a.peakPrincipalShortfallYen || a.startMonth.localeCompare(b.startMonth))[0],
    anyUnderwaterCount: windows.filter(window => window.underwaterMonths > 0).length,
    noFirstSavingsRecoveryCount: windows.filter(window => window.firstUnderwaterMonth && !window.firstSavingsRecoveryMonth).length,
    unrecoveredUnitDrawdownCount: windows.filter(window => window.unitMaxDrawdownPercent > 0 && !window.unitDrawdownRecoveryMonth).length,
    medianLongestUnderwaterStreakMonths,
    medianUnitMaxDrawdownPercent: sortedUnitDrawdowns.length % 2 ? sortedUnitDrawdowns[middle] : (sortedUnitDrawdowns[middle - 1] + sortedUnitDrawdowns[middle]) / 2,
    medianSavingsBalanceMaxDrawdownPercent: sortedBalanceDrawdowns.length % 2 ? sortedBalanceDrawdowns[middle] : (sortedBalanceDrawdowns[middle - 1] + sortedBalanceDrawdowns[middle]) / 2,
    longestUnderwater: [...windows].sort((a, b) => b.longestUnderwaterStreakMonths - a.longestUnderwaterStreakMonths || a.startMonth.localeCompare(b.startMonth))[0],
  };
}

/** Compare all paired entry dates over the same calendar windows and deposits.
 * If overlap is requested, months outside the intersection are discarded before
 * creating any windows. Counts describe overlapping historical observations,
 * never independent trials or a probability of future outperformance.
 */
export function compareOwnRollingSeries(first: ReturnMonth[], second: ReturnMonth[], monthlyAmount: number, windowMonths: number, overlapOnly = false) {
  const common = overlapOnly
    ? compareOwnReturnsOnOverlap(first, second, monthlyAmount)
    : { ...compareOwnReturns(first, second, monthlyAmount), excludedA: 0, excludedB: 0 };
  const firstMonth = common.points[0].month, lastMonth = common.points.at(-1)!.month;
  const aRows = first.filter(row => row.month >= firstMonth && row.month <= lastMonth);
  const bRows = second.filter(row => row.month >= firstMonth && row.month <= lastMonth);
  const a = summarizeOwnRollingStarts(aRows, monthlyAmount, windowMonths);
  const b = summarizeOwnRollingStarts(bRows, monthlyAmount, windowMonths);
  const pairs = a.windows.map((window, index) => ({
    startMonth: window.startMonth, endMonth: window.endMonth,
    aFinalValueYen: window.finalValueYen, bFinalValueYen: b.windows[index].finalValueYen,
    differenceYen: window.finalValueYen - b.windows[index].finalValueYen,
  }));
  const differences = pairs.map(pair => pair.differenceYen).sort((left, right) => left - right);
  const preciseDifferences = a.windows.map((window, index) =>
    window.unroundedFinalValueYen - b.windows[index].unroundedFinalValueYen);
  // A higher ending balance can still be below the common principal. Pair the
  // same calendar windows when describing that downside; comparing two separate
  // loss totals cannot reveal whether the losses happened at the same time.
  const pairedLosses = a.windows.reduce((counts, window, index) => {
    const aLoss = window.unroundedFinalValueYen < window.principalYen;
    const bLoss = b.windows[index].unroundedFinalValueYen < b.windows[index].principalYen;
    if (aLoss && bLoss) counts.both++;
    else if (aLoss) counts.aOnly++;
    else if (bLoss) counts.bOnly++;
    else counts.neither++;
    return counts;
  }, { both: 0, aOnly: 0, bOnly: 0, neither: 0 });
  return {
    a, b, pairs, pairedLosses, count: pairs.length, firstMonth, lastMonth,
    excludedA: common.excludedA, excludedB: common.excludedB,
    // Classify the paired result before whole-yen display rounding. Otherwise
    // 1.99 yen and 2.00 yen both display as 2 yen and are incorrectly counted
    // as an equal historical window.
    aHigherCount: preciseDifferences.filter(difference => difference > YEN_ROUNDING_TOLERANCE).length,
    bHigherCount: preciseDifferences.filter(difference => difference < -YEN_ROUNDING_TOLERANCE).length,
    equalCount: preciseDifferences.filter(difference => Math.abs(difference) <= YEN_ROUNDING_TOLERANCE).length,
    lowerQuartileDifferenceYen: percentileYen(differences, 0.25),
    medianDifferenceYen: percentileYen(differences, 0.5),
    upperQuartileDifferenceYen: percentileYen(differences, 0.75),
  };
}

/** Two durations are separate historical distributions. Principal, end dates,
 * and the number of overlapping windows differ; compare their conditions,
 * not the raw median balances as if they were matched investment outcomes.
 */
export function compareOwnRollingDurations(rows: ReturnMonth[], monthlyAmount: number, shorterMonths: number, longerMonths: number) {
  if (!Number.isSafeInteger(shorterMonths) || !Number.isSafeInteger(longerMonths) || shorterMonths >= longerMonths) {
    throw new RangeError("二つ目の積立期間は最初の期間より長い整数にしてください");
  }
  return {
    shorter: summarizeOwnRollingStarts(rows, monthlyAmount, shorterMonths),
    longer: summarizeOwnRollingStarts(rows, monthlyAmount, longerMonths),
  };
}

/** Illustrative sensitivity only. The caller must supply gross-of-fee returns
 * before subtracting a hypothetical additional fee; a net NAV series already
 * includes its fund fee. Inflation is a constant assumption, not historical CPI.
 */
export function compareOwnRollingFeeInflation(rows: ReturnMonth[], monthlyAmount: number, windowMonths: number,
  additionalAnnualFeePercent: number, assumedAnnualInflationPercent: number) {
  if (!Number.isFinite(additionalAnnualFeePercent) || additionalAnnualFeePercent < 0 || additionalAnnualFeePercent > 3 ||
      !Number.isFinite(assumedAnnualInflationPercent) || assumedAnnualInflationPercent < 0 || assumedAnnualInflationPercent > 15) {
    throw new RangeError("追加費用は年0〜3%、仮定する物価上昇は年0〜15%にしてください");
  }
  const baseline = summarizeOwnRollingStarts(rows, monthlyAmount, windowMonths);
  const monthlyFeeMultiplier = Math.pow(1 - additionalAnnualFeePercent / 100, 1 / 12);
  const withFee = summarizeOwnRollingStarts(rows.map(row => ({
    month: row.month, rate: (1 + row.rate) * monthlyFeeMultiplier - 1,
  })), monthlyAmount, windowMonths);
  const inflationFactor = Math.pow(1 + assumedAnnualInflationPercent / 100, windowMonths / 12);
  const windows = baseline.windows.map((window, index) => ({
    startMonth: window.startMonth, endMonth: window.endMonth,
    beforeFeeYen: window.finalValueYen,
    afterFeeNominalYen: withFee.windows[index].finalValueYen,
    // Purchasing power is expressed in the money value of each window's start.
    afterFeeStartMonthValueYen: Math.round(withFee.windows[index].unroundedFinalValueYen / inflationFactor),
    additionalFeeDifferenceYen: window.finalValueYen - withFee.windows[index].finalValueYen,
  }));
  const orderedReal = windows.map(row => row.afterFeeStartMonthValueYen).sort((a, b) => a - b);
  return {
    baseline, withFee, windows,
    additionalAnnualFeePercent, assumedAnnualInflationPercent, inflationFactor,
    medianAfterFeeStartMonthValueYen: percentileYen(orderedReal, 0.5),
    lowerQuartileAfterFeeStartMonthValueYen: percentileYen(orderedReal, 0.25),
    upperQuartileAfterFeeStartMonthValueYen: percentileYen(orderedReal, 0.75),
    // Compare medians of the same calendar windows, not forecast outcomes.
    medianAdditionalFeeDifferenceYen: percentileYen(windows.map(row => row.additionalFeeDifferenceYen).sort((a, b) => a - b), 0.5),
  };
}

/** Starting later with the same total principal requires larger monthly cash
 * flows. Distribute unavoidable one-yen remainders to the earlier months.
 */
export function compareOwnStartMonthsEqualPrincipal(rows: ReturnMonth[], monthlyAmount: number, delayedMonths: number) {
  const baseline = compareOwnStartMonths(rows, monthlyAmount, delayedMonths);
  const laterMonths = rows.length - delayedMonths;
  const monthlyFloorYen = Math.floor(baseline.early.principal / laterMonths);
  const extraOneYenMonths = baseline.early.principal % laterMonths;
  const monthlyCeilingYen = monthlyFloorYen + Number(extraOneYenMonths > 0);
  if (monthlyCeilingYen > MAX_MONTHLY_AMOUNT) {
    throw new RangeError("同じ元本に必要な月額が100万円を超えます。開始を遅らせる月数か元の月額を減らしてください");
  }
  const later = simulateContributions(rows.slice(delayedMonths), index => monthlyFloorYen + Number(index < extraOneYenMonths));
  return {
    early: baseline.early, later, delayedMonths,
    earlyStart: baseline.earlyStart, laterStart: baseline.laterStart, end: baseline.end,
    monthlyFloorYen, monthlyCeilingYen, extraOneYenMonths,
    finalDifferenceYen: baseline.early.finalValue - later.finalValue,
    profitDifferenceYen: baseline.early.profit - later.profit,
  };
}

/** Stop deposits before the common final month and keep the existing units
 * invested. This uses only the caller's local series; it does not project a
 * future return or assume the uninvested deposits earn anything.
 */
export function compareOwnContributionEnd(rows: ReturnMonth[], monthlyAmount: number, stoppedMonths: number) {
  if (!Number.isSafeInteger(stoppedMonths) || stoppedMonths < 1 || stoppedMonths >= rows.length) {
    throw new RangeError("積立を停止する月数は1か月以上、入力期間より短くしてください");
  }
  const full = simulateOwnReturns(rows, monthlyAmount);
  const lastContributionIndex = rows.length - stoppedMonths - 1;
  const stopped = simulateContributions(rows, index => index <= lastContributionIndex ? monthlyAmount : 0);
  return {
    full, stopped, stoppedMonths,
    lastContributionMonth: rows[lastContributionIndex].month,
    firstHoldMonth: rows[lastContributionIndex + 1].month,
    end: rows.at(-1)!.month,
    principalDifferenceYen: full.principal - stopped.principal,
    finalDifferenceYen: full.finalValue - stopped.finalValue,
    profitDifferenceYen: full.profit - stopped.profit,
  };
}

/** Match the full schedule's nominal deposits before stopping. This isolates
 * contribution timing but requires a larger early monthly budget. Uninvested
 * cash after stopping remains outside the simulation.
 */
export function compareOwnContributionEndEqualPrincipal(rows: ReturnMonth[], monthlyAmount: number, stoppedMonths: number) {
  const baseline = compareOwnContributionEnd(rows, monthlyAmount, stoppedMonths);
  const activeMonths = rows.length - stoppedMonths;
  const monthlyFloorYen = Math.floor(baseline.full.principal / activeMonths);
  const extraOneYenMonths = baseline.full.principal % activeMonths;
  const monthlyCeilingYen = monthlyFloorYen + Number(extraOneYenMonths > 0);
  if (monthlyCeilingYen > MAX_MONTHLY_AMOUNT) {
    throw new RangeError("同じ元本に必要な停止前の月額が100万円を超えます。停止月数か元の月額を減らしてください");
  }
  const stopped = simulateContributions(rows, index => index < activeMonths ? monthlyFloorYen + Number(index < extraOneYenMonths) : 0);
  return {
    ...baseline, stopped, monthlyFloorYen, monthlyCeilingYen, extraOneYenMonths,
    principalDifferenceYen: baseline.full.principal - stopped.principal,
    finalDifferenceYen: baseline.full.finalValue - stopped.finalValue,
    profitDifferenceYen: baseline.full.profit - stopped.profit,
  };
}

/** The locally supplied months continue after deposits stop. Compare a
 * withdrawal at the first available month with a later start. Withdrawals
 * occur at month-start, before that month's supplied return. The later plan
 * necessarily requests fewer withdrawals; both actual and unfunded amounts
 * must accompany the ending balance.
 */
export function compareOwnWithdrawalStarts(rows: ReturnMonth[], monthlyAmount: number, stoppedMonths: number, monthlyWithdrawalYen: number, laterDelayMonths: number) {
  const accumulation = compareOwnContributionEnd(rows, monthlyAmount, stoppedMonths);
  if (stoppedMonths < 2 || !Number.isSafeInteger(laterDelayMonths) || laterDelayMonths < 1 || laterDelayMonths >= stoppedMonths) {
    throw new RangeError("取り崩し開始の差は1か月以上、積立停止後の期間より短くしてください");
  }
  if (!Number.isSafeInteger(monthlyWithdrawalYen) || monthlyWithdrawalYen < 1 || monthlyWithdrawalYen > MAX_MONTHLY_AMOUNT) {
    throw new RangeError("毎月の取崩額は1円〜100万円の整数にしてください");
  }
  const activeMonths = rows.length - stoppedMonths;
  const run = (delay: number) => {
    let balance = 0, withdrawn = 0, firstShortfallMonth: string | null = null;
    let fullyFundedWithdrawalMonths = 0;
    const firstWithdrawalIndex = activeMonths + delay;
    rows.forEach(({ month, rate }, index) => {
      const deposit = index < activeMonths ? monthlyAmount : 0;
      const requested = index >= firstWithdrawalIndex ? monthlyWithdrawalYen : 0;
      // Monthly cash withdrawals settle in whole yen. Deposits are whole yen;
      // keep fractional holdings invested without rounding them into cash.
      const actual = Math.min(Math.floor(balance) + deposit, requested);
      if (actual < requested && firstShortfallMonth === null) firstShortfallMonth = month;
      if (requested > 0 && actual === requested) fullyFundedWithdrawalMonths++;
      withdrawn += actual;
      balance = Math.max(0, balance + deposit - actual) * (1 + rate);
      if (!Number.isFinite(balance) || !Number.isFinite(withdrawn) || balance > Number.MAX_SAFE_INTEGER) {
        throw new RangeError("入力系列の計算額が安全な表示範囲を超えました。期間か騰落率を確認してください");
      }
    });
    const requestedTotalYen = monthlyWithdrawalYen * (rows.length - firstWithdrawalIndex);
    const actualWithdrawnYen = withdrawn;
    const unfundedYen = Math.max(0, requestedTotalYen - actualWithdrawnYen);
    return {
      firstWithdrawalMonth: rows[firstWithdrawalIndex].month,
      requestedWithdrawalMonths: rows.length - firstWithdrawalIndex,
      fullyFundedWithdrawalMonths,
      requestedTotalYen, actualWithdrawnYen,
      unfundedYen,
      endingBalanceYen: Math.round(balance), firstShortfallMonth: unfundedYen > 0 ? firstShortfallMonth : null,
    };
  };
  return {
    immediate: run(0), later: run(laterDelayMonths), laterDelayMonths,
    lastContributionMonth: accumulation.lastContributionMonth, end: accumulation.end,
    principalYen: accumulation.stopped.principal,
  };
}
