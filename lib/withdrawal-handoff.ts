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

/** A local historical calculation cannot supply an actual withdrawal balance
 * or an assumed future rate. The generated link has no result or return rows;
 * even appended numeric query fields are ignored when opening the planner.
 */
export const LOCAL_HISTORY_WITHDRAWAL_HREF = "/tools/withdrawal?fromLocalHistory=1";

export function localHistoryWithdrawalFields(query: string, defaults: {
  monthlyYen: number; years: number; annualInflationPercent: number;
}) {
  if (new URLSearchParams(query).get("fromLocalHistory") !== "1") return null;
  return {
    initialYen: "", monthlyYen: String(defaults.monthlyYen), years: String(defaults.years),
    annualReturnPercent: "", annualInflationPercent: String(defaults.annualInflationPercent),
  };
}
