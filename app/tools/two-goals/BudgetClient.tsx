"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { compareDualGoalBudget, compareThreeGoalBudget, compareThreeGoalBudgetChange, compareThreeGoalBudgetReallocations, type DualGoalBudgetInputs, type ThreeGoalBudgetInputs } from "@/lib/dual-goal-budget";
import { withdrawalHandoff } from "@/lib/withdrawal-handoff";

const initial = {
  earlyTargetToday: "3000000", earlyYears: "10", laterTargetToday: "20000000", laterYears: "25",
  monthlyBudgetYen: "60000", earlyAllocationYen: "20000",
  initialYen: "0", earlyInitialYen: "0",
  grossAnnualPercent: "4", annualFeePercent: "0.1", inflationAnnualPercent: "2",
  middleTargetToday: "10000000", middleYears: "15", middleAllocationYen: "20000", middleInitialYen: "0",
};
type Fields = typeof initial;
type ScenarioFields = { changeAfterYears: string; changedBudgetYen: string; pauseAfterYears: string; pauseMonths: string; expenseMonth: string; expenseYen: string; expenseGoal: "early" | "middle" | "later" };
const scenarioInitial: ScenarioFields = { changeAfterYears: "0", changedBudgetYen: "0", pauseAfterYears: "0", pauseMonths: "0", expenseMonth: "0", expenseYen: "0", expenseGoal: "later" };
const scenarioNumbers = ["changeAfterYears", "changedBudgetYen", "pauseAfterYears", "pauseMonths", "expenseMonth", "expenseYen"] as const;
const scenarioLabels: { key: typeof scenarioNumbers[number]; label: string; unit: string }[] = [
  { key: "changeAfterYears", label: "家計月予算を変える時期（0なら変更なし）", unit: "年後" },
  { key: "changedBudgetYen", label: "変更後の毎月合計予算", unit: "円" },
  { key: "pauseAfterYears", label: "積立を停止する時期", unit: "年後" },
  { key: "pauseMonths", label: "積立停止の長さ（0なら停止なし）", unit: "か月" },
  { key: "expenseMonth", label: "別の一時支出月（0なら支出なし）", unit: "か月目" },
  { key: "expenseYen", label: "別の一時支出額", unit: "円" },
];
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
function calculateScenario(fields: Fields, scenario: ScenarioFields) {
  if (scenarioNumbers.some(key => scenario[key].trim() === "")) throw new RangeError("家計変更の空欄を埋めてください");
  const values = Object.fromEntries(keys.map(key => [key, Number(fields[key])])) as ThreeGoalBudgetInputs;
  return compareThreeGoalBudgetChange(values, { ...Object.fromEntries(scenarioNumbers.map(key => [key, Number(scenario[key])])), expenseGoal: scenario.expenseGoal } as Parameters<typeof compareThreeGoalBudgetChange>[1]);
}

