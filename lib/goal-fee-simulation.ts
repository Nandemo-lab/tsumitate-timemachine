/** Assumption-only planning. No third-party return series or product data. */
export type GoalInputs = {
  targetToday: number;
  years: number;
  grossAnnualPercent: number;
  inflationAnnualPercent: number;
  annualFeeLowPercent: number;
  annualFeeHighPercent: number;
};

const integer = (value: number) => Number.isSafeInteger(value);
// Discard only floating-point noise in whole-yen goal comparisons.
const YEN_ROUNDING_TOLERANCE = 1e-7;

/** Round a positive future goal to whole yen. When the entered annual rate is
 * exactly representable to 0.01%, use its decimal ratio so an exact half yen
 * rounds upward rather than drifting below the boundary in binary floats.
 * Finer rate inputs retain the existing floating-point calculation unchanged. */
function roundedNominalTargetYen(targetToday: number, years: number, inflationPercent: number): number {
  const basisPoints = Math.round(inflationPercent * 100);
  if (Math.abs(inflationPercent * 100 - basisPoints) > 1e-8) {
    return Math.round(targetToday * Math.pow(1 + inflationPercent / 100, years));
  }
  const denominator = BigInt(10_000) ** BigInt(years);
  const numerator = BigInt(targetToday) * (BigInt(10_000) + BigInt(basisPoints)) ** BigInt(years);
  return Number((numerator + denominator / BigInt(2)) / denominator);
}

/** Use an exact decimal ratio for the no-return/no-fee case. A principal
 * target that is exactly divisible by the remaining months must not round
 * up because binary Math.pow placed it infinitesimally above an integer.
 * Only rates actually entered at basis-point precision qualify; preserve
 * finer inputs (including sub-basis-point positive inflation) unchanged. */
function monthlyRequiredYen(inputs: GoalInputs, months: number, feePercent: number, factor: number): number {
  const bp = Math.round(inputs.inflationAnnualPercent * 100);
  if (inputs.grossAnnualPercent === 0 && feePercent === 0 &&
      inputs.inflationAnnualPercent === bp / 100) {
    const numerator = BigInt(inputs.targetToday) * BigInt(10_000 + bp) ** BigInt(inputs.years);
    const denominator = BigInt(months) * BigInt(10_000) ** BigInt(inputs.years);
    return Number((numerator + denominator - BigInt(1)) / denominator);
  }
  return Math.ceil(inputs.targetToday * Math.pow(1 + inputs.inflationAnnualPercent / 100, inputs.years) / factor);
}

export function projectGoal(inputs: GoalInputs) {
  const { targetToday, years, grossAnnualPercent, inflationAnnualPercent, annualFeeLowPercent, annualFeeHighPercent } = inputs;
  if (!integer(targetToday) || targetToday < 100_000 || targetToday > 100_000_000) throw new RangeError("目標額は10万円〜1億円の整数で入力してください");
  if (!integer(years) || years < 1 || years > 40) throw new RangeError("積立期間は1〜40年で入力してください");
  for (const [value, low, high, label] of [
    [grossAnnualPercent, -20, 20, "想定年率"],
    [inflationAnnualPercent, -2, 10, "物価上昇率"],
    [annualFeeLowPercent, 0, 5, "費用A"],
    [annualFeeHighPercent, 0, 5, "費用B"],
  ] as const) {
    if (!Number.isFinite(value) || value < low || value > high) throw new RangeError(`${label}は${low}〜${high}%で入力してください`);
  }
  const months = years * 12;
  const monthlyMultiplier = (feePercent: number) => Math.pow((1 + grossAnnualPercent / 100) * (1 - feePercent / 100), 1 / 12);
  const factor = (multiplier: number) => {
    let value = 0;
    for (let month = 0; month < months; month++) value = (value + 1) * multiplier;
    return value;
  };
  const requiredA = monthlyRequiredYen(inputs, months, annualFeeLowPercent, factor(monthlyMultiplier(annualFeeLowPercent)));
  const requiredB = monthlyRequiredYen(inputs, months, annualFeeHighPercent, factor(monthlyMultiplier(annualFeeHighPercent)));
  if (!Number.isFinite(requiredA) || !Number.isFinite(requiredB) || Math.max(requiredA, requiredB) > 10_000_000) {
    throw new RangeError("この条件では月額1,000万円を超えます。目標額や年数を見直してください");
  }
  return {
    nominalTarget: roundedNominalTargetYen(targetToday, years, inflationAnnualPercent),
    monthlyA: requiredA,
    monthlyB: requiredB,
    monthlyDifference: requiredB - requiredA,
    months,
    contributionA: requiredA * months,
    contributionB: requiredB * months,
  };
}

