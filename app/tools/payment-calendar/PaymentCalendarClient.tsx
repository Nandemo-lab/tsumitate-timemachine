"use client";

import { useMemo, useState } from "react";
import { calculatePaymentCalendar, type DatedCash } from "@/lib/payment-calendar";

type Entry = { label: string; month: string; yen: string };
const yen = (n: number) => `${Math.abs(n).toLocaleString("ja-JP")}円`;
const integer = (value: string) => /^\d+$/.test(value) ? Number(value) : NaN;

function CashEntries({ title, entries, onChange }: { title: string; entries: Entry[]; onChange: (entries: Entry[]) => void }) {
  return <fieldset className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
    <legend className="px-1 font-semibold text-[#263A53]">{title}</legend>
    {entries.map((entry, index) => <div key={index} className="grid gap-2 border-b border-slate-100 pb-3 last:border-0 last:pb-0 sm:grid-cols-[1fr_6rem_9rem_auto] sm:items-end">
      <label className="text-xs">用途・入金名<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 px-3 text-base" value={entry.label} maxLength={30} onChange={event => onChange(entries.map((item, i) => i === index ? { ...item, label: event.target.value } : item))} /></label>
      <label className="text-xs">開始から何か月目<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 px-3 text-base" type="number" min="1" max="60" step="1" value={entry.month} onChange={event => onChange(entries.map((item, i) => i === index ? { ...item, month: event.target.value } : item))} /></label>
      <label className="text-xs">金額（円）<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 px-3 text-base" type="number" min="0" max="100000000" step="1" value={entry.yen} onChange={event => onChange(entries.map((item, i) => i === index ? { ...item, yen: event.target.value } : item))} /></label>
      <button type="button" className="min-h-11 rounded border border-slate-300 px-3 text-sm" onClick={() => onChange(entries.filter((_, i) => i !== index))} aria-label={`${entry.label || `${index + 1}件目`}を削除`}>削除</button>
    </div>)}
    {entries.length < 6 && <button type="button" className="min-h-11 rounded border border-slate-300 px-4 text-sm font-medium" onClick={() => onChange([...entries, { label: "", month: "1", yen: "0" }])}>一件追加</button>}
  </fieldset>;
}

