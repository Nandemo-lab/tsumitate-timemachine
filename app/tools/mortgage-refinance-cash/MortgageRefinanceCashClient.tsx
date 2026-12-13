"use client";

import { useMemo, useState } from "react";
import { calculateMortgageRefinanceCash } from "@/lib/mortgage-refinance-cash";
import { DecisionFields, asMonth, asYen, displayYen, displayDelta, type DecisionField } from "../_phase-r/DecisionFields";

const initial = { months: "36", cash: "120", reserve: "100", income: "40", living: "20", contribution: "5",
  current: "12", proposed: "9", switchMonth: "3", fees: "30", feeMonth: "2" };
type Key = keyof typeof initial;
const fields: DecisionField<Key>[] = [
  { key: "months", label: "比較期間", unit: "か月", max: 120, step: "1" },
  { key: "cash", label: "開始時の手元現金", unit: "万円", max: 10000 },
  { key: "reserve", label: "残したい生活予備費", unit: "万円", max: 10000 },
  { key: "income", label: "毎月の確定した手取り", unit: "万円", max: 10000 },
  { key: "living", label: "毎月の生活費（返済と積立を除く）", unit: "万円", max: 10000 },
  { key: "contribution", label: "毎月の投資積立", unit: "万円", max: 10000 },
  { key: "current", label: "現行契約の月返済額", unit: "万円", max: 10000 },
  { key: "proposed", label: "借換案の月返済額", unit: "万円", max: 10000 },
  { key: "switchMonth", label: "借換後の支払が始まる月", unit: "か月目", max: 120, step: "1" },
  { key: "fees", label: "借換に必要な一時諸費用", unit: "万円", max: 10000 },
  { key: "feeMonth", label: "諸費用を払う月（今すぐは0）", unit: "か月目", max: 120, step: "1" },
];
const when = (month: number | null) => month === 0 ? "開始時点" : month === null ? "期間中なし" : `${month}か月目`;

export default function MortgageRefinanceCashClient() {
  const [values, setValues] = useState(initial);
  const change = (key: Key, value: string) => setValues(previous => ({ ...previous, [key]: value }));
  const result = useMemo(() => {
    try {
      return { value: calculateMortgageRefinanceCash({
        months: asMonth(values.months), openingCashYen: asYen(values.cash), reserveFloorYen: asYen(values.reserve),
        monthlyConfirmedIncomeYen: asYen(values.income), monthlyLivingExHousingYen: asYen(values.living),
        monthlyContributionYen: asYen(values.contribution), currentMonthlyPaymentYen: asYen(values.current),
        newMonthlyPaymentYen: asYen(values.proposed), switchMonth: asMonth(values.switchMonth),
        upfrontFeesYen: asYen(values.fees), upfrontFeesMonth: asMonth(values.feeMonth),
      }), error: "" };
    } catch (error) { return { value: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [values]);

  return <div className="space-y-5 text-sm leading-7 text-slate-700">
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">現行契約と実際の借換案を入力</h2><p className="mb-4">初期値は架空の例です。二つの月返済額は金融機関の返済予定表で確かめた額を入力してください。諸費用の支払は借換後の返済開始月と別に指定します。今すぐ支払う場合は0を入力すると、初月の手取りが入る前に手元現金から差し引きます。生活費に返済や諸費用を重ねて含めないでください。</p><DecisionFields fields={fields} values={values} change={change} /></section>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.value && <section aria-live="polite" className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <h2 className="text-lg font-semibold text-[#263A53]">諸費用を払う月と回収月を比較</h2>
      <div className="grid gap-3 sm:grid-cols-2">{([result.value.keep, result.value.refinance] as const).map((plan, index) => <div key={index} className="rounded-lg bg-slate-100 p-4"><h3 className="font-semibold">{index === 0 ? "現行契約を続ける" : "入力した条件で借り換える"}</h3><p>予備費を下回る最初の月：{when(plan.firstBelowReserveMonth)}</p><p>現金がマイナスになる最初の月：{when(plan.firstNegativeMonth)}</p><p>予備費を守るため開始時に追加する現金：{displayYen(plan.additionalOpeningCashForReserveYen)}</p><p>開始時と期間内の返済・諸費用合計：{displayYen(plan.totalLoanCashOutYen)}</p><p>期間末の現金：{displayYen(plan.endingCashYen)}</p></div>)}</div>
      <p className="rounded-lg border border-sky-200 bg-sky-50 p-3">入力した月返済額の差：<strong>{result.value.monthlyPaymentDifferenceYen === 0 ? "同額" : displayDelta(result.value.monthlyPaymentDifferenceYen, "現行契約が多い", "借換案が多い")}</strong>。借換案の返済と諸費用の合計差：<strong>{result.value.totalLoanCashOutDifferenceYen === 0 ? "同額" : displayDelta(result.value.totalLoanCashOutDifferenceYen, "多い", "少ない")}</strong>。諸費用を含めて借換案の累計現金が現行案以上になる最初の月：<strong>{when(result.value.breakEvenMonth)}</strong>。</p>
      <details><summary className="cursor-pointer font-medium">各月の返済額と現金を確認</summary><div className="overflow-x-auto"><table className="mt-3 w-full min-w-[590px] border-collapse text-right text-xs"><thead><tr><th className="border-b p-2 text-left">月</th><th className="border-b p-2">現行返済</th><th className="border-b p-2">借換案返済</th><th className="border-b p-2">借換諸費用</th><th className="border-b p-2">現行案現金</th><th className="border-b p-2">借換案現金</th></tr></thead><tbody>{result.value.refinance.initialFeesYen > 0 && <tr><th className="border-b p-2 text-left">開始時点</th><td className="border-b p-2">0円</td><td className="border-b p-2">0円</td><td className="border-b p-2">{displayYen(result.value.refinance.initialFeesYen)}</td><td className="border-b p-2">{displayYen(asYen(values.cash))}</td><td className="border-b p-2">{displayYen(asYen(values.cash) - result.value.refinance.initialFeesYen)}</td></tr>}{result.value.keep.rows.map((row, index) => <tr key={row.month}><th className="border-b p-2 text-left">{row.month}</th><td className="border-b p-2">{displayYen(row.monthlyPaymentYen)}</td><td className="border-b p-2">{displayYen(result.value!.refinance.rows[index].monthlyPaymentYen)}</td><td className="border-b p-2">{displayYen(result.value!.refinance.rows[index].upfrontFeesYen)}</td><td className="border-b p-2">{displayYen(row.endingCashYen)}</td><td className="border-b p-2">{displayYen(result.value!.refinance.rows[index].endingCashYen)}</td></tr>)}</tbody></table></div></details>
      <p className="text-xs">返済額を比較期間中一定と置く条件付きの現金比較です。開始時点の諸費用は初月の収入より前に支払うものとし、各月内の入出金順序は扱いません。変動金利の見直し、繰上返済条件、税制・控除、団信、借換審査や将来の節約額は予測しません。</p>
    </section>}
  </div>;
}
