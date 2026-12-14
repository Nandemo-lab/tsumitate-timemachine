"use client";

import { useMemo, useState } from "react";
import { calculatePensionStartCash } from "@/lib/pension-start-cash";

const yen = (v: string) => /^\d+(?:\.\d{1,2})?$/.test(v) ? Math.round(Number(v) * 10_000) : NaN;
const month = (v: string) => /^\d+$/.test(v) ? Number(v) : NaN;
const money = (v: number) => `${Math.abs(v).toLocaleString("ja-JP")}円${v < 0 ? "不足" : ""}`;

export default function PensionStartClient() {
  const [values, setValues] = useState({ months: "24", start: "7", delay: "3", cash: "250", floor: "100",
    before: "5", after: "18", bills: "22", event: "80", eventMonth: "5" });
  const set = (key: keyof typeof values) => (value: string) => setValues(previous => ({ ...previous, [key]: value }));
  const fields: { key: keyof typeof values; label: string; unit: string; max: number; step: string }[] = [
    { key: "months", label: "比較する期間", unit: "カ月", max: 120, step: "1" },
    { key: "start", label: "予定する最初の入金月", unit: "カ月目", max: 120, step: "1" },
    { key: "delay", label: "比較用に遅らせる期間", unit: "カ月", max: 24, step: "1" },
    { key: "cash", label: "現在の手元現金", unit: "万円", max: 20000, step: "0.01" },
    { key: "floor", label: "守りたい生活予備費", unit: "万円", max: 20000, step: "0.01" },
    { key: "before", label: "初回入金より前の毎月の確実な収入", unit: "万円", max: 20000, step: "0.01" },
    { key: "after", label: "初回入金月以降の毎月の使える収入合計", unit: "万円", max: 20000, step: "0.01" },
    { key: "bills", label: "毎月の生活費・固定費", unit: "万円", max: 20000, step: "0.01" },
    { key: "event", label: "一度だけ払う費用", unit: "万円", max: 20000, step: "0.01" },
    { key: "eventMonth", label: "一度だけ払う月", unit: "カ月目", max: 120, step: "1" },
  ];
  const result = useMemo(() => {
    try { return { value: calculatePensionStartCash({ months: month(values.months), firstDepositMonth: month(values.start), delayMonths: month(values.delay),
      openingCashYen: yen(values.cash), reserveFloorYen: yen(values.floor), beforeDepositIncomeYen: yen(values.before),
      afterDepositIncomeYen: yen(values.after), monthlyBillsYen: yen(values.bills), oneTimeBillYen: yen(values.event),
      oneTimeBillMonth: month(values.eventMonth) }), error: "" }; }
    catch (error) { return { value: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [values]);

  return <div className="space-y-6 text-sm leading-7 text-slate-700"><section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">最初の入金までを月別に試す</h2><p className="mb-4">初期値は架空の例です。年金額や入金月は自動推定しません。手取りで実際に使える額と入金日を本人の資料から入力してください。「入金後」は年金を含む収入の合計で、年金と別収入を二重に足さないでください。</p><div className="grid gap-4 sm:grid-cols-2">{fields.map(field => <label key={field.key} className="font-medium">{field.label}（{field.unit}）<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 bg-white px-3 text-base" type="number" inputMode="decimal" min="0" max={field.max} step={field.step} value={values[field.key]} onChange={e => set(field.key)(e.target.value)} /></label>)}</div></section>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.value && <section aria-live="polite" className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">予定どおり・遅れた場合の現金</h2><p>予定月：<strong>{values.start}カ月目</strong>。比較用の遅延後：<strong>{result.value.delayedFirstDepositMonth}カ月目</strong>。比較期間より後の入金は、期間中ずっと入金前の収入として計算します。</p><div className="grid gap-3 sm:grid-cols-2">{([result.value.planned, result.value.delayed] as const).map((scenario, index) => <div key={index} className="rounded-lg bg-slate-100 p-4"><h3 className="font-semibold">{index === 0 ? "予定どおり" : "入金が遅れる比較案"}</h3><p>期間末の現金：<strong>{money(scenario.endingCashYen)}</strong></p><p>期間中の最低現金：{money(scenario.minimumCashYen)}</p><p>予備費を守るため開始時に追加で必要な現金：{money(scenario.additionalOpeningCashToProtectFloorYen)}</p><p>予備費を下回る最初の月：{scenario.firstBelowFloorMonth === null ? "期間中なし" : `${scenario.firstBelowFloorMonth}カ月目`}</p><p>現金がマイナスになる最初の月：{scenario.firstNegativeMonth === null ? "期間中なし" : `${scenario.firstNegativeMonth}カ月目`}</p></div>)}</div><p className="rounded-lg border border-sky-200 bg-sky-50 p-3">遅延による開始時の必要現金の変化：<strong>{Math.abs(result.value.addedCashNeededForDelayYen).toLocaleString("ja-JP")}円{result.value.addedCashNeededForDelayYen < 0 ? "減" : "増"}</strong>。支給が実際に遅れる予測ではなく、確認前の資金計画に置く仮定です。</p>
      <details><summary className="cursor-pointer font-medium">最初の12カ月の月末現金を確認</summary><div className="overflow-x-auto"><table className="mt-3 w-full min-w-[420px] border-collapse text-right text-xs"><thead><tr><th className="border-b p-2 text-left">月</th><th className="border-b p-2">予定案</th><th className="border-b p-2">遅延案</th></tr></thead><tbody>{result.value.planned.rows.slice(0, 12).map((row, index) => <tr key={row.month}><th className="border-b p-2 text-left">{row.month}</th><td className="border-b p-2">{money(row.cashYen)}</td><td className="border-b p-2">{money(result.value!.delayed.rows[index].cashYen)}</td></tr>)}</tbody></table></div></details>
    </section>}
  </div>;
}
