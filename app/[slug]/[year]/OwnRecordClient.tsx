"use client";

import { useMemo, useState } from "react";
import { calculateOwnRecord } from "@/lib/year-own-record";

const money = (n: number) => `${Math.abs(n).toLocaleString("ja-JP")}円`;
const asYen = (v: string) => /^\d+(?:\.\d{1,2})?$/.test(v) ? Math.round(Number(v) * 10_000) : NaN;
const asMonths = (v: string) => /^\d+$/.test(v) ? Number(v) : NaN;

export default function OwnRecordClient({ defaultMonths }: { defaultMonths: number }) {
  const [monthly, setMonthly] = useState("3");
  const [months, setMonths] = useState(String(defaultMonths));
  const [extra, setExtra] = useState("0");
  const [value, setValue] = useState("");
  const result = useMemo(() => {
    try { return { data: calculateOwnRecord({ monthlyContributionYen: asYen(monthly), paidMonths: asMonths(months),
      additionalContributionsYen: asYen(extra), accountValueYen: value === "" ? undefined : asYen(value) }), error: "" }; }
    catch (error) { return { data: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [monthly, months, extra, value]);
  const field = (label: string, val: string, set: (v: string) => void, step = "0.01") => <label className="text-sm font-medium">{label}<input type="number" inputMode="decimal" min="0" step={step} className="mt-1 block min-h-11 w-full rounded border border-slate-300 bg-white px-3 text-base" value={val} onChange={e => set(e.target.value)} /></label>;
  return <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-7 text-slate-700 sm:p-6" aria-labelledby="own-record-heading">
    <h2 id="own-record-heading" className="text-lg font-semibold text-[#263A53]">自分の入金記録と口座評価額で確認</h2><p>月額3万円で開始年の1月から2026年11月まで毎月入金した架空の例から始めます。休止月がある場合は、実際に払った月数に変更してください。端末内で計算し、入力は保存・送信しません。</p>
    <div className="grid gap-4 sm:grid-cols-2">{field("毎月の実際の積立額（万円）", monthly, setMonthly)}{field("実際に払った月数", months, setMonths, "1")}{field("追加で入れた元本（万円）", extra, setExtra)}{field("同じ保有分の現在評価額（万円、任意）", value, setValue)}</div>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-3 text-rose-800">{result.error}</p> : result.data && <div aria-live="polite" className="rounded-lg bg-slate-100 p-4"><p>入力した拠出元本：<strong>{money(result.data.principalYen)}</strong></p>{result.data.differenceYen !== null && <p>評価額から拠出元本を引いた差：<strong>{result.data.differenceYen < 0 ? "−" : "+"}{money(result.data.differenceYen)}</strong>{result.data.differencePercent !== null && <>（拠出元本比 {result.data.differencePercent > 0 ? "+" : ""}{result.data.differencePercent.toFixed(2)}%）</>}</p>}<p className="mt-2 text-xs">評価額には同じ保有分だけを入力し、手元現金や別商品の評価額を重ねないでください。税金・為替・売買手数料・口座外の受取分は個別計算しません。過去や将来の市場リターンを表示するものではありません。</p></div>}
  </section>;
}
