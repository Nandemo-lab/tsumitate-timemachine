/** A month-by-month cash check using only amounts entered by the visitor.
 * A month's income is assumed usable before its bills. If that is not true,
 * place the income in the next month and check the actual payment dates.
 * No investment returns, taxes, loans, or pending benefits are inferred.
 */
export type DatedCash = { month: number; yen: number };
export type PaymentCalendarInputs = {
  months: number;
  openingCashYen: number;
  monthlyIncomeYen: number;
  monthlyBillsYen: number;
  payments: DatedCash[];
  confirmedIncome: DatedCash[];
  incomeReduction?: { startMonth: number; endMonth: number; reducedMonthlyIncomeYen: number };
};

export function calculatePaymentCalendar(input: PaymentCalendarInputs) {
  const { months, openingCashYen, monthlyIncomeYen, monthlyBillsYen, payments, confirmedIncome } = input;
  const amount = (n: number) => Number.isSafeInteger(n) && n >= 0 && n <= 100_000_000;
  const reduction = input.incomeReduction;
  if (!Number.isSafeInteger(months) || months < 1 || months > 60 ||
      !amount(openingCashYen) || !amount(monthlyIncomeYen) || !amount(monthlyBillsYen) ||
      payments.length > 12 || confirmedIncome.length > 12 ||
      (reduction && (!Number.isSafeInteger(reduction.startMonth) || reduction.startMonth < 1 ||
        !Number.isSafeInteger(reduction.endMonth) || reduction.endMonth < reduction.startMonth || reduction.endMonth > months ||
        !amount(reduction.reducedMonthlyIncomeYen) || reduction.reducedMonthlyIncomeYen > monthlyIncomeYen)) ||
      ![...payments, ...confirmedIncome].every(entry =>
        Number.isSafeInteger(entry.month) && entry.month >= 1 && entry.month <= months && amount(entry.yen))) {
    throw new RangeError("期間・月・金額を確認してください。期間は60か月、各一時項目は12件、金額は1億円までです");
  }
  let cash = openingCashYen;
  let additionalOpeningCashYen = 0;
  let additionalMonthlyYen = 0;
  let firstGapMonth: number | null = null;
  const rows: { month: number; incomeYen: number; billsYen: number; paymentYen: number;
    balanceYen: number; gapYen: number }[] = [];
  for (let month = 1; month <= months; month++) {
    const recurringYen = reduction && month >= reduction.startMonth && month <= reduction.endMonth
      ? reduction.reducedMonthlyIncomeYen : monthlyIncomeYen;
    const incomeYen = recurringYen + confirmedIncome.filter(x => x.month === month).reduce((n, x) => n + x.yen, 0);
    const paymentYen = payments.filter(x => x.month === month).reduce((n, x) => n + x.yen, 0);
    cash += incomeYen - monthlyBillsYen - paymentYen;
    const gapYen = Math.max(0, -cash);
    if (gapYen && firstGapMonth === null) firstGapMonth = month;
    additionalOpeningCashYen = Math.max(additionalOpeningCashYen, gapYen);
    // A constant extra amount available from month 1 must cover every
    // deadline, not merely the final deficit divided by the full horizon.
    additionalMonthlyYen = Math.max(additionalMonthlyYen, Math.ceil(gapYen / month));
    rows.push({ month, incomeYen, billsYen: monthlyBillsYen, paymentYen, balanceYen: cash, gapYen });
  }
  // Negative balances are a hypothetical running funding gap, not an overdraft
  // that the site assumes the household is entitled to use.
  return { rows, firstGapMonth, additionalOpeningCashYen, additionalMonthlyYen, endingBalanceYen: cash };
}
