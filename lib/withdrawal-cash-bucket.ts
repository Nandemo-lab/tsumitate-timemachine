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
  plannedSales: { month: number; yen: number }[];
  saleSettlementDelayMonths?: number;
  shockMonth: number;
  shockPercent: number;
  oneTimePayments: { month: number; yen: number }[];
  confirmedReceipts: { month: number; yen: number }[];
};

export type CashBucketRow = {
  month: number;
  appliedShockYen: number;
  saleTransferredYen: number;
  saleRequestedThisMonthYen: number;
  unsettledSalesYen: number;
  saleUnfilledYen: number;
  confirmedReceiptYen: number;
  oneTimePaymentYen: number;
  cashBeforeReceiptYen: number;
  cashAfterBillsYen: number;
  investedAfterSaleYen: number;
};

export function calculateWithdrawalCashBucket(input: CashBucketInput) {
  const yen = (n: number) => Number.isSafeInteger(n) && n >= 0 && n <= 1_000_000_000;
  const entries = (items: { month: number; yen: number }[], max: number) => Array.isArray(items) &&
    items.length <= max && items.every(x => Number.isSafeInteger(x.month) &&
      x.month >= 1 && x.month <= input.months && yen(x.yen) && x.yen > 0);
  if (!Number.isSafeInteger(input.months) || input.months < 1 || input.months > 36 ||
    ![input.openingCashYen, input.openingInvestedYen, input.reserveFloorYen,
      input.monthlyConfirmedIncomeYen, input.monthlyBillsYen].every(yen) ||
    !entries(input.plannedSales, 4) || !entries(input.oneTimePayments, 6) ||
    !entries(input.confirmedReceipts, 6) ||
    (input.saleSettlementDelayMonths !== undefined && (!Number.isSafeInteger(input.saleSettlementDelayMonths) ||
      input.saleSettlementDelayMonths < 0 || input.saleSettlementDelayMonths > 2)) ||
    !Number.isSafeInteger(input.shockMonth) || input.shockMonth < 1 || input.shockMonth > input.months ||
    !Number.isSafeInteger(input.shockPercent) || input.shockPercent < 0 || input.shockPercent > 80) {
    throw new RangeError("期間1〜36か月・金額0〜10億円、売却4件・支払/入金各6件までの月と金額、下落月と割合を確認してください");
  }
  return (["unchanged", "shock"] as const).map(id => {
    let cash = input.openingCashYen;
    let invested = input.openingInvestedYen;
    const pendingSales: { availableMonth: number; yen: number }[] = [];
    let firstCashShortageMonth: number | null = cash < 0 ? 0 : null;
    let firstBelowReserveMonth: number | null = cash < input.reserveFloorYen ? 0 : null;
    let additionalOpeningCashYen = Math.max(0, input.reserveFloorYen - cash);
    const rows: CashBucketRow[] = [];
    for (let month = 1; month <= input.months; month++) {
      const appliedShockYen = id === "shock" && month === input.shockMonth
        ? invested - Math.floor(invested * (100 - input.shockPercent) / 100) : 0;
      invested -= appliedShockYen;
      const saleRequestedYen = input.plannedSales.filter(x => x.month === month).reduce((sum, x) => sum + x.yen, 0);
      const saleRequestedThisMonthYen = Math.min(invested, saleRequestedYen);
      const saleUnfilledYen = saleRequestedYen - saleRequestedThisMonthYen;
      invested -= saleRequestedThisMonthYen;
      pendingSales.push({ availableMonth: month + (input.saleSettlementDelayMonths ?? 0), yen: saleRequestedThisMonthYen });
      const saleTransferredYen = pendingSales.filter(x => x.availableMonth === month).reduce((sum, x) => sum + x.yen, 0);
      const unsettledSalesYen = pendingSales.filter(x => x.availableMonth > month).reduce((sum, x) => sum + x.yen, 0);
      const confirmedReceiptYen = input.confirmedReceipts.filter(x => x.month === month).reduce((sum, x) => sum + x.yen, 0);
      const oneTimePaymentYen = input.oneTimePayments.filter(x => x.month === month).reduce((sum, x) => sum + x.yen, 0);
      // A month alone does not establish that a separate receipt precedes a bill.
      // Preserve the month-end balance, but test the earlier payment deadline.
      const cashBeforeReceiptYen = cash + input.monthlyConfirmedIncomeYen + saleTransferredYen -
        input.monthlyBillsYen - oneTimePaymentYen;
      if (cashBeforeReceiptYen < 0 && firstCashShortageMonth === null) firstCashShortageMonth = month;
      if (cashBeforeReceiptYen < input.reserveFloorYen && firstBelowReserveMonth === null) firstBelowReserveMonth = month;
      additionalOpeningCashYen = Math.max(additionalOpeningCashYen, input.reserveFloorYen - cashBeforeReceiptYen);
      cash = cashBeforeReceiptYen + confirmedReceiptYen;
      rows.push({ month, appliedShockYen, saleTransferredYen, saleRequestedThisMonthYen, unsettledSalesYen, saleUnfilledYen,
        confirmedReceiptYen, oneTimePaymentYen, cashBeforeReceiptYen, cashAfterBillsYen: cash, investedAfterSaleYen: invested });
    }
    return { id, rows, firstCashShortageMonth, firstBelowReserveMonth, additionalOpeningCashYen,
      endingCashYen: cash, endingInvestedYen: invested };
  });
}
