/** Monthly-payment-reduction prepayment scenario; no rate or market forecast. */
export type MortgagePrepayInput = {
  balanceYen: number; remainingMonths: number; annualRateBps: number;
  prepaymentYen: number; prepaymentFeeYen: number;
  openingCashYen: number; reserveFloorYen: number;
  monthlyIncomeYen: number; monthlyOtherBillsYen: number;
  monthlyContributionYen: number; horizonMonths: number;
};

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
  const r = input.annualRateBps / 10_000 / 12;
  const project = (prepay: boolean) => {
    let balance = input.balanceYen - (prepay ? input.prepaymentYen : 0);
    let cash = input.openingCashYen - (prepay ? input.prepaymentYen + input.prepaymentFeeYen : 0);
    let minCash = cash;
    let firstBelowFloorMonth: number | null = cash < input.reserveFloorYen ? 0 : null;
    let interestPaidYen = 0;
    const payment = balance === 0 ? 0 : Math.ceil(r === 0 ? balance / input.remainingMonths :
      balance * r / (1 - (1 + r) ** -input.remainingMonths));
    const rows = [];
    for (let month = 1; month <= input.horizonMonths; month++) {
      const interest = Math.ceil(balance * r);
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
