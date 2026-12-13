"use client";

import { useMemo, useState } from "react";
import { calculatePrepaymentMethods } from "@/lib/mortgage-prepay-methods";
import { DecisionFields, asMonth, asYen, asRate, displayYen, type DecisionField } from "../_phase-r/DecisionFields";

const initial = { balance: "3000", term: "300", rate: "1.50", prepay: "300", fee: "0", cash: "500",
  floor: "200", income: "45", bills: "28", invest: "5", horizon: "36" };
type Key = keyof typeof initial;
const fields: DecisionField<Key>[] = [
  { key: "balance", label: "現在の借入残高", unit: "万円", max: 20000 },
  { key: "term", label: "残りの返済期間", unit: "カ月", max: 600, step: "1" },
  { key: "rate", label: "比較に使う仮定年利", unit: "%", max: 15 },
  { key: "prepay", label: "今すぐ繰上返済する額", unit: "万円", max: 20000 },
  { key: "fee", label: "繰上返済の手数料", unit: "万円", max: 20000 },
  { key: "cash", label: "返済前の手元現金", unit: "万円", max: 20000 },
  { key: "floor", label: "守りたい生活予備費", unit: "万円", max: 20000 },
  { key: "income", label: "毎月の確実な手取り", unit: "万円", max: 20000 },
  { key: "bills", label: "ローン以外の毎月の支出", unit: "万円", max: 20000 },
  { key: "invest", label: "毎月の投資積立", unit: "万円", max: 20000 },
  { key: "horizon", label: "現金の比較期間（残りの返済期間以下）", unit: "カ月", max: 120, step: "1" },
];
const below = (month: number | null) => month === null ? "比較期間内に割り込まず" :
  month === 0 ? "繰上返済直後" : `${month}カ月目`;

export default function PrepayMethodsClient() {
  const [values, setValues] = useState(initial);
  const result = useMemo(() => {
    try {
      return { value: calculatePrepaymentMethods({
        balanceYen: asYen(values.balance), remainingMonths: asMonth(values.term),
        annualRateBps: asRate(values.rate), prepaymentYen: asYen(values.prepay),
        prepaymentFeeYen: asYen(values.fee), openingCashYen: asYen(values.cash),
        reserveFloorYen: asYen(values.floor), monthlyIncomeYen: asYen(values.income),
        monthlyOtherBillsYen: asYen(values.bills), monthlyContributionYen: asYen(values.invest),
        horizonMonths: asMonth(values.horizon),
      }), error: "" };
    } catch (error) {
      return { value: null, error: error instanceof Error ? error.message : "入力を確認してください" };
    }
  }, [values]);

  return <div className="space-y-5 text-sm leading-7 text-slate-700">
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <h2 className="text-lg font-semibold text-[#263A53]">同じ家計条件で三案を比べる</h2>
      <p className="mb-4">初期値は架空の例です。年利は比較用に一定と仮定し、両方の繰上返済方法で同じ額と手数料を最初の現金から一度だけ引きます。</p>
      <DecisionFields fields={fields} values={values} change={(key, value) => setValues(previous => ({ ...previous, [key]: value }))} />
    </section>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> :
      result.value && <section aria-live="polite" className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <h2 className="text-lg font-semibold text-[#263A53]">返済額軽減・期間短縮・現金維持</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {([
            { title: "現金を残す", value: result.value.keepCash, payment: result.value.keepCash.paymentYen },
            { title: "返済額軽減型", value: result.value.paymentReduction, payment: result.value.paymentReduction.paymentYen },
            { title: "期間短縮型", value: result.value.termShortening, payment: result.value.termShortening.originalPaymentYen },
          ] as const).map(item => <div key={item.title} className="min-w-0 rounded-lg bg-slate-100 p-4">
            <h3 className="font-semibold">{item.title}</h3>
            <p>繰上返済直後の現金：{displayYen(item.value.cashAfterPrepaymentYen)}</p>
            <p>完済までの毎月返済額の概算：{displayYen(item.payment)}</p>
            <p>計算上の完済月：{item.value.payoffMonth}カ月目</p>
            <p>完済月の最終支払：{displayYen(item.value.lastLoanPaymentYen)}</p>
            <p>比較期間末の現金：{displayYen(item.value.endingCashYen)}</p>
            <p>期間中の最低現金：{displayYen(item.value.minimumCashYen)}</p>
            <p>予備費を割る最初の月：{below(item.value.firstBelowFloorMonth)}</p>
            <p>期間末の借入残高：{displayYen(item.value.endingBalanceYen)}</p>
            
          </div>)}
        </div>
        <p>期間内の支払利息の減少分（現金維持案との差）：返済額軽減型 {displayYen(result.value.interestSavedDuringHorizonYen.paymentReduction)}、期間短縮型 {displayYen(result.value.interestSavedDuringHorizonYen.termShortening)}。利息の差額を現金へ重複して加算していません。</p>
        <details><summary className="cursor-pointer font-medium">最初の12カ月の現金を比較</summary>
          <div className="overflow-x-auto"><table className="mt-3 w-full min-w-[460px] border-collapse text-right text-xs">
            <thead><tr><th className="border-b p-2 text-left">月</th><th className="border-b p-2">現金維持</th><th className="border-b p-2">返済額軽減</th><th className="border-b p-2">期間短縮</th></tr></thead>
            <tbody>{result.value.keepCash.rows.slice(0, 12).map((row, index) =>
              <tr key={row.month}><th className="border-b p-2 text-left">{row.month}</th><td className="border-b p-2">{displayYen(row.cashYen)}</td><td className="border-b p-2">{displayYen(result.value!.paymentReduction.rows[index].cashYen)}</td><td className="border-b p-2">{displayYen(result.value!.termShortening.rows[index].cashYen)}</td></tr>)}</tbody>
          </table></div>
        </details>
      </section>}
  </div>;
}
