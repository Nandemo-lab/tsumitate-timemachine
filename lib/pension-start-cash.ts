/** First actual deposit is a user assumption, independent of pension eligibility. */
export type PensionBridgeInput = {
  months: number;
  firstDepositMonth: number;
  delayMonths: number;
  openingCashYen: number;
  reserveFloorYen: number;
  beforeDepositIncomeYen: number;
  afterDepositIncomeYen: number;
  monthlyBillsYen: number;
  oneTimeBillYen: number;
  oneTimeBillMonth: number;
};

export function calculatePensionStartCash(input: PensionBridgeInput) {
  const validYen = (n: number) => Number.isSafeInteger(n) && n >= 0 && n <= 200_000_000;
  if (![input.openingCashYen, input.reserveFloorYen, input.beforeDepositIncomeYen,
    input.afterDepositIncomeYen, input.monthlyBillsYen, input.oneTimeBillYen].every(validYen) ||
    !Number.isSafeInteger(input.months) || input.months < 1 || input.months > 120 ||
    !Number.isSafeInteger(input.firstDepositMonth) || input.firstDepositMonth < 1 || input.firstDepositMonth > input.months ||
    !Number.isSafeInteger(input.delayMonths) || input.delayMonths < 0 || input.delayMonths > 24 ||
    !Number.isSafeInteger(input.oneTimeBillMonth) || input.oneTimeBillMonth < 1 || input.oneTimeBillMonth > input.months) {
    throw new RangeError("現金・期間・入金月を確認してください。期間は1〜120カ月、遅延は0〜24カ月です。");
  }
  const project = (depositMonth: number) => {
    let cash = input.openingCashYen;
    let minCash = cash;
    let firstBelowFloor: number | null = cash < input.reserveFloorYen ? 0 : null;
    let firstNegative: number | null = cash < 0 ? 0 : null;
    const rows = [];
    for (let month = 1; month <= input.months; month++) {
      const income = month >= depositMonth ? input.afterDepositIncomeYen : input.beforeDepositIncomeYen;
      const expense = input.monthlyBillsYen + (month === input.oneTimeBillMonth ? input.oneTimeBillYen : 0);
      cash += income - expense;
      minCash = Math.min(minCash, cash);
      if (firstBelowFloor === null && cash < input.reserveFloorYen) firstBelowFloor = month;
      if (firstNegative === null && cash < 0) firstNegative = month;
      rows.push({ month, incomeYen: income, expenseYen: expense, cashYen: cash });
    }
    return { endingCashYen: cash, minimumCashYen: minCash, firstBelowFloorMonth: firstBelowFloor,
      firstNegativeMonth: firstNegative, additionalOpeningCashToProtectFloorYen: Math.max(0, input.reserveFloorYen - minCash), rows };
  };
  const planned = project(input.firstDepositMonth);
  const delayedFirstDepositMonth = input.firstDepositMonth + input.delayMonths;
  const delayed = project(delayedFirstDepositMonth);
  return { planned, delayed, delayedFirstDepositMonth,
    addedCashNeededForDelayYen: delayed.additionalOpeningCashToProtectFloorYen - planned.additionalOpeningCashToProtectFloorYen };
}
