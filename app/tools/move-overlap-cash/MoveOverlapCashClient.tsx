"use client";

import { useMemo, useState } from "react";
import { calculateMoveOverlapCash } from "@/lib/move-overlap-cash";
import { DecisionFields, asMonth, asYen, displayYen, type DecisionField } from "../_phase-r/DecisionFields";

const initial = {
  months: "6", cash: "100", reserve: "50", income: "40", living: "20", contribution: "10",
  rent: "12", rentLast: "3", housing: "15", housingFirst: "2", move: "3",
  moveCost: "20", upfront: "30", upfrontMonth: "2", refund: "12", refundMonth: "4", pauseFrom: "2", pauseThrough: "3",
};
type Key = keyof typeof initial;
const fields: DecisionField<Key>[] = [
  { key: "months", label: "比較する期間", unit: "か月", max: 36, step: "1" },
  { key: "cash", label: "開始時の手元現金", unit: "万円", max: 10000 },
  { key: "reserve", label: "守りたい生活予備費", unit: "万円", max: 10000 },
  { key: "income", label: "毎月の確定した手取り", unit: "万円", max: 10000 },
  { key: "living", label: "毎月の生活費（住居費を除く）", unit: "万円", max: 10000 },
  { key: "contribution", label: "通常の毎月積立", unit: "万円", max: 10000 },
  { key: "rent", label: "旧居の毎月家賃", unit: "万円", max: 10000 },
  { key: "rentLast", label: "旧居家賃を最後に払う月（0なら支払なし）", unit: "か月目", max: 36, step: "1" },
  { key: "housing", label: "新居の毎月返済・住居費", unit: "万円", max: 10000 },
  { key: "housingFirst", label: "新居の毎月住居費が始まる月", unit: "か月目", max: 36, step: "1" },
  { key: "move", label: "引越し費用を払う月", unit: "か月目", max: 36, step: "1" },
  { key: "moveCost", label: "引越し費用（家賃・返済を除く）", unit: "万円", max: 10000 },
  { key: "upfront", label: "新居の一時諸費用（頭金等を含む場合はここだけ）", unit: "万円", max: 10000 },
  { key: "upfrontMonth", label: "新居の一時諸費用を払う月", unit: "か月目", max: 36, step: "1" },
  { key: "refund", label: "金額と時期が確定した敷金返金（未確定なら0）", unit: "万円", max: 10000 },
  { key: "refundMonth", label: "確定した敷金返金の月", unit: "か月目", max: 36, step: "1" },
  { key: "pauseFrom", label: "積立を休止する開始月", unit: "か月目", max: 36, step: "1" },
  { key: "pauseThrough", label: "積立を休止する最終月", unit: "か月目", max: 36, step: "1" },
];
const timing = (month: number | null) => month === 0 ? "開始時点" : month === null ? "期間中なし" : `${month}か月目`;

