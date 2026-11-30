"use client";

import { useEffect, useState } from "react";
import { compareContributionPlans, type PlannedContributions } from "@/lib/plan-comparison";
import type { GoalInputs } from "@/lib/goal-fee-simulation";

const defaults = {
  targetToday: "10000000", years: "20", grossAnnualPercent: "4", inflationAnnualPercent: "2", annualFeeLowPercent: "0.1",
  aMonthly: "50000", aLater: "50000", aChangeYear: "0", aPauseYear: "0", aPauseMonths: "0", aBonus: "0",
  bMonthly: "50000", bLater: "30000", bChangeYear: "10", bPauseYear: "10", bPauseMonths: "12", bBonus: "120000",
};
type Fields = typeof defaults;
type Key = keyof Fields;
const keys = Object.keys(defaults) as Key[];
const yen = (value: number) => `${value.toLocaleString("ja-JP")}円`;
const assumptionFields: { key: Key; label: string; min: number; max: number; step: string; suffix: string }[] = [
  { key: "targetToday", label: "今の価値での目標額", min: 100000, max: 100000000, step: "1", suffix: "円" },
  { key: "years", label: "共通の到達期間", min: 1, max: 40, step: "1", suffix: "年" },
  { key: "grossAnnualPercent", label: "費用を引く前の想定年率", min: -20, max: 20, step: "0.1", suffix: "%" },
  { key: "inflationAnnualPercent", label: "物価上昇率の仮定", min: -2, max: 10, step: "0.1", suffix: "%" },
  { key: "annualFeeLowPercent", label: "年率費用の仮定", min: 0, max: 5, step: "0.01", suffix: "%" },
];
const planFields = [
  ["Monthly", "変更前の毎月額", "円"], ["Later", "変更後の毎月額", "円"],
  ["ChangeYear", "開始から何年後に変更（0なら変更なし）", "年"],
  ["PauseYear", "開始から何年後に休止", "年"], ["PauseMonths", "休止する期間", "か月"],
  ["Bonus", "毎年12か月目の追加額", "円"],
] as const;

function compute(fields: Fields) {
  if (keys.some(key => fields[key].trim() === "")) throw new RangeError("空欄を埋めてください");
  const inputs: GoalInputs = { targetToday: Number(fields.targetToday), years: Number(fields.years), grossAnnualPercent: Number(fields.grossAnnualPercent), inflationAnnualPercent: Number(fields.inflationAnnualPercent), annualFeeLowPercent: Number(fields.annualFeeLowPercent), annualFeeHighPercent: Number(fields.annualFeeLowPercent) };
  const plan = (prefix: "a" | "b"): PlannedContributions => ({
    monthlyBeforeYen: Number(fields[`${prefix}Monthly`]), monthlyAfterYen: Number(fields[`${prefix}Later`]),
    changeAfterMonth: Number(fields[`${prefix}ChangeYear`]) * 12,
    pauseStartMonth: Number(fields[`${prefix}PauseYear`]) * 12,
    pauseMonths: Number(fields[`${prefix}PauseMonths`]),
    annualExtraYen: Number(fields[`${prefix}Bonus`]), annualExtraMonth: 12,
  });
  return compareContributionPlans(inputs, [plan("a"), plan("b")]);
}