export default function PaymentCalendarClient() {
  const [months, setMonths] = useState("12");
  const [opening, setOpening] = useState("600000");
  const [income, setIncome] = useState("20000");
  const [bills, setBills] = useState("30000");
  const [dropStart, setDropStart] = useState("4");
  const [dropEnd, setDropEnd] = useState("6");
  const [dropIncome, setDropIncome] = useState("10000");
  const [payments, setPayments] = useState<Entry[]>([
    { label: "教育費（例）", month: "3", yen: "400000" },
    { label: "住宅費（例）", month: "6", yen: "300000" },
  ]);
  const [confirmed, setConfirmed] = useState<Entry[]>([]);
  const [pending, setPending] = useState<Entry[]>([]);
  const result = useMemo(() => {
    try {
      const convert = (entries: Entry[]): DatedCash[] => entries.map(x => ({ month: integer(x.month), yen: integer(x.yen) }));
      const baseline = calculatePaymentCalendar({ months: integer(months), openingCashYen: integer(opening), monthlyIncomeYen: integer(income), monthlyBillsYen: integer(bills), payments: convert(payments), confirmedIncome: convert(confirmed) });
      const reduced = calculatePaymentCalendar({ months: integer(months), openingCashYen: integer(opening), monthlyIncomeYen: integer(income), monthlyBillsYen: integer(bills), payments: convert(payments), confirmedIncome: convert(confirmed), incomeReduction: { startMonth: integer(dropStart), endMonth: integer(dropEnd), reducedMonthlyIncomeYen: integer(dropIncome) } });
      const scenario = pending.length ? calculatePaymentCalendar({ months: integer(months), openingCashYen: integer(opening), monthlyIncomeYen: integer(income), monthlyBillsYen: integer(bills), payments: convert(payments), confirmedIncome: [...convert(confirmed), ...convert(pending)] }) : null;
      return { baseline, reduced, scenario, error: null };
    } catch (error) { return { baseline: null, reduced: null, scenario: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [months, opening, income, bills, payments, confirmed, pending, dropStart, dropEnd, dropIncome]);
  const field = (label: string, value: string, change: (v: string) => void, max: number) => <label className="text-xs font-medium text-slate-700">{label}<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 bg-white px-3 text-base text-[#263A53]" type="number" min="0" max={max} step="1" value={value} onChange={event => change(event.target.value)} /></label>;
  return <div className="space-y-7 text-sm leading-7 text-slate-700">
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">支払月に使える現金を入力</h2>
      <p className="mt-2">初期値はすべて架空例です。毎月の収入には、この目的に確保できる額だけを入れてください。月内で請求より前に使える入金だけを同じ月へ置きます。</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{field("確認する月数（1〜60）", months, setMonths, 60)}{field("開始時点の確保済み現金（円）", opening, setOpening, 100000000)}{field("毎月の確定入金（円）", income, setIncome, 100000000)}{field("毎月の支払（円）", bills, setBills, 100000000)}</div>
    </section>
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">収入が一時的に減る場合</h2><p>確定入金は両案で共通です。減少する月だけ毎月の入金を差し替え、支払予定と予備の現金を同条件で比較します。傷病・育休・失職などの給付を自動では加算しません。</p><div className="mt-4 grid gap-4 sm:grid-cols-3">{field("減少開始（何か月目）", dropStart, setDropStart, 60)}{field("減少終了（何か月目）", dropEnd, setDropEnd, 60)}{field("減少中の毎月の入金（円）", dropIncome, setDropIncome, 100000000)}</div></section>
    <CashEntries title="月ごとの一時支払" entries={payments} onChange={setPayments} />
    <CashEntries title="支払前に確実に使える一時入金" entries={confirmed} onChange={setConfirmed} />
    <CashEntries title="未確定の入金（別案だけに反映）" entries={pending} onChange={setPending} />
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.baseline && <section aria-live="polite" className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">現金の不足を月別に確認</h2>
      <div className="grid gap-3 sm:grid-cols-2"><div className="rounded-lg bg-slate-100 p-4"><p>確定済みの条件だけ</p><p className="text-xl font-semibold text-[#263A53]">追加で先に必要な現金 {yen(result.baseline.additionalOpeningCashYen)}</p><p>または初月から毎月 {yen(result.baseline.additionalMonthlyYen)}を追加</p><p>{result.baseline.firstGapMonth ? `${result.baseline.firstGapMonth}か月目から不足` : "期間中の月末不足なし"}</p></div>
        {result.reduced && <div className="rounded-lg bg-sky-50 p-4"><p>{dropStart}〜{dropEnd}か月目の月収が{yen(integer(dropIncome))}に減る案</p><p className="text-xl font-semibold text-[#263A53]">追加で先に必要な現金 {yen(result.reduced.additionalOpeningCashYen)}</p><p>または初月から毎月 {yen(result.reduced.additionalMonthlyYen)}を追加</p><p>{result.reduced.firstGapMonth ? `${result.reduced.firstGapMonth}か月目から不足` : "期間中の月末不足なし"}</p></div>}
        {result.scenario && <div className="rounded-lg bg-amber-50 p-4"><p>未確定入金が指定月に実現した場合だけ</p><p className="text-xl font-semibold text-[#263A53]">追加で先に必要な現金 {yen(result.scenario.additionalOpeningCashYen)}</p><p>または初月から毎月 {yen(result.scenario.additionalMonthlyYen)}を追加</p><p>{result.scenario.firstGapMonth ? `${result.scenario.firstGapMonth}か月目から不足` : "期間中の月末不足なし"}</p></div>}</div>
      <p>現金の上乗せ額と毎月の増額はそれぞれ独立した案です。毎月増額は初月から各月の請求前に使える場合の最低額で、期間末の不足だけでなく途中の請求も満たすように逆算します。両方を足す必要はありません。未確定入金の案を確定額として使わないでください。</p>
      <div className="max-h-96 overflow-auto rounded-lg border border-slate-200"><table className="w-full min-w-[540px] border-collapse text-right text-xs tabular-nums"><caption className="p-3 text-left">確定済みの条件だけで計算した月別の残高</caption><thead className="sticky top-0 bg-slate-100"><tr><th scope="col" className="p-2 text-left">月</th><th scope="col" className="p-2">入金</th><th scope="col" className="p-2">毎月の支払</th><th scope="col" className="p-2">一時支払</th><th scope="col" className="p-2">差引残高</th></tr></thead><tbody>{result.baseline.rows.map(row => <tr key={row.month} className="border-t border-slate-200"><th scope="row" className="p-2 text-left">{row.month}</th><td className="p-2">{yen(row.incomeYen)}</td><td className="p-2">{yen(row.billsYen)}</td><td className="p-2">{yen(row.paymentYen)}</td><td className={`p-2 ${row.gapYen ? "font-semibold text-rose-700" : ""}`}>{row.gapYen ? `${yen(row.gapYen)}不足` : yen(row.balanceYen)}</td></tr>)}</tbody></table></div>
      <p className="text-xs">残高がマイナスの行は実際に借りられる額ではなく、未解消の累積不足です。税・商品の売却手取・給付の審査結果・同じ月内の日付差は計算しません。個別の請求書と入金通知、実際の振込日を照合してください。入力はこの端末で計算し、共有URLへ付加しません。</p>
    </section>}
  </div>;
}
