/** Only numeric three-plan inputs may travel back from the private local-data tool.
 * Never include user-pasted historical return rows in a URL.
 */
const sharedKeys = ["targetToday", "years", "grossAnnualPercent", "inflationAnnualPercent", "annualFeeLowPercent", "initialYen"];
const planKeys = ["Monthly", "Later", "ChangeYear", "PauseYear", "PauseMonths", "Bonus", "BonusMonth", "SpendingMonth", "Spending"];
const allowed = new Set([...sharedKeys, ...(["a", "b", "c"] as const).flatMap(prefix => planKeys.map(key => `${prefix}${key}`))]);
const validMonthlyAmount = (value: string) => /^\d{1,7}$/.test(value) && Number(value) >= 1 && Number(value) <= 1_000_000;

export function planReturnHref(planConditions: string | null, monthlyAmount: string): string {
  const params = new URLSearchParams();
  if (planConditions && planConditions.length <= 4_000) {
    for (const [key, value] of new URLSearchParams(planConditions)) {
      if (allowed.has(key) && value.length <= 20 && /^-?\d+(?:\.\d+)?$/.test(value)) params.set(key, value);
    }
  }
  // A monthly amount is an override from the private local-data calculator.
  // Reject malformed values at this URL boundary and do not restore a stale override.
  if (validMonthlyAmount(monthlyAmount)) params.set("aMonthly", monthlyAmount);
  else params.delete("aMonthly");
  return params.size ? `/tools/compare-plans?${params}` : "/tools/compare-plans";
}

/** An explicit return from the private cashflow comparison to future plan A.
 * Only relative month numbers and yen amounts are copied. A plan pause starts
 * after N whole months; the local pause's first month is 1-based. One-off
 * spending is replaced, not added to the earlier plan input. No pasted return
 * rows, historical balances or inferred investment rates enter the URL.
 */
export function planCashflowReturnHref(planConditions: string | null, monthlyAmount: string, change: {
  changeAfterMonth: number; monthlyAfterYen: number; pauseStartMonth: number; pauseMonths: number;
  spendingMonth: number; spendingYen: number;
}): string | null {
  if (!planConditions || !validMonthlyAmount(monthlyAmount)) return null;
  const restored = planReturnHref(planConditions, monthlyAmount);
  const params = new URLSearchParams(restored.split("?")[1] ?? "");
  const years = Number(params.get("years"));
  const months = years * 12;
  if (!Number.isSafeInteger(years) || years < 1 || years > 40 ||
      ![change.changeAfterMonth, change.monthlyAfterYen, change.pauseStartMonth, change.pauseMonths,
        change.spendingMonth, change.spendingYen].every(Number.isSafeInteger) ||
      change.changeAfterMonth < 0 || change.changeAfterMonth >= months || change.changeAfterMonth % 12 !== 0 ||
      change.monthlyAfterYen < 0 || change.monthlyAfterYen > 1_000_000 ||
      change.pauseMonths < 0 || change.pauseStartMonth < 0 ||
      (change.pauseStartMonth === 0) !== (change.pauseMonths === 0) ||
      (change.pauseMonths > 0 && (change.pauseStartMonth < 1 || (change.pauseStartMonth - 1) % 12 !== 0 ||
        change.pauseStartMonth + change.pauseMonths - 1 > months)) ||
      change.spendingMonth < 0 || change.spendingMonth > months ||
      change.spendingYen < 0 || change.spendingYen > 10_000_000 ||
      (change.spendingMonth === 0) !== (change.spendingYen === 0)) return null;
  params.set("aChangeYear", String(change.changeAfterMonth / 12));
  params.set("aLater", String(change.changeAfterMonth ? change.monthlyAfterYen : Number(monthlyAmount)));
  params.set("aPauseYear", String(change.pauseMonths ? (change.pauseStartMonth - 1) / 12 : 0));
  params.set("aPauseMonths", String(change.pauseMonths));
  params.set("aSpendingMonth", String(change.spendingMonth));
  params.set("aSpending", String(change.spendingYen));
  return `/tools/compare-plans?${params}`;
}

/** Prefill only plan A's relative monthly cashflow in the local historical
 * calculator. The local series begins at month 1, so a pause after N complete
 * years starts at month N×12+1. Bonus, spending, current assets and historical
 * returns need separate decisions and never enter this prefill.
 */
