"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PlannerSteps from "../PlannerSteps";
import { compareFeeHorizons, compareReturnScenarios, compareStartDelay, evaluateMonthlyBudget, projectGoal, type GoalInputs } from "@/lib/goal-fee-simulation";
import { NISA_LIMITS, NISA_SYSTEM_DISCLAIMER, formatManEn } from "@/lib/nisa";

const defaults: GoalInputs = {
  targetToday: 30_000_000, years: 20, grossAnnualPercent: 4,
  inflationAnnualPercent: 2, annualFeeLowPercent: 0.1, annualFeeHighPercent: 1,
};
const keys = Object.keys(defaults) as (keyof GoalInputs)[];
const yen = (value: number) => `${value.toLocaleString("ja-JP")}円`;
const scenarios = [
  { label: "教育資金の例", targetToday: 8_000_000, years: 15 },
  { label: "老後資金の例", targetToday: 30_000_000, years: 25 },
] as const;

export default function GoalCostClient() {
  const [fields, setFields] = useState<Record<keyof GoalInputs, string>>(
    Object.fromEntries(keys.map(key => [key, String(defaults[key])])) as Record<keyof GoalInputs, string>,
  );
  const [result, setResult] = useState<ReturnType<typeof projectGoal> | null>(null);
  const [monthlyBudget, setMonthlyBudget] = useState("50000");
  const delayedStart = result ? compareStartDelay(Object.fromEntries(keys.map(key => [key, Number(fields[key])])) as GoalInputs) : null;
  const [error, setError] = useState("");
  const [shareStatus, setShareStatus] = useState("");
  const updateField = (key: keyof GoalInputs, value: string) => {
    setFields(previous => ({ ...previous, [key]: value }));
    setResult(null); setError(""); setShareStatus("");
  };

  useEffect(() => {
    const readSharedURL = () => {
      const params = new URLSearchParams(location.search);
      if (!keys.some(key => params.has(key))) return;
      const next = Object.fromEntries(keys.map(key => [key, params.get(key) ?? String(defaults[key])])) as Record<keyof GoalInputs, string>;
      // A malformed shared link must not leave an earlier valid result attached
      // to invalid input; the result panel also calculates the delayed start.
      setResult(null);
      setError("");
      setFields(next);
      setMonthlyBudget(params.get("monthlyBudget") ?? "50000");
      try {
        if (keys.some(key => next[key].trim() === "")) throw new RangeError("空欄があります");
        setResult(projectGoal(Object.fromEntries(keys.map(key => [key, Number(next[key])])) as GoalInputs));
      }
      catch { setError("共有URLの条件が不正です。数値を確認してください。"); }
    };
    // The queued callback runs after mount, and popstate keeps shared URLs usable.
    queueMicrotask(readSharedURL);
    window.addEventListener("popstate", readSharedURL);
    return () => window.removeEventListener("popstate", readSharedURL);
  }, []);

  function calculate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setResult(null); setError(""); setShareStatus("");
    if (keys.some(key => fields[key].trim() === "")) { setError("すべての条件を入力してください"); return; }
    try { setResult(projectGoal(Object.fromEntries(keys.map(key => [key, Number(fields[key])])) as GoalInputs)); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "数値を確認してください"); }
  }

  async function share() {
    if (!result) return;
    const url = new URL(location.pathname, location.origin);
    for (const key of keys) url.searchParams.set(key, fields[key]);
    url.searchParams.set("monthlyBudget", monthlyBudget);
    try { await navigator.clipboard.writeText(url.toString()); setShareStatus("条件付きの共有URLをコピーしました"); }
    catch { setShareStatus("コピーできませんでした。ブラウザの共有機能をご利用ください"); }
  }

  const inputs: { key: keyof GoalInputs; label: string; min: number; max: number; step: string; suffix: string }[] = [
    { key: "targetToday", label: "今の価値で必要な目標額", min: 100000, max: 100000000, step: "1", suffix: "円" },
    { key: "years", label: "積立する期間", min: 1, max: 40, step: "1", suffix: "年" },
    { key: "grossAnnualPercent", label: "費用を引く前の想定年率", min: -20, max: 20, step: "0.1", suffix: "%" },
    { key: "inflationAnnualPercent", label: "想定する物価上昇率", min: -2, max: 10, step: "0.1", suffix: "%" },
    { key: "annualFeeLowPercent", label: "比較する年率費用A", min: 0, max: 5, step: "0.01", suffix: "%" },
    { key: "annualFeeHighPercent", label: "比較する年率費用B", min: 0, max: 5, step: "0.01", suffix: "%" },
  ];

  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]">
    <div className="mx-auto max-w-3xl space-y-6">
      <Link href="/tools/plan" className="text-sm underline underline-offset-4">資産計画の入口へ戻る</Link>
      <PlannerSteps current="goal" />
      <header className="space-y-3"><p className="text-xs text-slate-600">実績データを使わない試算</p>
        <h1 className="text-2xl font-semibold leading-snug sm:text-3xl">信託報酬の長期差と必要積立額を計算</h1>
        <p className="text-sm leading-7 text-slate-700">将来の目標額を今の購買力で指定し、物価上昇と運用費用の仮定を変えて必要な月額を比較します。実在商品の過去実績や将来予測ではありません。</p></header>
      <div className="flex flex-wrap items-center gap-2" aria-label="入力例">
        <span className="mr-1 text-sm text-slate-600">入力例</span>
        {scenarios.map(scenario => <button type="button" key={scenario.label} className="min-h-11 rounded-md border border-slate-400 bg-white px-3 text-sm text-[#263A53]" onClick={() => {
          setFields(previous => ({ ...previous, targetToday: String(scenario.targetToday), years: String(scenario.years) }));
          setResult(null); setError(""); setShareStatus("");
        }}>{scenario.label}</button>)}
      </div>
      <form onSubmit={calculate} className="grid grid-cols-1 gap-4 border-y border-slate-300 py-5 sm:grid-cols-2">
        {inputs.map(({ key, label, min, max, step, suffix }) => <label key={key} className="block text-sm font-medium">{label}
          <span className="mt-2 flex items-center gap-2"><input type="number" inputMode="decimal" min={min} max={max} step={step} required value={fields[key]} onChange={e => updateField(key, e.target.value)} className="min-h-11 min-w-0 w-full rounded-md border border-slate-400 bg-white px-3 font-normal" /><span>{suffix}</span></span></label>)}
        <button type="submit" className="min-h-12 rounded-md bg-[#263A53] px-4 py-3 font-semibold text-white sm:col-span-2">必要な月額を比較する</button>
      </form>
      {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{error}</p>}
      {result && <section aria-live="polite" className="space-y-4 border-b border-slate-300 pb-6">
        <h2 className="text-xl font-semibold">同じ目標額まで積み立てる場合</h2>
        <p className="text-sm">現在の{yen(Number(fields.targetToday))}に相当する将来の目標額：<strong>{yen(result.nominalTarget)}</strong></p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="border-l-2 border-[#526D82] pl-4"><h3 className="font-medium">費用A：年{fields.annualFeeLowPercent}%</h3><p className="mt-2 text-2xl font-semibold tabular-nums">月{yen(result.monthlyA)}</p><p className="text-xs">積立元本 {yen(result.contributionA)}</p></div>
          <div className="border-l-2 border-slate-400 pl-4"><h3 className="font-medium">費用B：年{fields.annualFeeHighPercent}%</h3><p className="mt-2 text-2xl font-semibold tabular-nums">月{yen(result.monthlyB)}</p><p className="text-xs">積立元本 {yen(result.contributionB)}</p></div>
        </div>
        <p className="text-sm font-bold">{result.monthlyDifference === 0 ? "AとBの必要月額は同じです" : `費用${result.monthlyDifference > 0 ? "B" : "A"}の必要月額が、費用${result.monthlyDifference > 0 ? "A" : "B"}より${yen(Math.abs(result.monthlyDifference))}多い計算です`}</p>
        <div className="space-y-3 border-l-2 border-[#236B8E] bg-white px-4 py-4 text-sm leading-7">
          <label className="block font-medium" htmlFor="monthly-budget">実際に毎月出せる額を入力</label>
          <div className="flex items-center gap-2"><input id="monthly-budget" type="number" inputMode="numeric" min="0" max="10000000" step="1" value={monthlyBudget} onChange={event => setMonthlyBudget(event.target.value)} className="min-h-11 min-w-0 w-full max-w-48 rounded-md border border-slate-400 bg-white px-3 text-base" /><span>円／月</span></div>
          <div className="flex flex-wrap gap-2" aria-label="月額予算の入力例">{[10_000, 30_000, 50_000, 100_000].map(amount => <button key={amount} type="button" aria-pressed={monthlyBudget === String(amount)} onClick={() => { setMonthlyBudget(String(amount)); setShareStatus(""); }} className={`min-h-11 rounded-md border px-3 text-sm ${monthlyBudget === String(amount) ? "border-[#263A53] bg-[#263A53] text-white" : "border-slate-400 bg-white text-[#263A53]"}`}>月{(amount / 10_000).toLocaleString("ja-JP")}万円</button>)}</div>
          {monthlyBudget !== "" && Number.isSafeInteger(Number(monthlyBudget)) && Number(monthlyBudget) >= 0 && Number(monthlyBudget) <= 10_000_000 ? (() => {
            const assumptions = Object.fromEntries(keys.map(key => [key, Number(fields[key])])) as GoalInputs;
            const budget = evaluateMonthlyBudget(assumptions, Number(monthlyBudget));
            const rates = compareReturnScenarios(assumptions, Number(monthlyBudget));
            const feeHorizons = compareFeeHorizons(assumptions, Number(monthlyBudget));
            return <div role="status" className="space-y-3"><p>この額を同じ期間積み立てる仮定では、費用Aの到達額は<strong>{yen(budget.projectedA)}</strong>（{budget.shortfallA ? `目標まで不足 ${yen(budget.shortfallA)}` : "目標以上"}）、費用Bは<strong>{yen(budget.projectedB)}</strong>（{budget.shortfallB ? `目標まで不足 ${yen(budget.shortfallB)}` : "目標以上"}）です。</p>
              <div className="overflow-x-auto"><table className="w-full min-w-[320px] border-collapse text-left text-xs"><caption className="py-2 text-left font-medium">同じ月額・費用A・期間で利回りだけ変える仮定</caption><thead><tr><th scope="col" className="py-2">想定年率</th><th scope="col">将来の名目額</th><th scope="col">今の購買力</th></tr></thead><tbody>{rates.map(rate => <tr key={rate.grossAnnualPercent} className="border-t border-slate-200"><th scope="row" className="py-2 font-medium">{rate.grossAnnualPercent}%</th><td>{yen(rate.nominalYen)}</td><td>{yen(rate.realYen)}</td></tr>)}</tbody></table><p className="text-xs">3条件とも積立元本は{yen(rates[0].contributedYen)}。年率は実績や予測ではありません。物価上昇率は共通の入力値です。</p></div>
              <div className="overflow-x-auto"><table className="w-full min-w-[580px] border-collapse text-left text-xs"><caption className="py-2 text-left font-medium">同じ月額・想定利回りで比較する費用の長期差</caption><thead><tr><th scope="col">期間</th><th scope="col">費用A<br />名目／今の購買力</th><th scope="col">費用B<br />名目／今の購買力</th><th scope="col">AとBの差</th><th scope="col">累積費用 A／B</th><th scope="col">複利の差 A／B</th></tr></thead><tbody>{feeHorizons.map(row => <tr key={row.years} className="border-t border-slate-200"><th scope="row" className="py-2 font-medium">{row.years}年</th><td>{yen(row.a.nominalYen)}<br />{yen(row.a.realYen)}</td><td>{yen(row.b.nominalYen)}<br />{yen(row.b.realYen)}</td><td>{yen(row.differenceYen)}</td><td>{yen(row.a.directFeesYen)}／{yen(row.b.directFeesYen)}</td><td>{yen(row.a.compoundingEffectYen)}／{yen(row.b.compoundingEffectYen)}</td></tr>)}</tbody></table><p className="text-xs leading-6">累積費用は各月の差引額の合計、複利の差は費用ゼロの場合との差からその累積費用を引いた額。運用損失を費用と呼ばず、負の利回りなら複利の差は負にもなります。10・20・30年は同じ入力月額での別の到達時点です。</p></div>
              {([ ["A", budget.projectedA], ["B", budget.projectedB] ] as const).map(([label, projected]) => <div key={label}><p className="text-xs">費用{label}：将来目標額に対する到達割合 {Math.round(projected / result.nominalTarget * 100)}%</p><div role="progressbar" aria-label={`費用${label}の目標到達割合`} aria-valuenow={Math.min(100, Math.round(projected / result.nominalTarget * 100))} aria-valuemin={0} aria-valuemax={100} className="mt-1 h-3 overflow-hidden rounded-full bg-slate-200"><div className="h-full bg-[#236B8E]" style={{ width: `${Math.min(100, projected / result.nominalTarget * 100)}%` }} /></div></div>)}</div>;
          })() : <p role="alert">毎月の予算は0〜1,000万円の整数で入力してください。</p>}
          <p className="text-xs text-slate-600">収入や生活費の適正額は判定しません。毎月初めの拠出、一定年率・一定費用・一定物価上昇率を仮定した概算です。</p>
        </div>
        <p className="text-xs leading-6 text-slate-600">月額は1円単位で切り上げています。費用以外の想定年率と積立期間は両条件で同じです。</p>
        {delayedStart && <aside className="space-y-2 border-l-2 border-[#236B8E] bg-white px-4 py-4 text-sm leading-7" aria-label="開始時期による必要月額">
          <h3 className="font-bold">開始を5年遅らせると</h3>
          <p>同じ到達年・同じ将来目標額・費用Aの条件で、今始めるなら月{yen(delayedStart.monthlyNow)}、5年後からなら月{yen(delayedStart.monthlyDelayed)}。必要月額は{yen(delayedStart.increasePerMonth)}増えます。</p>
          <p className="text-xs text-slate-600">待つ5年間に積立や運用をしない仮定です。到達時期を5年後ろにずらした比較ではありません。値動きや待機資金の利息は含みません。</p>
        </aside>}
        <div className="space-y-3 border-t border-slate-200 pt-4 text-sm" aria-label="必要積立額の比較">
          {([ ["費用A", result.monthlyA], ["費用B", result.monthlyB] ] as const).map(([label, amount]) =>
            <div key={label} className="grid grid-cols-[4rem_1fr] items-center gap-2"><span>{label}</span><div className="h-5 rounded-sm bg-slate-100"><div className="h-5 rounded-sm bg-[#526D82]" style={{ width: `${Math.max(2, amount / Math.max(result.monthlyA, result.monthlyB) * 100)}%` }} /></div><span className="col-start-2 text-xs">月{yen(amount)}</span></div>)}
        </div>
        <p className="text-sm leading-7">この目標額を開始資産として、次の取り崩し試算に渡せます。取り崩し時の年率・期間・月額は別途設定してください。</p>
        <aside className="border-t border-slate-200 pt-4 text-sm leading-7" aria-label="NISA枠との照合">
          <h3 className="font-medium">NISA枠と積立元本を照合</h3>
          <p>費用Aの積立元本は年間約{yen(result.monthlyA * 12)}、期間合計{yen(result.contributionA)}です。つみたて投資枠は年間{formatManEn(NISA_LIMITS.tsumitateAnnual)}、両枠合計の非課税保有限度額は{formatManEn(NISA_LIMITS.lifetimeTotal)}です。</p>
          <p>{result.monthlyA * 12 > NISA_LIMITS.tsumitateAnnual || result.contributionA > NISA_LIMITS.lifetimeTotal ? "入力条件のままでは、つみたて投資枠だけに全額を入れる前提は成り立ちません。課税口座等との配分を別途検討してください。" : "元本額だけなら両上限以内です。既に使っている枠、対象商品、枠の再利用は含めていません。"}</p>
          <p>{NISA_SYSTEM_DISCLAIMER} <a className="underline" href="https://www.fsa.go.jp/policy/nisa2/know/index.html">金融庁の制度案内</a></p>
        </aside>
        <Link href={`/tools/withdrawal${process.env.NEXT_PUBLIC_RIGHTS_SAFE_CANDIDATE === "1" ? "/" : ""}?initialYen=${result.nominalTarget}&annualInflationPercent=${fields.inflationAnnualPercent}`} className="inline-flex min-h-11 items-center rounded-md bg-[#263A53] px-4 py-2 text-sm font-semibold text-white">この目標額で取り崩しを試す →</Link>
        <button type="button" onClick={share} className="min-h-11 rounded-lg border border-indigo-700 px-4 py-2 text-sm font-bold text-indigo-800">この条件のURLをコピー</button>
        <p role="status" className="text-sm">{shareStatus}</p>
      </section>}
      <p className="text-sm leading-7">積立後の資産を取り崩す期間も試したい場合は、<Link href="/tools/withdrawal" className="font-bold text-indigo-800 underline underline-offset-4">資産取り崩しシミュレーション</Link>へ。両方とも過去の運用実績は読み込みません。</p>
      <section className="space-y-3 text-sm leading-7"><h2 className="text-lg font-semibold">信託報酬の差を10年・20年・30年で比べるには</h2>
        <p>上の「毎月出せる額」に同じ積立額を入れ、年率費用AとBだけを変えます。計算後の表は、積立期間を10年・20年・30年に固定した各時点の資産額を表示します。例えば費用率が0.1%と1%でも、結果は運用利回りと期間に依存します。商品の実績利回りや将来の収益を示す値ではありません。</p>
        <p>累積費用は毎月の残高に応じて差し引いた費用の単純な合計です。費用ゼロで積み立てた仮定の最終額との差は、費用そのものに加えて、差し引かれた額が後の運用に回らなかった効果を含みます。同じ投資対象・同じ税制・同じ運用利回りで費用だけが違うという比較条件を崩すと、差額を実際の商品選びの優劣と読み替えられません。</p>
        <p>「今の購買力」は入力した一定の物価上昇率で名目額を割り戻した値です。物価上昇を別途運用年率から引いて二重に控除しません。実際の信託報酬は日々の純資産から差し引かれ、その他の費用や税金、分配金、価格変動を含む実際の結果とは異なります。</p>
      </section>
      <section className="space-y-2 text-xs leading-6 text-slate-700"><h2 className="text-base font-bold">計算条件と限界</h2>
        <p>毎月初めに同額を拠出し、その月に想定年率を複利換算して適用したあと、年率費用を月率換算して差し引きます。端数は必要月額を1円単位で切り上げ、積立元本はその月額×月数です。毎年同じ利回り・物価上昇率が続くという仮定で、値動き、税金、売買手数料、分配金、為替は扱いません。実際の信託報酬の計上方法や総費用とも異なる概算です。</p>
        <p>年率費用の差だけを比較するため、商品の値動き・投資対象・リスクが同じとは限りません。元本割れの可能性があります。<a className="underline" href="https://www.fsa.go.jp/policy/nisa2/invest/">金融庁の資産形成の説明</a>も参照してください。</p>
      </section>
    </div>
  </main>;
}
