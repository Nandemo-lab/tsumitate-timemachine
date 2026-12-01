"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { compareDualGoalBudget, compareThreeGoalBudget, type DualGoalBudgetInputs, type ThreeGoalBudgetInputs } from "@/lib/dual-goal-budget";

const initial = {
  earlyTargetToday: "3000000", earlyYears: "10", laterTargetToday: "20000000", laterYears: "25",
  monthlyBudgetYen: "60000", earlyAllocationYen: "20000",
  initialYen: "0", earlyInitialYen: "0",
  grossAnnualPercent: "4", annualFeePercent: "0.1", inflationAnnualPercent: "2",
  middleTargetToday: "10000000", middleYears: "15", middleAllocationYen: "20000", middleInitialYen: "0",
};
type Fields = typeof initial;
const keys = Object.keys(initial) as (keyof Fields)[];
const baseKeys = keys.filter(key => !key.startsWith("middle"));
const labels: { key: keyof Fields; name: string; min: number; max: number; step: string; unit: string }[] = [
  { key: "earlyTargetToday", name: "早い目標・今の価値", min: 100000, max: 100000000, step: "1", unit: "円" },
  { key: "earlyYears", name: "早い目標の期限", min: 1, max: 39, step: "1", unit: "年" },
  { key: "laterTargetToday", name: "遅い目標・今の価値", min: 100000, max: 100000000, step: "1", unit: "円" },
  { key: "laterYears", name: "遅い目標の期限", min: 2, max: 40, step: "1", unit: "年" },
  { key: "middleTargetToday", name: "中間目標・今の価値", min: 100000, max: 100000000, step: "1", unit: "円" },
  { key: "middleYears", name: "中間目標の期限", min: 2, max: 39, step: "1", unit: "年" },
  { key: "monthlyBudgetYen", name: "毎月の合計予算", min: 0, max: 10000000, step: "1", unit: "円" },
  { key: "earlyAllocationYen", name: "最初の期間に早い目標へ配分", min: 0, max: 10000000, step: "1", unit: "円" },
  { key: "middleAllocationYen", name: "最初の期間に中間目標へ配分", min: 0, max: 10000000, step: "1", unit: "円" },
  { key: "initialYen", name: "現在の運用資産（合計）", min: 0, max: 1000000000, step: "1", unit: "円" },
  { key: "earlyInitialYen", name: "現在資産のうち早い目標へ配分", min: 0, max: 1000000000, step: "1", unit: "円" },
  { key: "middleInitialYen", name: "現在資産のうち中間目標へ配分", min: 0, max: 1000000000, step: "1", unit: "円" },
  { key: "grossAnnualPercent", name: "費用前の想定年率", min: -20, max: 20, step: "0.1", unit: "%" },
  { key: "annualFeePercent", name: "年率費用の仮定", min: 0, max: 5, step: "0.01", unit: "%" },
  { key: "inflationAnnualPercent", name: "物価上昇率の仮定", min: -2, max: 10, step: "0.1", unit: "%" },
];
const yen = (value: number) => `${value.toLocaleString("ja-JP")}円`;

function calculate(fields: Fields, threeGoals: boolean) {
  const activeKeys = threeGoals ? keys : baseKeys;
  if (activeKeys.some(key => fields[key].trim() === "")) throw new RangeError("空欄を埋めてください");
  const values = Object.fromEntries(activeKeys.map(key => [key, Number(fields[key])])) as ThreeGoalBudgetInputs;
  return threeGoals ? compareThreeGoalBudget(values) : compareDualGoalBudget(values as DualGoalBudgetInputs);
}

