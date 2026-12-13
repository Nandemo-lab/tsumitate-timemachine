/**
 * Education payments and cash savings, deliberately excluding investment returns,
 * bank interest, inflation and taxes. Month 1 is the first saving month; a payment
 * in month N follows that month's deposit. All amounts are integer yen.
 */
export interface EducationPayment {
  label: string;
  month: number;
  amountYen: number;
}

export interface PaymentBalance extends EducationPayment {
  balanceYen: number;
  cumulativePaymentsYen: number;
}

export interface EducationCashflowResult {
  minimumMonthlyYen: number;
  firstShortfall: PaymentBalance | null;
  payments: PaymentBalance[];
}

export function calculateEducationCashflow(
  initialYen: number,
  monthlyYen: number,
  payments: EducationPayment[],
): EducationCashflowResult {
  if (!Number.isSafeInteger(initialYen) || initialYen < 0 ||
      !Number.isSafeInteger(monthlyYen) || monthlyYen < 0 ||
      payments.length === 0 || payments.length > 20 ||
      payments.some(({ month, amountYen }) =>
        !Number.isSafeInteger(month) || month < 1 || month > 600 ||
        !Number.isSafeInteger(amountYen) || amountYen < 0)) {
    throw new RangeError("Expected nonnegative integer yen and payments in months 1–600");
  }

  // Keep original ordering for payments in the same month. No intermediate
  // rounding is needed because no growth rate is assumed.
  const ordered = payments.map((payment, index) => ({ ...payment, index }))
    .sort((a, b) => a.month - b.month || a.index - b.index);
  let cumulativePaymentsYen = 0;
  let minimumMonthlyYen = 0;
  const balances: PaymentBalance[] = [];
  for (const { label, month, amountYen } of ordered) {
    cumulativePaymentsYen += amountYen;
    const beforePaymentYen = initialYen + monthlyYen * month;
    const balanceYen = beforePaymentYen - cumulativePaymentsYen;
    if (!Number.isSafeInteger(cumulativePaymentsYen) || !Number.isSafeInteger(beforePaymentYen) || !Number.isSafeInteger(balanceYen)) {
      throw new RangeError("Cashflow exceeds safe integer precision");
    }
    minimumMonthlyYen = Math.max(
      minimumMonthlyYen,
      Math.ceil(Math.max(0, cumulativePaymentsYen - initialYen) / month),
    );
    balances.push({ label, month, amountYen, balanceYen, cumulativePaymentsYen });
  }
  return {
    minimumMonthlyYen,
    firstShortfall: balances.find(({ balanceYen }) => balanceYen < 0) ?? null,
    payments: balances,
  };
}
