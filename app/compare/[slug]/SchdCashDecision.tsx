"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { calculatePaymentCalendar } from "@/lib/payment-calendar";

const toYen = (value: string) => {
  if (!/^\d+$/.test(value)) return NaN;
  return Number(value) * 10000;
};
const fmt = (yen: number) => `${(yen / 10000).toLocaleString("ja-JP")}万円`;

/** Timing worksheet only: never infers SCHD distributions or fund returns. */
export default function SchdCashDecision() {
  const [opening, setOpening] = useState("8");
  const [monthlyNeed, setMonthlyNeed] = useState("4");
  const [conditionalCash, setConditionalCash] = useState("12");
  const [cashMonth, setCashMonth] = useState("3");
  const calculation = useMemo(() => {
    try {
      const input = { months: 3, openingCashYen: toYen(opening), monthlyIncomeYen: 0,
        monthlyBillsYen: toYen(monthlyNeed), payments: [], confirmedIncome: [] };
      const baseline = calculatePaymentCalendar(input);
      const conditional = calculatePaymentCalendar({ ...input, confirmedIncome: [{ month: Number(cashMonth), yen: toYen(conditionalCash) }] });
      return { baseline, conditional, error: "" };
    } catch {
      return { baseline: null, conditional: null, error: "0〜1億円の整数金額と1〜3か月目を入力してください。" };
    }
  }, [opening, monthlyNeed, conditionalCash, cashMonth]);

  const input = (label: string, value: string, set: (v: string) => void, max: number) =>
    <label className="text-xs font-medium text-slate-700">{label}
      <input className="mt-1 block min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-[#263A53]" type="number" min="0" max={max} step="1" value={value} onChange={e => set(e.target.value)} />
    </label>;

  return <section aria-label="現金受取月の比較" className="space-y-4 rounded-2xl border border-[#B9DCEB] bg-[#F7FAFB] p-4 sm:p-6">
    <h2 className="text-base font-bold text-[#263A53]">分配の入金月に現金が足りるか</h2>
    <p className="text-sm leading-7 text-slate-700">SCHDは分配金を受け取るETF、比較対象の国内S&amp;P500投信はファンド内で再投資する商品です。毎月の支払を、手元の現金だけで賄う案と、仮定の一時入金が実現する案で比べます。これはSCHDの分配額・入金日・利回りを予測する計算ではありません。</p>
    <div className="grid gap-3 sm:grid-cols-2">
      {input("開始時点の支払用現金（万円）", opening, setOpening, 10000)}
      {input("毎月の支払（万円）", monthlyNeed, setMonthlyNeed, 10000)}
      {input("仮に受け取れる一時入金（万円）", conditionalCash, setConditionalCash, 10000)}
      <label className="text-xs font-medium text-slate-700">請求より前に入る月
        <select className="mt-1 block min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-[#263A53]" value={cashMonth} onChange={e => setCashMonth(e.target.value)}>
          <option value="1">1か月目</option><option value="2">2か月目</option><option value="3">3か月目</option>
        </select>
      </label>
    </div>
    {calculation.error ? <p role="alert" className="text-sm text-rose-800">{calculation.error}</p> : calculation.baseline && calculation.conditional && <div className="grid gap-3 sm:grid-cols-2" aria-live="polite">
      <div className="rounded-xl bg-white p-4"><p className="text-xs font-bold text-slate-600">追加入金を当てにしない案</p><p className="mt-1 text-lg font-bold text-[#263A53]">先に必要な現金 {fmt(calculation.baseline.additionalOpeningCashYen)}</p><p className="text-xs text-slate-600">{calculation.baseline.firstGapMonth ? `${calculation.baseline.firstGapMonth}か月目から不足` : "3か月の月末不足なし"}</p></div>
      <div className="rounded-xl bg-amber-50 p-4"><p className="text-xs font-bold text-amber-900">仮定の入金が請求前に実現した場合だけ</p><p className="mt-1 text-lg font-bold text-[#263A53]">先に必要な現金 {fmt(calculation.conditional.additionalOpeningCashYen)}</p><p className="text-xs text-slate-600">{calculation.conditional.firstGapMonth ? `${calculation.conditional.firstGapMonth}か月目から不足` : "3か月の月末不足なし"}</p></div>
    </div>}
    <p className="text-xs leading-6 text-slate-600">一時入金が未確定なら右の結果を支払原資としません。入金が同月の請求より後なら次月として計算してください。SCHDの実際の分配、税引後手取、為替交換、S&amp;P500投信の売却受渡日は本人の資料で確認し、どちらも保証された現金収入に置きません。</p>
    <Link href="/tools/payment-calendar" className="inline-flex min-h-11 items-center text-sm font-bold text-[#236B8E] underline underline-offset-2">複数の支払月も月別に検算する</Link>
  </section>;
}
