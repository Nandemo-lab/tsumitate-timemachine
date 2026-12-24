// Only product identities are kept here. Importing lib/funds would pull historical
// return arrays into these 100 routes, even when no historical result is shown.
export const FUND_IDENTITIES = {
  orcan: { name: "オルカン", detailHref: "/fund/orukan" },
  vt: { name: "VT", detailHref: "/compare/vt-vs-orukan" },
  sp500: { name: "S&P500", detailHref: "/fund/sp500" },
  vti: { name: "VTI", detailHref: "/fund/vti" },
  vym: { name: "VYM", detailHref: "/fund/vym" },
  schd: { name: "SCHD", detailHref: "/fund/schd" },
  nasdaq100: { name: "NASDAQ100", detailHref: "/fund/nasdaq100" },
  fangplus: { name: "FANG+", detailHref: "/fund/fangplus" },
  india: { name: "インド株式", detailHref: "/tools/product-check" },
  emerging: { name: "新興国株式", detailHref: "/tools/product-check" },
} as const;

export function parseStrictInteger(raw: string | null | undefined): number | null {
  if (raw === null || raw === undefined || !/^(0|[1-9]\d*)$/.test(raw)) return null;
  const value = Number(raw);
  return Number.isSafeInteger(value) ? value : null;
}

export function personalCashDecision(input: {
  startYear: number; nowYear: number; nowMonth: number;
  plannedMonthlyYen: number; monthlySurplusYen: number;
  reserveShortfallYen: number; scheduledExpenseYen: number;
  actualPaidYen?: number | null; actualBalanceYen?: number | null;
}) {
  const { startYear, nowYear, nowMonth, plannedMonthlyYen, monthlySurplusYen,
    reserveShortfallYen, scheduledExpenseYen, actualPaidYen, actualBalanceYen } = input;
  const integers = [startYear, nowYear, nowMonth, plannedMonthlyYen, monthlySurplusYen,
    reserveShortfallYen, scheduledExpenseYen];
  if (!integers.every(n => Number.isSafeInteger(n) && n >= 0) ||
    startYear < 2015 || startYear > 2024 || nowYear < startYear || nowMonth < 1 || nowMonth > 12 ||
    plannedMonthlyYen > 1_000_000 || monthlySurplusYen > 10_000_000 ||
    reserveShortfallYen > 100_000_000 || scheduledExpenseYen > 100_000_000) throw new RangeError("Invalid cash decision input");
  const elapsedMonths = (nowYear - startYear) * 12 + nowMonth;
  if (elapsedMonths < 1 || elapsedMonths > 1200) throw new RangeError("Invalid elapsed months");
  const illustrationPrincipalYen = elapsedMonths * plannedMonthlyYen;
  const availableForInvestmentYen = Math.max(0, monthlySurplusYen - Math.ceil((reserveShortfallYen + scheduledExpenseYen) / 12));
  const monthlyGapYen = Math.max(0, plannedMonthlyYen - availableForInvestmentYen);
  let personalDifferenceYen: number | null = null;
  if (actualPaidYen !== null && actualPaidYen !== undefined &&
      actualBalanceYen !== null && actualBalanceYen !== undefined) {
    if (![actualPaidYen, actualBalanceYen].every(n => Number.isSafeInteger(n) && n >= 0 && n <= 1_000_000_000)) {
      throw new RangeError("Invalid personal account values");
    }
    personalDifferenceYen = actualBalanceYen - actualPaidYen;
  }
  return { elapsedMonths, illustrationPrincipalYen, availableForInvestmentYen,
    monthlyGapYen, personalDifferenceYen };
}