export default function PlanComparisonClient() {
  const [fields, setFields] = useState<Fields>(defaults);
  const [results, setResults] = useState<ReturnType<typeof compareContributionPlans> | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const search = new URLSearchParams(location.search);
    if (!keys.some(key => search.has(key))) return;
    const loaded = { ...defaults };
    for (const key of keys) if (search.has(key)) loaded[key] = search.get(key) ?? "";
    queueMicrotask(() => {
      setFields(loaded);
      try { setResults(compute(loaded)); } catch { setError("共有URLの条件が不正です。数値を確認してください。"); }
    });
  }, []);
  function update(key: Key, value: string) { setFields(previous => ({ ...previous, [key]: value })); setResults(null); setError(""); }
  function calculate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setResults(null); setError("");
    try { setResults(compute(fields)); } catch (cause) { setError(cause instanceof Error ? cause.message : "数値を確認してください"); }
  }
  const query = new URLSearchParams(keys.map(key => [key, fields[key]]));
  return <section aria-labelledby="compare-form" className="space-y-5 border-t border-slate-300 pt-5">
    <h2 id="compare-form" className="text-lg font-medium text-[#263A53]">2つの計画を入力</h2>
    <form onSubmit={calculate} className="space-y-5">
      <fieldset className="grid gap-3 sm:grid-cols-2"><legend className="mb-3 font-medium">共通の条件</legend>{assumptionFields.map(field => <label key={field.key} className="block">{field.label}<span className="mt-1 flex items-center gap-2"><input type="number" inputMode="decimal" min={field.min} max={field.max} step={field.step} value={fields[field.key]} onChange={event => update(field.key, event.target.value)} className="min-h-11 min-w-0 w-full rounded-md border border-slate-400 bg-white px-3 text-base" />{field.suffix}</span></label>)}</fieldset>
      <div className="grid gap-5 sm:grid-cols-2">{(["a", "b"] as const).map((prefix, index) => <fieldset key={prefix} className="space-y-3 border-t border-slate-300 pt-4"><legend className="font-medium">計画{index === 0 ? "A" : "B"}</legend>{planFields.map(([suffix, label, unit]) => { const key = `${prefix}${suffix}` as Key; return <label key={key} className="block">{label}<span className="mt-1 flex items-center gap-2"><input type="number" inputMode="numeric" min="0" max={suffix === "PauseMonths" ? Number(fields.years) * 12 : suffix.endsWith("Year") ? fields.years : "10000000"} step="1" value={fields[key]} onChange={event => update(key, event.target.value)} className="min-h-11 min-w-0 w-full rounded-md border border-slate-400 bg-white px-3 text-base" />{unit}</span></label>})}</fieldset>)}</div>
      <button type="submit" className="min-h-11 rounded-md bg-[#263A53] px-5 py-2 font-medium text-white">同じ条件で比較する</button>
    </form>
    {error && <p role="alert" className="text-red-800">{error}</p>}
    {results && <div role="status" className="space-y-4"><h3 className="text-lg font-medium text-[#263A53]">期間末の比較</h3>
      <div className="overflow-x-auto"><table className="w-full min-w-[450px] border-collapse text-left text-xs"><caption className="pb-2 text-left">年率と到達期間は共通。毎月初めに拠出</caption><thead><tr className="border-b border-slate-400"><th scope="col">計画</th><th scope="col">積立元本</th><th scope="col">期間末の名目額</th><th scope="col">今の購買力</th><th scope="col">初めて目標に届く月</th></tr></thead><tbody>{results.map((row, i) => <tr key={i} className="border-b border-slate-200"><th scope="row" className="py-3">{i ? "B" : "A"}</th><td>{yen(row.contributedYen)}</td><td>{yen(row.nominalYen)}</td><td>{yen(row.realYen)}</td><td>{row.reachedMonth === null ? "期間内は未到達" : `開始から${row.reachedMonth}か月目`}</td></tr>)}</tbody></table></div>
      <p>期間末の資産差は{yen(results[1].nominalYen - results[0].nominalYen)}。うち元本の差は{yen(results[1].contributedYen - results[0].contributedYen)}、それ以外の差は{yen((results[1].nominalYen - results[0].nominalYen) - (results[1].contributedYen - results[0].contributedYen))}です。後者には仮定した複利と費用の影響が含まれます。</p>
      <p>目標までの不足額：A {yen(results[0].shortfallYen)}／B {yen(results[1].shortfallYen)}。達成している場合は0円です。</p>
      <a href={`?${query.toString()}`} className="inline-flex min-h-11 items-center underline underline-offset-4">この数値条件の共有URLを開く</a>
    </div>}
  </section>;
}