export function localPlanCashflowPrefill(planConditions: string | null, monthlyAmount: string | null) {
  if (!planConditions || planConditions.length > 4_000 || !monthlyAmount || !validMonthlyAmount(monthlyAmount)) return null;
  const params = new URLSearchParams(planConditions);
  if (params.get("aMonthly") !== monthlyAmount) return null;
  const keys = ["years", "aChangeYear", "aLater", "aPauseYear", "aPauseMonths"] as const;
  const values = keys.map(key => params.get(key));
  if (values.some(value => value === null || !/^\d{1,8}$/.test(value))) return null;
  const [years, changeYear, laterMonthly, pauseYear, pausedMonths] = values.map(Number);
  if (years < 1 || years > 40 || changeYear > years || pauseYear > years ||
      pauseYear * 12 + pausedMonths > years * 12) return null;
  const hasChange = changeYear > 0 && changeYear < years && laterMonthly !== Number(monthlyAmount);
  if (hasChange && laterMonthly > 1_000_000) return null;
  if (!hasChange && pausedMonths === 0) return null;
  return {
    changeAfterMonth: String(hasChange ? changeYear * 12 : 0),
    monthlyAfterYen: String(hasChange ? laterMonthly : 0),
    pauseStartMonth: String(pausedMonths ? pauseYear * 12 + 1 : 0), pauseMonths: String(pausedMonths),
  };
}

/** Hand off only explicit future-plan assumptions to the goal/fee calculator.
 * The pasted historical series and its computed balance never enter a URL.
 */
export function goalCostFromPlanHref(planConditions: string | null, monthlyAmount: string): string {
  const params = new URLSearchParams();
  if (validMonthlyAmount(monthlyAmount)) params.set("monthlyBudget", monthlyAmount);
  if (planConditions && planConditions.length <= 4_000) {
    for (const [key, value] of new URLSearchParams(planConditions)) {
      if (["targetToday", "years", "grossAnnualPercent", "inflationAnnualPercent", "annualFeeLowPercent"].includes(key) && value.length <= 20 && /^-?\d+(?:\.\d+)?$/.test(value)) {
        params.set(key, value);
      }
    }
  }
  return params.size ? `/tools/goal-cost?${params}` : "/tools/goal-cost";
}

/** Keep the transferred long deadline valid in the two-goal planner.
 * Its default early deadline is ten years, which is after a shorter plan's
 * deadline unless the handoff sets an earlier year explicitly.
 */
export function twoGoalFromPlanHref(input: {
  years: string; monthlyBudgetYen: string; initialYen: string; targetToday: string;
  grossAnnualPercent: string; annualFeePercent: string; inflationAnnualPercent: string;
  /** Two-goal planning has no changed-budget or pause schedule. */
  monthlyAfterYen?: string; changeAfterYears?: string; pauseMonths?: string;
}): string | null {
  const years = Number(input.years);
  if (!Number.isSafeInteger(years) || years < 2 || years > 40) return null;
  const pauseMonths = Number(input.pauseMonths ?? "0");
  const changeYear = Number(input.changeAfterYears ?? "0");
  const monthlyAfter = Number(input.monthlyAfterYen ?? input.monthlyBudgetYen);
  if (!Number.isSafeInteger(pauseMonths) || pauseMonths < 0 || pauseMonths > years * 12 ||
      !Number.isSafeInteger(changeYear) || changeYear < 0 || changeYear > years ||
      !Number.isSafeInteger(monthlyAfter) || monthlyAfter < 0 || monthlyAfter > 10_000_000 ||
      pauseMonths > 0 || (changeYear > 0 && changeYear < years && monthlyAfter !== Number(input.monthlyBudgetYen))) return null;
  return `/tools/two-goals?${new URLSearchParams({
    monthlyBudgetYen: input.monthlyBudgetYen,
    earlyAllocationYen: String(Math.floor(Number(input.monthlyBudgetYen) / 2)),
    initialYen: input.initialYen, earlyInitialYen: "0",
    earlyYears: String(Math.max(1, Math.floor(years / 2))),
    laterTargetToday: input.targetToday, laterYears: input.years,
    grossAnnualPercent: input.grossAnnualPercent, annualFeePercent: input.annualFeePercent,
    inflationAnnualPercent: input.inflationAnnualPercent,
  })}`;
}

/** Carry plan A's household monthly cashflow into the three independent goal
 * pots. Bonus deposits and one-off spending have different allocation/payment
 * semantics and must be entered explicitly at the destination. A zero starting
 * budget cannot be scaled proportionally after a later increase, so refuse it.
 */
