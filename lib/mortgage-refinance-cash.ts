/** Cash-only refinance comparison from two lender-provided monthly debit
 * estimates. No balance amortization, rate forecast, tax treatment, or
 * eligibility is inferred. An upfront fee is charged once when entered. */
export type MortgageRefinanceCashInput = {
  months: number;
  openingCashYen: number;
  reserveFloorYen: number;
  monthlyConfirmedIncomeYen: number;
  monthlyLivingExHousingYen: number;
  monthlyContributionYen: number;
  currentMonthlyPaymentYen: number;
  newMonthlyPaymentYen: number;
  switchMonth: number;
  upfrontFeesYen: number;
  upfrontFeesMonth: number;
};

export function calculateMortgageRefinanceCash(input: MortgageRefinanceCashInput) {
  const yen = (value: number) => Number.isSafeInteger(value) && value >= 0 && value <= 100_000_000;
  if (!Number.isSafeInteger(input.months) || input.months < 1 || input.months > 120 ||
    ![input.openingCashYen, input.reserveFloorYen, input.monthlyConfirmedIncomeYen,
      input.monthlyLivingExHousingYen, input.monthlyContributionYen,
      input.currentMonthlyPaymentYen, input.newMonthlyPaymentYen, input.upfrontFeesYen].every(yen) ||
    !Number.isSafeInteger(input.switchMonth) || input.switchMonth < 1 || input.switchMonth > input.months ||
    !Number.isSafeInteger(input.upfrontFeesMonth) || input.upfrontFeesMonth < 0 ||
    input.upfrontFeesMonth > input.switchMonth) {
    throw new RangeError("期間は1〜120か月、金額は0〜1億円、切替月は期間内、諸費用の支払月は開始時点の0か月目から切替月までに入力してください");
  }
  const project = (refinance: boolean) => {
    const initialFeesYen = refinance && input.upfrontFeesMonth === 0 ? input.upfrontFeesYen : 0;
    // An immediately payable fee must be tested before the first month's income.
    let cash = input.openingCashYen - initialFeesYen;
    let minimumCashYen = cash;
    let firstBelowReserveMonth: number | null = cash < input.reserveFloorYen ? 0 : null;
    let firstNegativeMonth: number | null = cash < 0 ? 0 : null;
    let totalLoanCashOutYen = initialFeesYen;
    const rows = [];
    for (let month = 1; month <= input.months; month++) {
      const monthlyPaymentYen = refinance && month >= input.switchMonth ?
        input.newMonthlyPaymentYen : input.currentMonthlyPaymentYen;
      const upfrontFeesYen = refinance && month === input.upfrontFeesMonth ? input.upfrontFeesYen : 0;
      totalLoanCashOutYen += monthlyPaymentYen + upfrontFeesYen;
      cash += input.monthlyConfirmedIncomeYen - input.monthlyLivingExHousingYen -
        input.monthlyContributionYen - monthlyPaymentYen - upfrontFeesYen;
      minimumCashYen = Math.min(minimumCashYen, cash);
      if (firstBelowReserveMonth === null && cash < input.reserveFloorYen) firstBelowReserveMonth = month;
      if (firstNegativeMonth === null && cash < 0) firstNegativeMonth = month;
      rows.push({ month, monthlyPaymentYen, upfrontFeesYen, endingCashYen: cash });
    }
    return { rows, initialFeesYen, minimumCashYen, endingCashYen: cash, totalLoanCashOutYen,
      firstBelowReserveMonth, firstNegativeMonth,
      additionalOpeningCashForReserveYen: Math.max(0, input.reserveFloorYen - minimumCashYen) };
  };
  const keep = project(false);
  const refinance = project(true);
  let breakEvenMonth: number | null = null;
  if (input.currentMonthlyPaymentYen > input.newMonthlyPaymentYen) {
    for (let month = input.switchMonth; month <= input.months; month++) {
      if (refinance.rows[month - 1].endingCashYen >= keep.rows[month - 1].endingCashYen) {
        breakEvenMonth = month;
        break;
      }
    }
  }
  return { keep, refinance, breakEvenMonth,
    monthlyPaymentDifferenceYen: input.currentMonthlyPaymentYen - input.newMonthlyPaymentYen,
    totalLoanCashOutDifferenceYen: refinance.totalLoanCashOutYen - keep.totalLoanCashOutYen };
}
