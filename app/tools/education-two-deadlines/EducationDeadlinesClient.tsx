"use client";

import { useMemo, useState } from "react";
import { calculateEducationDeadlines } from "@/lib/education-deadlines-cash";

const integer = (s: string) => /^\d+$/.test(s) ? Number(s) : NaN;
const rate = (s: string) => /^\d+(?:\.\d{1,2})?$/.test(s) ? Number(s) : NaN;
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export default function EducationDeadlinesClient() {
  const [firstYears, setFirstYears] = useState("10");
  const [secondYears, setSecondYears] = useState("16");
  const [firstToday, setFirstToday] = useState("1000000");
  const [secondToday, setSecondToday] = useState("2000000");
  const [firstSaved, setFirstSaved] = useState("0");
  const [secondSaved, setSecondSaved] = useState("0");
  const [budget, setBudget] = useState("25000");
  const [inflation, setInflation] = useState("2");
  const result = useMemo(() => {
    try { return { value: calculateEducationDeadlines({ firstYears: integer(firstYears), secondYears: integer(secondYears),
      firstTodayYen: integer(firstToday), secondTodayYen: integer(secondToday),
      firstSavedYen: integer(firstSaved), secondSavedYen: integer(secondSaved),
      monthlyBudgetYen: integer(budget), inflationPercent: rate(inflation) }), error: "" }; }
    catch (error) { return { value: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [firstYears, secondYears, firstToday, secondToday, firstSaved, secondSaved, budget, inflation]);
  const field = (label: string, value: string, change: (s: string) => void, max: number, step = "1") =>
    <label className="text-sm font-medium">{label}<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 bg-white px-3 text-base" type="number" inputMode="decimal" min="0" max={max} step={step} value={value} onChange={event => change(event.target.value)} /></label>;
  return <div className="space-y-5">
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">二つの支払期限と家計の予算を入力</h2><p className="mt-2">初期値は架空例です。支払額は今の価格で見積もり、既に確保した現金は一方の期限だけに割り当てます。同じ預金を二度入力しないでください。</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{field("先の支払までの年数", firstYears, setFirstYears, 40)}{field("先の支払額・現在価格（円）", firstToday, setFirstToday, 100000000)}{field("先に使う現金（円）", firstSaved, setFirstSaved, 100000000)}{field("後の支払までの年数", secondYears, setSecondYears, 40)}{field("後の支払額・現在価格（円）", secondToday, setSecondToday, 100000000)}{field("後に使う現金（円）", secondSaved, setSecondSaved, 100000000)}{field("最初の期限まで毎月確保できる合計額（円）", budget, setBudget, 100000000)}{field("仮の物価上昇率・年率（%、0〜9、小数第2位まで）", inflation, setInflation, 9, "0.01")}</div>
    </section>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.value && <section aria-live="polite" className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">物価を変えた二案と不足額</h2><p>各目標は運用収益0%、積立は各月の期末、預金の利息・税は0と仮定します。物価0%と入力した年率を並べ、将来額は各期限まで複利で物価調整した後に1円へ切り上げます。先の支払を優先して毎月の予算を割り当てます。</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">{[result.value.currentPrice, result.value.inflation].map((row, index) => <div key={index} className="rounded-lg bg-slate-100 p-4"><h3 className="font-semibold">{index === 0 ? "物価上昇0%" : `物価上昇${row.inflationPercent}%`}</h3><p>先の期限：将来額 {yen(row.firstTargetYen)}、必要月額 {yen(row.firstRequiredMonthlyYen)}</p><p>後の期限：将来額 {yen(row.secondTargetYen)}、必要月額 {yen(row.secondRequiredMonthlyYen)}</p><p className="font-semibold">両方を同時に用意する必要月額：{yen(row.combinedRequiredMonthlyYen)}</p><p>入力予算の配分：先に {yen(row.firstAllocatedMonthlyYen)}、後に {yen(row.secondAllocatedMonthlyYen)}</p><p className={row.firstShortfallYen ? "font-semibold text-rose-700" : ""}>先の期限の不足：{yen(row.firstShortfallYen)}</p><p className={row.secondShortfallYen ? "font-semibold text-rose-700" : ""}>後の期限の不足：{yen(row.secondShortfallYen)}</p></div>)}</div>
      <p className="mt-3 text-xs">先の支払後も後の目標へ割り当てた月額を続ける計算です。先の期限後に余った予算を後の目標へ自動で回すことは含みません。支払日・請求額・預金額は本人の資料と照合してください。</p>
    </section>}
  </div>;
}
