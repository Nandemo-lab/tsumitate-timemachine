"use client";

import { useMemo, useState } from "react";
import { calculateEmergencyFundRebuild } from "@/lib/emergency-fund-rebuild";
import { DecisionFields, asMonth, asYen, displayYen, type DecisionField } from "../_phase-r/DecisionFields";

const initial = { cash: "150", shock: "80", target: "100", income: "35", bills: "25", planned: "6", reduced: "0", months: "18" };
type Key = keyof typeof initial;
const fields: DecisionField<Key>[] = [
  { key: "cash", label: "支出前の手元現金", unit: "万円", max: 20000 },
  { key: "shock", label: "一度だけ払う費用", unit: "万円", max: 20000 },
  { key: "target", label: "回復させたい生活予備費", unit: "万円", max: 20000 },
  { key: "income", label: "毎月の確実な手取り", unit: "万円", max: 20000 },
  { key: "bills", label: "毎月の生活費・固定費", unit: "万円", max: 20000 },
  { key: "planned", label: "現在の毎月の投資積立", unit: "万円", max: 20000 },
  { key: "reduced", label: "減額案の毎月の投資積立", unit: "万円", max: 20000 },
  { key: "months", label: "比較する期間", unit: "カ月", max: 120, step: "1" },
];

export default function EmergencyRebuildClient() {
  const [values, setValues] = useState(initial);
  const change = (key: Key, value: string) => setValues(previous => ({ ...previous, [key]: value }));
  const result = useMemo(() => {
    try { return { value: calculateEmergencyFundRebuild({ openingCashYen: asYen(values.cash), shockYen: asYen(values.shock),
      reserveTargetYen: asYen(values.target), monthlyIncomeYen: asYen(values.income), monthlyBillsYen: asYen(values.bills),
      plannedContributionYen: asYen(values.planned), reducedContributionYen: asYen(values.reduced), months: asMonth(values.months) }), error: "" }; }
    catch (error) { return { value: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [values]);
  return <div className="space-y-5 text-sm leading-7 text-slate-700"><section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">一度の支出と積立額の三案</h2><p className="mb-4">初期値は架空の例です。医療費や修繕費など一度だけ払う額を先に現金から引き、翌月からの現金を計算します。投資商品の評価額や将来収益を現金へ足しません。</p><DecisionFields fields={fields} values={values} change={change} /></section>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.value && <section aria-live="polite" className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">一度の支出直後の現金：{displayYen(result.value.afterShockCashYen)}</h2><div className="grid gap-3 sm:grid-cols-3">{([result.value.continuePlan, result.value.reducePlan, result.value.resumePlan] as const).map((scenario, index) => <div key={index} className="rounded-lg bg-slate-100 p-4"><h3 className="font-semibold">{["現在の積立を続ける", "全期間で積立を減らす", "予備費に応じて積立を戻す"][index]}</h3><p>予備費への最初の到達月：<strong>{scenario.recoveredMonth === null ? "期間中は未到達" : scenario.recoveredMonth === 0 ? "支出直後に到達" : `${scenario.recoveredMonth}カ月目`}</strong></p><p>期間末の手元現金：{displayYen(scenario.endingCashYen)}</p><p>期間中の最低現金：{displayYen(scenario.minimumCashYen)}</p><p>現金不足を避けるため開始時に追加で必要な額：{displayYen(scenario.additionalOpeningCashToAvoidNegativeYen)}</p><p>積立元本の合計（運用益なし）：{displayYen(scenario.contributedPrincipalYen)}</p>{index === 2 && <p>積立を減らした月：{scenario.reducedMonths}カ月</p>}</div>)}</div><p className="rounded-lg border border-sky-200 bg-sky-50 p-3">全期間で減額する案で期間末に残る現金が増える額：<strong>{displayYen(result.value.cashPreservedYen)}</strong>。同時に減る投資積立元本：<strong>{displayYen(result.value.contributedPrincipalDifferenceYen)}</strong>。予備費に応じて戻す案は前月末の現金が目標未満なら減額し、目標以上なら通常額に戻します。再び目標未満になれば翌月から減額します。月内の入出金順序は扱いません。</p>
      <details><summary className="cursor-pointer font-medium">最初の12カ月の現金と戻す案の積立額を確認</summary><div className="overflow-x-auto"><table className="mt-3 w-full min-w-[620px] border-collapse text-right text-xs"><thead><tr><th className="border-b p-2 text-left">月</th><th className="border-b p-2">継続案</th><th className="border-b p-2">全期間減額</th><th className="border-b p-2">予備費連動</th><th className="border-b p-2">連動案の積立</th></tr></thead><tbody>{result.value.continuePlan.rows.slice(0, 12).map((row, index) => <tr key={row.month}><th className="border-b p-2 text-left">{row.month}</th><td className="border-b p-2">{displayYen(row.cashYen)}</td><td className="border-b p-2">{displayYen(result.value!.reducePlan.rows[index].cashYen)}</td><td className="border-b p-2">{displayYen(result.value!.resumePlan.rows[index].cashYen)}</td><td className="border-b p-2">{displayYen(result.value!.resumePlan.rows[index].contributionYen)}</td></tr>)}</tbody></table></div></details></section>}
  </div>;
}
