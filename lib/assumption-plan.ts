/** Migration prototype only. No production route imports this module. */
export interface AssumptionPlanInput {
  monthlyYen: number;
  months: number;
  /** Explicitly supplied by the user; never sourced from a fund's past returns. */
  assumedAnnualPercent: number;
}

export interface AssumptionPlanResult {
  principalYen: number;
  projectedYen: number;
  differenceYen: number;
  points: Array<{ month: number; principalYen: number; projectedYen: number }>;
}

/** Month-start deposit, then one month of constant user-specified compounding. */
export function calculateAssumptionPlan(input: AssumptionPlanInput): AssumptionPlanResult {
  const { monthlyYen, months, assumedAnnualPercent } = input;
  if (!Number.isSafeInteger(monthlyYen) || monthlyYen < 1 || monthlyYen > 1_000_000) {
    throw new RangeError('monthlyYen must be an integer between 1 and 1,000,000');
  }
  if (!Number.isSafeInteger(months) || months < 1 || months > 1_200) {
    throw new RangeError('months must be an integer between 1 and 1,200');
  }
  if (!Number.isFinite(assumedAnnualPercent) || assumedAnnualPercent <= -100 || assumedAnnualPercent > 100) {
    throw new RangeError('assumedAnnualPercent must be explicitly supplied between -100 and 100');
  }
  const monthlyFactor = Math.pow(1 + assumedAnnualPercent / 100, 1 / 12);
  let projected = 0;
  const points: AssumptionPlanResult['points'] = [];
  for (let month = 1; month <= months; month++) {
    projected = (projected + monthlyYen) * monthlyFactor;
    if (!Number.isFinite(projected)) throw new RangeError('projected value overflow');
    points.push({ month, principalYen: monthlyYen * month, projectedYen: Math.round(projected) });
  }
  const principalYen = monthlyYen * months;
  const projectedYen = Math.round(projected);
  return { principalYen, projectedYen, differenceYen: projectedYen - principalYen, points };
}
