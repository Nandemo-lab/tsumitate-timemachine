"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { compareDualGoalBudget, type DualGoalBudgetInputs } from "@/lib/dual-goal-budget";

const initial = {
  earlyTargetToday: "3000000", earlyYears: "10", laterTargetToday: "20000000", laterYears: "25",
  monthlyBudgetYen: "60000", earlyAllocationYen: "20000",
  initialYen: "0", earlyInitialYen: "0",
  grossAnnualPercent: "4", annualFeePercent: "0.1", inflationAnnualPercent: "2",
};
type Fields = typeof initial;
const keys = Object.keys(initial) as (keyof Fields)[];
const labels: { key: keyof Fields; name: string; min: number; max: number; step: string; unit: string }[] = [
  { key: "earlyTargetToday", name: "早い目標・今の価値", min: 100000, max: 100000000, step: "1", unit: "円" },
  { key: "earlyYears", name: "早い目標の期限", min: 1, max: 39, step: "1", unit: "年" },
  { key: "laterTargetToday", name: "遅い目標・今の価値", min: 100000, max: 100000000, step: "1", unit: "円" },
  { key: "laterYears", name: "遅い目標の期限", min: 2, max: 40, step: "1", unit: "年" },
  { key: "monthlyBudgetYen", name: "毎月の合計予算", min: 0, max: 10000000, step: "1", unit: "円" },
  { key: "earlyAllocationYen", name: "最初の期間に早い目標へ配分", min: 0, max: 10000000, step: "1", unit: "円" },
  { key: "initialYen", name: "現在の運用資産（合計）", min: 0, max: 1000000000, step: "1", unit: "円" },
  { key: "earlyInitialYen", name: "現在資産のうち早い目標へ配分", min: 0, max: 1000000000, step: "1", unit: "円" },
  { key: "grossAnnualPercent", name: "費用前の想定年率", min: -20, max: 20, step: "0.1", unit: "%" },
  { key: "annualFeePercent", name: "年率費用の仮定", min: 0, max: 5, step: "0.01", unit: "%" },
  { key: "inflationAnnualPercent", name: "物価上昇率の仮定", min: -2, max: 10, step: "0.1", unit: "%" },
];
const yen = (value: number) => `${value.toLocaleString("ja-JP")}円`;

function calculate(fields: Fields) {
  if (keys.some(key => fields[key].trim() === "")) throw new RangeError("空欄を埋めてください");
  return compareDualGoalBudget(Object.fromEntries(keys.map(key => [key, Number(fields[key])])) as DualGoalBudgetInputs);
}

export default function BudgetClient() {
  const [fields, setFields] = useState<Fields>(initial);
  const [results, setResults] = useState<ReturnType<typeof compareDualGoalBudget> | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (!keys.some(key => params.has(key))) return;
    const loaded = { ...initial };
    for (const key of keys) if (params.has(key)) loaded[key] = params.get(key) ?? "";
    queueMicrotask(() => {
      setFields(loaded);
      try { setResults(calculate(loaded)); } catch { setError("共有URLの数値を確認してください"); }
    });
  }, []);
  const update = (key: keyof Fields, value: string) => { setFields(previous => ({ ...previous, [key]: value })); setResults(null); setError(""); };
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setResults(null); setError("");
    try { setResults(calculate(fields)); } catch (cause) { setError(cause instanceof Error ? cause.message : "条件を確認してください"); }
  };
  const query = new URLSearchParams(keys.map(key => [key, fields[key]]));
  return <section className="space-y-5 border-t border-slate-300 pt-5"><h2 className="text-lg font-medium">期限と予算を入力</h2>
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">{labels.map(field => <label key={field.key} className="block font-medium">{field.name}<span className="mt-1 flex items-center gap-2"><input type="number" inputMode="decimal" min={field.min} max={field.max} step={field.step} value={fields[field.key]} onChange={event => update(field.key, event.target.value)} className="min-h-11 min-w-0 w-full rounded-md border border-slate-400 bg-white px-3 text-base" />{field.unit}</span></label>)}<button type="submit" className="min-h-12 rounded-md bg-[#263A53] px-4 py-3 text-white sm:col-span-2">二つの期限で計算する</button></form>
    {error && <p role="alert" className="text-red-800">{error}</p>}
    {results && <section role="status" className="space-y-4"><h2 className="text-lg font-medium">二つの目標の不足額</h2>
      <p>現在資産{yen(Number(fields.initialYen))}を早い目標{yen(results.early.initialYen)}、遅い目標{yen(results.later.initialYen)}へ一度だけ配分。最初の{fields.earlyYears}年間は早い目標に{yen(Number(fields.earlyAllocationYen))}、遅い目標に{yen(Number(fields.monthlyBudgetYen) - Number(fields.earlyAllocationYen))}を毎月初めに拠出。早い目標の支払い後は合計予算{yen(Number(fields.monthlyBudgetYen))}を遅い目標へ拠出する仮定です。</p>
      <div className="overflow-x-auto"><table className="w-full min-w-[500px] text-left text-xs"><caption className="pb-2 text-left">独立した二つの資金。現在資産は分割して一度だけ計上し、相互の残高移転はしません</caption><thead><tr className="border-b border-slate-400"><th scope="col">期限</th><th scope="col">現在資産の配分</th><th scope="col">物価反映後の目標</th><th scope="col">期末名目残高</th><th scope="col">不足額</th></tr></thead><tbody>{[{ year: fields.earlyYears, value: results.early }, { year: fields.laterYears, value: results.later }].map(({year, value}) => <tr key={year} className="border-b border-slate-200"><th scope="row" className="py-3">{year}年後</th><td>{yen(value.initialYen)}</td><td>{yen(value.targetYen)}</td><td>{yen(value.projectedYen)}</td><td>{yen(value.shortfallYen)}</td></tr>)}</tbody></table></div>
      <p>予算配分を変えて一方の不足が解消しても、もう一方を自動的に満たすとは限りません。早い目標の資金を実際に支払うことと、遅い目標へ月額を振り替えることは別の操作です。</p>
      <a href={`?${query}`} className="inline-flex min-h-11 items-center underline underline-offset-4">数値条件の共有URLを開く</a>
      {results.later.projectedYen <= 1_000_000_000 ? <p>遅い目標の期末資産を使い始めるときは<Link href={`/tools/withdrawal?${new URLSearchParams({ initialYen: String(results.later.projectedYen), monthlyYen: "100000", years: "30", annualReturnPercent: String(Math.round((((1 + Number(fields.grossAnnualPercent) / 100) * (1 - Number(fields.annualFeePercent) / 100)) - 1) * 100 * 1e6) / 1e6), annualInflationPercent: fields.inflationAnnualPercent })}`} className="underline underline-offset-4">取り崩し試算へ期末名目額を渡す</Link>。支出月額と運用仮定は引き継ぎ先で再確認してください。</p> : <p>期末残高が取り崩し計算機の入力上限を超えています。別の条件で確認してください。</p>}
    </section>}
  </section>;
}
