/** Monthly-payment-reduction prepayment scenario; no rate or market forecast. */
export type MortgagePrepayInput = {
  balanceYen: number; remainingMonths: number; annualRateBps: number;
  prepaymentYen: number; prepaymentFeeYen: number;
  openingCashYen: number; reserveFloorYen: number;
  monthlyIncomeYen: number; monthlyOtherBillsYen: number;
  monthlyContributionYen: number; horizonMonths: number;
};

/** Exact nominal monthly interest: annual basis points / 12, rounded up to whole yen.
 * For validated inputs, even a zero-payment 200m-yen balance at 15% over 600 months
 * stays below 346bn yen; balance*bps remains a safe integer.
 */
export function monthlyMortgageInterestYen(balanceYen: number, annualRateBps: number): number {
  return Math.ceil(balanceYen * annualRateBps / 120_000);
}

/** Minimum whole-yen payment that clears the ceil-interest schedule by the stated term. Inputs are validated by the callers. */
export function monthlyMortgagePaymentYen(principalYen: number, remainingMonths: number, annualRateBps: number): number {
  if (principalYen === 0) return 0;
  const clearsWithinTerm = (paymentYen: number): boolean => {
    let balanceYen = principalYen;
    for (let month = 1; month <= remainingMonths; month++) {
      balanceYen = Math.max(0, balanceYen + monthlyMortgageInterestYen(balanceYen, annualRateBps) - paymentYen);
      if (balanceYen === 0) return true;
    }
    return false;
  };
  // Paying principal plus first-month interest immediately is a valid upper bound.
  let low = 0;
  let high = principalYen + monthlyMortgageInterestYen(principalYen, annualRateBps);
  while (low + 1 < high) {
    const mid = Math.floor((low + high) / 2);
    if (clearsWithinTerm(mid)) high = mid;
    else low = mid;
  }
  return high;
}

export function calculateMortgagePrepayLiquidity(input: MortgagePrepayInput) {
  const yen = (n: number) => Number.isSafeInteger(n) && n >= 0 && n <= 200_000_000;
  if (![input.balanceYen, input.prepaymentYen, input.prepaymentFeeYen,
    input.openingCashYen, input.reserveFloorYen, input.monthlyIncomeYen,
    input.monthlyOtherBillsYen, input.monthlyContributionYen].every(yen) ||
    input.prepaymentYen > input.balanceYen || input.prepaymentYen + input.prepaymentFeeYen > input.openingCashYen ||
    !Number.isSafeInteger(input.annualRateBps) || input.annualRateBps < 0 || input.annualRateBps > 1500 ||
    !Number.isSafeInteger(input.remainingMonths) || input.remainingMonths < 1 || input.remainingMonths > 600 ||
    !Number.isSafeInteger(input.horizonMonths) || input.horizonMonths < 1 || input.horizonMonths > 120 ||
    input.horizonMonths > input.remainingMonths) {
    throw new RangeError("残債、繰上返済額、手数料、現金、期間と仮定金利を確認してください。");
  }
  if (input.prepaymentYen === 0 && input.prepaymentFeeYen > 0) {
    throw new RangeError("繰上返済額が0円の場合、手数料も0円にしてください。");
  }
  const project = (prepay: boolean) => {
    let balance = input.balanceYen - (prepay ? input.prepaymentYen : 0);
    let cash = input.openingCashYen - (prepay ? input.prepaymentYen + input.prepaymentFeeYen : 0);
    let minCash = cash;
    let firstBelowFloorMonth: number | null = cash < input.reserveFloorYen ? 0 : null;
    let interestPaidYen = 0;
    const payment = monthlyMortgagePaymentYen(balance, input.remainingMonths, input.annualRateBps);
    const rows = [];
    for (let month = 1; month <= input.horizonMonths; month++) {
      const interest = monthlyMortgageInterestYen(balance, input.annualRateBps);
      const paid = Math.min(payment, balance + interest);
      balance += interest - paid;
      interestPaidYen += interest;
      cash += input.monthlyIncomeYen - input.monthlyOtherBillsYen - input.monthlyContributionYen - paid;
      minCash = Math.min(minCash, cash);
      if (firstBelowFloorMonth === null && cash < input.reserveFloorYen) firstBelowFloorMonth = month;
      rows.push({ month, cashYen: cash, balanceYen: balance, loanPaidYen: paid });
    }
    return { paymentYen: payment, endingBalanceYen: balance, endingCashYen: cash,
      minimumCashYen: minCash, firstBelowFloorMonth, interestPaidYen,
      additionalOpeningCashToProtectFloorYen: Math.max(0, input.reserveFloorYen - minCash), rows };
  };
  const keepCash = project(false);
  const prepay = project(true);
  return { keepCash, prepay, paymentReductionYen: keepCash.paymentYen - prepay.paymentYen,
    interestSavedDuringHorizonYen: keepCash.interestPaidYen - prepay.interestPaidYen,
    cashDifferenceYen: prepay.endingCashYen - keepCash.endingCashYen };
}