/** Keep the same end date and future nominal target when delaying the start. */
export function compareStartDelay(inputs: GoalInputs, delayYears = 5) {
  const baseline = projectGoal(inputs);
  if (!integer(delayYears) || delayYears < 1) throw new RangeError("開始を遅らせる年数は1年以上の整数にしてください");
  if (inputs.years <= delayYears) return null;
  const remainingMonths = (inputs.years - delayYears) * 12;
  const annualMultiplier = (1 + inputs.grossAnnualPercent / 100) * (1 - inputs.annualFeeLowPercent / 100);
  const monthMultiplier = Math.pow(annualMultiplier, 1 / 12);
  let factor = 0;
  for (let month = 0; month < remainingMonths; month++) factor = (factor + 1) * monthMultiplier;
  // The displayed nominal target is rounded to yen. Keep the unrounded target
  // used by projectGoal when solving the delayed monthly contribution as well.
  const monthlyDelayed = monthlyRequiredYen(inputs, remainingMonths, inputs.annualFeeLowPercent, factor);
  if (!Number.isFinite(monthlyDelayed) || monthlyDelayed > 10_000_000) return null;
  return {
    delayYears,
    monthlyNow: baseline.monthlyA,
    monthlyDelayed,
    increasePerMonth: monthlyDelayed - baseline.monthlyA,
    contributionDelayed: monthlyDelayed * remainingMonths,
    contributionDifference: monthlyDelayed * remainingMonths - baseline.contributionA,
  };
}

/** Compare an affordable contribution with the same target and fee assumptions. */
export function evaluateMonthlyBudget(inputs: GoalInputs, monthlyBudgetYen: number) {
  const goal = projectGoal(inputs);
  if (!integer(monthlyBudgetYen) || monthlyBudgetYen < 0 || monthlyBudgetYen > 10_000_000) {
    throw new RangeError("毎月の予算は0〜1,000万円の整数で入力してください");
  }
  const futureValue = (feePercent: number) => {
    const multiplier = Math.pow((1 + inputs.grossAnnualPercent / 100) * (1 - feePercent / 100), 1 / 12);
    let balance = 0;
    for (let month = 0; month < goal.months; month++) balance = (balance + monthlyBudgetYen) * multiplier;
    return balance;
  };
  const preciseA = futureValue(inputs.annualFeeLowPercent);
  const preciseB = futureValue(inputs.annualFeeHighPercent);
  const projectedA = Math.round(preciseA);
  const projectedB = Math.round(preciseB);
  const exactTarget = inputs.targetToday * Math.pow(1 + inputs.inflationAnnualPercent / 100, inputs.years);
  const shortfallA = Math.max(0, Math.ceil(exactTarget - preciseA - YEN_ROUNDING_TOLERANCE));
  const shortfallB = Math.max(0, Math.ceil(exactTarget - preciseB - YEN_ROUNDING_TOLERANCE));
  return {
    projectedA, projectedB,
    // A rounded display can look equal even though the unrounded target was
    // missed. The whole-yen amount required to close that gap is rounded up.
    shortfallA, shortfallB,
    subYenShortfallA: shortfallA === 1 && projectedA === goal.nominalTarget && preciseA < exactTarget,
    subYenShortfallB: shortfallB === 1 && projectedB === goal.nominalTarget && preciseB < exactTarget,
    target: goal.nominalTarget,
  };
}

/** Identical contributions, fee, horizon and inflation; only assumed gross return varies. */
export function compareReturnScenarios(inputs: GoalInputs, monthlyBudgetYen: number, annualReturns = [0, 2, 4]) {
  if (!Array.isArray(annualReturns) || annualReturns.length < 2 || annualReturns.length > 5 ||
      annualReturns.some(rate => !Number.isFinite(rate) || rate < -20 || rate > 20)) {
    throw new RangeError("想定年率は-20〜20%の範囲で2〜5条件を指定してください");
  }
  const original = projectGoal(inputs); // validates every shared input
  if (!integer(monthlyBudgetYen) || monthlyBudgetYen < 0 || monthlyBudgetYen > 10_000_000) {
    throw new RangeError("毎月の予算は0〜1,000万円の整数で入力してください");
  }
  return annualReturns.map(grossAnnualPercent => {
    // The affordable budget still has a valid projection when a weak-return
    // scenario would require more than the goal solver's 1,000万円 monthly cap.
    // Evaluate the chosen cashflow directly instead of solving that scenario's
    // required contribution and rejecting the whole comparison.
    const multiplier = Math.pow((1 + grossAnnualPercent / 100) * (1 - inputs.annualFeeLowPercent / 100), 1 / 12);
    let balance = 0;
    for (let month = 0; month < original.months; month++) balance = (balance + monthlyBudgetYen) * multiplier;
    const projected = Math.round(balance);
    return {
      grossAnnualPercent,
      nominalYen: projected,
      // Keep the precise projected balance through the purchasing-power
      // conversion; rounding the nominal display first can add a yen.
      realYen: Math.round(balance / Math.pow(1 + inputs.inflationAnnualPercent / 100, inputs.years)),
      contributedYen: monthlyBudgetYen * original.months,
    };
  });
}

