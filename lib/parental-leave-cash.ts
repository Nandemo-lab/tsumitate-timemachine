/** A cash-only comparison. Amounts, including leave-period income, are supplied
 * by the visitor. No benefit entitlement, timing, tax or investment return is inferred. */
export type IncomePeriod = {
  regularYen: number;
  leaveYen: number;
  leaveFromMonth: number;
  returnMonth: number;
};

export type ParentalLeaveCashInput = {
  months: number;
  openingCashYen: number;
  reserveFloorYen: number;
  adultA: IncomePeriod;
  adultB: IncomePeriod;
  monthlyLivingYen: number;
  monthlyHousingYen: number;
  monthlyContributionYen: number;
  reducedContributionYen: number;
  oneTimePayments: { month: number; yen: number }[];
  confirmedReceipts: { month: number; yen: number }[];
};

export type LeaveCashRow = {
  month: number;
  adultAIncomeYen: number;
  adultBIncomeYen: number;
  paymentYen: number;
  receiptYen: number;
  contributionYen: number;
  endingCashYen: number;
};

export type LeaveCashScenario = {
  id: "maintain" | "reduceDuringLeave" | "pauseDuringLeave";
  rows: LeaveCashRow[];
  firstBelowReserveMonth: number | null;
  firstNegativeMonth: number | null;
  additionalOpeningCashYen: number;
  totalContributionsYen: number;
  lowestCashYen: number;
};

/** Largest constant monthly contribution satisfying the entered reserve floor
 * at every month-end. null means even a zero contribution leaves a cash gap. */
export function calculateConstantContributionCeiling(input: ParentalLeaveCashInput): {
  ceilingYen: number | null;
  zeroContributionOpeningGapYen: number;
  bindingMonth: number | null;
} {
  const [zero] = calculateParentalLeaveCash({ ...input, monthlyContributionYen: 0, reducedContributionYen: 0 });
  const gap = zero.additionalOpeningCashYen;
  if (gap > 0) return { ceilingYen: null, zeroContributionOpeningGapYen: gap,
    bindingMonth: zero.rows.find(row => row.endingCashYen === zero.lowestCashYen)?.month ?? 0 };
  let ceilingYen = 100_000_000;
  let bindingMonth: number | null = null;
  zero.rows.forEach(row => {
    const limit = Math.floor((row.endingCashYen - input.reserveFloorYen) / row.month);
    if (limit < ceilingYen) { ceilingYen = limit; bindingMonth = row.month; }
  });
  return { ceilingYen, zeroContributionOpeningGapYen: 0, bindingMonth };
}

export function calculateParentalLeaveCash(input: ParentalLeaveCashInput): LeaveCashScenario[] {
  const yen = (n: number) => Number.isSafeInteger(n) && n >= 0 && n <= 100_000_000;
  const { months } = input;
  const person = (p: IncomePeriod) => yen(p.regularYen) && yen(p.leaveYen) &&
    Number.isSafeInteger(p.leaveFromMonth) && p.leaveFromMonth >= 1 && p.leaveFromMonth <= months &&
    Number.isSafeInteger(p.returnMonth) && p.returnMonth > p.leaveFromMonth && p.returnMonth <= months + 1;
  const dated = (xs: { month: number; yen: number }[]) => xs.length <= 8 && xs.every(x =>
    Number.isSafeInteger(x.month) && x.month >= 1 && x.month <= months && yen(x.yen));
  if (!Number.isSafeInteger(months) || months < 1 || months > 24 ||
      ![input.openingCashYen, input.reserveFloorYen, input.monthlyLivingYen,
        input.monthlyHousingYen, input.monthlyContributionYen, input.reducedContributionYen].every(yen) ||
      input.reducedContributionYen > input.monthlyContributionYen ||
      !person(input.adultA) || !person(input.adultB) ||
      !dated(input.oneTimePayments) || !dated(input.confirmedReceipts)) {
    throw new RangeError("期間は1〜24か月、各金額は0〜1億円、休業期間と一時項目は指定範囲内で、減額中の積立は通常額以下で入力してください");
  }

  const onLeave = (p: IncomePeriod, month: number) => month >= p.leaveFromMonth && month < p.returnMonth;
  const income = (p: IncomePeriod, month: number) => onLeave(p, month) ? p.leaveYen : p.regularYen;
  return (["maintain", "reduceDuringLeave", "pauseDuringLeave"] as const).map(id => {
    let cash = input.openingCashYen;
    let lowestCashYen = cash;
    let firstBelowReserveMonth: number | null = cash < input.reserveFloorYen ? 0 : null;
    let firstNegativeMonth: number | null = null;
    let totalContributionsYen = 0;
    const rows: LeaveCashRow[] = [];
    for (let month = 1; month <= months; month++) {
      const adultAIncomeYen = income(input.adultA, month);
      const adultBIncomeYen = income(input.adultB, month);
      const paymentYen = input.oneTimePayments.filter(x => x.month === month).reduce((n, x) => n + x.yen, 0);
      const receiptYen = input.confirmedReceipts.filter(x => x.month === month).reduce((n, x) => n + x.yen, 0);
      const leave = onLeave(input.adultA, month) || onLeave(input.adultB, month);
      const contributionYen = leave && id === "pauseDuringLeave" ? 0 :
        leave && id === "reduceDuringLeave" ? input.reducedContributionYen : input.monthlyContributionYen;
      cash += adultAIncomeYen + adultBIncomeYen + receiptYen - input.monthlyLivingYen -
        input.monthlyHousingYen - paymentYen - contributionYen;
      totalContributionsYen += contributionYen;
      lowestCashYen = Math.min(lowestCashYen, cash);
      if (cash < input.reserveFloorYen && firstBelowReserveMonth === null) firstBelowReserveMonth = month;
      if (cash < 0 && firstNegativeMonth === null) firstNegativeMonth = month;
      rows.push({ month, adultAIncomeYen, adultBIncomeYen, paymentYen, receiptYen, contributionYen, endingCashYen: cash });
    }
    // The maximum historical gap matters: a later receipt cannot pay an earlier bill.
    return { id, rows, firstBelowReserveMonth, firstNegativeMonth,
      additionalOpeningCashYen: input.reserveFloorYen - lowestCashYen > 0 ? input.reserveFloorYen - lowestCashYen : 0,
      totalContributionsYen, lowestCashYen };
  });
}
