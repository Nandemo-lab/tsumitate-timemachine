import { projectGoal, type GoalInputs } from "./goal-fee-simulation";

/** Check the precise inflation-adjusted deadline, before display rounding. */
const deadlineShortfallYen = (targetToday: number, years: number, inflationPercent: number, balance: number) =>
  Math.max(0, Math.ceil(targetToday * Math.pow(1 + inflationPercent / 100, years) - balance - 1e-7));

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
  const annualMultiplier = (1 + input.grossAnnualPercent / 100) * (1 - input.annualFeePercent / 100);
  const monthlyMultiplier = Math.pow(annualMultiplier, 1 / 12);
  const projectedBalance = (initial: number, years: number, monthlyAt: (month: number) => number) => {
    let balance = initial;
    for (let month = 0; month < years * 12; month++) balance = (balance + monthlyAt(month)) * monthlyMultiplier;
    return balance;
  };
  const initialFuture = (amount: number, years: number) => amount * Math.pow(annualMultiplier, years);
  const exactNominalTarget = (targetToday: number, years: number) =>
    targetToday * Math.pow(1 + input.inflationAnnualPercent / 100, years);
  const requiredMonthly = (target: number, existing: number, years: number) => {
    let factor = 0;
    for (let month = 0; month < years * 12; month++) factor = (factor + 1) * monthlyMultiplier;
    return Math.max(0, Math.ceil((target - initialFuture(existing, years)) / factor));
  };
  // Start with the assigned asset in each independent pot and round only once
  // at the deadline; rounding deposits before adding assets loses a yen at some boundaries.
  const earlyPrecise = projectedBalance(earlyInitialYen, input.earlyYears, () => input.earlyAllocationYen);
  const laterPrecise = projectedBalance(laterInitialYen, input.laterYears, month =>
    month < input.earlyYears * 12 ? input.monthlyBudgetYen - input.earlyAllocationYen : input.monthlyBudgetYen);
  const earlyProjectedYen = Math.round(earlyPrecise), laterProjectedYen = Math.round(laterPrecise);
  return {
    // The yen-rounded goal is for display; solve the monthly amount against the
    // same unrounded inflation-adjusted target used by projectGoal.
    early: { initialYen: earlyInitialYen, targetYen: earlyGoal.nominalTarget, requiredMonthlyYen: requiredMonthly(exactNominalTarget(input.earlyTargetToday, input.earlyYears), earlyInitialYen, input.earlyYears), projectedYen: earlyProjectedYen, shortfallYen: deadlineShortfallYen(input.earlyTargetToday, input.earlyYears, input.inflationAnnualPercent, earlyPrecise) },
    later: { initialYen: laterInitialYen, targetYen: laterGoal.nominalTarget, requiredMonthlyIfConstantYen: requiredMonthly(exactNominalTarget(input.laterTargetToday, input.laterYears), laterInitialYen, input.laterYears), projectedYen: laterProjectedYen, shortfallYen: deadlineShortfallYen(input.laterTargetToday, input.laterYears, input.inflationAnnualPercent, laterPrecise) },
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
      projectedYen, shortfallYen: deadlineShortfallYen([input.earlyTargetToday, input.middleTargetToday, input.laterTargetToday][index], years, input.inflationAnnualPercent, balance) };
  });
  return {
    early: result[0], middle: result[1], later: result[2],
    firstPeriod: [input.earlyAllocationYen, input.middleAllocationYen, lateMonthly],
    secondPeriod: [0, input.middleAllocationYen + input.earlyAllocationYen, lateMonthly],
    thirdPeriod: [0, 0, input.monthlyBudgetYen],
  };
}

export type ThreeGoalBudgetChange = {
  /** 0 disables a household budget change; otherwise change at this year. */
  changeAfterYears: number; changedBudgetYen: number;
  pauseAfterYears: number; pauseMonths: number;
  /** One extra expense, separate from all three target amounts. Month is 1-based. */
  expenseMonth: number; expenseYen: number; expenseGoal: "early" | "middle" | "later";
};

