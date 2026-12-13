/** Two independent dated cash goals. Visitor-entered amounts are current yen.
 * Savings are allocated to one deadline only; no investment return is assumed. */
export type EducationDeadlineInput = {
  firstYears: number; secondYears: number;
  firstTodayYen: number; secondTodayYen: number;
  firstSavedYen: number; secondSavedYen: number;
  monthlyBudgetYen: number; inflationPercent: number;
};

/** Convert a two-decimal annual inflation assumption into exact future whole yen. */
function futureCashTargetYen(todayYen: number, years: number, annualBasisPoints: number): number {
  const denominator = BigInt(10_000) ** BigInt(years);
  const numerator = BigInt(todayYen) * BigInt(10_000 + annualBasisPoints) ** BigInt(years);
  return Number((numerator + denominator - BigInt(1)) / denominator);
}

export function calculateEducationDeadlines(input: EducationDeadlineInput) {
  const annualBasisPoints = Math.round(input.inflationPercent * 100);
  const yen = (n: number) => Number.isSafeInteger(n) && n >= 0 && n <= 100_000_000;
  if (![input.firstTodayYen, input.secondTodayYen, input.firstSavedYen,
    input.secondSavedYen, input.monthlyBudgetYen].every(yen) ||
    !Number.isSafeInteger(input.firstYears) || input.firstYears < 1 || input.firstYears > 40 ||
    !Number.isSafeInteger(input.secondYears) || input.secondYears <= input.firstYears || input.secondYears > 40 ||
    !Number.isFinite(input.inflationPercent) || input.inflationPercent < 0 || input.inflationPercent > 9 ||
    Math.abs(input.inflationPercent * 100 - annualBasisPoints) > 1e-8 ||
    input.firstTodayYen < 1 || input.secondTodayYen < 1) {
    throw new RangeError("二つの支払額は1円以上、期限は1〜40年で後の期限を長く、物価の仮定は0〜9%を小数第2位まで入力してください");
  }
  const scenario = (inflationPercent: number, basisPoints: number) => {
    const firstTargetYen = futureCashTargetYen(input.firstTodayYen, input.firstYears, basisPoints);
    const secondTargetYen = futureCashTargetYen(input.secondTodayYen, input.secondYears, basisPoints);
    const firstNeedYen = Math.max(0, firstTargetYen - input.firstSavedYen);
    const secondNeedYen = Math.max(0, secondTargetYen - input.secondSavedYen);
    const firstRequiredMonthlyYen = Math.ceil(firstNeedYen / (input.firstYears * 12));
    const secondRequiredMonthlyYen = Math.ceil(secondNeedYen / (input.secondYears * 12));
    // Reserve the earlier deadline first. The second goal still receives its own
    // monthly allocation for the full period, including after the first payout.
    const firstAllocatedMonthlyYen = Math.min(input.monthlyBudgetYen, firstRequiredMonthlyYen);
    const secondAllocatedMonthlyYen = Math.min(Math.max(0, input.monthlyBudgetYen - firstAllocatedMonthlyYen), secondRequiredMonthlyYen);
    const firstShortfallYen = Math.max(0, firstTargetYen - input.firstSavedYen - firstAllocatedMonthlyYen * input.firstYears * 12);
    const secondShortfallYen = Math.max(0, secondTargetYen - input.secondSavedYen - secondAllocatedMonthlyYen * input.secondYears * 12);
    return { inflationPercent, firstTargetYen, secondTargetYen, firstRequiredMonthlyYen,
      secondRequiredMonthlyYen, firstAllocatedMonthlyYen, secondAllocatedMonthlyYen,
      firstShortfallYen, secondShortfallYen,
      combinedRequiredMonthlyYen: firstRequiredMonthlyYen + secondRequiredMonthlyYen };
  };
  return { currentPrice: scenario(0, 0), inflation: scenario(input.inflationPercent, annualBasisPoints) };
}
