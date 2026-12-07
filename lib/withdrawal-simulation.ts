/** Planning assumptions only. The calculator never loads return-series data. */
export type WithdrawalInputs = {
  initialYen: number;
  monthlyYen: number;
  years: number;
  annualReturnPercent: number;
  annualInflationPercent: number;
  /** One separate payment at the beginning of the first month of this year. 0 disables it. */
  expenseYear?: number;
  expenseYen?: number;
  /** Fixed nominal outside income applied to regular spending from the first month of this year. 0 disables it. */
  incomeStartYear?: number;
  /** Last year the fixed income is received. 0 means it continues through the selected horizon. */
  incomeEndYear?: number;
  monthlyIncomeYen?: number;
  /** First year with a new gross monthly spending amount (2..years). 0 disables the change. */
  spendingChangeYear?: number;
  /** New monthly spending in the purchasing power of month one, before the same inflation assumption. */
  monthlySpendingAfterYen?: number;
};

// Whole-yen shortages use this tolerance to discard only floating point noise.
const YEN_ROUNDING_TOLERANCE = 1e-7;

function validate({ initialYen, monthlyYen, years, annualReturnPercent, annualInflationPercent,
  expenseYear = 0, expenseYen = 0, incomeStartYear = 0, incomeEndYear = 0, monthlyIncomeYen = 0,
  spendingChangeYear = 0, monthlySpendingAfterYen = 0 }: WithdrawalInputs) {
  if (!Number.isSafeInteger(initialYen) || initialYen < 0 || initialYen > 1_000_000_000) throw new RangeError("開始時の資産は0〜10億円の整数で入力してください");
  if (!Number.isSafeInteger(monthlyYen) || monthlyYen < 0 || monthlyYen > 10_000_000) throw new RangeError("最初の月の取崩額は0〜1,000万円の整数で入力してください");
  if (!Number.isSafeInteger(years) || years < 1 || years > 50) throw new RangeError("期間は1〜50年の整数で入力してください");
  if (!Number.isFinite(annualReturnPercent) || annualReturnPercent < -20 || annualReturnPercent > 20) throw new RangeError("想定年率は-20〜20%で入力してください");
  if (!Number.isFinite(annualInflationPercent) || annualInflationPercent < -2 || annualInflationPercent > 10) throw new RangeError("物価上昇率は-2〜10%で入力してください");
  if (!Number.isSafeInteger(expenseYear) || expenseYear < 0 || expenseYear > years ||
      !Number.isSafeInteger(expenseYen) || expenseYen < 0 || expenseYen > 1_000_000_000 ||
      (expenseYear === 0) !== (expenseYen === 0)) {
    throw new RangeError("一時支出の年と金額をともに指定してください。支出年は期間内、金額は10億円以内です");
  }
  if (!Number.isSafeInteger(incomeStartYear) || incomeStartYear < 0 || incomeStartYear > years ||
      !Number.isSafeInteger(incomeEndYear) || incomeEndYear < 0 || incomeEndYear > years ||
      !Number.isSafeInteger(monthlyIncomeYen) || monthlyIncomeYen < 0 || monthlyIncomeYen > 10_000_000 ||
      (incomeStartYear === 0) !== (monthlyIncomeYen === 0) ||
      (incomeStartYear === 0 && incomeEndYear !== 0) ||
      (incomeEndYear !== 0 && incomeEndYear < incomeStartYear)) {
    throw new RangeError("定額収入の開始年・終了年・月額を確認してください。終了年0は期間末まで、指定する場合は開始年以降です");
  }
  if (!Number.isSafeInteger(spendingChangeYear) || spendingChangeYear < 0 || spendingChangeYear > years ||
      (spendingChangeYear !== 0 && spendingChangeYear < 2) ||
      !Number.isSafeInteger(monthlySpendingAfterYen) || monthlySpendingAfterYen < 0 || monthlySpendingAfterYen > 10_000_000 ||
      (spendingChangeYear === 0 && monthlySpendingAfterYen !== 0)) {
    throw new RangeError("支出変更年は2年目以降・期間内、新しい月額は0〜1,000万円の整数で入力してください。変更しない場合は両方0にしてください");
  }
}