export default function BudgetClient() {
  const [fields, setFields] = useState<Fields>(initial);
  const [results, setResults] = useState<ReturnType<typeof compareDualGoalBudget> | null>(null);
  const [threeResults, setThreeResults] = useState<ReturnType<typeof compareThreeGoalBudget> | null>(null);
  const [threeGoals, setThreeGoals] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (!keys.some(key => params.has(key)) && params.get("threeGoals") !== "1") return;
    const useThreeGoals = params.get("threeGoals") === "1";
    const loaded = { ...initial };
    for (const key of keys) if (params.has(key)) loaded[key] = params.get(key) ?? "";
    queueMicrotask(() => {
      setFields(loaded);
      setThreeGoals(useThreeGoals);
      try {
        const output = calculate(loaded, useThreeGoals);
        if (useThreeGoals) setThreeResults(output as ReturnType<typeof compareThreeGoalBudget>);
        else setResults(output as ReturnType<typeof compareDualGoalBudget>);
      } catch { setError("共有URLの数値を確認してください"); }
    });
  }, []);
  const update = (key: keyof Fields, value: string) => { setFields(previous => ({ ...previous, [key]: value })); setResults(null); setThreeResults(null); setError(""); };
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setResults(null); setThreeResults(null); setError("");
    try {
      const output = calculate(fields, threeGoals);
      if (threeGoals) setThreeResults(output as ReturnType<typeof compareThreeGoalBudget>);
      else setResults(output as ReturnType<typeof compareDualGoalBudget>);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "条件を確認してください"); }
  };
  const query = new URLSearchParams((threeGoals ? keys : baseKeys).map(key => [key, fields[key]]));
  if (threeGoals) query.set("threeGoals", "1");
  const initialMonthlyOptions = threeResults ? [
    { label: "早い目標", amount: Number(fields.earlyAllocationYen) },
    { label: "中間目標", amount: Number(fields.middleAllocationYen) },
    { label: "遅い目標", amount: Number(fields.monthlyBudgetYen) - Number(fields.earlyAllocationYen) - Number(fields.middleAllocationYen) },
  ] : results ? [
    { label: "早い目標", amount: Number(fields.earlyAllocationYen) },
    { label: "遅い目標", amount: Number(fields.monthlyBudgetYen) - Number(fields.earlyAllocationYen) },
  ] : [];
  const ownDataHref = (amount: number) => `/tools/own-data?${new URLSearchParams({ monthlyAmount: String(amount), goalBudgetConditions: query.toString() })}`;
  const availableForReallocation = Number(fields.monthlyBudgetYen) - Number(fields.earlyAllocationYen) - Number(fields.middleAllocationYen);
  const shiftYen = threeResults ? Math.min(10_000, availableForReallocation) : 0;
  const alternatives = threeResults && shiftYen > 0 ? [
    { name: "現在の配分", result: threeResults },
    { name: `早い目標へ月${yen(shiftYen)}振替`, result: compareThreeGoalBudget({ ...Object.fromEntries(keys.map(key => [key, Number(fields[key])])) as ThreeGoalBudgetInputs, earlyAllocationYen: Number(fields.earlyAllocationYen) + shiftYen }) },
    { name: `中間目標へ月${yen(shiftYen)}振替`, result: compareThreeGoalBudget({ ...Object.fromEntries(keys.map(key => [key, Number(fields[key])])) as ThreeGoalBudgetInputs, middleAllocationYen: Number(fields.middleAllocationYen) + shiftYen }) },
  ] : [];
  return <section className="space-y-5 border-t border-slate-300 pt-5"><h2 className="text-lg font-medium">期限と予算を入力</h2>
    <label className="flex items-center gap-3"><input type="checkbox" checked={threeGoals} onChange={event => { setThreeGoals(event.target.checked); setResults(null); setThreeResults(null); setError(""); }} className="size-5" />教育・住宅・老後など三つの期限を同時に試す</label>
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">{labels.filter(field => threeGoals || !field.key.startsWith("middle")).map(field => <label key={field.key} className="block font-medium">{field.name}<span className="mt-1 flex items-center gap-2"><input type="number" inputMode="decimal" min={field.min} max={field.max} step={field.step} value={fields[field.key]} onChange={event => update(field.key, event.target.value)} className="min-h-11 min-w-0 w-full rounded-md border border-slate-400 bg-white px-3 text-base" />{field.unit}</span></label>)}<button type="submit" className="min-h-12 rounded-md bg-[#263A53] px-4 py-3 text-white sm:col-span-2">{threeGoals ? "三つの期限で計算する" : "二つの期限で計算する"}</button></form>
    {error && <p role="alert" className="text-red-800">{error}</p>}
    {results && <section role="status" className="space-y-4"><h2 className="text-lg font-medium">二つの目標の不足額</h2>
      <p>現在資産{yen(Number(fields.initialYen))}を早い目標{yen(results.early.initialYen)}、遅い目標{yen(results.later.initialYen)}へ一度だけ配分。最初の{fields.earlyYears}年間は早い目標に{yen(Number(fields.earlyAllocationYen))}、遅い目標に{yen(Number(fields.monthlyBudgetYen) - Number(fields.earlyAllocationYen))}を毎月初めに拠出。早い目標の支払い後は合計予算{yen(Number(fields.monthlyBudgetYen))}を遅い目標へ拠出する仮定です。</p>
      <div className="overflow-x-auto"><table className="w-full min-w-[500px] text-left text-xs"><caption className="pb-2 text-left">独立した二つの資金。現在資産は分割して一度だけ計上し、相互の残高移転はしません</caption><thead><tr className="border-b border-slate-400"><th scope="col">期限</th><th scope="col">現在資産の配分</th><th scope="col">物価反映後の目標</th><th scope="col">期末名目残高</th><th scope="col">不足額</th></tr></thead><tbody>{[{ year: fields.earlyYears, value: results.early }, { year: fields.laterYears, value: results.later }].map(({year, value}) => <tr key={year} className="border-b border-slate-200"><th scope="row" className="py-3">{year}年後</th><td>{yen(value.initialYen)}</td><td>{yen(value.targetYen)}</td><td>{yen(value.projectedYen)}</td><td>{yen(value.shortfallYen)}</td></tr>)}</tbody></table></div>
      <p>予算配分を変えて一方の不足が解消しても、もう一方を自動的に満たすとは限りません。早い目標の資金を実際に支払うことと、遅い目標へ月額を振り替えることは別の操作です。</p>
      <a href={`?${query}`} className="inline-flex min-h-11 items-center underline underline-offset-4">数値条件の共有URLを開く</a>
      {results.later.projectedYen <= 1_000_000_000 ? <p>遅い目標の期末資産を使い始めるときは<Link href={`/tools/withdrawal?${new URLSearchParams({ initialYen: String(results.later.projectedYen), monthlyYen: "100000", years: "30", annualReturnPercent: String(Math.round((((1 + Number(fields.grossAnnualPercent) / 100) * (1 - Number(fields.annualFeePercent) / 100)) - 1) * 100 * 1e6) / 1e6), annualInflationPercent: fields.inflationAnnualPercent })}`} className="underline underline-offset-4">取り崩し試算へ期末名目額を渡す</Link>。支出月額と運用仮定は引き継ぎ先で再確認してください。</p> : <p>期末残高が取り崩し計算機の入力上限を超えています。別の条件で確認してください。</p>}
    </section>}
    {threeResults && <section role="status" className="space-y-4"><h2 className="text-lg font-medium">三つの目標の不足額</h2>
      <p>早い目標・中間目標・遅い目標は独立した資金です。現在資産は{yen(Number(fields.initialYen))}を一度だけ配分し、未配分分は遅い目標に置きます。最初の{fields.earlyYears}年は月額を{threeResults.firstPeriod.map(yen).join("／")}、次の{Number(fields.middleYears) - Number(fields.earlyYears)}年は{threeResults.secondPeriod.map(yen).join("／")}、残りは{threeResults.thirdPeriod.map(yen).join("／")}（早い／中間／遅い順）に配分します。</p>
      <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-left text-xs"><caption className="pb-2 text-left">各目標の支払期限にその資金を使い、残高を次へ移しません</caption><thead><tr className="border-b border-slate-400"><th scope="col">目標</th><th scope="col">現在資産</th><th scope="col">追加元本</th><th scope="col">物価反映後の目標</th><th scope="col">期末名目残高</th><th scope="col">不足額</th></tr></thead><tbody>{([ ["早い", fields.earlyYears, threeResults.early], ["中間", fields.middleYears, threeResults.middle], ["遅い", fields.laterYears, threeResults.later] ] as const).map(([name, years, result]) => <tr key={name} className="border-b border-slate-200"><th scope="row" className="py-3">{name}・{years}年後</th><td>{yen(result.initialYen)}</td><td>{yen(result.contributedYen)}</td><td>{yen(result.targetYen)}</td><td>{yen(result.projectedYen)}</td><td>{yen(result.shortfallYen)}</td></tr>)}</tbody></table></div>
      {alternatives.length > 0 && <div className="overflow-x-auto"><table className="w-full min-w-[460px] text-left text-xs"><caption className="pb-2 text-left">同じ合計月予算・現在資産・年率仮定で、遅い目標の初期月額から振り替えた場合</caption><thead><tr className="border-b border-slate-400"><th scope="col">配分案</th><th scope="col">早い不足額</th><th scope="col">中間不足額</th><th scope="col">遅い不足額</th></tr></thead><tbody>{alternatives.map(({name, result}) => <tr key={name} className="border-b border-slate-200"><th scope="row" className="py-3">{name}</th><td>{yen(result.early.shortfallYen)}</td><td>{yen(result.middle.shortfallYen)}</td><td>{yen(result.later.shortfallYen)}</td></tr>)}</tbody></table></div>}
      <p>期限後に振り替えるのは毎月の予算だけです。実際の支出後に余った残高を次の目標へ移す計算ではありません。振替案の不足額が0でも、価格変動、税金、近い支払いの現金確保を保証しません。</p>
      <a href={`?${query}`} className="inline-flex min-h-11 items-center underline underline-offset-4">三目標の数値条件の共有URLを開く</a>
      {threeResults.later.projectedYen <= 1_000_000_000 && <p>遅い目標の期末資産を使う時期は<Link href={`/tools/withdrawal?${new URLSearchParams({ initialYen: String(threeResults.later.projectedYen), monthlyYen: "100000", years: "30", annualReturnPercent: String(Math.round((((1 + Number(fields.grossAnnualPercent) / 100) * (1 - Number(fields.annualFeePercent) / 100)) - 1) * 100 * 1e6) / 1e6), annualInflationPercent: fields.inflationAnnualPercent })}`} className="underline underline-offset-4">取り崩しへ期末名目額を渡す</Link>。実際の支出額と年率は移動先で確認してください。</p>}
    </section>}
    {initialMonthlyOptions.length > 0 && <section className="space-y-2 border-t border-slate-200 pt-4"><h2 className="font-medium">初期月額を手元の月次データで確かめる</h2>
      <p>各目標へ最初に割り当てた月額だけを渡します。先の期限後の月額振替や将来の想定年率、目標の期末残高は手元データの計算に反映しません。</p>
      <div className="flex flex-wrap gap-4">{initialMonthlyOptions.filter(({ amount }) => Number.isSafeInteger(amount) && amount >= 1 && amount <= 1_000_000).map(({ label, amount }) => <Link className="inline-flex min-h-11 items-center underline underline-offset-4" key={label} href={ownDataHref(amount)}>{label}の初期月額 {yen(amount)}で確認</Link>)}</div>
      <p className="text-xs text-slate-600">0円と100万円を超える月額は、手元データ計算の入力範囲外です。戻り先の数値条件には現在資産などが含まれ、URLを共有すると相手に見えます。貼り付ける月次系列と計算結果はURLへ入れません。</p>
    </section>}
  </section>;
}
