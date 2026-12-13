/** Cash rebuilding after a visitor-entered expense; investments are not cash. */
export type EmergencyRebuildInput = {
  openingCashYen: number; shockYen: number; reserveTargetYen: number;
  monthlyIncomeYen: number; monthlyBillsYen: number;
  plannedContributionYen: number; reducedContributionYen: number; months: number;
};

export function calculateEmergencyFundRebuild(input: EmergencyRebuildInput) {
  const yen = (n: number) => Number.isSafeInteger(n) && n >= 0 && n <= 200_000_000;
  if (![input.openingCashYen, input.shockYen, input.reserveTargetYen,
    input.monthlyIncomeYen, input.monthlyBillsYen,
    input.plannedContributionYen, input.reducedContributionYen].every(yen) ||
    !Number.isSafeInteger(input.months) || input.months < 1 || input.months > 120 ||
    input.reducedContributionYen > input.plannedContributionYen) {
    throw new RangeError("現金、積立額、比較期間を確認してください。減額案は現在の積立額以下、期間は1〜120カ月です。");
  }
  const afterShockCashYen = input.openingCashYen - input.shockYen;
  const project = (strategy: "continue" | "reduce" | "resumeAtReserve") => {
    let cash = afterShockCashYen;
    let minCash = cash;
    let recoveredMonth: number | null = cash >= input.reserveTargetYen ? 0 : null;
    let firstNegativeMonth: number | null = cash < 0 ? 0 : null;
    let contributedPrincipalYen = 0;
    let reducedMonths = 0;
    const rows = [];
    for (let month = 1; month <= input.months; month++) {
      // In the adaptive plan, use the cash available at the previous month-end.
      // Falling below the target again switches back to the reduced amount next month.
      const contributionYen = strategy === "continue" ? input.plannedContributionYen :
        strategy === "reduce" || cash < input.reserveTargetYen ? input.reducedContributionYen : input.plannedContributionYen;
      cash += input.monthlyIncomeYen - input.monthlyBillsYen - contributionYen;
      contributedPrincipalYen += contributionYen;
      if (contributionYen === input.reducedContributionYen && input.reducedContributionYen < input.plannedContributionYen) reducedMonths++;
      minCash = Math.min(minCash, cash);
      if (recoveredMonth === null && cash >= input.reserveTargetYen) recoveredMonth = month;
      if (firstNegativeMonth === null && cash < 0) firstNegativeMonth = month;
      rows.push({ month, cashYen: cash, contributionYen });
    }
    return { endingCashYen: cash, minimumCashYen: minCash, recoveredMonth,
      firstNegativeMonth, additionalOpeningCashToAvoidNegativeYen: Math.max(0, -minCash),
      contributedPrincipalYen, reducedMonths, rows };
  };
  const continuePlan = project("continue");
  const reducePlan = project("reduce");
  const resumePlan = project("resumeAtReserve");
  return { afterShockCashYen, continuePlan, reducePlan, resumePlan,
    cashPreservedYen: reducePlan.endingCashYen - continuePlan.endingCashYen,
    contributedPrincipalDifferenceYen: continuePlan.contributedPrincipalYen - reducePlan.contributedPrincipalYen };
}