function runWithdrawal(inputs: WithdrawalInputs, annualReturnForYear: (year: number) => number) {
  validate(inputs);
  const monthlyInflation = Math.pow(1 + inputs.annualInflationPercent / 100, 1 / 12);
  let balance = inputs.initialYen;
  let withdrawal = inputs.monthlyYen;
  let totalWithdrawn = 0;
  let regularUnfunded = 0;
  let expensePaid = 0;
  let incomeApplied = 0;
  let shortfallMonth: number | null = null;
  let firstRegularShortfallMonth: number | null = null;
  let firstExpenseShortfallMonth: number | null = null;
  const yearly: { year: number; balance: number; withdrawn: number; incomeAppliedYen: number;
    regularUnfundedYen: number; expenseUnfundedYen: number }[] = [];
  for (let month = 1; month <= inputs.years * 12; month++) {
    const monthlyGrowth = Math.pow(1 + annualReturnForYear(Math.ceil(month / 12)) / 100, 1 / 12);
    // The entered replacement is expressed in month-one yen, so apply the
    // elapsed inflation exactly once when the new spending phase begins.
    // Income still offsets gross spending separately below. Do not apply the
    // monthly change to a one-off expense or add it to the old spending.
    if ((inputs.spendingChangeYear ?? 0) > 0 &&
        month === ((inputs.spendingChangeYear ?? 0) - 1) * 12 + 1) {
      withdrawal = (inputs.monthlySpendingAfterYen ?? 0) * Math.pow(monthlyInflation, month - 1);
    }
    // Each month begins with a withdrawal; the remainder earns the assumed return.
    // Outside income covers only that month's regular spending. It is not
    // deposited into the investment balance and does not fund a one-off bill.
    // The entered income is a fixed future nominal amount; regular spending
    // continues to follow the separate inflation assumption.
    const incomeEndMonth = (inputs.incomeEndYear ?? 0) === 0 ? inputs.years * 12 : (inputs.incomeEndYear ?? 0) * 12;
    const income = (inputs.incomeStartYear ?? 0) > 0 &&
      month >= ((inputs.incomeStartYear ?? 0) - 1) * 12 + 1 && month <= incomeEndMonth
      ? inputs.monthlyIncomeYen ?? 0 : 0;
    const appliedIncome = Math.min(income, withdrawal);
    const neededFromAssets = Math.max(0, withdrawal - appliedIncome);
    const monthlyPaid = Math.min(balance, neededFromAssets);
    const regularShortfall = Math.max(0, neededFromAssets - monthlyPaid);
    regularUnfunded += regularShortfall;
    incomeApplied += appliedIncome;
    const expense = month === ((inputs.expenseYear ?? 0) - 1) * 12 + 1 ? inputs.expenseYen ?? 0 : 0;
    const availableForExpense = Math.max(0, balance - monthlyPaid);
    // The separate cash expense is entered in whole yen. An investment's
    // fractional-yen remainder cannot pay part of a requested whole yen;
    // retain it in the balance instead of silently consuming it.
    const paidExpense = Math.min(Math.floor(availableForExpense + YEN_ROUNDING_TOLERANCE), expense);
    const expenseShortfall = Math.max(0, expense - paidExpense);
    if (regularShortfall > YEN_ROUNDING_TOLERANCE && firstRegularShortfallMonth === null) {
      firstRegularShortfallMonth = month;
    }
    if (expenseShortfall > YEN_ROUNDING_TOLERANCE && firstExpenseShortfallMonth === null) {
      firstExpenseShortfallMonth = month;
    }
    if ((regularShortfall > YEN_ROUNDING_TOLERANCE || expenseShortfall > YEN_ROUNDING_TOLERANCE) && shortfallMonth === null) shortfallMonth = month;
    balance = Math.max(0, availableForExpense - paidExpense) * monthlyGrowth;
    totalWithdrawn += monthlyPaid + paidExpense;
    expensePaid += paidExpense;
    withdrawal *= monthlyInflation;
    if (month % 12 === 0) yearly.push({
      year: month / 12, balance: Math.floor(balance), withdrawn: Math.floor(totalWithdrawn + YEN_ROUNDING_TOLERANCE),
      incomeAppliedYen: Math.floor(incomeApplied + YEN_ROUNDING_TOLERANCE),
      // Cumulative amounts reconcile with the final summary even when a
      // fractional-yen shortage straddles two calendar years.
      regularUnfundedYen: Math.ceil(Math.max(0, regularUnfunded - YEN_ROUNDING_TOLERANCE)),
      expenseUnfundedYen: (inputs.expenseYear ?? 0) <= month / 12 ? (inputs.expenseYen ?? 0) - Math.floor(expensePaid + YEN_ROUNDING_TOLERANCE) : 0,
    });
  }
  const expensePaidYen = Math.floor(expensePaid + YEN_ROUNDING_TOLERANCE);
  return { endingBalance: Math.floor(balance),
    // Convert the end date's nominal balance into the purchasing power of the
    // starting date. Spending was inflated during the run; never subtract it
    // again here or mistake this for an additional cash withdrawal.
    endingBalanceTodayYen: Math.floor(balance / Math.pow(1 + inputs.annualInflationPercent / 100, inputs.years)),
    totalWithdrawn: Math.floor(totalWithdrawn + YEN_ROUNDING_TOLERANCE),
    // Keep the unmet regular spending separate from the one-off expense. Both
    // are requests, while totalWithdrawn counts only money actually paid.
    regularUnfundedYen: Math.ceil(Math.max(0, regularUnfunded - YEN_ROUNDING_TOLERANCE)),
    incomeAppliedYen: Math.floor(incomeApplied + YEN_ROUNDING_TOLERANCE),
    expensePaidYen, expenseUnfundedYen: (inputs.expenseYen ?? 0) - expensePaidYen,
    shortfallMonth, firstRegularShortfallMonth, firstExpenseShortfallMonth, yearly };
}

