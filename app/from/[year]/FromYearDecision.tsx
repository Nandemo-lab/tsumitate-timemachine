"use client";
import { useMemo, useState } from "react";
import { calculateFromYearDecision } from "./decision";
const yen = (s: string) => /^\d+$/.test(s) ? Number(s) : NaN;
const optionalYen = (s: string) => s.trim() === "" ? null : yen(s);
const format = (v: number) => `${v.toLocaleString("ja-JP")}円`;

export default function FromYearDecision({ startYear }: { startYear: number }) {
  const [v, setV] = useState({ startMonth: "1", endYear: "2026", endMonth: "12", monthly: "30000", paused: "0", principal: "", balance: "", cash: "", payment: "", reserve: "", sale: "" });
  const fields: { key: keyof typeof v; label: string; hint?: string }[] = [
    { key: "startMonth", label: "開始月（1〜12）" }, { key: "endYear", label: "記録の終了年" }, { key: "endMonth", label: "記録の終了月（1〜12）" },
    { key: "monthly", label: "一定額で比べる月額（円）" }, { key: "paused", label: "積立を休止した月数" },
    { key: "principal", label: "実際の拠出元本（円）", hint: "未確認なら空欄" }, { key: "balance", label: "実際の口座残高（円）", hint: "元本と一緒に入力" },
    { key: "cash", label: "支払前に使える現金（円）" }, { key: "payment", label: "予定支払額（円）" },
    { key: "reserve", label: "残したい予備費（円）" }, { key: "sale", label: "売却後の手取り入金（円）" },
  ];
  const calculated = useMemo(() => {
    try { return { value: calculateFromYearDecision({ startYear, startMonth: yen(v.startMonth), endYear: yen(v.endYear), endMonth: yen(v.endMonth),
      monthlyYen: yen(v.monthly), pausedMonths: yen(v.paused), actualPrincipalYen: optionalYen(v.principal), actualBalanceYen: optionalYen(v.balance),
      cashYen: yen(v.cash || "0"), paymentYen: yen(v.payment || "0"), reserveYen: yen(v.reserve || "0"), netSaleProceedsYen: yen(v.sale || "0") }), error: "" }; }
    catch (error) { return { value: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [startYear, v]);
  return <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-7 sm:p-6">
    <h2 className="text-lg font-semibold">{startYear}年開始の本人記録を入力</h2>
    <p>月額3万円と2026年12月は説明用の仮置きです。口座の実際の買付月・拠出額・残高へ変更してください。空欄の実績を0円とは扱いません。</p>
    <div className="grid gap-4 sm:grid-cols-2">{fields.map(({ key, label, hint }) => <label key={key} className="font-medium">{label}
      <input className="mt-1 block min-h-11 w-full rounded border border-slate-300 bg-white px-3 text-base" type="number" inputMode="numeric" min="0" step="1" value={v[key]} onChange={(e) => setV((old) => ({ ...old, [key]: e.target.value }))} />
      {hint && <span className="block text-xs font-normal text-slate-600">{hint}</span>}
    </label>)}</div>
    {calculated.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-3 text-rose-800">{calculated.error}</p> : calculated.value && <div aria-live="polite" className="space-y-3 rounded-xl bg-sky-50 p-4">
      <h3 className="font-semibold">本人の記録と現金期限</h3>
      <p>対象期間 {calculated.value.months}カ月、休止後 {calculated.value.paidMonths}回。一律月額の概算元本：{format(calculated.value.scheduledPrincipalYen)}。実際の積立額の代用にはしません。</p>
      <p>口座の実際の評価損益：<strong>{calculated.value.actualDifferenceYen === null ? "元本と残高の入力待ち" : format(calculated.value.actualDifferenceYen)}</strong></p>
      <p>売却入金前に予備費を守るため不足する額：<strong>{format(calculated.value.requiredBeforeSaleYen)}</strong></p>
      <p>売却手取り入金後の不足：<strong>{format(calculated.value.requiredAfterSaleYen)}</strong>。支払日までの不足を売却後の入金で埋めたものとして扱わないでください。</p>
    </div>}
  </section>;
}
