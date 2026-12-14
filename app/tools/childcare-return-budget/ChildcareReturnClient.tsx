"use client";

import { useMemo, useState } from "react";
import { calculateChildcareReturnBudget } from "@/lib/childcare-return-budget";
import { DecisionFields, asMonth, asYen, displayYen, displayDelta, type DecisionField } from "../_phase-r/DecisionFields";

const initial = { months: "24", returnMonth: "7", cash: "180", floor: "100", other: "30", before: "10",
  fullIncome: "25", shortIncome: "18", fullCare: "7", shortCare: "5", fullCommute: "2", shortCommute: "1",
  bills: "35", invest: "4", upfront: "15" };
type Key = keyof typeof initial;
const fields: DecisionField<Key>[] = [
  { key: "months", label: "比較する期間", unit: "カ月", max: 120, step: "1" },
  { key: "returnMonth", label: "仕事に戻る月", unit: "カ月目", max: 120, step: "1" },
  { key: "cash", label: "現在の手元現金", unit: "万円", max: 20000 },
  { key: "floor", label: "守りたい生活予備費", unit: "万円", max: 20000 },
  { key: "other", label: "復帰する人以外の世帯手取り", unit: "万円/月", max: 20000 },
  { key: "before", label: "復帰前の本人の確実な手取り", unit: "万円/月", max: 20000 },
  { key: "fullIncome", label: "案A：復帰後の本人手取り", unit: "万円/月", max: 20000 },
  { key: "shortIncome", label: "案B：復帰後の本人手取り", unit: "万円/月", max: 20000 },
  { key: "fullCare", label: "案A：保育・送迎などの月額", unit: "万円/月", max: 20000 },
  { key: "shortCare", label: "案B：保育・送迎などの月額", unit: "万円/月", max: 20000 },
  { key: "fullCommute", label: "案A：通勤などの月額", unit: "万円/月", max: 20000 },
  { key: "shortCommute", label: "案B：通勤などの月額", unit: "万円/月", max: 20000 },
  { key: "bills", label: "保育・通勤を除く世帯の毎月支出", unit: "万円/月", max: 20000 },
  { key: "invest", label: "毎月の投資積立", unit: "万円/月", max: 20000 },
  { key: "upfront", label: "復帰月に一度だけ払う費用", unit: "万円", max: 20000 },
];

export default function ChildcareReturnClient() {
  const [values, setValues] = useState(initial);
  const change = (key: Key, value: string) => setValues(previous => ({ ...previous, [key]: value }));
  const result = useMemo(() => {
    try { return { value: calculateChildcareReturnBudget({ months: asMonth(values.months), returnMonth: asMonth(values.returnMonth),
      openingCashYen: asYen(values.cash), reserveFloorYen: asYen(values.floor), otherHouseholdIncomeYen: asYen(values.other),
      beforeReturnIncomeYen: asYen(values.before), fullWorkIncomeYen: asYen(values.fullIncome), shortWorkIncomeYen: asYen(values.shortIncome),
      fullCareCostYen: asYen(values.fullCare), shortCareCostYen: asYen(values.shortCare),
      fullCommuteCostYen: asYen(values.fullCommute), shortCommuteCostYen: asYen(values.shortCommute),
      monthlyOtherBillsYen: asYen(values.bills), monthlyContributionYen: asYen(values.invest), returnUpfrontYen: asYen(values.upfront) }), error: "" }; }
    catch (error) { return { value: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [values]);
  return <div className="space-y-5 text-sm leading-7 text-slate-700"><section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">働き方と保育費を二案で入力</h2><p className="mb-4">初期値は架空の例です。手取りは税・社会保険料を差し引いて使える額を入力し、自治体や施設の保育費は本人の見積りで置き換えてください。復帰前の給付は確定済みの額だけ含めます。</p><DecisionFields fields={fields} values={values} change={change} /></section>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.value && <section aria-live="polite" className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">復帰月からの世帯現金</h2><div className="grid gap-3 sm:grid-cols-2">{([result.value.full, result.value.short] as const).map((scenario, index) => <div key={index} className="rounded-lg bg-slate-100 p-4"><h3 className="font-semibold">案{index === 0 ? "A" : "B"}</h3><p>期間末の現金：<strong>{displayYen(scenario.endingCashYen)}</strong></p><p>期間中の最低現金：{displayYen(scenario.minimumCashYen)}</p><p>予備費を守るため開始時に追加で必要な現金：{displayYen(scenario.additionalOpeningCashToProtectFloorYen)}</p><p>予備費を下回る最初の月：{scenario.firstBelowFloorMonth === null ? "期間中なし" : `${scenario.firstBelowFloorMonth}カ月目`}</p></div>)}</div><p className="rounded-lg border border-sky-200 bg-sky-50 p-3">復帰後の本人の手取りから保育・通勤費を引いた月額差（案A−案B）：<strong>{displayDelta(result.value.monthlySpendableDifferenceYen, "Aが多い", "Bが多い")}</strong>。期間末の世帯現金差：<strong>{displayDelta(result.value.endingCashDifferenceYen, "Aが多い", "Bが多い")}</strong>。</p>
      <details><summary className="cursor-pointer font-medium">最初の12カ月の月別現金</summary><div className="overflow-x-auto"><table className="mt-3 w-full min-w-[420px] border-collapse text-right text-xs"><thead><tr><th className="border-b p-2 text-left">月</th><th className="border-b p-2">案A</th><th className="border-b p-2">案B</th></tr></thead><tbody>{result.value.full.rows.slice(0, 12).map((row, index) => <tr key={row.month}><th className="border-b p-2 text-left">{row.month}</th><td className="border-b p-2">{displayYen(row.cashYen)}</td><td className="border-b p-2">{displayYen(result.value!.short.rows[index].cashYen)}</td></tr>)}</tbody></table></div></details></section>}
  </div>;
}
