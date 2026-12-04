import { projectGoal, type GoalInputs } from "./goal-fee-simulation";

// The month-by-month target test and the whole-yen shortfall use the same
// threshold, so floating-point noise cannot produce "0円不足 / 未到達".
const YEN_ROUNDING_TOLERANCE = 1e-7;

export type PlannedContributions = {
  monthlyBeforeYen: number;
  monthlyAfterYen: number;
  changeAfterMonth: number;
  pauseStartMonth: number;
  pauseMonths: number;
  annualExtraYen: number;
  annualExtraMonth: number;
  /** Optional, one-off spending at the start of the selected month (after deposits). */
  spendingMonth?: number;
  spendingYen?: number;
};

const safeYen = (value: number, label: string) => {
  if (!Number.isSafeInteger(value) || value < 0 || value > 10_000_000) throw new RangeError(`${label}は0〜1,000万円の整数にしてください`);
};

/** A shared timeline compares plans under identical return, fee and inflation assumptions.
 * Each month: deposit at the beginning, then apply the monthly compounded net rate.
 * Pausing stops both monthly and annual additions; existing assets keep accruing.
 */
export function compareContributionPlans(inputs: GoalInputs, plans: PlannedContributions[], initialYen = 0) {
  const validated = projectGoal(inputs);
  if (!Number.isSafeInteger(initialYen) || initialYen < 0 || initialYen > 1_000_000_000) throw new RangeError("現在の運用資産は0〜10億円の整数にしてください");
  if (!Array.isArray(plans) || plans.length < 2 || plans.length > 3) throw new RangeError("比較する計画は2〜3件にしてください");
  const months = validated.months;
  const multiplier = Math.pow((1 + inputs.grossAnnualPercent / 100) * (1 - inputs.annualFeeLowPercent / 100), 1 / 12);
  return plans.map((plan) => {
    safeYen(plan.monthlyBeforeYen, "変更前月額");
    safeYen(plan.monthlyAfterYen, "変更後月額");
    safeYen(plan.annualExtraYen, "年一回の追加額");
    safeYen(plan.spendingYen ?? 0, "一時支出");
    if (!Number.isSafeInteger(plan.spendingMonth ?? 0) || (plan.spendingMonth ?? 0) < 0 || (plan.spendingMonth ?? 0) > months || ((plan.spendingMonth ?? 0) === 0) !== ((plan.spendingYen ?? 0) === 0)) throw new RangeError("一時支出の月と金額をともに指定してください");
    for (const [value, label] of [[plan.changeAfterMonth, "月額変更時期"], [plan.pauseStartMonth, "停止開始時期"], [plan.pauseMonths, "停止月数"]] as const) {
      if (!Number.isSafeInteger(value) || value < 0 || value > months) throw new RangeError(`${label}は積立期間内の整数月にしてください`);
    }
    if (plan.pauseStartMonth + plan.pauseMonths > months) throw new RangeError("停止終了月が積立期間を超えています");
    if (plan.changeAfterMonth === months && plan.monthlyAfterYen !== plan.monthlyBeforeYen) {
      throw new RangeError("変更後の月額を反映するには、積立終了より前の月を指定してください");
    }
    if (!Number.isSafeInteger(plan.annualExtraMonth) || plan.annualExtraMonth < 1 || plan.annualExtraMonth > 12) {
      throw new RangeError("年一回の追加月は1〜12にしてください");
    }
    let balance = initialYen, contributedYen = 0, spentYen = 0, reachedMonth: number | null = null;
    let atOrAboveTargetMonths = 0, lastBelowTargetMonth = 0;
    const checkpoints: { month: number; nominalYen: number; contributedYen: number }[] = [];
    for (let month = 1; month <= months; month++) {
      const paused = month > plan.pauseStartMonth && month <= plan.pauseStartMonth + plan.pauseMonths;
      const monthly = month <= plan.changeAfterMonth || plan.changeAfterMonth === 0 ? plan.monthlyBeforeYen : plan.monthlyAfterYen;
      const extra = (month - 1) % 12 + 1 === plan.annualExtraMonth ? plan.annualExtraYen : 0;
      const deposit = paused ? 0 : monthly + extra;
      contributedYen += deposit;
      const spending = month === plan.spendingMonth ? (plan.spendingYen ?? 0) : 0;
      // An expense may exceed the account balance. The remaining amount must be
      // funded elsewhere; never turn it into a negative invested balance.
      // The input expense is a whole-yen cash payment. Keep fractional
      // investment value in the account rather than reporting partial yen
      // as paid cash when the requested expense exceeds the balance.
      const paid = Math.min(Math.floor(balance) + deposit, spending);
      spentYen += paid;
      balance = (balance + deposit - paid) * multiplier;
      const targetAtMonth = inputs.targetToday * Math.pow(1 + inputs.inflationAnnualPercent / 100, month / 12);
      if (balance + YEN_ROUNDING_TOLERANCE >= targetAtMonth) {
        atOrAboveTargetMonths++;
        if (reachedMonth === null) reachedMonth = month;
      } else lastBelowTargetMonth = month;
      if (month % 12 === 0) checkpoints.push({ month, nominalYen: Math.round(balance), contributedYen });
    }
    const nominalYen = Math.round(balance);
    const exactTarget = inputs.targetToday * Math.pow(1 + inputs.inflationAnnualPercent / 100, inputs.years);
    // Rounding both displayed amounts can erase a real shortage smaller than
    // one yen, contradicting the exact monthly target-reached calculation.
    const shortfallYen = Math.max(0, Math.ceil(exactTarget - balance - YEN_ROUNDING_TOLERANCE));
    return {
      nominalYen,
      // The displayed valuation is rounded to the nearest yen. A withdrawal
      // planner accepts whole-yen starting cash, so a rounded-up fraction must
      // not become an extra spendable yen in the handoff.
      withdrawalStartYen: Math.floor(balance + 1e-7),
      initialYen, contributedYen, spentYen, unfundedSpendingYen: (plan.spendingYen ?? 0) - spentYen,
      metAtStart: initialYen >= inputs.targetToday, reachedMonth,
      // A first crossing may be reversed by an expense or by the target's
      // inflation adjustment. This is the first month of the final unbroken
      // stretch above the month-specific target, or null when the plan ends below it.
      heldFromMonth: lastBelowTargetMonth === months ? null : lastBelowTargetMonth + 1,
      atOrAboveTargetMonths,
      realYen: Math.round(balance / Math.pow(1 + inputs.inflationAnnualPercent / 100, inputs.years)),
      shortfallYen,
      subYenShortfall: shortfallYen === 1 && nominalYen === validated.nominalTarget && balance < exactTarget,
      checkpoints,
    };
  });
}
