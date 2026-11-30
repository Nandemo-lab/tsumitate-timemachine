import { evaluateMonthlyBudget, projectContributionSchedule, projectGoal, type GoalInputs } from "./goal-fee-simulation";

export type DualGoalBudgetInputs = {
  earlyTargetToday: number; earlyYears: number;
  laterTargetToday: number; laterYears: number;
  monthlyBudgetYen: number; earlyAllocationYen: number;
  grossAnnualPercent: number; annualFeePercent: number; inflationAnnualPercent: number;
};

/** Separate pots and deadlines. From the early deadline onward, the whole
 * monthly budget is redirected to the later goal; there is no asset transfer. */
export function compareDualGoalBudget(input: DualGoalBudgetInputs) {
  if (!Number.isSafeInteger(input.earlyYears) || !Number.isSafeInteger(input.laterYears) || input.earlyYears >= input.laterYears) {
    throw new RangeError("早い期限は遅い期限より前の年にしてください");
  }
  if (!Number.isSafeInteger(input.monthlyBudgetYen) || input.monthlyBudgetYen < 0 || input.monthlyBudgetYen > 10_000_000 ||
      !Number.isSafeInteger(input.earlyAllocationYen) || input.earlyAllocationYen < 0 || input.earlyAllocationYen > input.monthlyBudgetYen) {
    throw new RangeError("毎月予算と早い目標への配分は0〜1,000万円の整数、配分は予算以内にしてください");
  }
  const shared = { grossAnnualPercent: input.grossAnnualPercent, annualFeeLowPercent: input.annualFeePercent, annualFeeHighPercent: input.annualFeePercent, inflationAnnualPercent: input.inflationAnnualPercent };
  const early: GoalInputs = { ...shared, targetToday: input.earlyTargetToday, years: input.earlyYears };
  const later: GoalInputs = { ...shared, targetToday: input.laterTargetToday, years: input.laterYears };
  const earlyGoal = projectGoal(early);
  const laterGoal = projectGoal(later);
  const earlyResult = evaluateMonthlyBudget(early, input.earlyAllocationYen);
  const laterResult = projectContributionSchedule(later, {
    initialMonthlyYen: input.monthlyBudgetYen - input.earlyAllocationYen,
    laterMonthlyYen: input.monthlyBudgetYen,
    changeAfterYears: input.earlyYears, pauseAfterYears: 0, pauseMonths: 0,
  });
  return {
    early: { targetYen: earlyGoal.nominalTarget, requiredMonthlyYen: earlyGoal.monthlyA, projectedYen: earlyResult.projectedA, shortfallYen: earlyResult.shortfallA },
    later: { targetYen: laterGoal.nominalTarget, requiredMonthlyIfConstantYen: laterGoal.monthlyA, projectedYen: laterResult.nominalYen, shortfallYen: laterResult.shortfallYen },
    firstPeriodMonthlyYen: input.monthlyBudgetYen,
    laterPeriodMonthlyYen: input.monthlyBudgetYen,
  };
}
