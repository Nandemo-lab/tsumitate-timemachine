"use client";

import { useMemo, useState } from "react";
import { calculateRankingCashDecision } from "@/lib/ranking-cash-decision";

const asYen = (text: string) => /^\d+$/.test(text) ? Number(text) : NaN;
const format = (amount: number) => `${amount.toLocaleString("ja-JP")}円`;

export default function RankingCashCalculator() {
  const [values, setValues] = useState({ cash: "300000", reserve: "300000", payment: "1000000", months: "12", surplus: "100000" });
  const result = useMemo(() => {
    try {
      return { value: calculateRankingCashDecision({ cashYen: asYen(values.cash), reserveYen: asYen(values.reserve),
        paymentYen: asYen(values.payment), monthsUntilPayment: asYen(values.months), monthlySurplusYen: asYen(values.surplus) }), error: "" };
    } catch (error) {
      return { value: null, error: error instanceof Error ? error.message : "入力値を確認してください" };
    }
  }, [values]);
  const fields: Array<{ key: keyof typeof values; label: string }> = [
    { key: "cash", label: "現在使える現金（円）" }, { key: "reserve", label: "残したい生活予備費（円）" },
    { key: "payment", label: "予定している支払額（円）" }, { key: "months", label: "支払までの月数" },
    { key: "surplus", label: "毎月の家計余剰（円）" },
  ];
  return <section className="space-y-4 rounded-xl border border-slate-300 bg-white p-5 text-sm leading-7" aria-labelledby="ranking-cash">
    <h2 id="ranking-cash" className="text-lg font-bold">商品を比べる前の現金期限</h2>
    <p>初期値は説明用です。本人の家計と支払予定に変更してください。月額余剰が毎月同額で続くという条件で、支払に先取りすべき額と、残る積立可能額を分けます。</p>
    <div className="grid gap-4 sm:grid-cols-2">{fields.map(({ key, label }) => <label key={key} className="font-medium">{label}
      <input className="mt-1 block min-h-11 w-full rounded border border-slate-300 bg-white px-3 text-base" type="number" inputMode="numeric" min="0" step="1" value={values[key]} onChange={event => setValues(current => ({ ...current, [key]: event.target.value }))} />
    </label>)}</div>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-3">{result.error}</p> : result.value && <div aria-live="polite" className="space-y-2 rounded-xl bg-sky-50 p-4">
      <p>予備費を残して支払に使える現金：<strong>{format(result.value.cashAvailableWithoutReserveYen)}</strong></p>
      <p>予備費を守った支払準備不足（予備費自体の不足を含む）：<strong>{format(result.value.paymentGapYen)}</strong></p>
      <p>支払まで毎月取り分ける額：<strong>{format(result.value.monthlyEarmarkYen)}</strong></p>
      <p>取り分け後の毎月の積立可能額：<strong>{format(result.value.monthlyInvestmentCapacityYen)}</strong></p>
      {result.value.monthlyUnfundedYen > 0 && <p>家計余剰だけでは毎月<strong>{format(result.value.monthlyUnfundedYen)}</strong>不足します。予定支出や期限を見直してください。</p>}
    </div>}
    <p className="text-xs text-slate-600">運用益、税金、価格変動、入金日の遅れは計算しません。積立可能額は家計条件に基づく上限であり、特定商品の購入をすすめる額ではありません。入力はブラウザ内だけで処理します。</p>
  </section>;
}
