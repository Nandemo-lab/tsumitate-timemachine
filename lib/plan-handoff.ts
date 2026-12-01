/** Only numeric three-plan inputs may travel back from the private local-data tool.
 * Never include user-pasted historical return rows in a URL.
 */
const sharedKeys = ["targetToday", "years", "grossAnnualPercent", "inflationAnnualPercent", "annualFeeLowPercent", "initialYen"];
const planKeys = ["Monthly", "Later", "ChangeYear", "PauseYear", "PauseMonths", "Bonus", "BonusMonth", "SpendingMonth", "Spending"];
const allowed = new Set([...sharedKeys, ...(["a", "b", "c"] as const).flatMap(prefix => planKeys.map(key => `${prefix}${key}`))]);

export function planReturnHref(planConditions: string | null, monthlyAmount: string): string {
  const params = new URLSearchParams();
  if (planConditions && planConditions.length <= 4_000) {
    for (const [key, value] of new URLSearchParams(planConditions)) {
      if (allowed.has(key) && value.length <= 20 && /^-?\d+(?:\.\d+)?$/.test(value)) params.set(key, value);
    }
  }
  params.set("aMonthly", monthlyAmount);
  return `/tools/compare-plans?${params}`;
}

/** Hand off only explicit future-plan assumptions to the goal/fee calculator.
 * The pasted historical series and its computed balance never enter a URL.
 */
export function goalCostFromPlanHref(planConditions: string | null, monthlyAmount: string): string {
  const params = new URLSearchParams({ monthlyBudget: monthlyAmount });
  if (planConditions && planConditions.length <= 4_000) {
    for (const [key, value] of new URLSearchParams(planConditions)) {
      if (["targetToday", "years", "grossAnnualPercent", "inflationAnnualPercent", "annualFeeLowPercent"].includes(key) && value.length <= 20 && /^-?\d+(?:\.\d+)?$/.test(value)) {
        params.set(key, value);
      }
    }
  }
  return `/tools/goal-cost?${params}`;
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
