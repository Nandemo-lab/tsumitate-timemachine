import type { PlannedContributions } from "./plan-comparison";

/** A cash ledger beside the investment example. It never treats invested
 * balances, future returns, or a later receipt as cash for an earlier bill. */
export type HouseholdCashInput = {
  months: number;
  openingCashYen: number;
  monthlyConfirmedIncomeYen: number;
  monthlyLivingYen: number;
  monthlyHousingYen: number;
  reserveFloorYen: number;
  incomeDropStartMonth: number;
  incomeDropMonths: number;
  incomeDropYen: number;
  bills: { month: number; yen: number }[];
};

export type HouseholdCashRow = {
  month: number;
  incomeYen: number;
  contributionYen: number;
  billYen: number;
  cashYen: number;
};

const safeYen = (value: number) => Number.isSafeInteger(value) && value >= 0 && value <= 1_000_000_000;

function check(input: HouseholdCashInput, plans: [PlannedContributions, PlannedContributions]) {
  const amounts = [input.openingCashYen, input.monthlyConfirmedIncomeYen, input.monthlyLivingYen,
    input.monthlyHousingYen, input.reserveFloorYen, input.incomeDropYen];
  if (!Number.isSafeInteger(input.months) || input.months < 1 || input.months > 360 ||
    !amounts.every(safeYen) || input.incomeDropYen > input.monthlyConfirmedIncomeYen ||
    !Number.isSafeInteger(input.incomeDropStartMonth) ||
    !Number.isSafeInteger(input.incomeDropMonths) ||
    input.incomeDropStartMonth < 0 || input.incomeDropMonths < 0 ||
    ((input.incomeDropStartMonth === 0 || input.incomeDropMonths === 0) &&
      (input.incomeDropStartMonth !== 0 || input.incomeDropMonths !== 0 || input.incomeDropYen !== 0)) ||
    (input.incomeDropStartMonth > 0 && (input.incomeDropStartMonth > input.months ||
      input.incomeDropMonths < 1 || input.incomeDropStartMonth + input.incomeDropMonths - 1 > input.months)) ||
    !Array.isArray(input.bills) || input.bills.length > 2 ||
    !input.bills.every(bill => Number.isSafeInteger(bill.month) && bill.month >= 1 && bill.month <= input.months &&
      safeYen(bill.yen) && bill.yen > 0) ||
    plans.length !== 2 || plans.some(plan => ![plan.monthlyBeforeYen, plan.monthlyAfterYen,
      plan.annualExtraYen].every(value => safeYen(value) && value <= 10_000_000) ||
      !Number.isSafeInteger(plan.changeAfterMonth) || plan.changeAfterMonth < 0 || plan.changeAfterMonth > input.months ||
      !Number.isSafeInteger(plan.pauseStartMonth) || plan.pauseStartMonth < 0 || plan.pauseStartMonth > input.months ||
      !Number.isSafeInteger(plan.pauseMonths) || plan.pauseMonths < 0 ||
      plan.pauseStartMonth + plan.pauseMonths > input.months ||
      !Number.isSafeInteger(plan.annualExtraMonth) || plan.annualExtraMonth < 1 || plan.annualExtraMonth > 12)) {
    throw new RangeError("期間1〜360か月、月・金額・収入減の長さ・支払月を確認してください");
  }
}

export function compareScenarioHouseholdCash(input: HouseholdCashInput,
  plans: [PlannedContributions, PlannedContributions]) {
  check(input, plans);
  return plans.map((plan, index) => {
    let cash = input.openingCashYen;
    let minCash = cash;
    let minCashMonth = 0;
    let contributedYen = 0;
    let firstShortageMonth: number | null = cash < 0 ? 0 : null;
    let firstReserveBreachMonth: number | null = cash < input.reserveFloorYen ? 0 : null;
    const rows: HouseholdCashRow[] = [];
    for (let month = 1; month <= input.months; month++) {
      const paused = month > plan.pauseStartMonth && month <= plan.pauseStartMonth + plan.pauseMonths;
      const monthly = month <= plan.changeAfterMonth || plan.changeAfterMonth === 0
        ? plan.monthlyBeforeYen : plan.monthlyAfterYen;
      const annualExtra = (month - 1) % 12 + 1 === plan.annualExtraMonth ? plan.annualExtraYen : 0;
      const contributionYen = paused ? 0 : monthly + annualExtra;
      const dropActive = input.incomeDropStartMonth > 0 && month >= input.incomeDropStartMonth &&
        month < input.incomeDropStartMonth + input.incomeDropMonths;
      const incomeYen = input.monthlyConfirmedIncomeYen - (dropActive ? input.incomeDropYen : 0);
      const billYen = input.bills.filter(bill => bill.month === month).reduce((sum, bill) => sum + bill.yen, 0);
      cash += incomeYen - input.monthlyLivingYen - input.monthlyHousingYen - contributionYen - billYen;
      contributedYen += contributionYen;
      if (cash < minCash) { minCash = cash; minCashMonth = month; }
      if (cash < 0 && firstShortageMonth === null) firstShortageMonth = month;
      if (cash < input.reserveFloorYen && firstReserveBreachMonth === null) firstReserveBreachMonth = month;
      rows.push({ month, incomeYen, contributionYen, billYen, cashYen: cash });
    }
    return { id: index === 0 ? "a" : "b", rows, minCashYen: minCash, minCashMonth,
      contributedYen, firstShortageMonth, firstReserveBreachMonth,
      additionalOpeningCashForReserveYen: Math.max(0, input.reserveFloorYen - minCash),
      endingCashYen: cash };
  });
}
