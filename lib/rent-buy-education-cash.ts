/** Compare the timing of household cash under user-entered rent and purchase
 * assumptions. A home or refundable deposit is not cash available for bills. */
export type EducationBill = { month: number; yen: number };
export type RentBuyEducationInput = {
  months: number;
  openingCashYen: number;
  monthlyConfirmedIncomeYen: number;
  monthlyLivingCostsYen: number;
  reserveFloorYen: number;
  educationBills: EducationBill[];
  rent: { monthlyYen: number; upfrontFeesYen: number; refundableDepositYen: number };
  buy: { priceYen: number; downPaymentYen: number; upfrontFeesYen: number;
    annualRatePercent: number; loanYears: number; monthlyOwnershipCostsYen: number;
    hypotheticalResalePriceYen: number; sellingCostsYen: number };
};

export type RentBuyCashRow = {
  month: number;
  educationBillYen: number;
  housingCashOutYen: number;
  endingCashYen: number;
  loanBalanceYen: number;
};

function requireInput(input: RentBuyEducationInput) {
  const yen = (value: number) => Number.isSafeInteger(value) && value >= 0 && value <= 1_000_000_000;
  const amounts = [input.openingCashYen, input.monthlyConfirmedIncomeYen,
    input.monthlyLivingCostsYen, input.reserveFloorYen,
    input.rent.monthlyYen, input.rent.upfrontFeesYen, input.rent.refundableDepositYen,
    input.buy.priceYen, input.buy.downPaymentYen, input.buy.upfrontFeesYen,
    input.buy.monthlyOwnershipCostsYen, input.buy.hypotheticalResalePriceYen,
    input.buy.sellingCostsYen];
  if (!Number.isSafeInteger(input.months) || input.months < 1 || input.months > 60 ||
    !Number.isSafeInteger(input.buy.loanYears) || input.buy.loanYears < 1 || input.buy.loanYears > 35 ||
    !Number.isFinite(input.buy.annualRatePercent) || input.buy.annualRatePercent < 0 ||
    input.buy.annualRatePercent > 15 ||
    // A valid 0.29% can become 28.999999999999996 basis points in binary floats.
    Math.abs(input.buy.annualRatePercent * 100 - Math.round(input.buy.annualRatePercent * 100)) > 1e-8 ||
    !amounts.every(yen) || input.buy.downPaymentYen > input.buy.priceYen ||
    !Array.isArray(input.educationBills) || input.educationBills.length > 3 ||
    !input.educationBills.every(entry => Number.isSafeInteger(entry.month) &&
      entry.month >= 1 && entry.month <= input.months && yen(entry.yen) && entry.yen > 0)) {
    throw new RangeError("期間1〜60か月、返済1〜35年、金額0〜10億円、金利0〜15%（小数第2位まで）、教育費3件までを確認してください");
  }
}

function monthlyLoanPayment(principal: number, annualRatePercent: number, periods: number) {
  if (principal === 0) return 0;
  const rate = annualRatePercent / 1200;
  return Math.ceil(rate === 0 ? principal / periods : principal * rate / (1 - (1 + rate) ** -periods));
}

export function calculateRentBuyEducationCash(input: RentBuyEducationInput) {
  requireInput(input);
  const principal = input.buy.priceYen - input.buy.downPaymentYen;
  const loanPeriods = input.buy.loanYears * 12;
  const paymentYen = monthlyLoanPayment(principal, input.buy.annualRatePercent, loanPeriods);
  const rate = input.buy.annualRatePercent / 1200;
  const makeScenario = (id: "rent" | "buy") => {
    const upfrontYen = id === "rent"
      ? input.rent.upfrontFeesYen + input.rent.refundableDepositYen
      : input.buy.downPaymentYen + input.buy.upfrontFeesYen;
    let cash = input.openingCashYen - upfrontYen;
    let loanBalance = id === "buy" ? principal : 0;
    let minCash = cash;
    let firstShortageMonth: number | null = cash < 0 ? 0 : null;
    let firstReserveBreachMonth: number | null = cash < input.reserveFloorYen ? 0 : null;
    const rows: RentBuyCashRow[] = [];
    for (let month = 1; month <= input.months; month++) {
      const educationBillYen = input.educationBills.filter(entry => entry.month === month)
        .reduce((sum, entry) => sum + entry.yen, 0);
      let housingCashOutYen = input.rent.monthlyYen;
      if (id === "buy") {
        let actualPayment = 0;
        if (loanBalance > 0 && month <= loanPeriods) {
          const interest = Math.round(loanBalance * rate);
          actualPayment = month === loanPeriods ? loanBalance + interest :
            Math.min(paymentYen, loanBalance + interest);
          loanBalance = Math.max(0, loanBalance + interest - actualPayment);
        }
        housingCashOutYen = actualPayment + input.buy.monthlyOwnershipCostsYen;
      }
      cash += input.monthlyConfirmedIncomeYen - input.monthlyLivingCostsYen -
        housingCashOutYen - educationBillYen;
      minCash = Math.min(minCash, cash);
      if (cash < 0 && firstShortageMonth === null) firstShortageMonth = month;
      if (cash < input.reserveFloorYen && firstReserveBreachMonth === null) firstReserveBreachMonth = month;
      rows.push({ month, educationBillYen, housingCashOutYen, endingCashYen: cash,
        loanBalanceYen: loanBalance });
    }
    const potentialRecoveryYen = id === "rent" ? input.rent.refundableDepositYen :
      input.buy.hypotheticalResalePriceYen - input.buy.sellingCostsYen - loanBalance;
    return { id, rows, upfrontYen, monthlyLoanPaymentYen: id === "buy" ? paymentYen : 0,
      remainingLoanYen: loanBalance, minCashYen: minCash, firstShortageMonth,
      firstReserveBreachMonth, additionalOpeningCashForReserveYen: Math.max(0, input.reserveFloorYen - minCash),
      endingLiquidCashYen: cash, potentialRecoveryYen,
      hypotheticalCashAfterExitYen: cash + potentialRecoveryYen };
  };
  return { rent: makeScenario("rent"), buy: makeScenario("buy") };
}
