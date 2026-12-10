"use client";

import { useMemo, useState } from "react";
import { calculateReceiptDelayStress, type Deadline } from "@/lib/receipt-delay-stress";

type Entry = { label: string; month: string; amount: string };
const asYen = (v: string) => /^\d+$/.test(v) ? Number(v) * 10_000 : NaN;
const asMonth = (v: string) => /^\d+$/.test(v) ? Number(v) : NaN;
const money = (yen: number) => `${Math.abs(yen).toLocaleString("ja-JP")}円`;
const labels = { onTime: "予定月に着金", oneMonthLate: "1か月遅れ", threeMonthsLate: "3か月遅れ", notReceived: "期間中に着金なし" };

export default function ReceiptDelayStressClient() {
  const [months, setMonths] = useState("8");
  const [opening, setOpening] = useState("50");
  const [reserve, setReserve] = useState("10");
  const [income, setIncome] = useState("3");
  const [bills, setBills] = useState("4");
  const [receiptMonth, setReceiptMonth] = useState("5");
  const [receiptAmount, setReceiptAmount] = useState("30");
  const [deadlines, setDeadlines] = useState<Entry[]>([
    { label: "学費の請求", month: "3", amount: "35" },
    { label: "住宅の支払", month: "6", amount: "15" },
  ]);
  const result = useMemo(() => {
    try {
      const entries: Deadline[] = deadlines.map(x => ({ label: x.label, month: asMonth(x.month), yen: asYen(x.amount) }));
      return { scenarios: calculateReceiptDelayStress({ months: asMonth(months), openingCashYen: asYen(opening), reserveFloorYen: asYen(reserve), monthlyIncomeYen: asYen(income), monthlyBillsYen: asYen(bills), expectedReceiptMonth: asMonth(receiptMonth), expectedReceiptYen: asYen(receiptAmount), deadlines: entries }), error: "" };
    } catch (error) { return { scenarios: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [months, opening, reserve, income, bills, receiptMonth, receiptAmount, deadlines]);
  const field = (label: string, value: string, change: (v: string) => void, max: number) => <label className="text-xs font-medium">{label}<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 bg-white px-3 text-base" type="number" min="0" max={max} step="1" value={value} onChange={event => change(event.target.value)} /></label>;

  return <div className="space-y-6">
    <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">一つの現金と三つまでの請求を設定</h2><p>初期値はすべて架空の家計例です。収入と支出は全期間に毎月発生する分だけを入力します。予定入金は確定済みの収入に含めず、下の一時入金欄へ一回だけ入れてください。</p><div className="grid gap-4 sm:grid-cols-2">{field("計算期間（月、1〜36）", months, setMonths, 36)}{field("手元の現金（万円）", opening, setOpening, 10000)}{field("残したい生活予備費（万円）", reserve, setReserve, 10000)}{field("毎月の確定入金（万円）", income, setIncome, 10000)}{field("毎月の固定支出（万円）", bills, setBills, 10000)}<div /></div></section>
    <fieldset className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><legend className="px-1 font-semibold text-[#263A53]">請求の期限と金額</legend><p>学校、住宅、介護などの実際の請求書へ置き換えてください。同じ支出を毎月の固定支出にも入れないでください。</p>{deadlines.map((entry, index) => <div key={index} className="grid gap-2 border-b border-slate-100 pb-3 last:border-0 sm:grid-cols-[1fr_7rem_8rem_auto] sm:items-end">
      <label className="text-xs">請求名<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 px-3 text-base" maxLength={30} value={entry.label} onChange={event => setDeadlines(deadlines.map((x, i) => i === index ? { ...x, label: event.target.value } : x))} /></label>
      <label className="text-xs">何か月目<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 px-3 text-base" type="number" min="1" max="36" step="1" value={entry.month} onChange={event => setDeadlines(deadlines.map((x, i) => i === index ? { ...x, month: event.target.value } : x))} /></label>
      <label className="text-xs">金額（万円）<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 px-3 text-base" type="number" min="0" max="10000" step="1" value={entry.amount} onChange={event => setDeadlines(deadlines.map((x, i) => i === index ? { ...x, amount: event.target.value } : x))} /></label>
      <button type="button" className="min-h-11 rounded border border-slate-300 px-3" onClick={() => setDeadlines(deadlines.filter((_, i) => i !== index))} aria-label={`${entry.label || index + 1}を削除`}>削除</button>
    </div>)}{deadlines.length < 6 && <button type="button" className="min-h-11 rounded border border-slate-300 px-4" onClick={() => setDeadlines([...deadlines, { label: "別の請求", month: "1", amount: "0" }])}>請求を追加</button>}</fieldset>
    <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">時期が未確定の一時入金</h2><p>奨学金・住宅売却代金・年金などの入金見込みを、本人の資料で確認した予定月と手取り額に置き換えます。受給や売却の成立は計算機が判定しません。</p><div className="grid gap-4 sm:grid-cols-2">{field("予定入金月（開始から何か月目）", receiptMonth, setReceiptMonth, 36)}{field("一時入金の手取り見込み（万円）", receiptAmount, setReceiptAmount, 10000)}</div></section>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.scenarios && <section aria-live="polite" className="space-y-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">入金がずれる四つの案</h2><div className="grid gap-3 sm:grid-cols-2">{result.scenarios.map(scenario => <div key={scenario.id} className="rounded-lg bg-slate-100 p-4"><h3 className="font-semibold">{labels[scenario.id]}</h3><p>{scenario.receiptMonth ? `${scenario.receiptMonth}か月目に入金` : "この期間中の入金は0円"}</p><p className="mt-2 font-semibold">予備費を守るため初月に追加する現金：{money(scenario.additionalOpeningCashYen)}</p><p>予備費を下回る最初の月：{scenario.firstBelowFloorMonth === 0 ? "開始時点" : scenario.firstBelowFloorMonth ? `${scenario.firstBelowFloorMonth}か月目` : "期間中なし"}</p><p>現金そのものが不足する最初の月：{scenario.firstCashGapMonth ? `${scenario.firstCashGapMonth}か月目` : "期間中なし"}</p></div>)}</div>
      <p>必要な追加現金は初月から別に用意し、各月の請求前に使える案です。途中で現金を借りられるという意味ではありません。予定の入金が請求より後に同月へ届く場合は、入金を翌月に置いた案を確認してください。</p>
      <div className="overflow-x-auto rounded-lg border border-slate-200"><table className="w-full min-w-[680px] border-collapse text-right text-xs tabular-nums"><caption className="p-3 text-left">毎月の確定入金と支出を反映した後の現金残高。マイナスは未解消の不足。</caption><thead className="bg-slate-100"><tr><th scope="col" className="p-2 text-left">月</th><th scope="col" className="p-2">一時請求</th>{result.scenarios.map(s => <th key={s.id} scope="col" className="p-2">{labels[s.id]}</th>)}</tr></thead><tbody>{result.scenarios[0].rows.map((row, index) => <tr key={row.month} className="border-t border-slate-200"><th scope="row" className="p-2 text-left">{row.month}</th><td className="p-2">{money(row.paymentYen)}</td>{result.scenarios.map(s => <td key={s.id} className={`p-2 ${s.rows[index].balanceYen < 0 ? "font-semibold text-rose-700" : ""}`}>{s.rows[index].balanceYen < 0 ? `${money(s.rows[index].balanceYen)}不足` : money(s.rows[index].balanceYen)}</td>)}</tr>)}</tbody></table></div>
      <p className="text-xs">月初めに確定入金と一時入金が入り、その後に固定支出と請求が出る単純な仮定です。月内で請求が先なら、入金を翌月にずらして検算してください。予備費は手元の現金に含め、別の資産として二重に足しません。結果は予測でも給付の保証でもなく、端末内で計算します。</p>
    </section>}
  </div>;
}
