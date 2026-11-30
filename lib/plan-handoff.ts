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