/** Same contribution and gross return across horizons. Fees are an annual asset-rate assumption,
 * applied after gross growth each month; no product return history or tax is used. */
export function compareFeeHorizons(inputs: GoalInputs, monthlyBudgetYen: number, horizons = [10, 20, 30]) {
  projectGoal(inputs); // shared range validation
  if (!integer(monthlyBudgetYen) || monthlyBudgetYen < 0 || monthlyBudgetYen > 10_000_000) {
    throw new RangeError("毎月の予算は0〜1,000万円の整数で入力してください");
  }
  if (!Array.isArray(horizons) || !horizons.length || horizons.some(years => !integer(years) || years < 1 || years > 40)) {
    throw new RangeError("比較期間は1〜40年の整数にしてください");
  }
  const gross = Math.pow(1 + inputs.grossAnnualPercent / 100, 1 / 12);
  const feeA = Math.pow(1 - inputs.annualFeeLowPercent / 100, 1 / 12);
  const feeB = Math.pow(1 - inputs.annualFeeHighPercent / 100, 1 / 12);
  const yearly = new Set(horizons);
  let noFee = 0, a = 0, b = 0, chargedA = 0, chargedB = 0;
  const rows = [];
  for (let month = 1; month <= Math.max(...horizons) * 12; month++) {
    noFee = (noFee + monthlyBudgetYen) * gross;
    const beforeA = (a + monthlyBudgetYen) * gross;
    const beforeB = (b + monthlyBudgetYen) * gross;
    a = beforeA * feeA; b = beforeB * feeB;
    chargedA += beforeA - a; chargedB += beforeB - b;
    if (month % 12 === 0 && yearly.has(month / 12)) {
      const years = month / 12;
      const inflationFactor = Math.pow(1 + inputs.inflationAnnualPercent / 100, years);
      const noFeeYen = Math.round(noFee), aYen = Math.round(a), bYen = Math.round(b);
      const directA = Math.round(chargedA), directB = Math.round(chargedB);
      const impactA = noFeeYen - aYen, impactB = noFeeYen - bYen;
      rows.push({ years, contributionsYen: monthlyBudgetYen * month,
        noFeeYen,
        // Reconcile the displayed whole-yen columns. Independently rounding
        // each difference can show A=36円, B=35円 but a difference of 0円.
        a: { nominalYen: aYen, realYen: Math.round(a / inflationFactor), directFeesYen: directA,
          totalFeeImpactYen: impactA, compoundingEffectYen: impactA - directA },
        b: { nominalYen: bYen, realYen: Math.round(b / inflationFactor), directFeesYen: directB,
          totalFeeImpactYen: impactB, compoundingEffectYen: impactB - directB },
        differenceYen: aYen - bYen });
    }
  }
  return rows.sort((x, y) => x.years - y.years);
}

/** Midway contribution change and a contiguous pause; no historical return series. */
export type ContributionSchedule = {
  initialMonthlyYen: number;
  laterMonthlyYen: number;
  changeAfterYears: number;
  pauseAfterYears: number;
  pauseMonths: number;
};

