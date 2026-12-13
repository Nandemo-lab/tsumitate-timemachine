"use client";

import { useState } from "react";
import { calculateEducationCashflow } from "@/lib/education-cashflow";

type PaymentInput = { id: number; label: string; month: number; amountMan: number };
const formatYen = (value: number) => `${value.toLocaleString("ja-JP")}円`;

export default function EducationCashflowCalculator() {
  const [initialMan, setInitialMan] = useState(0);
  const [monthlyYen, setMonthlyYen] = useState(20_000);
  const [payments, setPayments] = useState<PaymentInput[]>([
    { id: 1, label: "支払い①", month: 36, amountMan: 30 },
    { id: 2, label: "支払い②", month: 72, amountMan: 60 },
    { id: 3, label: "支払い③", month: 144, amountMan: 150 },
  ]);
  const [nextId, setNextId] = useState(4);
  const update = (id: number, patch: Partial<PaymentInput>) =>
    setPayments((current) => current.map((payment) => payment.id === id ? { ...payment, ...patch } : payment));
  const valid = [initialMan, ...payments.flatMap((payment) => [payment.month, payment.amountMan])]
    .every((value) => Number.isSafeInteger(value) && value >= 0 && value <= 1_000_000) &&
    Number.isSafeInteger(monthlyYen) && monthlyYen >= 0 && monthlyYen <= 10_000_000 &&
    payments.every((payment) => payment.month >= 1 && payment.month <= 600);
  const result = valid && payments.length > 0 ? calculateEducationCashflow(
    initialMan * 10_000,
    monthlyYen,
    payments.map((payment) => ({ label: payment.label.trim() || "支払い", month: payment.month, amountYen: payment.amountMan * 10_000 })),
  ) : null;

  return (
    <section aria-labelledby="calculator-heading" className="rounded-2xl border border-[#D9E3E8] bg-white p-5 shadow-sm sm:p-7">
      <h2 id="calculator-heading" className="text-xl font-bold">支払い時期から月額を逆算</h2>
      <p className="mt-2 text-sm leading-7 text-slate-600">入力欄の金額は計算例です。実際の学校・家庭の支払い予定に書き換えてください。端末上で計算し、入力内容は送信しません。</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">現在確保している現金（万円）
          <input type="number" min="0" max="1000000" step="1" inputMode="numeric" value={Number.isFinite(initialMan) ? initialMan : ""} onChange={(e) => setInitialMan(e.currentTarget.valueAsNumber)} className="mt-2 block min-h-12 w-full rounded-lg border border-slate-300 px-3 text-base font-normal" />
        </label>
        <label className="text-sm font-semibold">毎月の現金積立額（円）
          <input type="number" min="0" max="10000000" step="1000" inputMode="numeric" value={Number.isFinite(monthlyYen) ? monthlyYen : ""} onChange={(e) => setMonthlyYen(e.currentTarget.valueAsNumber)} className="mt-2 block min-h-12 w-full rounded-lg border border-slate-300 px-3 text-base font-normal" />
        </label>
      </div>
      <div className="mt-7 space-y-4">
        <h3 className="font-bold">支払い予定（最大6件）</h3>
        {payments.map((payment) => (
          <fieldset key={payment.id} className="rounded-xl border border-slate-200 p-4">
            <legend className="px-1 text-sm font-bold">{payment.label || "支払い"}</legend>
            <div className="grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end">
              <label className="text-xs font-semibold text-slate-700">名称<input type="text" maxLength={24} value={payment.label} onChange={(e) => update(payment.id, { label: e.target.value })} className="mt-1 block min-h-11 w-full rounded-lg border border-slate-300 px-3 text-base font-normal" /></label>
              <label className="text-xs font-semibold text-slate-700">何か月後<input type="number" min="1" max="600" step="1" inputMode="numeric" value={Number.isFinite(payment.month) ? payment.month : ""} onChange={(e) => update(payment.id, { month: e.currentTarget.valueAsNumber })} className="mt-1 block min-h-11 w-full rounded-lg border border-slate-300 px-3 text-base font-normal" /></label>
              <label className="text-xs font-semibold text-slate-700">支払額（万円）<input type="number" min="0" max="1000000" step="1" inputMode="numeric" value={Number.isFinite(payment.amountMan) ? payment.amountMan : ""} onChange={(e) => update(payment.id, { amountMan: e.currentTarget.valueAsNumber })} className="mt-1 block min-h-11 w-full rounded-lg border border-slate-300 px-3 text-base font-normal" /></label>
              <button type="button" disabled={payments.length === 1} onClick={() => setPayments((current) => current.filter(({ id }) => id !== payment.id))} className="min-h-11 rounded-lg border border-slate-300 px-3 text-sm disabled:opacity-40">削除</button>
            </div>
          </fieldset>
        ))}
        <button type="button" disabled={payments.length >= 6} onClick={() => { setPayments((current) => [...current, { id: nextId, label: `支払い${nextId}`, month: 12, amountMan: 0 }]); setNextId((id) => id + 1); }} className="min-h-11 rounded-lg border border-[#236B8E] px-4 text-sm font-semibold text-[#236B8E] disabled:opacity-40">支払いを追加</button>
      </div>
      {!result ? <p role="alert" className="mt-6 text-sm text-rose-700">月数は1〜600の整数、金額は0以上の整数で入力してください。</p> : (
        <div aria-live="polite" className="mt-8 rounded-xl bg-[#F2F7F9] p-5">
          <h3 className="font-bold">計算結果</h3>
          <p className="mt-3 text-sm leading-7">すべての支払い時点で残高を0円以上にする現金積立額：<strong className="block text-2xl text-[#236B8E]">月 {formatYen(result.minimumMonthlyYen)}</strong></p>
          <button type="button" onClick={() => setMonthlyYen(result.minimumMonthlyYen)} className="mt-2 min-h-11 rounded-lg border border-[#236B8E] bg-white px-4 text-sm font-bold text-[#236B8E]">この月額を入力欄に反映</button>
          <p className="mt-2 text-sm leading-6 text-slate-700">現在の月額では {result.firstShortfall ? `${result.firstShortfall.month}か月後の「${result.firstShortfall.label}」で ${formatYen(-result.firstShortfall.balanceYen)} 不足` : "すべての支払い後に残高が0円以上"} です。</p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[370px] text-left text-sm"><caption className="mb-2 text-left text-xs text-slate-600">入力した月額で積み立てた場合の各支払い直後の残高</caption><thead><tr className="border-b border-slate-300"><th className="py-2">支払い</th><th className="py-2">時期</th><th className="py-2 text-right">支払額</th><th className="py-2 text-right">支払い後</th></tr></thead><tbody>{result.payments.map((payment, i) => <tr key={`${payment.month}-${i}`} className="border-b border-slate-200"><td className="py-2">{payment.label}</td><td>{payment.month}か月後</td><td className="text-right">{formatYen(payment.amountYen)}</td><td className={`text-right ${payment.balanceYen < 0 ? "font-bold text-rose-700" : ""}`}>{formatYen(payment.balanceYen)}</td></tr>)}</tbody></table>
          </div>
        </div>
      )}
      <p className="mt-5 text-xs leading-6 text-slate-600">計算条件：毎月の積立はその月の支払い前に行い、支払い後の現金残高を判定します。利息、物価変動、運用損益、税金、追加の収入・支出は含みません。必要月額と毎月の入力欄は1円単位です。現在の現金と支払い額は万円単位で入力します。</p>
    </section>
  );
}
