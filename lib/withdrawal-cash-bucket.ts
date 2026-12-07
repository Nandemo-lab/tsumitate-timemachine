/** Cash and invested assets are separate starting balances. A sale is an
 * internal transfer, not income; the visitor supplies every other cash flow.
 * A single entered shock is a hypothetical, not a historical return series. */
export type CashBucketInput = {
  months: number;
  openingCashYen: number;
  openingInvestedYen: number;
  reserveFloorYen: number;
  monthlyConfirmedIncomeYen: number;
  monthlyBillsYen: number;
  saleMonth: number;
  saleRequestedYen: number;
  shockMonth: number;
  shockPercent: number;
  oneTimePaymentMonth: number;
  oneTimePaymentYen: number;
  confirmedReceiptMonth: number;
  confirmedReceiptYen: number;
};

export type CashBucketRow = {
  month: number;
  appliedShockYen: number;
  saleTransferredYen: number;
  saleUnfilledYen: number;
  confirmedReceiptYen: number;
  oneTimePaymentYen: number;
  cashAfterBillsYen: number;
  investedAfterSaleYen: number;
};

export function calculateWithdrawalCashBucket(input: CashBucketInput) {
  const yen = (n: number) => Number.isSafeInteger(n) && n >= 0 && n <= 1_000_000_000;
  const dated = (month: number, amount: number) => Number.isSafeInteger(month) &&
    ((month === 0 && amount === 0) || (month >= 1 && month <= input.months && amount > 0));
  if (!Number.isSafeInteger(input.months) || input.months < 1 || input.months > 36 ||
    ![input.openingCashYen, input.openingInvestedYen, input.reserveFloorYen,
      input.monthlyConfirmedIncomeYen, input.monthlyBillsYen, input.saleRequestedYen,
      input.oneTimePaymentYen, input.confirmedReceiptYen].every(yen) ||
    !dated(input.saleMonth, input.saleRequestedYen) ||
    !dated(input.oneTimePaymentMonth, input.oneTimePaymentYen) ||
    !dated(input.confirmedReceiptMonth, input.confirmedReceiptYen) ||
    !Number.isSafeInteger(input.shockMonth) || input.shockMonth < 1 || input.shockMonth > input.months ||
    !Number.isSafeInteger(input.shockPercent) || input.shockPercent < 0 || input.shockPercent > 80) {
    throw new RangeError("期間1〜36か月・金額0〜10億円、売却/支払/入金の月と金額の組、下落月と割合を確認してください");
  }
  return (["unchanged", "shock"] as const).map(id => {
    let cash = input.openingCashYen;
    let invested = input.openingInvestedYen;
    let firstCashShortageMonth: number | null = cash < 0 ? 0 : null;
    let firstBelowReserveMonth: number | null = cash < input.reserveFloorYen ? 0 : null;
    let additionalOpeningCashYen = Math.max(0, input.reserveFloorYen - cash);
    const rows: CashBucketRow[] = [];
    for (let month = 1; month <= input.months; month++) {
      const appliedShockYen = id === "shock" && month === input.shockMonth
        ? invested - Math.floor(invested * (100 - input.shockPercent) / 100) : 0;
      invested -= appliedShockYen;
      const saleRequestedYen = month === input.saleMonth ? input.saleRequestedYen : 0;
      const saleTransferredYen = Math.min(invested, saleRequestedYen);
      const saleUnfilledYen = saleRequestedYen - saleTransferredYen;
      invested -= saleTransferredYen;
      const confirmedReceiptYen = month === input.confirmedReceiptMonth ? input.confirmedReceiptYen : 0;
      const oneTimePaymentYen = month === input.oneTimePaymentMonth ? input.oneTimePaymentYen : 0;
      cash += input.monthlyConfirmedIncomeYen + confirmedReceiptYen + saleTransferredYen -
        input.monthlyBillsYen - oneTimePaymentYen;
      if (cash < 0 && firstCashShortageMonth === null) firstCashShortageMonth = month;
      if (cash < input.reserveFloorYen && firstBelowReserveMonth === null) firstBelowReserveMonth = month;
      additionalOpeningCashYen = Math.max(additionalOpeningCashYen, input.reserveFloorYen - cash);
      rows.push({ month, appliedShockYen, saleTransferredYen, saleUnfilledYen,
        confirmedReceiptYen, oneTimePaymentYen, cashAfterBillsYen: cash, investedAfterSaleYen: invested });
    }
    return { id, rows, firstCashShortageMonth, firstBelowReserveMonth, additionalOpeningCashYen,
      endingCashYen: cash, endingInvestedYen: invested };
  });
}
