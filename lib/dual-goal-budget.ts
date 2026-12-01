import { evaluateMonthlyBudget, projectContributionSchedule, projectGoal, type GoalInputs } from "./goal-fee-simulation";

export type DualGoalBudgetInputs = {
  earlyTargetToday: number; earlyYears: number;
  laterTargetToday: number; laterYears: number;
  monthlyBudgetYen: number; earlyAllocationYen: number;
  /** Current invested assets, counted once across both goals. Omitted for legacy zero-start links. */
  initialYen?: number; earlyInitialYen?: number;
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
  const initialYen = input.initialYen ?? 0;
  const earlyInitialYen = input.earlyInitialYen ?? 0;
  if (!Number.isSafeInteger(initialYen) || initialYen < 0 || initialYen > 1_000_000_000 ||
      !Number.isSafeInteger(earlyInitialYen) || earlyInitialYen < 0 || earlyInitialYen > initialYen) {
    throw new RangeError("現在資産は0〜10億円の整数、早い目標への配分はその総額以内にしてください");
  }
  const laterInitialYen = initialYen - earlyInitialYen;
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
  const annualMultiplier = (1 + input.grossAnnualPercent / 100) * (1 - input.annualFeePercent / 100);
  const monthlyMultiplier = Math.pow(annualMultiplier, 1 / 12);
  const initialFuture = (amount: number, years: number) => amount * Math.pow(annualMultiplier, years);
  const requiredMonthly = (target: number, existing: number, years: number) => {
    let factor = 0;
    for (let month = 0; month < years * 12; month++) factor = (factor + 1) * monthlyMultiplier;
    return Math.max(0, Math.ceil((target - initialFuture(existing, years)) / factor));
  };
  const earlyProjectedYen = Math.round(earlyResult.projectedA + initialFuture(earlyInitialYen, input.earlyYears));
  const laterProjectedYen = Math.round(laterResult.nominalYen + initialFuture(laterInitialYen, input.laterYears));
  return {
    early: { initialYen: earlyInitialYen, targetYen: earlyGoal.nominalTarget, requiredMonthlyYen: requiredMonthly(earlyGoal.nominalTarget, earlyInitialYen, input.earlyYears), projectedYen: earlyProjectedYen, shortfallYen: Math.max(0, earlyGoal.nominalTarget - earlyProjectedYen) },
    later: { initialYen: laterInitialYen, targetYen: laterGoal.nominalTarget, requiredMonthlyIfConstantYen: requiredMonthly(laterGoal.nominalTarget, laterInitialYen, input.laterYears), projectedYen: laterProjectedYen, shortfallYen: Math.max(0, laterGoal.nominalTarget - laterProjectedYen) },
    firstPeriodMonthlyYen: input.monthlyBudgetYen,
    laterPeriodMonthlyYen: input.monthlyBudgetYen,
  };
}

export type ThreeGoalBudgetInputs = DualGoalBudgetInputs & {
  middleTargetToday: number; middleYears: number;
  middleAllocationYen: number; middleInitialYen: number;
};

/** Three separate pots. Early monthly contributions move to the middle goal
 * after its deadline; all monthly contributions move to the late goal after
 * the middle deadline. Completed pots are spent, never transferred as assets.
 */
export function compareThreeGoalBudget(input: ThreeGoalBudgetInputs) {
  if (!Number.isSafeInteger(input.middleYears) || input.earlyYears >= input.middleYears || input.middleYears >= input.laterYears) {
    throw new RangeError("早い・中間・遅い目標の期限は年単位で順に離してください");
  }
  if (![input.monthlyBudgetYen, input.earlyAllocationYen, input.middleAllocationYen].every(Number.isSafeInteger) ||
      input.monthlyBudgetYen < 0 || input.monthlyBudgetYen > 10_000_000 || input.earlyAllocationYen < 0 ||
      input.middleAllocationYen < 0 || input.earlyAllocationYen + input.middleAllocationYen > input.monthlyBudgetYen) {
    throw new RangeError("月予算は0〜1,000万円、早い目標と中間目標への配分合計はその予算以内にしてください");
  }
  const initialYen = input.initialYen ?? 0, earlyInitialYen = input.earlyInitialYen ?? 0;
  if (![initialYen, earlyInitialYen, input.middleInitialYen].every(Number.isSafeInteger) ||
      initialYen < 0 || initialYen > 1_000_000_000 || earlyInitialYen < 0 || input.middleInitialYen < 0 ||
      earlyInitialYen + input.middleInitialYen > initialYen) {
    throw new RangeError("現在資産は0〜10億円、早い・中間目標への配分合計は資産総額以内にしてください");
  }
  const shared = { grossAnnualPercent: input.grossAnnualPercent, annualFeeLowPercent: input.annualFeePercent,
    annualFeeHighPercent: input.annualFeePercent, inflationAnnualPercent: input.inflationAnnualPercent };
  const goals = [
    { goal: projectGoal({ ...shared, targetToday: input.earlyTargetToday, years: input.earlyYears }), years: input.earlyYears, initialYen: earlyInitialYen },
    { goal: projectGoal({ ...shared, targetToday: input.middleTargetToday, years: input.middleYears }), years: input.middleYears, initialYen: input.middleInitialYen },
    { goal: projectGoal({ ...shared, targetToday: input.laterTargetToday, years: input.laterYears }), years: input.laterYears, initialYen: initialYen - earlyInitialYen - input.middleInitialYen },
  ];
  const multiplier = Math.pow((1 + input.grossAnnualPercent / 100) * (1 - input.annualFeePercent / 100), 1 / 12);
  const lateMonthly = input.monthlyBudgetYen - input.earlyAllocationYen - input.middleAllocationYen;
  const result = goals.map(({ goal, years, initialYen: initial }, index) => {
    let balance = initial, contributedYen = 0;
    for (let month = 0; month < years * 12; month++) {
      const monthly = index === 0 ? input.earlyAllocationYen : index === 1 ?
        input.middleAllocationYen + (month >= input.earlyYears * 12 ? input.earlyAllocationYen : 0) :
        month >= input.middleYears * 12 ? input.monthlyBudgetYen : lateMonthly;
      balance = (balance + monthly) * multiplier;
      contributedYen += monthly;
    }
    const projectedYen = Math.round(balance);
    return { initialYen: initial, contributedYen, targetYen: goal.nominalTarget,
      projectedYen, shortfallYen: Math.max(0, goal.nominalTarget - projectedYen) };
  });
  return {
    early: result[0], middle: result[1], later: result[2],
    firstPeriod: [input.earlyAllocationYen, input.middleAllocationYen, lateMonthly],
    secondPeriod: [0, input.middleAllocationYen + input.earlyAllocationYen, lateMonthly],
    thirdPeriod: [0, 0, input.monthlyBudgetYen],
  };
}
