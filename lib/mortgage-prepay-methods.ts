import { calculateMortgagePrepayLiquidity, type MortgagePrepayInput } from "./mortgage-prepay-liquidity.ts";

/**
 * Compare identical cash flows using the existing annuity-payment convention.
 * All three schedules settle rounding residue in the original final month.
 */
export function calculatePrepaymentMethods(input: MortgagePrepayInput) {
  // Reuse the established range checks and rounded monthly annuity amounts.
  const base = calculateMortgagePrepayLiquidity(input);
  const monthlyRate = input.annualRateBps / 10_000 / 12;
  const originalPaymentYen = base.keepCash.paymentYen;

  const project = (method: "keep" | "reduce" | "shorten") => {
    const prepay = method !== "keep";
    let balanceYen = input.balanceYen - (prepay ? input.prepaymentYen : 0);
    let cashYen = input.openingCashYen - (prepay ? input.prepaymentYen + input.prepaymentFeeYen : 0);
    const scheduledPaymentYen = balanceYen === 0 ? 0 :
      method === "reduce" ? base.prepay.paymentYen : originalPaymentYen;
    let minimumCashYen = cashYen;
    let firstBelowFloorMonth: number | null = cashYen < input.reserveFloorYen ? 0 : null;
    let payoffMonth: number | null = balanceYen === 0 ? 0 : null;
    let interestDuringHorizonYen = 0;
    let endingBalanceYen = balanceYen;
    const rows: { month: number; cashYen: number; balanceYen: number; paidYen: number }[] = [];

    for (let month = 1; month <= input.remainingMonths; month++) {
      const interestYen = Math.ceil(balanceYen * monthlyRate);
      const dueYen = balanceYen + interestYen;
      // Ceiling the monthly interest can leave a few yen at the final month;
      // settle that residual for EVERY method on the same contractual horizon.
      const paidYen = month === input.remainingMonths ? dueYen : Math.min(scheduledPaymentYen, dueYen);
      balanceYen = dueYen - paidYen;
      if (payoffMonth === null && balanceYen === 0) payoffMonth = month;
      if (month <= input.horizonMonths) {
        interestDuringHorizonYen += interestYen;
        cashYen += input.monthlyIncomeYen - input.monthlyOtherBillsYen - input.monthlyContributionYen - paidYen;
        minimumCashYen = Math.min(minimumCashYen, cashYen);
        if (firstBelowFloorMonth === null && cashYen < input.reserveFloorYen) firstBelowFloorMonth = month;
        endingBalanceYen = balanceYen;
        rows.push({ month, cashYen, balanceYen, paidYen });
      }
    }

    return {
      paymentYen: scheduledPaymentYen, payoffMonth, endingBalanceYen, endingCashYen: cashYen,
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
