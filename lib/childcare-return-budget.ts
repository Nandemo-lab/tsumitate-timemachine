/** Two user-supplied net-income work patterns and their separate childcare costs. */
export type ChildcareReturnInput = {
  months: number; returnMonth: number; openingCashYen: number; reserveFloorYen: number;
  otherHouseholdIncomeYen: number; beforeReturnIncomeYen: number;
  fullWorkIncomeYen: number; shortWorkIncomeYen: number;
  fullCareCostYen: number; shortCareCostYen: number;
  fullCommuteCostYen: number; shortCommuteCostYen: number;
  monthlyOtherBillsYen: number; monthlyContributionYen: number; returnUpfrontYen: number;
};

export function calculateChildcareReturnBudget(input: ChildcareReturnInput) {
  const yen = (n: number) => Number.isSafeInteger(n) && n >= 0 && n <= 200_000_000;
  if (![input.openingCashYen, input.reserveFloorYen, input.otherHouseholdIncomeYen,
    input.beforeReturnIncomeYen, input.fullWorkIncomeYen, input.shortWorkIncomeYen,
    input.fullCareCostYen, input.shortCareCostYen, input.fullCommuteCostYen,
    input.shortCommuteCostYen, input.monthlyOtherBillsYen, input.monthlyContributionYen,
    input.returnUpfrontYen].every(yen) ||
    !Number.isSafeInteger(input.months) || input.months < 1 || input.months > 120 ||
    !Number.isSafeInteger(input.returnMonth) || input.returnMonth < 1 || input.returnMonth > input.months) {
    throw new RangeError("世帯の手取り、保育費、復帰月、期間を確認してください（期間1〜120カ月）。");
  }
  const project = (workIncomeYen: number, careCostYen: number, commuteCostYen: number) => {
    let cash = input.openingCashYen;
    let minimumCashYen = cash;
    let firstBelowFloorMonth: number | null = cash < input.reserveFloorYen ? 0 : null;
    const rows = [];
    for (let month = 1; month <= input.months; month++) {
      const returned = month >= input.returnMonth;
      const income = input.otherHouseholdIncomeYen + (returned ? workIncomeYen : input.beforeReturnIncomeYen);
      const expense = input.monthlyOtherBillsYen + input.monthlyContributionYen +
        (returned ? careCostYen + commuteCostYen : 0) + (month === input.returnMonth ? input.returnUpfrontYen : 0);
      cash += income - expense;
      minimumCashYen = Math.min(minimumCashYen, cash);
      if (firstBelowFloorMonth === null && cash < input.reserveFloorYen) firstBelowFloorMonth = month;
      rows.push({ month, incomeYen: income, expenseYen: expense, cashYen: cash });
    }
    return { endingCashYen: cash, minimumCashYen, firstBelowFloorMonth,
      additionalOpeningCashToProtectFloorYen: Math.max(0, input.reserveFloorYen - minimumCashYen), rows };
  };
  const full = project(input.fullWorkIncomeYen, input.fullCareCostYen, input.fullCommuteCostYen);
  const short = project(input.shortWorkIncomeYen, input.shortCareCostYen, input.shortCommuteCostYen);
  const monthlySpendableDifferenceYen = (input.fullWorkIncomeYen - input.fullCareCostYen - input.fullCommuteCostYen) -
    (input.shortWorkIncomeYen - input.shortCareCostYen - input.shortCommuteCostYen);
  return { full, short, monthlySpendableDifferenceYen,
    endingCashDifferenceYen: full.endingCashYen - short.endingCashYen };
}
