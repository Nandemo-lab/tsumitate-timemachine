"use client";

import { useMemo, useState } from "react";
import { calculateRankingCashDecision } from "@/lib/ranking-cash-decision";

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const integer = (s: string) => /^\d+$/.test(s) ? Number(s) : NaN;

export default function MonthlyBudgetClient({ amount }: { amount: number }) {
  const [values, setValues] = useState({ cash: "300000", reserve: "300000", payment: "600000", months: "12", surplus: "100000" });
  const decision = useMemo(() => {
    try {
      return { result: calculateRankingCashDecision({
        cashYen: integer(values.cash), reserveYen: integer(values.reserve),
        paymentYen: integer(values.payment), monthsUntilPayment: integer(values.months),
        monthlySurplusYen: integer(values.surplus),
      }), error: "" };
    } catch (error) {
      return { result: null, error: error instanceof Error ? error.message : "入力値を確認してください" };
    }
  }, [values]);
  const fields: Array<{ key: keyof typeof values; label: string }> = [
    { key: "cash", label: "現在の現金（円）" },
    { key: "reserve", label: "守りたい生活予備費（円）" },
    { key: "payment", label: "予定支払額（円）" },
    { key: "months", label: "支払までの月数" },
    { key: "surplus", label: "毎月の家計余剰（円）" },
  ];
  const capacity = decision.result?.monthlyInvestmentCapacityYen ?? 0;
  const deficit = decision.result ? Math.max(0, amount - capacity) : 0;

  return <section aria-labelledby="monthly-budget" className="rounded-2xl border border-slate-300 bg-white p-5 space-y-4">
    <h2 id="monthly-budget" className="text-lg font-bold">この月額を家計から出せるか確認</h2>
    <p className="text-sm leading-7">最初の数値は説明用です。本人の生活予備費、予定支払、家計余剰に書き換えてください。運用益や商品価格を使わず、先に必要な現金と毎月の積立余力を計算します。</p>
    <div className="grid gap-4 sm:grid-cols-2">{fields.map(({ key, label }) => <label key={key} className="text-sm font-medium">{label}
      <input aria-label={label} className="mt-1 block min-h-11 w-full min-w-0 rounded border border-slate-300 bg-white px-3 text-base" type="number" inputMode="numeric" min="0" step="1" value={values[key]} onChange={event => setValues(current => ({ ...current, [key]: event.target.value }))} />
    </label>)}</div>
    {decision.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-3 text-sm">{decision.error}</p> : decision.result && <div aria-live="polite" className="space-y-2 rounded-xl bg-sky-50 p-4 text-sm leading-7">
      <p>予備費を守った支払準備不足：<strong>{yen(decision.result.paymentGapYen)}</strong></p>
      <p>支払まで毎月取り分ける額：<strong>{yen(decision.result.monthlyEarmarkYen)}</strong></p>
      <p>取り分け後の毎月の積立余力：<strong>{yen(capacity)}</strong></p>
      {decision.result.monthlyUnfundedYen > 0 && <p>家計余剰から毎月の取り分けが<strong>{yen(decision.result.monthlyUnfundedYen)}</strong>不足します。支払額か期限を見直してください。</p>}
      {deficit > 0 ? <p>このページの月額には毎月<strong>{yen(deficit)}</strong>足りません。生活予備費や予定支払を投資額へ二重計上せず、月額を下げるか収支を見直してください。</p>
        : <p>このページの月額を取り分けた後の家計余剰：<strong>{yen(capacity - amount)}</strong>。ここから他の支出や積立も賄う必要があります。</p>}
    </div>}
    <p className="text-xs leading-6 text-slate-600">家計余剰が毎月同額という単純化です。費用、税金、運用損益、支払日のずれは計算しません。積立余力は商品の購入推奨額ではありません。入力はブラウザ内で処理します。</p>
  </section>;
}
