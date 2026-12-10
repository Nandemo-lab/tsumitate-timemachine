/** Month-indexed school cash planning from visitor-entered amounts only.
 * A receipt in the same month as a bill is placed after the bill because a
 * month alone does not prove that money arrives before the school's deadline. */
export type EducationPaymentGapInput = {
  reservedCashYen: number;
  monthlySavingsYen: number;
  entranceMonth: number;
  entranceBillYen: number;
  laterMonth: number;
  laterBillYen: number;
  confirmedReceiptMonth: number;
  confirmedReceiptYen: number;
};

export type EducationCashMonth = {
  month: number;
  openingYen: number;
  savedYen: number;
  billsYen: number;
  beforeReceiptYen: number;
  receiptYen: number;
  closingYen: number;
};

export function calculateEducationPaymentGap(input: EducationPaymentGapInput) {
  const money = (value: number) => Number.isSafeInteger(value) && value >= 0 && value <= 100_000_000;
  const month = (value: number) => Number.isSafeInteger(value) && value >= 1 && value <= 36;
  if (![input.reservedCashYen, input.monthlySavingsYen, input.entranceBillYen,
    input.laterBillYen, input.confirmedReceiptYen].every(money) ||
    ![input.entranceMonth, input.laterMonth, input.confirmedReceiptMonth].every(month) ||
    input.laterMonth < input.entranceMonth ||
    input.entranceBillYen + input.laterBillYen === 0) {
    throw new RangeError("金額は0〜1億円、納付額は合計1円以上、月は1〜36で後の納付を同月以降にしてください");
  }

  const horizon = Math.max(input.laterMonth, input.confirmedReceiptYen ? input.confirmedReceiptMonth : 0);
  const rows: EducationCashMonth[] = [];
  let closingYen = input.reservedCashYen;
  let firstGapMonth: number | null = null;
  let largestGapYen = 0;
  let additionalMonthlyYen = 0;
  for (let currentMonth = 1; currentMonth <= horizon; currentMonth++) {
    const openingYen = closingYen;
    const billsYen = (currentMonth === input.entranceMonth ? input.entranceBillYen : 0) +
      (currentMonth === input.laterMonth ? input.laterBillYen : 0);
    const beforeReceiptYen = openingYen + input.monthlySavingsYen - billsYen;
    if (billsYen > 0 && beforeReceiptYen < 0) {
      firstGapMonth ??= currentMonth;
      largestGapYen = Math.max(largestGapYen, -beforeReceiptYen);
      // Another yen saved each month contributes once in every prior month.
      additionalMonthlyYen = Math.max(additionalMonthlyYen, Math.ceil(-beforeReceiptYen / currentMonth));
    }
    const receiptYen = currentMonth === input.confirmedReceiptMonth ? input.confirmedReceiptYen : 0;
    closingYen = beforeReceiptYen + receiptYen;
    rows.push({ month: currentMonth, openingYen, savedYen: input.monthlySavingsYen,
      billsYen, beforeReceiptYen, receiptYen, closingYen });
  }
  return { rows, firstGapMonth, largestGapYen, additionalMonthlyYen,
    monthlySavingsToCoverBillsYen: input.monthlySavingsYen + additionalMonthlyYen };
}
