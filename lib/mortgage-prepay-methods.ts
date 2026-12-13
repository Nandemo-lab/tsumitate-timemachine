import { calculateMortgagePrepayLiquidity, monthlyMortgagePaymentYen, type MortgagePrepayInput } from "./mortgage-prepay-liquidity.ts";

/**
 * Compare a single prepayment under one discrete-yen repayment schedule.
 * The original calculator supplies input validation; both tools share the
 * same discrete-yen payment schedule so monthly interest cannot leave a balloon.
 */
export function calculatePrepaymentMethods(input: MortgagePrepayInput) {
  calculateMortgagePrepayLiquidity(input);
  if (input.prepaymentYen === 0 && input.prepaymentFeeYen > 0) {
    throw new RangeError("繰上返済額が0円の場合、手数料も0円にしてください。");
  }
  const monthlyRate = input.annualRateBps / 10_000 / 12;

  const originalPaymentYen = monthlyMortgagePaymentYen(input.balanceYen, input.remainingMonths, input.annualRateBps);
  const reducedPaymentYen = monthlyMortgagePaymentYen(input.balanceYen - input.prepaymentYen, input.remainingMonths, input.annualRateBps);

  const project = (method: "keep" | "reduce" | "shorten") => {
    const prepay = method !== "keep";
    let balanceYen = input.balanceYen - (prepay ? input.prepaymentYen : 0);
    let cashYen = input.openingCashYen - (prepay ? input.prepaymentYen + input.prepaymentFeeYen : 0);
    const scheduledPaymentYen = balanceYen === 0 ? 0 :
      method === "reduce" ? reducedPaymentYen : originalPaymentYen;
    let minimumCashYen = cashYen;
    let firstBelowFloorMonth: number | null = cashYen < input.reserveFloorYen ? 0 : null;
    let payoffMonth: number | null = balanceYen === 0 ? 0 : null;
    let lastLoanPaymentYen = 0;
    const cashAfterPrepaymentYen = cashYen;
    let interestDuringHorizonYen = 0;
    let endingBalanceYen = balanceYen;
    const rows: { month: number; cashYen: number; balanceYen: number; paidYen: number }[] = [];

    for (let month = 1; month <= input.remainingMonths; month++) {
      const interestYen = Math.ceil(balanceYen * monthlyRate);
      const dueYen = balanceYen + interestYen;
      const paidYen = Math.min(scheduledPaymentYen, dueYen);
      balanceYen = dueYen - paidYen;
      if (payoffMonth === null && balanceYen === 0) { payoffMonth = month; lastLoanPaymentYen = paidYen; }
      if (month <= input.horizonMonths) {
        interestDuringHorizonYen += interestYen;
        cashYen += input.monthlyIncomeYen - input.monthlyOtherBillsYen - input.monthlyContributionYen - paidYen;
        minimumCashYen = Math.min(minimumCashYen, cashYen);
        if (firstBelowFloorMonth === null && cashYen < input.reserveFloorYen) firstBelowFloorMonth = month;
        endingBalanceYen = balanceYen;
        rows.push({ month, cashYen, balanceYen, paidYen });
      }
    }

    if (balanceYen !== 0 || payoffMonth === null) throw new RangeError("予定期間内に完済しない入力です。");
    return {
      paymentYen: scheduledPaymentYen, payoffMonth, lastLoanPaymentYen, cashAfterPrepaymentYen,
      finalBalanceYen: balanceYen,
      endingBalanceYen, endingCashYen: cashYen,
      minimumCashYen, firstBelowFloorMonth, interestDuringHorizonYen, rows,
    };
  };

  const keepCash = project("keep");
  const paymentReduction = project("reduce");
  const termShortening = project("shorten");
  return {
    keepCash,
    paymentReduction,
    termShortening: { ...termShortening, originalPaymentYen: termShortening.paymentYen },
    interestSavedDuringHorizonYen: {
      paymentReduction: keepCash.interestDuringHorizonYen - paymentReduction.interestDuringHorizonYen,
      termShortening: keepCash.interestDuringHorizonYen - termShortening.interestDuringHorizonYen,
    },
  };
}
