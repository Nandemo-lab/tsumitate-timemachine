/** Compare two actually offered school payment schedules. All amounts and
 * dates are visitor inputs. A deposit is common to both options, and any
 * confirmed refund is a later cash receipt, never a discount to a prior bill. */
export type TuitionPaymentChoiceInput = {
  months: number;
  openingCashYen: number;
  reserveFloorYen: number;
  monthlyConfirmedIncomeYen: number;
  monthlyLivingExTuitionYen: number;
  monthlyContributionYen: number;
  depositYen: number;
  depositMonth: number;
  confirmedRefundYen: number;
  refundMonth: number;
  lumpPaymentYen: number;
  lumpMonth: number;
  installments: { month: number; yen: number }[];
};

export function calculateTuitionPaymentChoice(input: TuitionPaymentChoiceInput) {
  const yen = (value: number) => Number.isSafeInteger(value) && value >= 0 && value <= 100_000_000;
  const month = (value: number) => Number.isSafeInteger(value) && value >= 1 && value <= input.months;
  if (!Number.isSafeInteger(input.months) || input.months < 1 || input.months > 36 ||
    ![input.openingCashYen, input.reserveFloorYen, input.monthlyConfirmedIncomeYen,
      input.monthlyLivingExTuitionYen, input.monthlyContributionYen, input.depositYen,
      input.confirmedRefundYen, input.lumpPaymentYen].every(yen) ||
    !month(input.depositMonth) || !month(input.refundMonth) || !month(input.lumpMonth) ||
    input.confirmedRefundYen > input.depositYen ||
    (input.confirmedRefundYen > 0 && input.refundMonth <= input.depositMonth) ||
    input.lumpPaymentYen === 0 || !Array.isArray(input.installments) ||
    input.installments.length < 2 || input.installments.length > 4 ||
    !input.installments.every(item => month(item.month) && yen(item.yen) && item.yen > 0) ||
    new Set(input.installments.map(item => item.month)).size !== input.installments.length) {
    throw new RangeError("期間は1〜36か月、支払金額は1円以上、分割は異なる月の2〜4回、確認済み返金は預け金以下で入金月を支払月より後に入力してください");
  }
  const project = (kind: "lump" | "installments") => {
    let cash = input.openingCashYen;
    let minimumCashYen = cash;
    let firstBelowReserveMonth: number | null = cash < input.reserveFloorYen ? 0 : null;
    let firstNegativeMonth: number | null = cash < 0 ? 0 : null;
    let paidYen = 0;
    const rows = [];
    for (let current = 1; current <= input.months; current++) {
      const tuitionYen = kind === "lump" ? current === input.lumpMonth ? input.lumpPaymentYen : 0 :
        input.installments.filter(item => item.month === current).reduce((sum, item) => sum + item.yen, 0);
      const depositYen = current === input.depositMonth ? input.depositYen : 0;
      const refundYen = current === input.refundMonth ? input.confirmedRefundYen : 0;
      paidYen += tuitionYen + depositYen;
      // Month-only input cannot prove a refund arrived before a school bill.
      // Test the bill after confirmed monthly income but before the refund.
      const cashBeforeRefundYen = cash + input.monthlyConfirmedIncomeYen -
        input.monthlyLivingExTuitionYen - input.monthlyContributionYen - depositYen - tuitionYen;
      minimumCashYen = Math.min(minimumCashYen, cashBeforeRefundYen);
      if (firstBelowReserveMonth === null && cashBeforeRefundYen < input.reserveFloorYen) firstBelowReserveMonth = current;
      if (firstNegativeMonth === null && cashBeforeRefundYen < 0) firstNegativeMonth = current;
      cash = cashBeforeRefundYen + refundYen;
      rows.push({ month: current, tuitionYen, depositYen, refundYen, cashBeforeRefundYen, endingCashYen: cash });
    }
    return { rows, paidYen, endingCashYen: cash, minimumCashYen, firstBelowReserveMonth,
      firstNegativeMonth, additionalOpeningCashForReserveYen: Math.max(0, input.reserveFloorYen - minimumCashYen) };
  };
  const lump = project("lump");
  const installments = project("installments");
  const cashGaps = lump.rows.map((row, index) => installments.rows[index].endingCashYen - row.endingCashYen);
  const largestInstallmentCashAdvantageYen = Math.max(0, ...cashGaps);
  return { lump, installments, extraPaymentForInstallmentsYen: installments.paidYen - lump.paidYen,
    largestInstallmentCashAdvantageYen,
    largestAdvantageMonth: largestInstallmentCashAdvantageYen > 0 ? cashGaps.indexOf(largestInstallmentCashAdvantageYen) + 1 : null };
}