export default function MoveOverlapCashClient() {
  const [values, setValues] = useState(initial);
  const change = (key: Key, value: string) => setValues(previous => ({ ...previous, [key]: value }));
  const result = useMemo(() => {
    try {
      return { value: calculateMoveOverlapCash({
        months: asMonth(values.months), openingCashYen: asYen(values.cash), reserveFloorYen: asYen(values.reserve),
        monthlyConfirmedIncomeYen: asYen(values.income), monthlyLivingExHousingYen: asYen(values.living),
        monthlyContributionYen: asYen(values.contribution), oldRentYen: asYen(values.rent),
        oldRentLastMonth: asMonth(values.rentLast), newHousingYen: asYen(values.housing),
        newHousingFirstMonth: asMonth(values.housingFirst), moveMonth: asMonth(values.move),
        movingCostYen: asYen(values.moveCost), upfrontCostYen: asYen(values.upfront),
        upfrontCostMonth: asMonth(values.upfrontMonth),
        confirmedDepositRefundYen: asYen(values.refund), depositRefundMonth: asMonth(values.refundMonth),
        pauseContributionFromMonth: asMonth(values.pauseFrom),
        pauseContributionThroughMonth: asMonth(values.pauseThrough),
      }), error: "" };
    } catch (error) {
      return { value: null, error: error instanceof Error ? error.message : "入力を確認してください" };
    }
  }, [values]);

  return <div className="space-y-5 text-sm leading-7 text-slate-700">
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <h2 className="text-lg font-semibold text-[#263A53]">旧居と新居の支払月を入力</h2>
      <p className="mb-4">初期値は架空の例です。旧居の家賃は「最後に払う月」まで、新居の毎月住居費は「始まる月」から計上します。引越し費用と新居の諸費用はそれぞれ指定月に一度だけ計上します。家賃や頭金を生活費へ重ねて入れないでください。</p>
      <DecisionFields fields={fields} values={values} change={change} />
    </section>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.value &&
      <section aria-live="polite" className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <h2 className="text-lg font-semibold text-[#263A53]">二重住居費の期間と手元現金</h2>
        <p>旧居家賃と新居住居費を同時に払う月：<strong>{result.value.overlapMonths}か月</strong>。その期間の旧居家賃：<strong>{displayYen(result.value.extraOldRentDuringOverlapYen)}</strong>（新居住居費とは別の支払額）。</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {([result.value.continuePlan, result.value.pausePlan] as const).map((plan, index) => <div key={index} className="rounded-lg bg-slate-100 p-4">
            <h3 className="font-semibold">{index === 0 ? "積立を続ける" : "指定した月だけ積立を休止"}</h3>
            <p>予備費を下回る最初の月：{timing(plan.firstBelowReserveMonth)}</p>
            <p>現金がマイナスになる最初の月：{timing(plan.firstNegativeMonth)}</p>
            <p>予備費を守るため開始時に追加する現金：<strong>{displayYen(plan.additionalOpeningCashForReserveYen)}</strong></p>
            <p>期間末の手元現金：{displayYen(plan.endingCashYen)}</p>
            <p>期間中に現金から差し引く積立元本：{displayYen(plan.contributedPrincipalYen)}</p>
          </div>)}
        </div>
        <p className="rounded-lg border border-sky-200 bg-sky-50 p-3">休止案で期間末に残る現金の差は<strong>{displayYen(result.value.preservedCashAtEndYen)}</strong>です。同じ額だけ積立元本が減り、投資残高や運用益は計算に含みません。敷金返金は確定した月と金額を入力した場合だけ計上します。</p>
        <details><summary className="cursor-pointer font-medium">毎月の住居費・移動費・現金を確認</summary>
          <div className="overflow-x-auto"><table className="mt-3 w-full min-w-[760px] border-collapse text-right text-xs">
            <thead><tr><th className="border-b p-2 text-left">月</th><th className="border-b p-2">旧居家賃</th><th className="border-b p-2">新居住居費</th><th className="border-b p-2">引越・諸費用</th><th className="border-b p-2">確定返金</th><th className="border-b p-2">継続案現金</th><th className="border-b p-2">休止案現金</th></tr></thead>
            <tbody>{result.value.continuePlan.rows.map((row, index) => <tr key={row.month}><th className="border-b p-2 text-left">{row.month}</th><td className="border-b p-2">{displayYen(row.oldRentYen)}</td><td className="border-b p-2">{displayYen(row.newHousingYen)}</td><td className="border-b p-2">{displayYen(row.movingCostYen + row.upfrontCostYen)}</td><td className="border-b p-2">{displayYen(row.depositRefundYen)}</td><td className="border-b p-2">{displayYen(row.endingCashYen)}</td><td className="border-b p-2">{displayYen(result.value!.pausePlan.rows[index].endingCashYen)}</td></tr>)}</tbody>
          </table></div>
        </details>
        <p className="text-xs">月末で入出金を合算します。月内で支払が入金より先なら一時的な不足も確認してください。返金予定が未確定なら0円にして、実際の請求・返済開始日を契約書で照合してください。</p>
      </section>}
  </div>;
}