export function projectContributionSchedule(inputs: GoalInputs, schedule: ContributionSchedule) {
  const goal = projectGoal(inputs);
  const { initialMonthlyYen, laterMonthlyYen, changeAfterYears, pauseAfterYears, pauseMonths } = schedule;
  for (const [value, label] of [[initialMonthlyYen, "当初月額"], [laterMonthlyYen, "変更後月額"]] as const) {
    if (!integer(value) || value < 0 || value > 10_000_000) throw new RangeError(`${label}は0〜1,000万円の整数にしてください`);
  }
  if (!integer(changeAfterYears) || changeAfterYears < 0 || changeAfterYears > inputs.years ||
      !integer(pauseAfterYears) || pauseAfterYears < 0 || pauseAfterYears > inputs.years ||
      !integer(pauseMonths) || pauseMonths < 0 || pauseMonths > goal.months ||
      pauseAfterYears * 12 + pauseMonths > goal.months) {
    throw new RangeError("変更時期と停止期間は積立期間内に収めてください");
  }
  if (changeAfterYears === inputs.years && laterMonthlyYen !== initialMonthlyYen) {
    throw new RangeError("変更後の月額を反映するには、積立終了より前の年を指定してください");
  }
  const multiplier = Math.pow((1 + inputs.grossAnnualPercent / 100) * (1 - inputs.annualFeeLowPercent / 100), 1 / 12);
  let balance = 0, contributedYen = 0, activeMonths = 0;
  for (let month = 0; month < goal.months; month++) {
    const paused = month >= pauseAfterYears * 12 && month < pauseAfterYears * 12 + pauseMonths;
    const contribution = paused ? 0 : changeAfterYears === 0 || month < changeAfterYears * 12 ? initialMonthlyYen : laterMonthlyYen;
    balance = (balance + contribution) * multiplier;
    contributedYen += contribution;
    if (contribution) activeMonths++;
  }
  const nominalYen = Math.round(balance);
  const exactTarget = inputs.targetToday * Math.pow(1 + inputs.inflationAnnualPercent / 100, inputs.years);
  return {
    nominalYen,
    realYen: Math.round(balance / Math.pow(1 + inputs.inflationAnnualPercent / 100, inputs.years)),
    contributedYen,
    activeMonths,
    targetYen: goal.nominalTarget,
    // A rounded balance can appear to match the displayed target even when
    // the amount required at the deadline is still fractionally higher.
    shortfallYen: Math.max(0, Math.ceil(exactTarget - balance - YEN_ROUNDING_TOLERANCE)),
  };
}

/** Monthly contributions plus a single contribution in a selected month each year.
 * The balance is compared with the inflation-adjusted target at each month end,
 * so the arrival month is not confused with the final-year nominal target. */
export function projectAnnualBonus(inputs: GoalInputs, monthlyYen: number, bonusYen: number, bonusMonth: number) {
  const goal = projectGoal(inputs);
  if (!integer(monthlyYen) || monthlyYen < 0 || monthlyYen > 10_000_000 ||
      !integer(bonusYen) || bonusYen < 0 || bonusYen > 10_000_000 ||
      !integer(bonusMonth) || bonusMonth < 1 || bonusMonth > 12) {
    throw new RangeError("月額・年一回の追加額は0〜1,000万円、追加月は1〜12の整数で入力してください");
  }
  const multiplier = Math.pow((1 + inputs.grossAnnualPercent / 100) * (1 - inputs.annualFeeLowPercent / 100), 1 / 12);
  const inflationMultiplier = Math.pow(1 + inputs.inflationAnnualPercent / 100, 1 / 12);
  let balance = 0;
  let contributedYen = 0;
  let reachedMonth: number | null = null;
  let lastBelowTargetMonth = 0;
  for (let month = 1; month <= goal.months; month++) {
    const deposit = monthlyYen + ((month - 1) % 12 + 1 === bonusMonth ? bonusYen : 0);
    balance = (balance + deposit) * multiplier;
    contributedYen += deposit;
    const currentTarget = inputs.targetToday * Math.pow(inflationMultiplier, month);
    if (balance + YEN_ROUNDING_TOLERANCE >= currentTarget) {
      if (reachedMonth === null) reachedMonth = month;
    } else lastBelowTargetMonth = month;
  }
  return {
    nominalYen: Math.round(balance),
    realYen: Math.round(balance / Math.pow(inflationMultiplier, goal.months)),
    contributedYen,
    reachedMonth,
    // The first crossing can be reversed when the assumed return is negative
    // or the inflation-adjusted goal grows faster than the balance.
    heldFromMonth: lastBelowTargetMonth === goal.months ? null : lastBelowTargetMonth + 1,
    targetYen: goal.nominalTarget,
    // The displayed target and balance can round to the same yen even when
    // the last monthly target test correctly classified a fractional deficit.
    shortfallYen: Math.max(0, Math.ceil(inputs.targetToday * Math.pow(1 + inputs.inflationAnnualPercent / 100, inputs.years) - balance - YEN_ROUNDING_TOLERANCE)),
  };
}
