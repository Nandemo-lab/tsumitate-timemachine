/** A deliberately limited fixed-rate annuity and household cash comparison.
 * Rate, fees, income and home expenses are all visitor-supplied assumptions.
 * Actual contract schedules, changing rates, taxes and eligibility are outside it. */
export type HousingCashInput = {
  priceYen: number;
  downPaymentYen: number;
  upfrontFeesYen: number;
  openingCashYen: number;
  reserveFloorYen: number;
  termYears: number;
  annualRateBpsA: number;
  annualRateBpsB: number;
  monthlyIncomeYen: number;
  monthlyOtherBillsYen: number;
  monthlyHomeCostsYen: number;
  monthlyContributionYen: number;
};

export type HousingCashScenario = {
  annualRateBps: number;
  monthlyLoanPaymentYen: number;
  estimatedTotalLoanPaymentsYen: number;
  estimatedInterestYen: number;
  monthlyHomeOutflowYen: number;
  monthlyCashAfterBillsYen: number;
  cashAfterFirstMonthYen: number;
  firstMonthReserveGapYen: number;
  firstBelowReserveMonth: number | null;
  cashAfterTwelveMonthsYen: number;
  reserveGapAfterTwelveMonthsYen: number;
  extraCashToKeepReserveTwelveMonthsYen: number;
};

export function calculateHousingPurchaseCash(input: HousingCashInput) {
  const yen = (n: number) => Number.isSafeInteger(n) && n >= 0 && n <= 200_000_000;
  if (![input.priceYen, input.downPaymentYen, input.upfrontFeesYen,
    input.openingCashYen, input.reserveFloorYen, input.monthlyIncomeYen,
    input.monthlyOtherBillsYen, input.monthlyHomeCostsYen,
    input.monthlyContributionYen].every(yen) || input.priceYen < 1 ||
    input.downPaymentYen > input.priceYen ||
    !Number.isSafeInteger(input.termYears) || input.termYears < 1 || input.termYears > 50 ||
    ![input.annualRateBpsA, input.annualRateBpsB].every(n => Number.isSafeInteger(n) && n >= 0 && n <= 1000)) {
    throw new RangeError("物件価格・現金・年数・年利の入力範囲を確認してください（年数1〜50年、年利0〜10%）");
  }
  const principalYen = input.priceYen - input.downPaymentYen;
  const months = input.termYears * 12;
  const closingCashYen = input.openingCashYen - input.downPaymentYen - input.upfrontFeesYen;
  const closingReserveGapYen = Math.max(0, input.reserveFloorYen - closingCashYen);
  const monthlyPayment = (bps: number) => {
    if (!principalYen) return 0;
    const monthlyRate = bps / 10_000 / 12;
    // For r=0 the annuity expression is 0/0; handle it explicitly.
    return Math.ceil(monthlyRate === 0 ? principalYen / months :
      principalYen * monthlyRate / (1 - (1 + monthlyRate) ** -months));
  };
  const scenarios: HousingCashScenario[] = [input.annualRateBpsA, input.annualRateBpsB].map(annualRateBps => {
    const monthlyLoanPaymentYen = monthlyPayment(annualRateBps);
    const monthlyRate = annualRateBps / 10_000 / 12;
    let balanceYen = principalYen;
    let estimatedTotalLoanPaymentsYen = 0;
    for (let month = 1; month <= months && balanceYen > 0; month++) {
      const interestYen = Math.ceil(balanceYen * monthlyRate);
      const paymentYen = month === months ? balanceYen + interestYen :
        Math.min(monthlyLoanPaymentYen, balanceYen + interestYen);
      estimatedTotalLoanPaymentsYen += paymentYen;
      balanceYen += interestYen - paymentYen;
    }
    const monthlyHomeOutflowYen = monthlyLoanPaymentYen + input.monthlyHomeCostsYen;
    const monthlyCashAfterBillsYen = input.monthlyIncomeYen - input.monthlyOtherBillsYen -
      monthlyHomeOutflowYen - input.monthlyContributionYen;
    const cashAfterFirstMonthYen = closingCashYen + monthlyCashAfterBillsYen;
    const cashAfterTwelveMonthsYen = closingCashYen + monthlyCashAfterBillsYen * 12;
    const firstBelowReserveMonth = closingCashYen < input.reserveFloorYen ? 0 :
      monthlyCashAfterBillsYen < 0 && cashAfterTwelveMonthsYen < input.reserveFloorYen
        ? Math.floor((closingCashYen - input.reserveFloorYen) / -monthlyCashAfterBillsYen) + 1 : null;
    return { annualRateBps, monthlyLoanPaymentYen, estimatedTotalLoanPaymentsYen,
      estimatedInterestYen: estimatedTotalLoanPaymentsYen - principalYen,
      monthlyHomeOutflowYen, monthlyCashAfterBillsYen, cashAfterFirstMonthYen,
      firstMonthReserveGapYen: Math.max(0, input.reserveFloorYen - cashAfterFirstMonthYen),
      firstBelowReserveMonth, cashAfterTwelveMonthsYen,
      reserveGapAfterTwelveMonthsYen: Math.max(0, input.reserveFloorYen - cashAfterTwelveMonthsYen),
      extraCashToKeepReserveTwelveMonthsYen: Math.max(0, input.reserveFloorYen -
        Math.min(closingCashYen, cashAfterTwelveMonthsYen)) };
  });
  return { principalYen, closingCashYen, closingReserveGapYen,
    scenarios, monthlyPaymentDifferenceYen: scenarios[1].monthlyLoanPaymentYen - scenarios[0].monthlyLoanPaymentYen };
}
