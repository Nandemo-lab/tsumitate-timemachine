"use client";

import { useMemo, useState } from "react";
import { calculateTuitionPaymentChoice } from "@/lib/tuition-payment-choice";
import { DecisionFields, asMonth, asYen, displayYen, displayDelta, type DecisionField } from "../_phase-r/DecisionFields";

const initial = {
  months: "12", cash: "120", reserve: "50", income: "40", living: "30", contribution: "5",
  deposit: "10", depositMonth: "1", refund: "0", refundMonth: "8",
  lump: "80", lumpMonth: "2", first: "30", firstMonth: "2", second: "30", secondMonth: "4",
  third: "25", thirdMonth: "7",
};
type Key = keyof typeof initial;
const fields: DecisionField<Key>[] = [
  { key: "months", label: "比較期間", unit: "か月", max: 36, step: "1" },
  { key: "cash", label: "開始時の手元現金", unit: "万円", max: 10000 },
  { key: "reserve", label: "残したい生活予備費", unit: "万円", max: 10000 },
  { key: "income", label: "毎月の確定した手取り", unit: "万円", max: 10000 },
  { key: "living", label: "毎月の生活費（教育費・積立を除く）", unit: "万円", max: 10000 },
  { key: "contribution", label: "毎月の投資積立", unit: "万円", max: 10000 },
  { key: "deposit", label: "両案共通の入学時預け金", unit: "万円", max: 10000 },
  { key: "depositMonth", label: "預け金を払う月", unit: "か月目", max: 36, step: "1" },
  { key: "refund", label: "返金額・時期が確定した預け金（未確定なら0）", unit: "万円", max: 10000 },
  { key: "refundMonth", label: "返金の月", unit: "か月目", max: 36, step: "1" },
  { key: "lump", label: "一括案の残り納付額", unit: "万円", max: 10000 },
  { key: "lumpMonth", label: "一括納付月", unit: "か月目", max: 36, step: "1" },
  { key: "first", label: "分割案1回目の残り納付額", unit: "万円", max: 10000 },
  { key: "firstMonth", label: "分割案1回目の月", unit: "か月目", max: 36, step: "1" },
  { key: "second", label: "分割案2回目の残り納付額", unit: "万円", max: 10000 },
  { key: "secondMonth", label: "分割案2回目の月", unit: "か月目", max: 36, step: "1" },
  { key: "third", label: "分割案3回目の残り納付額", unit: "万円", max: 10000 },
  { key: "thirdMonth", label: "分割案3回目の月", unit: "か月目", max: 36, step: "1" },
];
const when = (month: number | null) => month === 0 ? "開始時点" : month === null ? "期間中なし" : `${month}か月目`;

