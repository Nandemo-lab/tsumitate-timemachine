/** Two earmarked cash reserves, with no return or future benefit inferred. */
export type CashDeadline = { month: number; yen: number };
export type GoalCashAllocationInput = {
  months: number;
  educationOpeningYen: number;
  housingOpeningYen: number;
  educationMonthlyYen: number;
  housingMonthlyYen: number;
  educationPayments: CashDeadline[];
  housingPayments: CashDeadline[];
};

export function calculateGoalCashAllocation(input: GoalCashAllocationInput) {
  const { months, educationOpeningYen, housingOpeningYen, educationMonthlyYen, housingMonthlyYen,
    educationPayments, housingPayments } = input;
  const amount = (n: number) => Number.isSafeInteger(n) && n >= 0 && n <= 100_000_000;
  if (!Number.isSafeInteger(months) || months < 1 || months > 36 ||
      ![educationOpeningYen, housingOpeningYen, educationMonthlyYen, housingMonthlyYen].every(amount) ||
      educationPayments.length > 6 || housingPayments.length > 6 ||
      ![...educationPayments, ...housingPayments].every(x =>
        Number.isSafeInteger(x.month) && x.month >= 1 && x.month <= months && amount(x.yen))) {
    throw new RangeError("1〜36か月、各目標6件まで、各金額0〜1億円の整数で入力してください");
  }

  let educationYen = educationOpeningYen;
  let housingYen = housingOpeningYen;
  let firstAllocationGapMonth: number | null = null;
  let firstFundingGapMonth: number | null = null;
  let additionalOpeningCashYen = 0;
  const rows = [];
  for (let month = 1; month <= months; month++) {
    const educationPaymentYen = educationPayments.filter(x => x.month === month).reduce((sum, x) => sum + x.yen, 0);
    const housingPaymentYen = housingPayments.filter(x => x.month === month).reduce((sum, x) => sum + x.yen, 0);
    educationYen += educationMonthlyYen - educationPaymentYen;
    housingYen += housingMonthlyYen - housingPaymentYen;
    const combinedYen = educationYen + housingYen;
    const educationGapYen = Math.max(0, -educationYen);
    const housingGapYen = Math.max(0, -housingYen);
    const fundingGapYen = Math.max(0, -combinedYen);
    if ((educationGapYen || housingGapYen) && firstAllocationGapMonth === null) firstAllocationGapMonth = month;
    if (fundingGapYen && firstFundingGapMonth === null) firstFundingGapMonth = month;
    additionalOpeningCashYen = Math.max(additionalOpeningCashYen, fundingGapYen);
    rows.push({ month, educationPaymentYen, housingPaymentYen, educationYen, housingYen,
      combinedYen, educationGapYen, housingGapYen, fundingGapYen });
  }
  // Negative earmarks represent missed deadlines. Later savings do not undo
  // the earlier shortage; edit the allocation or secure cash before that date.
  return { rows, firstAllocationGapMonth, firstFundingGapMonth, additionalOpeningCashYen };
}