/** Recompute the same three independent pots after an optional household budget
 * change, contribution pause, and one separate expense. A changed household
 * budget scales the then-active allocations proportionally; fractional-yen
 * remainders are rotated across active pots over later months. No goal's
 * invested balance is transferred to another.
 */
export function compareThreeGoalBudgetChange(input: ThreeGoalBudgetInputs, change: ThreeGoalBudgetChange) {
  const baseline = compareThreeGoalBudget(input); // also validates goals and the original allocation
  const horizonMonths = input.laterYears * 12;
  if (![change.changeAfterYears, change.changedBudgetYen, change.pauseAfterYears, change.pauseMonths, change.expenseMonth, change.expenseYen].every(Number.isSafeInteger) ||
      change.changeAfterYears < 0 || change.changeAfterYears >= input.laterYears ||
      change.changedBudgetYen < 0 || change.changedBudgetYen > 10_000_000 ||
      change.pauseAfterYears < 0 || change.pauseAfterYears >= input.laterYears ||
      change.pauseMonths < 0 || change.pauseMonths > horizonMonths ||
      change.pauseAfterYears * 12 + change.pauseMonths > horizonMonths ||
      change.expenseMonth < 0 || change.expenseMonth > horizonMonths ||
      change.expenseYen < 0 || change.expenseYen > 1_000_000_000 ||
      (change.changeAfterYears === 0 && change.changedBudgetYen !== 0) ||
      (change.expenseMonth === 0) !== (change.expenseYen === 0) ||
      !(["early", "middle", "later"] as const).includes(change.expenseGoal)) {
    throw new RangeError("家計変更・停止・一時支出の年月と金額を確認してください");
  }
  if (change.changeAfterYears > 0 && input.monthlyBudgetYen === 0 && change.changedBudgetYen > 0) {
    throw new RangeError("元の月予算が0円の場合、増額後の三目標配分を決めてから計算してください");
  }
  if (change.expenseYen > 0 && change.expenseMonth > input[`${change.expenseGoal === "early" ? "early" : change.expenseGoal === "middle" ? "middle" : "later"}Years`] * 12) {
    throw new RangeError("一時支出は選んだ目標の支払期限までの月を指定してください");
  }
  const multiplier = Math.pow((1 + input.grossAnnualPercent / 100) * (1 - input.annualFeePercent / 100), 1 / 12);
  const goals = ["early", "middle", "later"] as const;
  const initial = [baseline.early.initialYen, baseline.middle.initialYen, baseline.later.initialYen];
  const balances = [...initial], contributed = [0, 0, 0], spent = [0, 0, 0], unfunded = [0, 0, 0];
  const deadlines = [input.earlyYears * 12, input.middleYears * 12, horizonMonths];
  let allocationKey = "", allocationMonths = 0, allocatedInPhase = [0, 0, 0];
  for (let month = 0; month < horizonMonths; month++) {
    const budget = change.changeAfterYears && month >= change.changeAfterYears * 12 ? change.changedBudgetYen : input.monthlyBudgetYen;
    const paused = change.pauseMonths > 0 && month >= change.pauseAfterYears * 12 && month < change.pauseAfterYears * 12 + change.pauseMonths;
    const phaseIndex = month < deadlines[0] ? 0 : month < deadlines[1] ? 1 : 2;
    const phase = [baseline.firstPeriod, baseline.secondPeriod, baseline.thirdPeriod][phaseIndex];
    const monthly = [0, 0, 0];
    if (!paused && budget > 0 && input.monthlyBudgetYen > 0) {
      const key = `${phaseIndex}:${budget}`;
      if (key !== allocationKey) { allocationKey = key; allocationMonths = 0; allocatedInPhase = [0, 0, 0]; }
      for (let i = 0; i < 3; i++) monthly[i] = Math.floor(phase[i] * budget / input.monthlyBudgetYen);
      // Only 0–2 yen remain after three floors. Give each to the pot furthest
      // below its cumulative proportional target; never overdraw this month.
      let remainder = budget - monthly.reduce((sum, amount) => sum + amount, 0);
      while (remainder > 0) {
        const recipient = [0, 1, 2].filter(i => phase[i] > 0)
          .sort((a, b) => ((allocationMonths + 1) * phase[b] * budget / input.monthlyBudgetYen - allocatedInPhase[b] - monthly[b]) -
            ((allocationMonths + 1) * phase[a] * budget / input.monthlyBudgetYen - allocatedInPhase[a] - monthly[a]) || a - b)[0];
        monthly[recipient]++; remainder--;
      }
      for (let i = 0; i < 3; i++) allocatedInPhase[i] += monthly[i];
      allocationMonths++;
    }
    for (let index = 0; index < goals.length; index++) {
      if (month >= deadlines[index]) continue; // paid goal pot no longer grows or receives contributions
      if (change.expenseYen && change.expenseMonth === month + 1 && change.expenseGoal === goals[index]) {
        // A projected holding can contain a fractional yen, but a cash
        // payment is made in whole yen. Retain the fraction in the pot rather
        // than reporting a partially paid one-yen expense.
        const actual = Math.min(Math.floor(balances[index] + 1e-7), change.expenseYen);
        balances[index] = Math.max(0, balances[index] - actual);
        spent[index] += actual; unfunded[index] += change.expenseYen - actual;
      }
      balances[index] = (balances[index] + monthly[index]) * multiplier;
      contributed[index] += monthly[index];
    }
  }
  const result = goals.map((goal, index) => {
    const projectedYen = Math.round(balances[index]);
    const targetYen = baseline[goal].targetYen;
    const shortfallYen = deadlineShortfallYen([input.earlyTargetToday, input.middleTargetToday, input.laterTargetToday][index], deadlines[index] / 12, input.inflationAnnualPercent, balances[index]);
    return { initialYen: initial[index], contributedYen: contributed[index], extraExpensePaidYen: spent[index], extraExpenseUnfundedYen: unfunded[index],
      targetYen, projectedYen, shortfallYen,
      projectedDifferenceYen: projectedYen - baseline[goal].projectedYen,
      shortfallDifferenceYen: shortfallYen - baseline[goal].shortfallYen,
      contributedDifferenceYen: contributed[index] - baseline[goal].contributedYen };
  });
  return { baseline, early: result[0], middle: result[1], later: result[2],
    firstPeriod: baseline.firstPeriod, secondPeriod: baseline.secondPeriod, thirdPeriod: baseline.thirdPeriod,
    changedBudgetYen: change.changeAfterYears > 0 ? change.changedBudgetYen : null,
    pausedContributionMonths: change.pauseMonths };
}

/** Compare an initial monthly reallocation from the late pot under the *same*
 * subsequent household change, pause, and expense. The source budget and
 * current assets stay fixed; the usual deadline redirects only monthly cash.
 */
export function compareThreeGoalBudgetReallocations(input: ThreeGoalBudgetInputs, change: ThreeGoalBudgetChange, shiftYen: number) {
  const current = compareThreeGoalBudgetChange(input, change);
  const available = input.monthlyBudgetYen - input.earlyAllocationYen - input.middleAllocationYen;
  if (!Number.isSafeInteger(shiftYen) || shiftYen <= 0 || shiftYen > available) {
    throw new RangeError("遅い目標からの月額振替は1円以上、初期配分の残額以内にしてください");
  }
  return {
    current,
    early: compareThreeGoalBudgetChange({ ...input, earlyAllocationYen: input.earlyAllocationYen + shiftYen }, change),
    middle: compareThreeGoalBudgetChange({ ...input, middleAllocationYen: input.middleAllocationYen + shiftYen }, change),
  };
}
