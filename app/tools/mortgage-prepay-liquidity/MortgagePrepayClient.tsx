"use client";

import { useMemo, useState } from "react";
import { calculateMortgagePrepayLiquidity } from "@/lib/mortgage-prepay-liquidity";
import { DecisionFields, asMonth, asYen, asRate, displayYen, displayDelta, type DecisionField } from "../_phase-r/DecisionFields";

const initial = { balance: "3000", term: "300", rate: "1.50", prepay: "300", fee: "0", cash: "500",
  floor: "200", income: "45", bills: "28", invest: "5", horizon: "36" };
type Key = keyof typeof initial;
const fields: DecisionField<Key>[] = [
  { key: "balance", label: "現在の借入残高", unit: "万円", max: 20000 },
  { key: "term", label: "残りの返済期間", unit: "カ月", max: 600, step: "1" },
  { key: "rate", label: "比較に使う仮定年利", unit: "%", max: 15 },
  { key: "prepay", label: "今すぐ繰上返済する額", unit: "万円", max: 20000 },
  { key: "fee", label: "繰上返済の手数料", unit: "万円", max: 20000 },
  { key: "cash", label: "繰上返済前の手元現金", unit: "万円", max: 20000 },
  { key: "floor", label: "守りたい生活予備費", unit: "万円", max: 20000 },
  { key: "income", label: "毎月の確実な世帯手取り", unit: "万円", max: 20000 },
  { key: "bills", label: "ローン返済を除く毎月の支出", unit: "万円", max: 20000 },
  { key: "invest", label: "毎月の投資積立", unit: "万円", max: 20000 },
  { key: "horizon", label: "比較する期間", unit: "カ月", max: 120, step: "1" },
];

export default function MortgagePrepayClient() {
  const [values, setValues] = useState(initial);
  const change = (key: Key, value: string) => setValues(previous => ({ ...previous, [key]: value }));
  const result = useMemo(() => {
    try { return { value: calculateMortgagePrepayLiquidity({ balanceYen: asYen(values.balance), remainingMonths: asMonth(values.term),
      annualRateBps: asRate(values.rate), prepaymentYen: asYen(values.prepay), prepaymentFeeYen: asYen(values.fee),
      openingCashYen: asYen(values.cash), reserveFloorYen: asYen(values.floor), monthlyIncomeYen: asYen(values.income),
      monthlyOtherBillsYen: asYen(values.bills), monthlyContributionYen: asYen(values.invest), horizonMonths: asMonth(values.horizon) }), error: "" }; }
    catch (error) { return { value: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [values]);
  return <div className="space-y-5 text-sm leading-7 text-slate-700"><section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">繰上返済額と残しておく現金</h2><p className="mb-4">初期値は架空の例です。繰上返済と手数料は現在の現金から一度だけ差し引き、借入残高からは返済額だけ差し引きます。既存の返済予定表と自分の現金残高に置き換えてください。</p><DecisionFields fields={fields} values={values} change={change} /></section>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.value && <section aria-live="polite" className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">現金を残す案と繰上返済する案</h2><div className="grid gap-3 sm:grid-cols-2">{([result.value.keepCash, result.value.prepay] as const).map((scenario, index) => <div key={index} className="rounded-lg bg-slate-100 p-4"><h3 className="font-semibold">{index === 0 ? "現金を残す" : "今すぐ繰上返済する"}</h3><p>概算の毎月返済：<strong>{displayYen(scenario.paymentYen)}</strong></p><p>期間末の現金：{displayYen(scenario.endingCashYen)}</p><p>期間中の最低現金：{displayYen(scenario.minimumCashYen)}</p><p>予備費を守るため開始時に追加で必要な現金：{displayYen(scenario.additionalOpeningCashToProtectFloorYen)}</p><p>期間末の借入残高：{displayYen(scenario.endingBalanceYen)}</p></div>)}</div><p className="rounded-lg border border-sky-200 bg-sky-50 p-3">毎月返済の概算差：<strong>{displayDelta(result.value.paymentReductionYen, "減", "増")}</strong>。比較期間内の利息支払差：<strong>{displayDelta(result.value.interestSavedDuringHorizonYen, "減", "増")}</strong>。期間末の手元現金差（繰上返済案−現金維持案）：<strong>{displayDelta(result.value.cashDifferenceYen, "増", "減")}</strong>。利息の減少分を現金へ別途加算していません。</p><details><summary className="cursor-pointer font-medium">最初の12カ月の現金を比較</summary><div className="overflow-x-auto"><table className="mt-3 w-full min-w-[420px] border-collapse text-right text-xs"><thead><tr><th className="border-b p-2 text-left">月</th><th className="border-b p-2">現金維持</th><th className="border-b p-2">繰上返済</th></tr></thead><tbody>{result.value.keepCash.rows.slice(0, 12).map((row, index) => <tr key={row.month}><th className="border-b p-2 text-left">{row.month}</th><td className="border-b p-2">{displayYen(row.cashYen)}</td><td className="border-b p-2">{displayYen(result.value!.prepay.rows[index].cashYen)}</td></tr>)}</tbody></table></div></details></section>}
  </div>;
}