export default function BudgetClient() {
  const [fields, setFields] = useState<Fields>(initial);
  const [results, setResults] = useState<ReturnType<typeof compareDualGoalBudget> | null>(null);
  const [threeResults, setThreeResults] = useState<ReturnType<typeof compareThreeGoalBudget> | null>(null);
  const [threeGoals, setThreeGoals] = useState(false);
  const [scenario, setScenario] = useState<ScenarioFields>(scenarioInitial);
  const [scenarioResult, setScenarioResult] = useState<ReturnType<typeof compareThreeGoalBudgetChange> | null>(null);
  const [scenarioError, setScenarioError] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (!keys.some(key => params.has(key)) && params.get("threeGoals") !== "1") return;
    const useThreeGoals = params.get("threeGoals") === "1";
    const loaded = { ...initial };
    for (const key of keys) if (params.has(key)) loaded[key] = params.get(key) ?? "";
    const loadedScenario = { ...scenarioInitial };
    for (const key of scenarioNumbers) if (params.has(key)) loadedScenario[key] = params.get(key) ?? "";
    if (["early", "middle", "later"].includes(params.get("expenseGoal") ?? "")) loadedScenario.expenseGoal = params.get("expenseGoal") as ScenarioFields["expenseGoal"];
    queueMicrotask(() => {
      setFields(loaded);
      setThreeGoals(useThreeGoals);
      setScenario(loadedScenario);
      try {
        const output = calculate(loaded, useThreeGoals);
        if (useThreeGoals) setThreeResults(output as ReturnType<typeof compareThreeGoalBudget>);
        else setResults(output as ReturnType<typeof compareDualGoalBudget>);
        if (useThreeGoals && params.get("scenario") === "1") setScenarioResult(calculateScenario(loaded, loadedScenario));
      } catch { setError("共有URLの数値を確認してください"); }
    });
  }, []);
  const update = (key: keyof Fields, value: string) => { setFields(previous => ({ ...previous, [key]: value })); setResults(null); setThreeResults(null); setScenarioResult(null); setError(""); };
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setResults(null); setThreeResults(null); setScenarioResult(null); setError("");
    try {
      const output = calculate(fields, threeGoals);
      if (threeGoals) setThreeResults(output as ReturnType<typeof compareThreeGoalBudget>);
      else setResults(output as ReturnType<typeof compareDualGoalBudget>);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "条件を確認してください"); }
  };
  const query = new URLSearchParams((threeGoals ? keys : baseKeys).map(key => [key, fields[key]]));
  if (threeGoals) query.set("threeGoals", "1");
  const scenarioQuery = new URLSearchParams(query);
  if (threeGoals && scenarioResult) {
    scenarioQuery.set("scenario", "1");
    for (const key of scenarioNumbers) scenarioQuery.set(key, scenario[key]);
    scenarioQuery.set("expenseGoal", scenario.expenseGoal);
  }
  const initialMonthlyOptions = threeResults ? [
    { label: "早い目標", amount: Number(fields.earlyAllocationYen) },
    { label: "中間目標", amount: Number(fields.middleAllocationYen) },
    { label: "遅い目標", amount: Number(fields.monthlyBudgetYen) - Number(fields.earlyAllocationYen) - Number(fields.middleAllocationYen) },
  ] : results ? [
    { label: "早い目標", amount: Number(fields.earlyAllocationYen) },
    { label: "遅い目標", amount: Number(fields.monthlyBudgetYen) - Number(fields.earlyAllocationYen) },
  ] : [];
  const ownDataHref = (amount: number, scope?: "total") => `/tools/own-data?${new URLSearchParams({ monthlyAmount: String(amount), goalBudgetConditions: scenarioQuery.toString(), ...(scope ? { goalBudgetScope: scope } : {}) })}`;
  const availableForReallocation = Number(fields.monthlyBudgetYen) - Number(fields.earlyAllocationYen) - Number(fields.middleAllocationYen);
  const shiftYen = threeResults ? Math.min(10_000, availableForReallocation) : 0;
  const withdrawalFor = (nominalYen: number) => withdrawalHandoff(nominalYen, Number(fields.grossAnnualPercent), Number(fields.annualFeePercent), Number(fields.inflationAnnualPercent));
  const scenarioUnfundedYen = scenarioResult ? scenarioResult.early.extraExpenseUnfundedYen + scenarioResult.middle.extraExpenseUnfundedYen + scenarioResult.later.extraExpenseUnfundedYen : 0;
  const scenarioWithdrawal = scenarioResult && scenarioUnfundedYen === 0 && scenarioResult.later.projectedYen <= 1_000_000_000
    ? withdrawalFor(scenarioResult.later.projectedYen) : null;
  const alternatives = threeResults && shiftYen > 0 ? [
    { name: "現在の配分", result: threeResults },
    { name: `早い目標へ月${yen(shiftYen)}振替`, result: compareThreeGoalBudget({ ...Object.fromEntries(keys.map(key => [key, Number(fields[key])])) as ThreeGoalBudgetInputs, earlyAllocationYen: Number(fields.earlyAllocationYen) + shiftYen }) },
    { name: `中間目標へ月${yen(shiftYen)}振替`, result: compareThreeGoalBudget({ ...Object.fromEntries(keys.map(key => [key, Number(fields[key])])) as ThreeGoalBudgetInputs, middleAllocationYen: Number(fields.middleAllocationYen) + shiftYen }) },
  ] : [];
  const changedAlternatives = scenarioResult && shiftYen > 0 ? compareThreeGoalBudgetReallocations(
    Object.fromEntries(keys.map(key => [key, Number(fields[key])])) as ThreeGoalBudgetInputs,
    { ...Object.fromEntries(scenarioNumbers.map(key => [key, Number(scenario[key])])), expenseGoal: scenario.expenseGoal } as Parameters<typeof compareThreeGoalBudgetChange>[1],
    shiftYen,
  ) : null;
  return <section className="space-y-5 border-t border-slate-300 pt-5"><h2 className="text-lg font-medium">期限と予算を入力</h2>
    <label className="flex items-center gap-3"><input type="checkbox" checked={threeGoals} onChange={event => { setThreeGoals(event.target.checked); setResults(null); setThreeResults(null); setScenarioResult(null); setError(""); }} className="size-5" />教育・住宅・老後など三つの期限を同時に試す</label>
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">{labels.filter(field => threeGoals || !field.key.startsWith("middle")).map(field => <label key={field.key} className="block font-medium">{field.name}<span className="mt-1 flex items-center gap-2"><input type="number" inputMode="decimal" min={field.min} max={field.max} step={field.step} value={fields[field.key]} onChange={event => update(field.key, event.target.value)} className="min-h-11 min-w-0 w-full rounded-md border border-slate-400 bg-white px-3 text-base" />{field.unit}</span></label>)}<button type="submit" className="min-h-12 rounded-md bg-[#263A53] px-4 py-3 text-white sm:col-span-2">{threeGoals ? "三つの期限で計算する" : "二つの期限で計算する"}</button></form>
    {error && <p role="alert" className="text-red-800">{error}</p>}
    {results && <section role="status" className="space-y-4"><h2 className="text-lg font-medium">二つの目標の不足額</h2>
      <p>現在資産{yen(Number(fields.initialYen))}を早い目標{yen(results.early.initialYen)}、遅い目標{yen(results.later.initialYen)}へ一度だけ配分。最初の{fields.earlyYears}年間は早い目標に{yen(Number(fields.earlyAllocationYen))}、遅い目標に{yen(Number(fields.monthlyBudgetYen) - Number(fields.earlyAllocationYen))}を毎月初めに拠出。早い目標の支払い後は合計予算{yen(Number(fields.monthlyBudgetYen))}を遅い目標へ拠出する仮定です。</p>
      <div className="overflow-x-auto"><table className="w-full min-w-[500px] text-left text-xs"><caption className="pb-2 text-left">独立した二つの資金。現在資産は分割して一度だけ計上し、相互の残高移転はしません</caption><thead><tr className="border-b border-slate-400"><th scope="col">期限</th><th scope="col">現在資産の配分</th><th scope="col">物価反映後の目標</th><th scope="col">期末名目残高</th><th scope="col">不足額</th></tr></thead><tbody>{[{ year: fields.earlyYears, value: results.early }, { year: fields.laterYears, value: results.later }].map(({year, value}) => <tr key={year} className="border-b border-slate-200"><th scope="row" className="py-3">{year}年後</th><td>{yen(value.initialYen)}</td><td>{yen(value.targetYen)}</td><td>{yen(value.projectedYen)}</td><td>{yen(value.shortfallYen)}</td></tr>)}</tbody></table></div>
      {[results.early, results.later].some(value => value.shortfallYen > 0 && value.targetYen === value.projectedYen) && <p className="text-sm">目標と残高は円単位の表示では同額ですが、丸める前の額は目標に届いていません。不足額は切り上げて表示しています。</p>}
      <p>予算配分を変えて一方の不足が解消しても、もう一方を自動的に満たすとは限りません。早い目標の資金を実際に支払うことと、遅い目標へ月額を振り替えることは別の操作です。</p>
      <a href={`?${query}`} className="inline-flex min-h-11 items-center underline underline-offset-4">数値条件の共有URLを開く</a>
      {results.later.projectedYen <= 1_000_000_000 ? <p>遅い目標の期末資産を使い始めるときは<Link href={withdrawalFor(results.later.projectedYen).href} className="underline underline-offset-4">取り崩し試算へ期末名目額を渡す</Link>。{withdrawalFor(results.later.projectedYen).rateNeedsInput ? "元の年率と費用から求めた費用控除後年率が移動先の入力範囲外です。年率を移動先で設定してください。" : "費用控除後の年率を一度だけ渡します。"}支出月額と運用仮定は引き継ぎ先で再確認してください。</p> : <p>期末残高が取り崩し計算機の入力上限を超えています。別の条件で確認してください。</p>}
    </section>}
    {threeResults && <section role="status" className="space-y-4"><h2 className="text-lg font-medium">三つの目標の不足額</h2>
      <p>早い目標・中間目標・遅い目標は独立した資金です。現在資産は{yen(Number(fields.initialYen))}を一度だけ配分し、未配分分は遅い目標に置きます。最初の{fields.earlyYears}年は月額を{threeResults.firstPeriod.map(yen).join("／")}、次の{Number(fields.middleYears) - Number(fields.earlyYears)}年は{threeResults.secondPeriod.map(yen).join("／")}、残りは{threeResults.thirdPeriod.map(yen).join("／")}（早い／中間／遅い順）に配分します。</p>
      <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-left text-xs"><caption className="pb-2 text-left">各目標の支払期限にその資金を使い、残高を次へ移しません</caption><thead><tr className="border-b border-slate-400"><th scope="col">目標</th><th scope="col">現在資産</th><th scope="col">追加元本</th><th scope="col">物価反映後の目標</th><th scope="col">期末名目残高</th><th scope="col">不足額</th></tr></thead><tbody>{([ ["早い", fields.earlyYears, threeResults.early], ["中間", fields.middleYears, threeResults.middle], ["遅い", fields.laterYears, threeResults.later] ] as const).map(([name, years, result]) => <tr key={name} className="border-b border-slate-200"><th scope="row" className="py-3">{name}・{years}年後</th><td>{yen(result.initialYen)}</td><td>{yen(result.contributedYen)}</td><td>{yen(result.targetYen)}</td><td>{yen(result.projectedYen)}</td><td>{yen(result.shortfallYen)}</td></tr>)}</tbody></table></div>
      {[threeResults.early, threeResults.middle, threeResults.later].some(value => value.shortfallYen > 0 && value.targetYen === value.projectedYen) && <p className="text-sm">目標と残高は円単位の表示では同額ですが、丸める前の額は目標に届いていません。不足額は切り上げて表示しています。</p>}
      {alternatives.length > 0 && <div className="overflow-x-auto"><table className="w-full min-w-[460px] text-left text-xs"><caption className="pb-2 text-left">同じ合計月予算・現在資産・年率仮定で、遅い目標の初期月額から振り替えた場合</caption><thead><tr className="border-b border-slate-400"><th scope="col">配分案</th><th scope="col">早い不足額</th><th scope="col">中間不足額</th><th scope="col">遅い不足額</th></tr></thead><tbody>{alternatives.map(({name, result}) => <tr key={name} className="border-b border-slate-200"><th scope="row" className="py-3">{name}</th><td>{yen(result.early.shortfallYen)}</td><td>{yen(result.middle.shortfallYen)}</td><td>{yen(result.later.shortfallYen)}</td></tr>)}</tbody></table></div>}
      <p>期限後に振り替えるのは毎月の予算だけです。実際の支出後に余った残高を次の目標へ移す計算ではありません。振替案の不足額が0でも、価格変動、税金、近い支払いの現金確保を保証しません。</p>
      <a href={`?${query}`} className="inline-flex min-h-11 items-center underline underline-offset-4">三目標の数値条件の共有URLを開く</a>
      {threeResults.later.projectedYen <= 1_000_000_000 && <p>遅い目標の期末資産を使う時期は<Link href={withdrawalFor(threeResults.later.projectedYen).href} className="underline underline-offset-4">取り崩しへ期末名目額を渡す</Link>。{withdrawalFor(threeResults.later.projectedYen).rateNeedsInput ? "元の年率と費用から求めた費用控除後年率が移動先の入力範囲外です。年率を移動先で設定してください。" : "費用控除後の年率を一度だけ渡します。"}実際の支出額と年率は移動先で確認してください。</p>}
    </section>}
    {threeResults && <section className="space-y-3 border-t border-slate-200 pt-4"><h2 className="font-medium">家計が変わった場合の三目標</h2>
      <p className="text-sm leading-7">上の配分を基準に、将来の月予算変更、積立停止、目標と別の一時支出を一緒に試します。月予算を変更した後は、その時点で有効な三目標への配分比率を保ちます。1円単位の端数は以降の月に各目標へ順に配分し、月予算の合計を変えません。停止中は三目標とも拠出0円です。</p>
      <form onSubmit={event => { event.preventDefault(); setScenarioResult(null); setScenarioError(""); try { setScenarioResult(calculateScenario(fields, scenario)); } catch (cause) { setScenarioError(cause instanceof Error ? cause.message : "家計変更の条件を確認してください"); } }} className="grid gap-3 sm:grid-cols-2">
        {scenarioLabels.map(field => <label key={field.key} className="block text-sm font-medium">{field.label}<span className="mt-1 flex items-center gap-2"><input type="number" min="0" step="1" inputMode="numeric" value={scenario[field.key]} onChange={event => { setScenario(previous => ({ ...previous, [field.key]: event.target.value })); setScenarioResult(null); setScenarioError(""); }} className="min-h-11 min-w-0 w-full rounded-md border border-slate-400 bg-white px-3 text-base" />{field.unit}</span></label>)}
        <label className="block text-sm font-medium">一時支出を引く資金<select className="mt-1 min-h-11 w-full rounded-md border border-slate-400 bg-white px-3" value={scenario.expenseGoal} onChange={event => { setScenario(previous => ({ ...previous, expenseGoal: event.target.value as ScenarioFields["expenseGoal"] })); setScenarioResult(null); }}><option value="early">早い目標</option><option value="middle">中間目標</option><option value="later">遅い目標</option></select></label>
        <button type="submit" className="min-h-12 rounded-md bg-[#263A53] px-4 py-3 text-white sm:col-span-2">家計変更後の不足額を計算する</button>
      </form>
      <p className="text-xs text-slate-600">別の一時支出を設定しない場合は支出月・金額をともに0にし、設定する場合は両方を指定してください。</p>
      {scenarioError && <p role="alert" className="text-sm text-red-800">{scenarioError}</p>}
      {scenarioResult && <div role="status" className="space-y-3"><div className="overflow-x-auto"><table className="w-full min-w-[560px] text-left text-xs"><caption className="pb-2 text-left">同じ目標額と年率。差額は変更後−変更前で、支出は指定した一つの資金だけから引く</caption><thead><tr className="border-b border-slate-400"><th scope="col">目標</th><th scope="col">変更前の不足額</th><th scope="col">追加元本の差</th><th scope="col">期末残高の差</th><th scope="col">別の支出・不足</th><th scope="col">変更後の不足額</th><th scope="col">不足額の差</th></tr></thead><tbody>{(["early", "middle", "later"] as const).map((goal, index) => <tr key={goal} className="border-b border-slate-200"><th scope="row" className="py-3">{["早い", "中間", "遅い"][index]}</th><td>{yen(threeResults[goal].shortfallYen)}</td><td>{yen(scenarioResult[goal].contributedDifferenceYen)}</td><td>{yen(scenarioResult[goal].projectedDifferenceYen)}</td><td>{yen(scenarioResult[goal].extraExpensePaidYen)}・{yen(scenarioResult[goal].extraExpenseUnfundedYen)}</td><td>{yen(scenarioResult[goal].shortfallYen)}</td><td>{yen(scenarioResult[goal].shortfallDifferenceYen)}</td></tr>)}</tbody></table></div>
        {changedAlternatives && <div className="overflow-x-auto"><table className="w-full min-w-[540px] text-left text-xs"><caption className="pb-2 text-left">同じ家計変更・積立停止・一時支出で、遅い目標の初期月額から月{yen(shiftYen)}を振り替えた場合</caption><thead><tr className="border-b border-slate-400"><th scope="col">配分案</th><th scope="col">早い不足額</th><th scope="col">中間不足額</th><th scope="col">遅い不足額</th><th scope="col">一時支出の未払額</th></tr></thead><tbody>{([
          ["現在の配分", changedAlternatives.current],
          ["早い目標へ振替", changedAlternatives.early],
          ["中間目標へ振替", changedAlternatives.middle],
        ] as const).map(([name, result]) => <tr key={name} className="border-b border-slate-200"><th scope="row" className="py-3">{name}</th><td>{yen(result.early.shortfallYen)}</td><td>{yen(result.middle.shortfallYen)}</td><td>{yen(result.later.shortfallYen)}</td><td>{yen(result[scenario.expenseGoal].extraExpenseUnfundedYen)}</td></tr>)}</tbody></table></div>}
        {changedAlternatives && <p className="text-xs leading-6 text-slate-600">振替は最初の期間から適用し、家計予算を変えた後も各案の配分比率を維持します。各案で家計の合計月額、現在資産、停止月、一時支出の条件は同じです。期限後は毎月の配分だけを次の目標へ移し、残高は移しません。</p>}
        <p className="text-xs leading-6 text-slate-600">不足額がもともと0円なら残高が減っても不足額差が0円のことがあります。期末残高差と不足額差を両方確認してください。三資金の残高は別々に管理し、費用と物価を追加で重ねません。</p>
        <p className="text-xs leading-6 text-slate-600">一時支出は指定月の月初、当月の積立前にその目標の残高から1円単位で支払います。円未満の残高は支払いに充てず運用資産に残し、支払えない額は別に表示します。負の資産にはしません。この支出を元の目標額に含めて入力した場合は二重計上になるため、別の支出として確かめるときだけ設定してください。年率は一定の仮定で、実際の過去系列や将来予測ではありません。</p>
        {scenarioWithdrawal ? <p className="text-sm leading-7">家計変更・停止・別の支出を反映した遅い目標の期末名目残高{yen(scenarioResult.later.projectedYen)}を<Link href={scenarioWithdrawal.href} className="underline underline-offset-4">変更後の残高で取り崩し試算へ渡す</Link>。{scenarioWithdrawal.rateNeedsInput ? "費用控除後年率が移動先の入力範囲外なので、年率は移動先で設定してください。" : "年率費用は一度だけ控除した年率を渡します。"}最初の取崩月額は引き継ぎません。遅い目標額を実際に支払う場合、支払後に使える資産へ移動先で直してください。</p> : scenarioUnfundedYen > 0 ? <p className="text-xs leading-6 text-slate-600">別の一時支出に未払額{yen(scenarioUnfundedYen)}があります。未払の資金手当てを確認するまで、期末残高を取り崩し開始資産へ自動転記しません。</p> : scenarioResult.later.projectedYen > 1_000_000_000 ? <p className="text-xs leading-6 text-slate-600">変更後の期末残高が取り崩し計算機の入力上限を超えているため、自動転記できません。</p> : null}
        <a href={`?${scenarioQuery}`} className="inline-flex min-h-11 items-center underline underline-offset-4">家計変更も含む数値条件の共有URL</a>
      </div>}
    </section>}
    {initialMonthlyOptions.length > 0 && <section className="space-y-2 border-t border-slate-200 pt-4"><h2 className="font-medium">初期月額を手元の月次データで確かめる</h2>
      <p>各目標へ最初に割り当てた月額だけを渡します。先の期限後の月額振替や将来の想定年率、目標の期末残高は手元データの計算に反映しません。</p>
      <div className="flex flex-wrap gap-4">{initialMonthlyOptions.filter(({ amount }) => Number.isSafeInteger(amount) && amount >= 1 && amount <= 1_000_000).map(({ label, amount }) => <Link className="inline-flex min-h-11 items-center underline underline-offset-4" key={label} href={ownDataHref(amount)}>{label}の初期月額 {yen(amount)}で確認</Link>)}</div>
      {threeResults && Number(fields.monthlyBudgetYen) >= 1 && Number(fields.monthlyBudgetYen) <= 1_000_000 && <p><Link className="inline-flex min-h-11 items-center underline underline-offset-4" href={ownDataHref(Number(fields.monthlyBudgetYen), "total")}>三目標の合計月予算 {yen(Number(fields.monthlyBudgetYen))} を手元の月次データで確認</Link></p>}
      {threeResults && <p className="text-xs leading-6 text-slate-600">合計月予算から調べた場合、家計変更の月額と積立停止の開始月が三目標計算機の年単位の入力に一致すれば、数値条件を戻して比べられます。手元系列と過去の残高は引き継ぎません。</p>}
      <p className="text-xs text-slate-600">0円と100万円を超える月額は、手元データ計算の入力範囲外です。戻り先の数値条件には現在資産などが含まれ、URLを共有すると相手に見えます。貼り付ける月次系列と計算結果はURLへ入れません。</p>
    </section>}
  </section>;
}