export function threeGoalFromPlanHref(input: {
  years: string; monthlyBudgetYen: string; changedBudgetYen: string; changeAfterYears: string;
  pauseAfterYears: string; pauseMonths: string; initialYen: string; targetToday: string;
  grossAnnualPercent: string; annualFeePercent: string; inflationAnnualPercent: string;
}): string | null {
  const years = Number(input.years), monthly = Number(input.monthlyBudgetYen);
  const changed = Number(input.changedBudgetYen), changeYear = Number(input.changeAfterYears);
  const pauseYear = Number(input.pauseAfterYears), pauseMonths = Number(input.pauseMonths);
  if (!Number.isSafeInteger(years) || years < 3 || years > 40 ||
      ![monthly, changed, changeYear, pauseYear, pauseMonths].every(Number.isSafeInteger) ||
      monthly < 0 || monthly > 10_000_000 || changed < 0 || changed > 10_000_000 ||
      changeYear < 0 || changeYear > years || pauseYear < 0 || pauseYear > years ||
      pauseMonths < 0 || pauseYear * 12 + pauseMonths > years * 12) return null;
  const hasChange = changeYear > 0 && changeYear < years;
  if (hasChange && monthly === 0 && changed > 0) return null;
  const hasPause = pauseMonths > 0;
  const params = new URLSearchParams({
    threeGoals: "1", monthlyBudgetYen: input.monthlyBudgetYen,
    earlyAllocationYen: String(Math.floor(monthly / 3)), middleAllocationYen: String(Math.floor(monthly / 3)),
    initialYen: input.initialYen, earlyInitialYen: "0", middleInitialYen: "0",
    laterTargetToday: input.targetToday, laterYears: input.years,
    earlyYears: String(Math.max(1, Math.floor(years / 3))),
    middleYears: String(Math.max(2, Math.floor(years * 2 / 3))),
    grossAnnualPercent: input.grossAnnualPercent, annualFeePercent: input.annualFeePercent,
    inflationAnnualPercent: input.inflationAnnualPercent,
  });
  if (hasChange || hasPause) {
    params.set("scenario", "1");
    params.set("changeAfterYears", hasChange ? input.changeAfterYears : "0");
    params.set("changedBudgetYen", hasChange ? input.changedBudgetYen : "0");
    params.set("pauseAfterYears", hasPause ? input.pauseAfterYears : "0");
    params.set("pauseMonths", hasPause ? input.pauseMonths : "0");
    params.set("expenseMonth", "0"); params.set("expenseYen", "0"); params.set("expenseGoal", "later");
  }
  return `/tools/two-goals?${params}`;
}

/** Restore numeric two/three-goal inputs after a local historical check.
 * User-pasted months, computed historical balances, and arbitrary URLs never
 * enter this return link. The tested monthly amount does not silently change
 * the original shared household allocation.
 */
const budgetGoalKeys = new Set([
  "earlyTargetToday", "earlyYears", "laterTargetToday", "laterYears",
  "middleTargetToday", "middleYears", "monthlyBudgetYen", "earlyAllocationYen", "middleAllocationYen",
  "initialYen", "earlyInitialYen", "middleInitialYen",
  "grossAnnualPercent", "annualFeePercent", "inflationAnnualPercent",
  "changeAfterYears", "changedBudgetYen", "pauseAfterYears", "pauseMonths", "expenseMonth", "expenseYen",
]);

export function goalBudgetReturnHref(goalBudgetConditions: string | null): string {
  const params = new URLSearchParams();
  if (goalBudgetConditions && goalBudgetConditions.length <= 4_000) {
    for (const [key, value] of new URLSearchParams(goalBudgetConditions)) {
      if (budgetGoalKeys.has(key) && value.length <= 20 && /^-?\d+(?:\.\d+)?$/.test(value)) params.set(key, value);
      if (key === "threeGoals" && value === "1") params.set(key, "1");
      if (key === "scenario" && value === "1") params.set(key, "1");
      if (key === "expenseGoal" && ["early", "middle", "later"].includes(value)) params.set(key, value);
    }
  }
  return params.size ? `/tools/two-goals?${params}` : "/tools/two-goals";
}

/** Prefill the local historical calculator's *cashflow inputs only* from an
 * explicit three-goal total-budget scenario. Its month numbers are 1-based,
 * while the future planner stores whole elapsed years. Do not copy a one-off
 * expense: the future goal pot pays before that month's contribution, whereas
 * this historical calculator pays after it. No return series enters this path.
 */
