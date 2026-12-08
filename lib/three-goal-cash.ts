/** Three earmarked cash goals in one household ledger. All amounts are
 * visitor-entered nominal yen; neither investment returns nor future benefits
 * are inferred. A negative earmark is a planning gap, not a permitted overdraft.
 */
export type ThreeGoalPayment = { month: number; yen: number };
export type ThreeGoalCashInput = {
  months: number;
  openingCashYen: number;
  openingEducationYen: number;
  openingHousingYen: number;
  openingReserveYen: number;
  monthlySurplusYen: number;
  monthlyEducationYen: number;
  monthlyHousingYen: number;
  monthlyReserveYen: number;
  reserveFloorYen: number;
  educationPayments: ThreeGoalPayment[];
  housingPayments: ThreeGoalPayment[];
  emergencyPayments: ThreeGoalPayment[];
};

export type ThreeGoalCashRow = {
  month: number;
  educationYen: number;
  housingYen: number;
  reserveYen: number;
  freeYen: number;
  totalYen: number;
  educationPaymentYen: number;
  housingPaymentYen: number;
  emergencyPaymentYen: number;
  educationGapYen: number;
  housingGapYen: number;
  reserveGapYen: number;
  totalGapYen: number;
};

function validate(input: ThreeGoalCashInput) {
  const yen = (value: number) => Number.isSafeInteger(value) && value >= 0 && value <= 100_000_000;
  const amounts = [input.openingCashYen, input.openingEducationYen, input.openingHousingYen,
    input.openingReserveYen, input.monthlySurplusYen, input.monthlyEducationYen,
    input.monthlyHousingYen, input.monthlyReserveYen, input.reserveFloorYen];
  const groups = [input.educationPayments, input.housingPayments, input.emergencyPayments];
  if (!Number.isSafeInteger(input.months) || input.months < 1 || input.months > 60 ||
    !amounts.every(yen) || groups.some(group => !Array.isArray(group) || group.length > 4 ||
      !group.every(item => Number.isSafeInteger(item.month) && item.month >= 1 &&
        item.month <= input.months && yen(item.yen))) ||
    input.openingEducationYen + input.openingHousingYen + input.openingReserveYen > input.openingCashYen ||
    input.monthlyEducationYen + input.monthlyHousingYen + input.monthlyReserveYen > input.monthlySurplusYen) {
    throw new RangeError("期間は1〜60か月、各金額は0〜1億円の整数、支払は各4件まで。初期仕分けは手元現金、毎月仕分けは家計余力の範囲にしてください");
  }
}

export function calculateThreeGoalCash(input: ThreeGoalCashInput) {
  validate(input);
  let educationYen = input.openingEducationYen;
  let housingYen = input.openingHousingYen;
  let reserveYen = input.openingReserveYen;
  let freeYen = input.openingCashYen - educationYen - housingYen - reserveYen;
  const freeMonthlyYen = input.monthlySurplusYen - input.monthlyEducationYen -
    input.monthlyHousingYen - input.monthlyReserveYen;
  let firstEarmarkGapMonth: number | null = null;
  let firstTotalGapMonth: number | null = null;
  let firstReserveBelowFloorMonth: number | null = reserveYen < input.reserveFloorYen ? 0 : null;
  let additionalOpeningCashForTotalYen = 0;
  const rows: ThreeGoalCashRow[] = [];

  for (let month = 1; month <= input.months; month++) {
    const sum = (entries: ThreeGoalPayment[]) => entries.filter(entry => entry.month === month)
      .reduce((total, entry) => total + entry.yen, 0);
    const educationPaymentYen = sum(input.educationPayments);
    const housingPaymentYen = sum(input.housingPayments);
    const emergencyPaymentYen = sum(input.emergencyPayments);
    educationYen += input.monthlyEducationYen - educationPaymentYen;
    housingYen += input.monthlyHousingYen - housingPaymentYen;
    reserveYen += input.monthlyReserveYen - emergencyPaymentYen;
    freeYen += freeMonthlyYen;
    const totalYen = educationYen + housingYen + reserveYen + freeYen;
    const educationGapYen = Math.max(0, -educationYen);
    const housingGapYen = Math.max(0, -housingYen);
    const reserveGapYen = Math.max(0, input.reserveFloorYen - reserveYen);
    const totalGapYen = Math.max(0, -totalYen);
    if ((educationGapYen || housingGapYen) && firstEarmarkGapMonth === null) firstEarmarkGapMonth = month;
    if (reserveGapYen && firstReserveBelowFloorMonth === null) firstReserveBelowFloorMonth = month;
    if (totalGapYen && firstTotalGapMonth === null) firstTotalGapMonth = month;
    additionalOpeningCashForTotalYen = Math.max(additionalOpeningCashForTotalYen, totalGapYen);
    rows.push({ month, educationYen, housingYen, reserveYen, freeYen, totalYen,
      educationPaymentYen, housingPaymentYen, emergencyPaymentYen,
      educationGapYen, housingGapYen, reserveGapYen, totalGapYen });
  }

  return { rows, freeMonthlyYen, firstEarmarkGapMonth, firstTotalGapMonth,
    firstReserveBelowFloorMonth, additionalOpeningCashForTotalYen };
}
