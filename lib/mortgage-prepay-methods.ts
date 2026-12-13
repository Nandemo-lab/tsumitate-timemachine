import { calculateMortgagePrepayLiquidity, type MortgagePrepayInput } from "./mortgage-prepay-liquidity";

/**
 * Compare the two contract-style uses of a single prepayment under identical
 * household cash inputs. The bank's contractual schedule may differ.
 */
export function calculatePrepaymentMethods(input: MortgagePrepayInput) {
  const { keepCash, prepay: paymentReduction } = calculateMortgagePrepayLiquidity(input);
  const monthlyRate = input.annualRateBps / 10_000 / 12;
  let balanceYen = input.balanceYen - input.prepaymentYen;
  let cashYen = input.openingCashYen - input.prepaymentYen - input.prepaymentFeeYen;
  let minimumCashYen = cashYen;
  let firstBelowFloorMonth: number | null = cashYen < input.reserveFloorYen ? 0 : null;
  let payoffMonth: number | null = balanceYen === 0 ? 0 : null;
  let interestDuringHorizonYen = 0;
  const rows: { month: number; cashYen: number; balanceYen: number; paidYen: number }[] = [];

  // A term-shortening prepayment keeps the original scheduled payment until
  // the remaining balance plus that month's interest has been fully paid.
  for (let month = 1; month <= input.remainingMonths; month++) {
    const interestYen = Math.ceil(balanceYen * monthlyRate);
    const paidYen = Math.min(keepCash.paymentYen, balanceYen + interestYen);
    balanceYen += interestYen - paidYen;
    if (payoffMonth === null && balanceYen === 0) payoffMonth = month;
    if (month <= input.horizonMonths) {
      interestDuringHorizonYen += interestYen;
      cashYen += input.monthlyIncomeYen - input.monthlyOtherBillsYen - input.monthlyContributionYen - paidYen;
      minimumCashYen = Math.min(minimumCashYen, cashYen);
      if (firstBelowFloorMonth === null && cashYen < input.reserveFloorYen) firstBelowFloorMonth = month;
      rows.push({ month, cashYen, balanceYen, paidYen });
    }
  }

  if (payoffMonth === null) throw new RangeError("元利均等の計算期間内に完済できません。");
  return {
    keepCash,
    paymentReduction,
    termShortening: {
      originalPaymentYen: keepCash.paymentYen,
      payoffMonth,
      endingBalanceYen: rows.at(-1)?.balanceYen ?? 0,
      endingCashYen: cashYen,
      minimumCashYen,
      firstBelowFloorMonth,
      interestDuringHorizonYen,
      rows,
    },
    interestSavedDuringHorizonYen: {
      paymentReduction: keepCash.interestPaidYen - paymentReduction.interestPaidYen,
      termShortening: keepCash.interestPaidYen - interestDuringHorizonYen,
    },
  };
}
