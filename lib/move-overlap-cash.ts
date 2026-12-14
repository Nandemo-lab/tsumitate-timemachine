/** Move-date cash ledger. Every amount is visitor-entered nominal yen. The
 * mortgage is the contractual monthly debit supplied by the visitor; neither
 * lending eligibility nor a refundable deposit is inferred. */
export type MoveOverlapCashInput = {
  months: number;
  openingCashYen: number;
  reserveFloorYen: number;
  monthlyConfirmedIncomeYen: number;
  monthlyLivingExHousingYen: number;
  monthlyContributionYen: number;
  oldRentYen: number;
  oldRentLastMonth: number;
  newHousingYen: number;
  newHousingFirstMonth: number;
  moveMonth: number;
  movingCostYen: number;
  upfrontCostYen: number;
  upfrontCostMonth: number;
  confirmedDepositRefundYen: number;
  depositRefundMonth: number;
  pauseContributionFromMonth: number;
  pauseContributionThroughMonth: number;
};

export type MoveOverlapCashRow = {
  month: number;
  oldRentYen: number;
  newHousingYen: number;
  movingCostYen: number;
  upfrontCostYen: number;
  depositRefundYen: number;
  contributionYen: number;
  endingCashYen: number;
};

export function calculateMoveOverlapCash(input: MoveOverlapCashInput) {
  const yen = (value: number) => Number.isSafeInteger(value) && value >= 0 && value <= 100_000_000;
  const amounts = [input.openingCashYen, input.reserveFloorYen, input.monthlyConfirmedIncomeYen,
    input.monthlyLivingExHousingYen, input.monthlyContributionYen, input.oldRentYen,
    input.newHousingYen, input.movingCostYen, input.upfrontCostYen,
    input.confirmedDepositRefundYen];
  const month = (value: number) => Number.isSafeInteger(value) && value >= 1 && value <= input.months;
  if (!Number.isSafeInteger(input.months) || input.months < 1 || input.months > 36 ||
    !amounts.every(yen) || !Number.isSafeInteger(input.oldRentLastMonth) ||
    input.oldRentLastMonth < 0 || input.oldRentLastMonth > input.months ||
    !month(input.newHousingFirstMonth) || !month(input.moveMonth) || !month(input.upfrontCostMonth) ||
    !month(input.depositRefundMonth) || !month(input.pauseContributionFromMonth) ||
    !month(input.pauseContributionThroughMonth) ||
    input.pauseContributionFromMonth > input.pauseContributionThroughMonth ||
    (input.confirmedDepositRefundYen > 0 && input.depositRefundMonth <= input.oldRentLastMonth)) {
    throw new RangeError("期間は1〜36か月、金額は0〜1億円、入居・家賃終了・返金・積立休止の月を指定範囲内で入力してください。返金は旧家賃の最終月より後に設定します");
  }

  const project = (pauseContribution: boolean) => {
    let cash = input.openingCashYen;
    let minimumCashYen = cash;
    let firstBelowReserveMonth: number | null = cash < input.reserveFloorYen ? 0 : null;
    let firstNegativeMonth: number | null = cash < 0 ? 0 : null;
    let contributedPrincipalYen = 0;
    const rows: MoveOverlapCashRow[] = [];
    for (let current = 1; current <= input.months; current++) {
      const oldRentYen = current <= input.oldRentLastMonth ? input.oldRentYen : 0;
      const newHousingYen = current >= input.newHousingFirstMonth ? input.newHousingYen : 0;
      const movingCostYen = current === input.moveMonth ? input.movingCostYen : 0;
      const upfrontCostYen = current === input.upfrontCostMonth ? input.upfrontCostYen : 0;
      const depositRefundYen = current === input.depositRefundMonth ? input.confirmedDepositRefundYen : 0;
      const contributionYen = pauseContribution && current >= input.pauseContributionFromMonth &&
        current <= input.pauseContributionThroughMonth ? 0 : input.monthlyContributionYen;
      cash += input.monthlyConfirmedIncomeYen + depositRefundYen - input.monthlyLivingExHousingYen -
        oldRentYen - newHousingYen - movingCostYen - upfrontCostYen - contributionYen;
      contributedPrincipalYen += contributionYen;
      minimumCashYen = Math.min(minimumCashYen, cash);
      if (firstBelowReserveMonth === null && cash < input.reserveFloorYen) firstBelowReserveMonth = current;
      if (firstNegativeMonth === null && cash < 0) firstNegativeMonth = current;
      rows.push({ month: current, oldRentYen, newHousingYen, movingCostYen, upfrontCostYen,
        depositRefundYen, contributionYen, endingCashYen: cash });
    }
    return { rows, minimumCashYen, endingCashYen: cash, firstBelowReserveMonth,
      firstNegativeMonth, additionalOpeningCashForReserveYen: Math.max(0, input.reserveFloorYen - minimumCashYen),
      contributedPrincipalYen };
  };
  const continuePlan = project(false);
  const pausePlan = project(true);
  const overlapMonths = Math.max(0, input.oldRentLastMonth - input.newHousingFirstMonth + 1);
  return { continuePlan, pausePlan, overlapMonths,
    extraOldRentDuringOverlapYen: overlapMonths * input.oldRentYen,
    preservedCashAtEndYen: pausePlan.endingCashYen - continuePlan.endingCashYen };
}
