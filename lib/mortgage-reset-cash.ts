/** Visitor supplied rate scenarios, never a mortgage offer or rate forecast. */
export type MortgageResetInput = {
  balanceYen: number;
  remainingMonths: number;
  currentRateBps: number;
  resetRateBps: number;
  resetAfterMonths: number;
  horizonMonths: number;
  openingCashYen: number;
  reserveFloorYen: number;
  monthlyIncomeYen: number;
  monthlyNonLoanBillsYen: number;
  monthlyContributionYen: number;
  // Optional, visitor-confirmed one-off amounts. A receipt is not available
  // for an earlier bill, including one due earlier in the same month.
  oneTimeHomeBillYen?: number;
  oneTimeHomeBillMonth?: number;
  laterReceiptYen?: number;
  laterReceiptMonth?: number;
};

const validYen = (n: number) => Number.isSafeInteger(n) && n >= 0 && n <= 200_000_000;
const validMonths = (n: number, max: number) => Number.isSafeInteger(n) && n >= 1 && n <= max;

function annuity(balance: number, bps: number, months: number) {
  if (balance === 0) return 0;
  const r = bps / 10_000 / 12;
  return Math.ceil(r === 0 ? balance / months : balance * r / (1 - (1 + r) ** -months));
}

export function calculateMortgageResetCash(input: MortgageResetInput) {
  const oneTimeHomeBillYen = input.oneTimeHomeBillYen ?? 0;
  const oneTimeHomeBillMonth = input.oneTimeHomeBillMonth ?? 1;
  const laterReceiptYen = input.laterReceiptYen ?? 0;
  const laterReceiptMonth = input.laterReceiptMonth ?? 1;
  if (![input.balanceYen, input.openingCashYen, input.reserveFloorYen,
    input.monthlyIncomeYen, input.monthlyNonLoanBillsYen, input.monthlyContributionYen,
    oneTimeHomeBillYen, laterReceiptYen].every(validYen) ||
    !validMonths(input.remainingMonths, 600) || !validMonths(input.horizonMonths, 120) ||
    input.horizonMonths > input.remainingMonths || !validMonths(input.resetAfterMonths, input.horizonMonths) ||
    !validMonths(oneTimeHomeBillMonth, 120) || !validMonths(laterReceiptMonth, 120) ||
    ![input.currentRateBps, input.resetRateBps].every(n => Number.isSafeInteger(n) && n >= 0 && n <= 1500)) {
    throw new RangeError("残債・家計・期間・仮定金利を確認してください。期間は返済残期間内、金利は0〜15%です。");
  }

  const project = (withReset: boolean) => {
    let balance = input.balanceYen;
    let cash = input.openingCashYen;
    let payment = annuity(balance, input.currentRateBps, input.remainingMonths);
    let minCash = cash;
    let firstBelowFloor: number | null = cash < input.reserveFloorYen ? 0 : null;
    let firstNegative: number | null = cash < 0 ? 0 : null;
    let totalLoanPaid = 0;
    let paymentAtReset = payment;
    const rows = [];
    for (let month = 1; month <= input.horizonMonths; month++) {
      if (withReset && month === input.resetAfterMonths) {
        payment = annuity(balance, input.resetRateBps, input.remainingMonths - month + 1);
        paymentAtReset = payment;
      }
      const rate = withReset && month >= input.resetAfterMonths ? input.resetRateBps : input.currentRateBps;
      const interest = Math.ceil(balance * rate / 10_000 / 12);
      const loanPaid = Math.min(payment, balance + interest);
      balance += interest - loanPaid;
      totalLoanPaid += loanPaid;
      const homeBillYen = month === oneTimeHomeBillMonth ? oneTimeHomeBillYen : 0;
      const receiptYen = month === laterReceiptMonth ? laterReceiptYen : 0;
      const cashBeforeReceiptYen = cash + input.monthlyIncomeYen - input.monthlyNonLoanBillsYen -
        input.monthlyContributionYen - loanPaid - homeBillYen;
      // Keep the lowest point before a later receipt. A same-month receipt
      // cannot retroactively finance an earlier payment in this model.
      minCash = Math.min(minCash, cashBeforeReceiptYen);
      if (firstBelowFloor === null && cashBeforeReceiptYen < input.reserveFloorYen) firstBelowFloor = month;
      if (firstNegative === null && cashBeforeReceiptYen < 0) firstNegative = month;
      cash = cashBeforeReceiptYen + receiptYen;
      rows.push({ month, loanPaidYen: loanPaid, homeBillYen, receiptYen,
        cashBeforeReceiptYen, cashYen: cash, balanceYen: balance });
    }
    return { initialPaymentYen: annuity(input.balanceYen, input.currentRateBps, input.remainingMonths),
      paymentAtResetYen: paymentAtReset, endingCashYen: cash, endingBalanceYen: balance,
      minimumCashYen: minCash, firstBelowFloorMonth: firstBelowFloor, firstNegativeMonth: firstNegative,
      additionalOpeningCashToProtectFloorYen: Math.max(0, input.reserveFloorYen - minCash), totalLoanPaidYen: totalLoanPaid, rows };
  };
  const unchanged = project(false);
  const reset = project(true);
  return { unchanged, reset, additionalLoanPaidYen: reset.totalLoanPaidYen - unchanged.totalLoanPaidYen,
    endingCashDifferenceYen: reset.endingCashYen - unchanged.endingCashYen };
}