export function localGoalBudgetCashflowPrefill(goalBudgetConditions: string | null, goalBudgetScope: string | null, monthlyAmount: string | null) {
  if (goalBudgetScope !== "total" || !goalBudgetConditions || goalBudgetConditions.length > 4_000) return null;
  const params = new URLSearchParams(goalBudgetConditions);
  if (params.get("threeGoals") !== "1" || params.get("scenario") !== "1") return null;
  const originalBudget = params.get("monthlyBudgetYen");
  if (!monthlyAmount || !originalBudget || !validMonthlyAmount(monthlyAmount) || monthlyAmount !== originalBudget) return null;
  const keys = ["laterYears", "changeAfterYears", "changedBudgetYen", "pauseAfterYears", "pauseMonths"] as const;
  const values = keys.map(key => params.get(key));
  if (values.some(value => value === null || !/^\d{1,8}$/.test(value))) return null;
  const [years, changeYear, changedBudget, pauseYear, pausedMonths] = values.map(Number);
  if (years < 2 || years > 40 || changeYear >= years || pauseYear >= years ||
      (changeYear === 0 && changedBudget !== 0) || changedBudget > 1_000_000 ||
      pauseYear * 12 + pausedMonths > years * 12 ||
      (changeYear === 0 && pausedMonths === 0)) return null;
  return {
    changeAfterMonth: String(changeYear * 12), monthlyAfterYen: String(changeYear ? changedBudget : 0),
    pauseStartMonth: String(pausedMonths ? pauseYear * 12 + 1 : 0), pauseMonths: String(pausedMonths),
  };
}

/** Transfer only a three-goal household budget schedule, never pasted returns or
 * a historical balance. The future tool uses whole years for change and pause
 * starts; refuse a link when its month boundaries cannot represent the input.
 * A one-off expense is omitted: the future tool must assign it to one of the
 * three separate goal pots, and its payment order differs from the local tool.
 */
export function goalBudgetCashflowHref(goalBudgetConditions: string | null, monthlyBudget: number, change: {
  changeAfterMonth: number; monthlyAfterYen: number; pauseStartMonth: number; pauseMonths: number;
}): string | null {
  const restored = goalBudgetReturnHref(goalBudgetConditions);
  const params = new URLSearchParams(restored.split("?")[1] ?? "");
  if (params.get("threeGoals") !== "1" ||
    !["laterYears", "earlyAllocationYen", "middleAllocationYen"].every(key => params.has(key))) return null;
  const laterYears = Number(params.get("laterYears"));
  const allocation = Number(params.get("earlyAllocationYen")) + Number(params.get("middleAllocationYen"));
  if (!Number.isSafeInteger(monthlyBudget) || monthlyBudget < 1 || monthlyBudget > 1_000_000 ||
    !Number.isSafeInteger(laterYears) || laterYears < 2 || laterYears > 40 ||
    !Number.isSafeInteger(allocation) || allocation > monthlyBudget || allocation < 0 ||
    !Number.isSafeInteger(change.changeAfterMonth) || change.changeAfterMonth < 0 ||
    change.changeAfterMonth % 12 !== 0 || change.changeAfterMonth >= laterYears * 12 ||
    !Number.isSafeInteger(change.monthlyAfterYen) || change.monthlyAfterYen < 0 || change.monthlyAfterYen > 1_000_000 ||
    !Number.isSafeInteger(change.pauseStartMonth) || !Number.isSafeInteger(change.pauseMonths) || change.pauseMonths < 0 ||
    (change.pauseMonths === 0) !== (change.pauseStartMonth === 0) ||
    (change.pauseMonths > 0 && (change.pauseStartMonth < 1 || (change.pauseStartMonth - 1) % 12 !== 0 || change.pauseStartMonth + change.pauseMonths - 1 > laterYears * 12))) return null;

  params.set("monthlyBudgetYen", String(monthlyBudget));
  params.set("scenario", "1");
  params.set("changeAfterYears", String(change.changeAfterMonth / 12));
  params.set("changedBudgetYen", String(change.changeAfterMonth ? change.monthlyAfterYen : 0));
  params.set("pauseAfterYears", String(change.pauseMonths ? (change.pauseStartMonth - 1) / 12 : 0));
  params.set("pauseMonths", String(change.pauseMonths));
  params.set("expenseMonth", "0");
  params.set("expenseYen", "0");
  params.set("expenseGoal", "later");
  return `/tools/two-goals?${params}`;
}