export default function TuitionPaymentChoiceClient() {
  const [values, setValues] = useState(initial);
  const change = (key: Key, value: string) => setValues(previous => ({ ...previous, [key]: value }));
  const result = useMemo(() => {
    try {
      return { value: calculateTuitionPaymentChoice({
        months: asMonth(values.months), openingCashYen: asYen(values.cash), reserveFloorYen: asYen(values.reserve),
        monthlyConfirmedIncomeYen: asYen(values.income), monthlyLivingExTuitionYen: asYen(values.living),
        monthlyContributionYen: asYen(values.contribution), depositYen: asYen(values.deposit),
        depositMonth: asMonth(values.depositMonth), confirmedRefundYen: asYen(values.refund),
        refundMonth: asMonth(values.refundMonth), lumpPaymentYen: asYen(values.lump),
        lumpMonth: asMonth(values.lumpMonth), installments: [
          { month: asMonth(values.firstMonth), yen: asYen(values.first) },
          { month: asMonth(values.secondMonth), yen: asYen(values.second) },
          { month: asMonth(values.thirdMonth), yen: asYen(values.third) },
        ],
      }), error: "" };
    } catch (error) { return { value: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [values]);

  return <div className="space-y-5 text-sm leading-7 text-slate-700">
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">学校が提示した二つの納付案を入力</h2><p className="mb-4">初期値は架空の例です。預け金は両案で一度だけ支払い、一括・分割の金額には預け金を含めないでください。預け金が授業料へ充当される場合も、学校の最終請求額から差し引いた残額を入力します。確定していない返金は0円です。</p><DecisionFields fields={fields} values={values} change={change} /></section>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.value && <section aria-live="polite" className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <h2 className="text-lg font-semibold text-[#263A53]">総支払額と期限月の現金を分けて比較</h2>
      <p className="rounded-lg border border-amber-200 bg-amber-50 p-3">月内の日付が分からないため、確定した毎月の手取りが先に入り、生活費・積立・預け金・納付を支払い、最後に返金を受け取る順で仮定します。予備費と現金不足は返金前の現金で判定し、月末の現金には返金を含めます。実際に返金が納付より先なら学校と金融機関の入出金日を照合してください。</p>
      <div className="grid gap-3 sm:grid-cols-2">{([result.value.lump, result.value.installments] as const).map((plan, index) => <div key={index} className="rounded-lg bg-slate-100 p-4"><h3 className="font-semibold">{index === 0 ? "一括納付" : "分割納付"}</h3><p>預け金を含む納付総額：<strong>{displayYen(plan.paidYen)}</strong></p><p>予備費を下回る最初の月：{when(plan.firstBelowReserveMonth)}</p><p>現金不足の最初の月：{when(plan.firstNegativeMonth)}</p><p>予備費を守るため開始時に追加する現金：{displayYen(plan.additionalOpeningCashForReserveYen)}</p><p>期間末の現金：{displayYen(plan.endingCashYen)}</p></div>)}</div>
      <p className="rounded-lg border border-sky-200 bg-sky-50 p-3">分割案の総支払額との差：<strong>{result.value.extraPaymentForInstallmentsYen === 0 ? "同額" : displayDelta(result.value.extraPaymentForInstallmentsYen, "多い", "少ない")}</strong>。分割案が月末現金を最も多く残す月の差：<strong>{displayYen(result.value.largestInstallmentCashAdvantageYen)}</strong>（{when(result.value.largestAdvantageMonth)}）。後日の返金で前月の未払いを解消した扱いにはしません。</p>
      <details><summary className="cursor-pointer font-medium">納付月と月別の現金を確認</summary><div className="overflow-x-auto"><table className="mt-3 w-full min-w-[900px] border-collapse text-right text-xs"><thead><tr><th className="border-b p-2 text-left">月</th><th className="border-b p-2">預け金</th><th className="border-b p-2">確定返金</th><th className="border-b p-2">一括納付額</th><th className="border-b p-2">分割納付額</th><th className="border-b p-2">返金前の一括案現金</th><th className="border-b p-2">返金前の分割案現金</th><th className="border-b p-2">一括案の月末現金</th><th className="border-b p-2">分割案の月末現金</th></tr></thead><tbody>{result.value.lump.rows.map((row, index) => <tr key={row.month}><th className="border-b p-2 text-left">{row.month}</th><td className="border-b p-2">{displayYen(row.depositYen)}</td><td className="border-b p-2">{displayYen(row.refundYen)}</td><td className="border-b p-2">{displayYen(row.tuitionYen)}</td><td className="border-b p-2">{displayYen(result.value!.installments.rows[index].tuitionYen)}</td><td className="border-b p-2">{displayYen(row.cashBeforeRefundYen)}</td><td className="border-b p-2">{displayYen(result.value!.installments.rows[index].cashBeforeRefundYen)}</td><td className="border-b p-2">{displayYen(row.endingCashYen)}</td><td className="border-b p-2">{displayYen(result.value!.installments.rows[index].endingCashYen)}</td></tr>)}</tbody></table></div></details>
      <p className="text-xs">月内の毎月の手取りが支払より後なら、実際の資金繰りはさらに厳しくなります。学校が分割案を提示していない場合、その案を利用できるとは判断しません。投資残高や将来の運用益は現金に足していません。</p>
    </section>}
  </div>;
}