export function projectWithdrawal(inputs: WithdrawalInputs) {
  return runWithdrawal(inputs, () => inputs.annualReturnPercent);
}

/** Illustrative ordering of the same annual assumptions, never a historical series.
 * One chosen year uses the stress rate; all other years use the input rate.
 * The expense-adjusted rate and inflation assumptions must be entered by the user.
 */
export function compareWithdrawalShockTiming(inputs: WithdrawalInputs, shockAnnualPercent = -20) {
  validate(inputs);
  if (inputs.years < 2) throw new RangeError("比較には2年以上の期間を入力してください");
  if (!Number.isFinite(shockAnnualPercent) || shockAnnualPercent < -20 || shockAnnualPercent > 20) {
    throw new RangeError("下落年の想定年率は-20〜20%で入力してください");
  }
  return {
    early: runWithdrawal(inputs, year => year === 1 ? shockAnnualPercent : inputs.annualReturnPercent),
    late: runWithdrawal(inputs, year => year === inputs.years ? shockAnnualPercent : inputs.annualReturnPercent),
  };
}

/** Highest integer starting monthly withdrawal that avoids any shortfall. */
export function sustainableMonthlyWithdrawal(inputs: Omit<WithdrawalInputs, "monthlyYen">) {
  // An expense that cannot be paid even with no regular withdrawal has no feasible monthly ceiling.
  if (projectWithdrawal({ ...inputs, monthlyYen: 0 }).shortfallMonth !== null) return null;
  let low = 0;
  let high = 10_000_000;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (projectWithdrawal({ ...inputs, monthlyYen: mid }).shortfallMonth === null) low = mid;
    else high = mid - 1;
  }
  return low;
}

/** Least whole-yen starting balance that funds the selected monthly spending
 * and one-off expense throughout the horizon, under the supplied assumptions.
 * Null means even the supported 10億円 starting balance is insufficient.
 */
export function requiredStartingAssets(inputs: Omit<WithdrawalInputs, "initialYen">): number | null {
  const funded = (initialYen: number) => projectWithdrawal({ ...inputs, initialYen }).shortfallMonth === null;
  if (funded(0)) return 0;
  if (!funded(1_000_000_000)) return null;
  let low = 0, high = 1_000_000_000;
  while (low + 1 < high) {
    const mid = Math.floor((low + high) / 2);
    if (funded(mid)) high = mid;
    else low = mid;
  }
  return high;
}

/** Highest integer starting monthly amount that can be paid in both specified
 * one-year shock orders. This is a sensitivity bound, not a probability or a
 * recommended spending amount. Null means even the one-off expense is unfunded.
 */
export function sustainableMonthlyWithdrawalUnderShock(inputs: Omit<WithdrawalInputs, "monthlyYen">, shockAnnualPercent = -20) {
  const funded = (monthlyYen: number) => {
    const { early, late } = compareWithdrawalShockTiming({ ...inputs, monthlyYen }, shockAnnualPercent);
    return early.shortfallMonth === null && late.shortfallMonth === null;
  };
  if (!funded(0)) return null;
  let low = 0;
  let high = 10_000_000;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (funded(mid)) low = mid;
    else high = mid - 1;
  }
  return low;
}

/** Least whole-yen starting balance that pays the selected monthly and
 * one-off spending in both one-year shock orders. Null means the supported
 * 10億円 starting-balance limit cannot fund one or both orders.
 */
export function requiredStartingAssetsUnderShock(inputs: Omit<WithdrawalInputs, "initialYen">, shockAnnualPercent = -20): number | null {
  const funded = (initialYen: number) => {
    const { early, late } = compareWithdrawalShockTiming({ ...inputs, initialYen }, shockAnnualPercent);
    return early.shortfallMonth === null && late.shortfallMonth === null;
  };
  if (funded(0)) return 0;
  if (!funded(1_000_000_000)) return null;
  let low = 0, high = 1_000_000_000;
  while (low + 1 < high) {
    const mid = Math.floor((low + high) / 2);
    if (funded(mid)) high = mid;
    else low = mid;
  }
  return high;
}
