/** Pass a future plan's nominal end balance into a withdrawal plan. The fee is
 * already reflected in the source return, so the withdrawal tool receives one
 * net assumption. A valid source can produce a net rate below the withdrawal
 * tool's -20% limit; leave it blank and require a new input instead of clipping.
 */
export function withdrawalHandoff(nominalEndYen: number, grossAnnualPercent: number, annualFeePercent: number, inflationAnnualPercent: number) {
  if (!Number.isSafeInteger(nominalEndYen) || nominalEndYen < 0 || nominalEndYen > 1_000_000_000 ||
    !Number.isFinite(grossAnnualPercent) || grossAnnualPercent < -20 || grossAnnualPercent > 20 ||
    !Number.isFinite(annualFeePercent) || annualFeePercent < 0 || annualFeePercent > 5 ||
    !Number.isFinite(inflationAnnualPercent) || inflationAnnualPercent < -2 || inflationAnnualPercent > 10) {
    throw new RangeError("引き継ぎ元の資産・年率・費用・物価の条件が範囲外です");
  }
  const netAnnualPercent = ((1 + grossAnnualPercent / 100) * (1 - annualFeePercent / 100) - 1) * 100;
  const rateNeedsInput = netAnnualPercent < -20 || netAnnualPercent > 20;
  const params = new URLSearchParams({
    initialYen: String(nominalEndYen), monthlyYen: "100000", years: "30",
    annualReturnPercent: rateNeedsInput ? "" : String(Math.round(netAnnualPercent * 1e6) / 1e6),
    annualInflationPercent: String(inflationAnnualPercent),
  });
  return { href: `/tools/withdrawal?${params}`, rateNeedsInput };
}

/** A plan's later positive balance does not erase an earlier unpaid expense.
 * Require the user to settle that shortfall before treating the end balance as
 * freely available withdrawal capital. No historical returns enter this URL.
 */
export function plannedWithdrawalHandoff(plan: { nominalYen: number; withdrawalStartYen?: number; unfundedSpendingYen: number },
  grossAnnualPercent: number, annualFeePercent: number, inflationAnnualPercent: number) {
  if (!Number.isSafeInteger(plan.unfundedSpendingYen) || plan.unfundedSpendingYen < 0 ||
      plan.unfundedSpendingYen > 1_000_000_000) throw new RangeError("未払の一時支出額が不正です");
  const startingYen = plan.withdrawalStartYen ?? plan.nominalYen;
  // A handoff may use the whole-yen floor of a fractional plan valuation, but
  // it must never create assets by exceeding the displayed nominal balance.
  // Validate the source balance even when an explicit floor is supplied so a
  // malformed plan cannot bypass the source boundary.
  if (plan.unfundedSpendingYen > 0 || !Number.isSafeInteger(plan.nominalYen) ||
      plan.nominalYen < 0 || plan.nominalYen > 1_000_000_000 ||
      !Number.isSafeInteger(startingYen) || startingYen < 0 ||
      startingYen > plan.nominalYen) return null;
  return withdrawalHandoff(startingYen, grossAnnualPercent, annualFeePercent, inflationAnnualPercent);
}

/** A local historical calculation cannot supply an actual withdrawal balance
 * or an assumed future rate. The generated link has no result or return rows;
 * balance and return query fields are ignored when opening the planner.
 */
export const LOCAL_HISTORY_WITHDRAWAL_HREF = "/tools/withdrawal?fromLocalHistory=1";

/** Transfer only a future plan's inflation assumption after the private
 * historical check. The first withdrawal amount remains a new nominal input.
 */
export function localHistoryWithdrawalHref(planConditions: string | null, goalBudgetConditions: string | null): string {
  // A stale or malformed three-goal query must not silently replace a valid
  // planning assumption with the withdrawal form's default. Only inflation
  // can cross this boundary; neither past returns nor balances are consulted.
  for (const source of [goalBudgetConditions, planConditions]) {
    if (!source || source.length > 4_000) continue;
    const inflation = new URLSearchParams(source).get("inflationAnnualPercent");
    if (inflation && inflation.length <= 20 && /^-?\d+(?:\.\d+)?$/.test(inflation) &&
        Number(inflation) >= -2 && Number(inflation) <= 10) {
      return `${LOCAL_HISTORY_WITHDRAWAL_HREF}&futureInflationPercent=${encodeURIComponent(inflation)}`;
    }
  }
  return LOCAL_HISTORY_WITHDRAWAL_HREF;
}

export function localHistoryWithdrawalFields(query: string, defaults: {
  monthlyYen: number; years: number; annualInflationPercent: number;
}) {
  const params = new URLSearchParams(query);
  if (params.get("fromLocalHistory") !== "1") return null;
  const inflation = params.get("futureInflationPercent");
  const safeInflation = inflation && inflation.length <= 20 && /^-?\d+(?:\.\d+)?$/.test(inflation) &&
    Number(inflation) >= -2 && Number(inflation) <= 10 ? inflation : String(defaults.annualInflationPercent);
  return {
    initialYen: "", monthlyYen: String(defaults.monthlyYen), years: String(defaults.years),
    annualReturnPercent: "", annualInflationPercent: safeInflation,
  };
}
