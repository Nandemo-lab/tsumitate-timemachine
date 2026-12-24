"use client";

import { useMemo, useState } from "react";
import { calculateGoalCashAllocation, type CashDeadline } from "@/lib/goal-cash-allocation";

type Entry = { month: string; amount: string };
const toYen = (value: string) => /^\d+$/.test(value) ? Number(value) * 10_000 : NaN;
const money = (yen: number) => `${Math.abs(yen / 10_000).toLocaleString("ja-JP")}万円`;

function Deadlines({ label, entries, change }: { label: string; entries: Entry[]; change: (next: Entry[]) => void }) {
  return <fieldset className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
    <legend className="px-1 font-semibold">{label}</legend>
    {entries.map((entry, index) => <div key={index} className="grid gap-2 border-b border-slate-100 pb-3 last:border-0 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
      <label className="text-xs">開始から何か月目<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 px-3 text-base" type="number" min="1" max="36" step="1" value={entry.month} onChange={event => change(entries.map((x, i) => i === index ? { ...x, month: event.target.value } : x))} /></label>
      <label className="text-xs">支払額（万円）<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 px-3 text-base" type="number" min="0" max="10000" step="1" value={entry.amount} onChange={event => change(entries.map((x, i) => i === index ? { ...x, amount: event.target.value } : x))} /></label>
      <button type="button" className="min-h-11 rounded border border-slate-300 px-4 text-xs" onClick={() => change(entries.filter((_, i) => i !== index))}>削除</button>
    </div>)}
    {entries.length < 6 && <button type="button" className="min-h-11 rounded border border-slate-300 px-4 text-sm" onClick={() => change([...entries, { month: "1", amount: "0" }])}>支払を追加</button>}
  </fieldset>;
}

export default function GoalCashAllocationClient() {
  const [months, setMonths] = useState("6");
  const [educationOpening, setEducationOpening] = useState("50");
  const [housingOpening, setHousingOpening] = useState("50");
  const [educationMonthly, setEducationMonthly] = useState("2");
  const [housingMonthly, setHousingMonthly] = useState("3");
  const [educationPayments, setEducationPayments] = useState<Entry[]>([{ month: "3", amount: "60" }]);
  const [housingPayments, setHousingPayments] = useState<Entry[]>([{ month: "6", amount: "70" }]);
  const result = useMemo(() => {
    try {
      const payments = (entries: Entry[]): CashDeadline[] => entries.map(x => ({ month: Number(x.month), yen: toYen(x.amount) }));
      return { value: calculateGoalCashAllocation({ months: Number(months), educationOpeningYen: toYen(educationOpening),
        housingOpeningYen: toYen(housingOpening), educationMonthlyYen: toYen(educationMonthly),
        housingMonthlyYen: toYen(housingMonthly), educationPayments: payments(educationPayments), housingPayments: payments(housingPayments) }), error: "" };
    } catch (error) { return { value: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [months, educationOpening, housingOpening, educationMonthly, housingMonthly, educationPayments, housingPayments]);
  const field = (label: string, value: string, change: (v: string) => void, max: number) => <label className="text-xs font-medium">{label}<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 bg-white px-3 text-base" type="number" min="0" max={max} step="1" value={value} onChange={event => change(event.target.value)} /></label>;

  return <div className="space-y-6 text-sm leading-7 text-slate-700">
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">二つの目的へ現金を分ける</h2>
      <p className="mt-2">初期値は架空例です。教育・住宅それぞれの確保済み現金と、毎月この目的へ残せる額を入力します。同じ預金や月予算を両方へ満額入れないでください。</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{field("計算する月数（1〜36）", months, setMonths, 36)}<div />{field("教育用の開始現金（万円）", educationOpening, setEducationOpening, 10000)}{field("住宅用の開始現金（万円）", housingOpening, setHousingOpening, 10000)}{field("教育用に毎月残す現金（万円）", educationMonthly, setEducationMonthly, 10000)}{field("住宅用に毎月残す現金（万円）", housingMonthly, setHousingMonthly, 10000)}</div>
    </section>
    <div className="grid gap-4 sm:grid-cols-2"><Deadlines label="教育費の請求" entries={educationPayments} change={setEducationPayments} /><Deadlines label="住宅費の請求" entries={housingPayments} change={setHousingPayments} /></div>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.value && <section aria-live="polite" className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">期限ごとの配分と家計全体の不足</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg bg-amber-50 p-4"><p className="font-semibold">目的別の配分不足</p><p>{result.value.firstAllocationGapMonth ? `${result.value.firstAllocationGapMonth}か月目から発生` : "期間中なし"}</p><p className="text-xs">別の目的に余力があっても、その期限より前に配分を変更する必要があります。</p></div>
        <div className="rounded-lg bg-slate-100 p-4"><p className="font-semibold">二つの現金の合計不足</p><p>{result.value.firstFundingGapMonth ? `${result.value.firstFundingGapMonth}か月目から発生` : "期間中なし"}</p><p className="font-semibold">初月に別途必要な現金 {money(result.value.additionalOpeningCashYen)}</p></div>
      </div>
      <p>「配分不足」は目的別に取り分けた額が足りない状態です。合計不足が0でも、支払前に別の目的から移す判断が必要です。合計不足がある月は配分だけでは解決せず、表示した追加現金を初月から別途確保する案です。投資資産の売却予定や未確定の給付を現金とみなしません。</p>
      <div className="max-h-96 overflow-auto rounded-lg border border-slate-200"><table className="w-full min-w-[620px] border-collapse text-right text-xs tabular-nums"><caption className="p-3 text-left">毎月の入金後に請求を引いた目的別の現金</caption><thead className="sticky top-0 bg-slate-100"><tr><th scope="col" className="p-2 text-left">月</th><th scope="col" className="p-2">教育費請求</th><th scope="col" className="p-2">教育用残高</th><th scope="col" className="p-2">住宅費請求</th><th scope="col" className="p-2">住宅用残高</th><th scope="col" className="p-2">合計残高</th></tr></thead><tbody>{result.value.rows.map(row => <tr key={row.month} className="border-t border-slate-200"><th scope="row" className="p-2 text-left">{row.month}</th><td className="p-2">{money(row.educationPaymentYen)}</td><td className={`p-2 ${row.educationGapYen ? "font-semibold text-rose-700" : ""}`}>{row.educationGapYen ? `${money(row.educationGapYen)}不足` : money(row.educationYen)}</td><td className="p-2">{money(row.housingPaymentYen)}</td><td className={`p-2 ${row.housingGapYen ? "font-semibold text-rose-700" : ""}`}>{row.housingGapYen ? `${money(row.housingGapYen)}不足` : money(row.housingYen)}</td><td className={`p-2 ${row.fundingGapYen ? "font-semibold text-rose-700" : ""}`}>{row.fundingGapYen ? `${money(row.fundingGapYen)}不足` : money(row.combinedYen)}</td></tr>)}</tbody></table></div>
      <p className="text-xs">マイナスは実際に借りられる額ではなく未解消の不足です。後の月の積立で以前の請求を払えたことにはしません。同じ月の入金が請求より後なら、翌月に置いてください。費用、税、運用成果、ローン審査、奨学金の採否は推定しません。入力は端末内で計算します。</p>
    </section>}
  </div>;
}
