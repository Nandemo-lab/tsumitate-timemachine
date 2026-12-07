export type Deadline = { label: string; month: number; yen: number };
export type ReceiptDelayInput = {
  months: number;
  openingCashYen: number;
  reserveFloorYen: number;
  monthlyIncomeYen: number;
  monthlyBillsYen: number;
  deadlines: Deadline[];
  expectedReceiptMonth: number;
  expectedReceiptYen: number;
};

type Row = { month: number; paymentYen: number; receiptYen: number; balanceYen: number };
export type ReceiptScenario = {
  id: "onTime" | "oneMonthLate" | "threeMonthsLate" | "notReceived";
  receiptMonth: number | null;
  firstBelowFloorMonth: number | null;
  firstCashGapMonth: number | null;
  additionalOpeningCashYen: number;
  rows: Row[];
};

/** Pure cash arithmetic. No entitlement, approval, yield, or credit is inferred.
 * An entered receipt is usable before bills in its month. If it arrives after
 * a bill, the visitor must move it to the following month for a conservative check.
 */
export function calculateReceiptDelayStress(input: ReceiptDelayInput): ReceiptScenario[] {
  const amount = (n: number) => Number.isSafeInteger(n) && n >= 0 && n <= 100_000_000;
  if (!Number.isSafeInteger(input.months) || input.months < 1 || input.months > 36 ||
      ![input.openingCashYen, input.reserveFloorYen, input.monthlyIncomeYen,
        input.monthlyBillsYen, input.expectedReceiptYen].every(amount) ||
      !Number.isSafeInteger(input.expectedReceiptMonth) ||
      input.expectedReceiptMonth < 1 || input.expectedReceiptMonth > input.months ||
      input.deadlines.length > 6 ||
      !input.deadlines.every(x => x.label.trim().length > 0 && x.label.length <= 30 &&
        Number.isSafeInteger(x.month) && x.month >= 1 && x.month <= input.months && amount(x.yen))) {
    throw new RangeError("期間は1〜36か月、請求は6件以内、月と金額は範囲内の整数で入力してください");
  }

  return ([
    ["onTime", 0], ["oneMonthLate", 1], ["threeMonthsLate", 3], ["notReceived", null],
  ] as const).map(([id, delay]) => {
    const shiftedMonth = delay === null ? null : input.expectedReceiptMonth + delay;
    const receiptMonth = shiftedMonth !== null && shiftedMonth <= input.months ? shiftedMonth : null;
    let balanceYen = input.openingCashYen;
    let additionalOpeningCashYen = Math.max(0, input.reserveFloorYen - balanceYen);
    let firstBelowFloorMonth: number | null = balanceYen < input.reserveFloorYen ? 0 : null;
    let firstCashGapMonth: number | null = null;
    const rows: Row[] = [];
    for (let month = 1; month <= input.months; month++) {
      const paymentYen = input.deadlines.filter(x => x.month === month).reduce((sum, x) => sum + x.yen, 0);
      const receiptYen = month === receiptMonth ? input.expectedReceiptYen : 0;
      balanceYen += input.monthlyIncomeYen + receiptYen - input.monthlyBillsYen - paymentYen;
      if (balanceYen < input.reserveFloorYen && firstBelowFloorMonth === null) firstBelowFloorMonth = month;
      if (balanceYen < 0 && firstCashGapMonth === null) firstCashGapMonth = month;
      additionalOpeningCashYen = Math.max(additionalOpeningCashYen, input.reserveFloorYen - balanceYen);
      rows.push({ month, paymentYen, receiptYen, balanceYen });
    }
    // A negative balance is an unfunded hypothetical gap, not an overdraft.
    // Later receipts do not retroactively settle an earlier invoice.
    return { id, receiptMonth, firstBelowFloorMonth, firstCashGapMonth, additionalOpeningCashYen, rows };
  });
}
