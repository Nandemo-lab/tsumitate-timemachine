"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PlannerSteps from "../PlannerSteps";
import { compareFeeHorizons, compareReturnScenarios, compareStartDelay, evaluateMonthlyBudget, projectAnnualBonus, projectContributionSchedule, projectGoal, type ContributionSchedule, type GoalInputs } from "@/lib/goal-fee-simulation";
import { withdrawalHandoff } from "@/lib/withdrawal-handoff";
import { KODOMO_NISA_LIMITS, NISA_LIMITS, NISA_SYSTEM_DISCLAIMER, formatManEn } from "@/lib/nisa";

const defaults: GoalInputs = {
  targetToday: 30_000_000, years: 20, grossAnnualPercent: 4,
  inflationAnnualPercent: 2, annualFeeLowPercent: 0.1, annualFeeHighPercent: 1,
};
const keys = Object.keys(defaults) as (keyof GoalInputs)[];
const scheduleDefaults = { laterMonthlyYen: "50000", changeAfterYears: "0", pauseAfterYears: "0", pauseMonths: "0" };
type ScheduleFields = typeof scheduleDefaults;
const scheduleKeys = Object.keys(scheduleDefaults) as (keyof ScheduleFields)[];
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
  const [bonusYen, setBonusYen] = useState("0");
  const [bonusMonth, setBonusMonth] = useState("12");
  const [scheduleFields, setScheduleFields] = useState<ScheduleFields>(scheduleDefaults);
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
      if (!keys.some(key => params.has(key))) {
        const budget = params.get("monthlyBudget");
        if (budget !== null && /^\d+$/.test(budget) && Number(budget) <= 10_000_000) setMonthlyBudget(budget);
        return;
      }
      const next = Object.fromEntries(keys.map(key => [key, params.get(key) ?? String(defaults[key])])) as Record<keyof GoalInputs, string>;
      // A malformed shared link must not leave an earlier valid result attached
      // to invalid input; the result panel also calculates the delayed start.
      setResult(null);
      setError("");
      setFields(next);
      setMonthlyBudget(params.get("monthlyBudget") ?? "50000");
      setBonusYen(params.get("bonusYen") ?? "0");
      setBonusMonth(params.get("bonusMonth") ?? "12");
      setScheduleFields(Object.fromEntries(scheduleKeys.map(key => [key, params.get(key) ?? scheduleDefaults[key]])) as ScheduleFields);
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
    url.searchParams.set("bonusYen", bonusYen);
    url.searchParams.set("bonusMonth", bonusMonth);
    for (const key of scheduleKeys) url.searchParams.set(key, scheduleFields[key]);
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
  const scheduleOutcome = (() => {
    if (!result) return null;
    if (monthlyBudget.trim() === "" || scheduleKeys.some(key => scheduleFields[key].trim() === "")) return { error: "途中変更の条件に空欄があります" };
    try {
      const assumptions = Object.fromEntries(keys.map(key => [key, Number(fields[key])])) as GoalInputs;
      const initialMonthlyYen = Number(monthlyBudget);
      const changed = projectContributionSchedule(assumptions, {
        initialMonthlyYen, ...Object.fromEntries(scheduleKeys.map(key => [key, Number(scheduleFields[key])])) as Omit<ContributionSchedule, "initialMonthlyYen">,
      });
      const constant = projectContributionSchedule(assumptions, {
        initialMonthlyYen, laterMonthlyYen: initialMonthlyYen, changeAfterYears: 0, pauseAfterYears: 0, pauseMonths: 0,
      });
      return { changed, constant };
    } catch (cause) { return { error: cause instanceof Error ? cause.message : "条件を確認してください" }; }
  })();
  const bonusOutcome = (() => {
    if (!result) return null;
    if ([monthlyBudget, bonusYen, bonusMonth].some(value => value.trim() === "")) return { error: "月額・年一回の追加額・追加月を入力してください" };
    try {
      return { value: projectAnnualBonus(Object.fromEntries(keys.map(key => [key, Number(fields[key])])) as GoalInputs,
        Number(monthlyBudget), Number(bonusYen), Number(bonusMonth)) };
    } catch (cause) { return { error: cause instanceof Error ? cause.message : "条件を確認してください" }; }
  })();
  const targetWithdrawal = result && result.nominalTarget <= 1_000_000_000 ? withdrawalHandoff(
    result.nominalTarget, Number(fields.grossAnnualPercent), Number(fields.annualFeeLowPercent), Number(fields.inflationAnnualPercent),
  ) : null;
  const planHandoff = result && scheduleOutcome && !("error" in scheduleOutcome) && bonusOutcome && !("error" in bonusOutcome) ? (() => {
    const query = new URLSearchParams({
      targetToday: fields.targetToday, years: fields.years,
      grossAnnualPercent: fields.grossAnnualPercent, inflationAnnualPercent: fields.inflationAnnualPercent,
      annualFeeLowPercent: fields.annualFeeLowPercent,
      aMonthly: monthlyBudget, aLater: monthlyBudget,
      bMonthly: monthlyBudget, bLater: scheduleFields.laterMonthlyYen,
      bChangeYear: scheduleFields.changeAfterYears, bPauseYear: scheduleFields.pauseAfterYears, bPauseMonths: scheduleFields.pauseMonths,
      cMonthly: monthlyBudget, cLater: scheduleFields.laterMonthlyYen,
      cChangeYear: scheduleFields.changeAfterYears, cPauseYear: scheduleFields.pauseAfterYears, cPauseMonths: scheduleFields.pauseMonths,
      cBonus: bonusYen, cBonusMonth: bonusMonth,
    });
    return `/tools/compare-plans?${query}`;
  })() : null;

  const narrowSubset = process.env.NEXT_PUBLIC_RIGHTS_SAFE_CANDIDATE === "1" && process.env.NEXT_PUBLIC_RIGHTS_SAFE_SUBSET === "1";
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]">
    <div className="mx-auto max-w-3xl space-y-6">
      <Link href={narrowSubset ? "/guide" : "/tools/plan"} className="text-sm underline underline-offset-4">{narrowSubset ? "投資ガイド一覧へ" : "資産計画の入口へ戻る"}</Link>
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
            return <div role="status" className="space-y-3"><p>この額を同じ期間積み立てる仮定では、費用Aの到達額は<strong>{yen(budget.projectedA)}</strong>（{budget.subYenShortfallA ? "表示上同額でも円未満の不足。追加で1円必要" : budget.shortfallA ? `目標まで不足 ${yen(budget.shortfallA)}` : "目標以上"}）、費用Bは<strong>{yen(budget.projectedB)}</strong>（{budget.subYenShortfallB ? "表示上同額でも円未満の不足。追加で1円必要" : budget.shortfallB ? `目標まで不足 ${yen(budget.shortfallB)}` : "目標以上"}）です。</p>
              <div className="overflow-x-auto"><table className="w-full min-w-[320px] border-collapse text-left text-xs"><caption className="py-2 text-left font-medium">同じ月額・費用A・期間で利回りだけ変える仮定</caption><thead><tr><th scope="col" className="py-2">想定年率</th><th scope="col">将来の名目額</th><th scope="col">今の購買力</th></tr></thead><tbody>{rates.map(rate => <tr key={rate.grossAnnualPercent} className="border-t border-slate-200"><th scope="row" className="py-2 font-medium">{rate.grossAnnualPercent}%</th><td>{yen(rate.nominalYen)}</td><td>{yen(rate.realYen)}</td></tr>)}</tbody></table><p className="text-xs">3条件とも積立元本は{yen(rates[0].contributedYen)}。年率は実績や予測ではありません。物価上昇率は共通の入力値です。</p></div>
              <div className="overflow-x-auto"><table className="w-full min-w-[580px] border-collapse text-left text-xs"><caption className="py-2 text-left font-medium">同じ月額・想定利回りで比較する費用の長期差</caption><thead><tr><th scope="col">期間</th><th scope="col">費用A<br />名目／今の購買力</th><th scope="col">費用B<br />名目／今の購買力</th><th scope="col">AとBの差</th><th scope="col">累積費用 A／B</th><th scope="col">複利の差 A／B</th></tr></thead><tbody>{feeHorizons.map(row => <tr key={row.years} className="border-t border-slate-200"><th scope="row" className="py-2 font-medium">{row.years}年</th><td>{yen(row.a.nominalYen)}<br />{yen(row.a.realYen)}</td><td>{yen(row.b.nominalYen)}<br />{yen(row.b.realYen)}</td><td>{yen(row.differenceYen)}</td><td>{yen(row.a.directFeesYen)}／{yen(row.b.directFeesYen)}</td><td>{yen(row.a.compoundingEffectYen)}／{yen(row.b.compoundingEffectYen)}</td></tr>)}</tbody></table><p className="text-xs leading-6">累積費用は各月の差引額の合計、複利の差は費用ゼロの場合との差からその累積費用を引いた額。運用損失を費用と呼ばず、負の利回りなら複利の差は負にもなります。10・20・30年は同じ入力月額での別の到達時点です。</p></div>
              {([ ["A", budget.projectedA], ["B", budget.projectedB] ] as const).map(([label, projected]) => <div key={label}><p className="text-xs">費用{label}：将来目標額に対する到達割合 {Math.round(projected / result.nominalTarget * 100)}%</p><div role="progressbar" aria-label={`費用${label}の目標到達割合`} aria-valuenow={Math.min(100, Math.round(projected / result.nominalTarget * 100))} aria-valuemin={0} aria-valuemax={100} className="mt-1 h-3 overflow-hidden rounded-full bg-slate-200"><div className="h-full bg-[#236B8E]" style={{ width: `${Math.min(100, projected / result.nominalTarget * 100)}%` }} /></div></div>)}</div>;
          })() : <p role="alert">毎月の予算は0〜1,000万円の整数で入力してください。</p>}
          <p className="text-xs text-slate-600">収入や生活費の適正額は判定しません。毎月初めの拠出、一定年率・一定費用・一定物価上昇率を仮定した概算です。</p>
        </div>
        <p className="text-xs leading-6 text-slate-600">月額は1円単位で切り上げています。費用以外の想定年率と積立期間は両条件で同じです。</p>
        <section aria-labelledby="schedule-heading" className="space-y-3 border-t border-slate-200 pt-5 text-sm leading-7">
          <h3 id="schedule-heading" className="text-lg font-medium">途中で積立額を変える・一時停止する</h3>
          <p>上の「毎月出せる額」を当初月額とし、費用Aで計算します。変更時期と停止期間を入力すると、同じ月額を続けた場合との差を確認できます。</p>
          <div className="grid gap-3 sm:grid-cols-2">{([
            ["changeAfterYears", "開始から何年後に変更", "年"], ["laterMonthlyYen", "変更後の毎月の積立額", "円"],
            ["pauseAfterYears", "開始から何年後に一時停止", "年"], ["pauseMonths", "停止する期間", "か月"],
          ] as const).map(([key, label, unit]) => <label key={key} className="block">{label}<span className="mt-1 flex items-center gap-2"><input type="number" inputMode="numeric" min="0" max={key === "laterMonthlyYen" ? "10000000" : key === "pauseMonths" ? String(Number(fields.years) * 12) : key === "changeAfterYears" ? String(Math.max(0, Number(fields.years) - 1)) : fields.years} step="1" value={scheduleFields[key]} onChange={event => { setScheduleFields(previous => ({ ...previous, [key]: event.target.value })); setShareStatus(""); }} className="min-h-11 min-w-0 w-full rounded-md border border-slate-400 bg-white px-3" /><span>{unit}</span></span></label>)}</div>
          <p className="text-xs text-slate-600">変更0年は変更なし、停止0か月は休止なしです。変更と停止が重なる月は積立せず、その後は変更後の月額で再開します。</p>
          {scheduleOutcome && ("error" in scheduleOutcome ? <p role="alert" className="text-red-800">{scheduleOutcome.error}</p> : <div role="status" className="space-y-2 border-l-2 border-[#526D82] bg-white p-4">
            <p>同額を継続：名目<strong>{yen(scheduleOutcome.constant.nominalYen)}</strong>／今の購買力{yen(scheduleOutcome.constant.realYen)}。積立元本{yen(scheduleOutcome.constant.contributedYen)}。</p>
            <p>途中変更・一時停止：名目<strong>{yen(scheduleOutcome.changed.nominalYen)}</strong>／今の購買力{yen(scheduleOutcome.changed.realYen)}。積立元本{yen(scheduleOutcome.changed.contributedYen)}。</p>
            <p>将来の目標額との差：{scheduleOutcome.changed.shortfallYen ? `${yen(scheduleOutcome.changed.shortfallYen)}不足` : "目標以上"}。同額継続との差は{yen(scheduleOutcome.changed.nominalYen - scheduleOutcome.constant.nominalYen)}です。</p>
          </div>)}
        </section>
        <section aria-labelledby="bonus-heading" className="space-y-3 border-t border-slate-200 pt-5 text-sm leading-7">
          <h3 id="bonus-heading" className="text-lg font-medium">年一回の追加投資と到達時期</h3>
          <p>上の毎月の予算に加え、開始から毎年同じ月に追加投資する仮定です。追加月は暦月ではなく、開始後1〜12か月目のどれかを指します。途中変更・一時停止の設定はこの比較には含みません。</p>
          <div className="grid gap-3 sm:grid-cols-2"><label>年一回の追加額<span className="mt-1 flex items-center gap-2"><input type="number" inputMode="numeric" min="0" max="10000000" step="1" value={bonusYen} onChange={event => { setBonusYen(event.target.value); setShareStatus(""); }} className="min-h-11 min-w-0 w-full rounded-md border border-slate-400 bg-white px-3" />円</span></label>
            <label>開始から何か月目に追加<span className="mt-1 flex items-center gap-2"><input type="number" inputMode="numeric" min="1" max="12" step="1" value={bonusMonth} onChange={event => { setBonusMonth(event.target.value); setShareStatus(""); }} className="min-h-11 min-w-0 w-full rounded-md border border-slate-400 bg-white px-3" />か月目</span></label></div>
          {bonusOutcome && ("error" in bonusOutcome ? <p role="alert" className="text-red-800">{bonusOutcome.error}</p> : <div role="status" className="space-y-2 border-l-2 border-[#526D82] bg-white p-4">
            <p>期間末の名目額 <strong>{yen(bonusOutcome.value.nominalYen)}</strong>（今の購買力 {yen(bonusOutcome.value.realYen)}）、積立元本 {yen(bonusOutcome.value.contributedYen)}。</p>
            <p>{bonusOutcome.value.reachedMonth === null ? "期間内には目標に届きません。" : `今の価値で${yen(Number(fields.targetToday))}に相当する額へ初めて届くのは開始から${bonusOutcome.value.reachedMonth}か月目の計算です。`}期間末は{bonusOutcome.value.heldFromMonth !== null ? "目標額以上" : bonusOutcome.value.shortfallYen > 0 ? `${yen(bonusOutcome.value.shortfallYen)}不足` : "円未満の不足（表示上は0円）"}です。{bonusOutcome.value.heldFromMonth !== null && `開始から${bonusOutcome.value.heldFromMonth}か月目以降は、入力期間末まで各月の目標額以上です。`}</p>
            <p className="text-xs text-slate-600">途中到達は各月末の残高とその時点の物価調整済み目標額を比較します。表示上同額でも円未満の不足は必要額を1円へ切り上げます。初めて届いた後に再び下回る場合もあるため、期間末の不足額も確認してください。実際の到達や維持を予測するものではありません。</p>
          </div>)}
        </section>
        {delayedStart && <aside className="space-y-2 border-l-2 border-[#236B8E] bg-white px-4 py-4 text-sm leading-7" aria-label="開始時期による必要月額">
          <h3 className="font-bold">開始を5年遅らせると</h3>
          <p>同じ到達年・同じ将来目標額・費用Aの条件で、今始めるなら月{yen(delayedStart.monthlyNow)}、5年後からなら月{yen(delayedStart.monthlyDelayed)}。必要月額は{yen(delayedStart.increasePerMonth)}増えます。</p>
          <p className="text-xs text-slate-600">待つ5年間に積立や運用をしない仮定です。到達時期を5年後ろにずらした比較ではありません。値動きや待機資金の利息は含みません。</p>
        </aside>}
        <div className="space-y-3 border-t border-slate-200 pt-4 text-sm" aria-label="必要積立額の比較">
          {([ ["費用A", result.monthlyA], ["費用B", result.monthlyB] ] as const).map(([label, amount]) =>
            <div key={label} className="grid grid-cols-[4rem_1fr] items-center gap-2"><span>{label}</span><div className="h-5 rounded-sm bg-slate-100"><div className="h-5 rounded-sm bg-[#526D82]" style={{ width: `${Math.max(2, amount / Math.max(result.monthlyA, result.monthlyB) * 100)}%` }} /></div><span className="col-start-2 text-xs">月{yen(amount)}</span></div>)}
        </div>
        {!narrowSubset && <p className="text-sm leading-7">物価を反映した名目目標額を開始資産として、次の取り崩し試算に渡せます。費用Aを一度だけ控除した年率と物価の仮定を初期値にします。実際に使える資産、取り崩し時の年率・期間・月額は移動先で確認してください。</p>}
        {!narrowSubset && planHandoff && <div className="space-y-2 border-l-2 border-[#526D82] bg-white p-4 text-sm leading-7"><h3 className="font-bold">同じ条件で3計画を比較</h3><p>この画面の月予算と年率費用Aを共通に、Aは定額継続、Bは途中変更・休止、Cは途中変更・休止に年一回の追加投資を重ねます。変更時期、休止期間、追加月も渡します。費用Bは別条件のため引き継がず、移動先で共通費用を変更できます。</p><Link href={planHandoff} className="inline-flex min-h-11 items-center underline underline-offset-4">入力条件を3計画比較へ渡す →</Link></div>}
        <aside className="border-t border-slate-200 pt-4 text-sm leading-7" aria-label="NISA枠との照合">
          <h3 className="font-medium">NISA枠と積立元本を照合</h3>
          <p>資産額の試算は年齢を入力せず、指定した条件だけで計算します。以下のNISA枠との照合は、利用する年の1月1日時点で{KODOMO_NISA_LIMITS.adultTransitionAge}歳以上の成人向けです。年齢や口座開設資格を判定する機能ではありません。</p>
          <p>費用Aの積立元本は年間約{yen(result.monthlyA * 12)}、期間合計{yen(result.contributionA)}です。成人のつみたて投資枠は年間{formatManEn(NISA_LIMITS.tsumitateAnnual)}、両枠合計の非課税保有限度額は{formatManEn(NISA_LIMITS.lifetimeTotal)}です。</p>
          <p>{result.monthlyA * 12 > NISA_LIMITS.tsumitateAnnual || result.contributionA > NISA_LIMITS.lifetimeTotal ? "入力条件のままでは、つみたて投資枠だけに全額を入れる前提は成り立ちません。課税口座等との配分を別途検討してください。" : "元本額だけなら両上限以内です。既に使っている枠、対象商品、枠の再利用は含めていません。"}</p>
          <p>金融庁の案内では、{KODOMO_NISA_LIMITS.startYear}年1月から{KODOMO_NISA_LIMITS.minAge}〜{KODOMO_NISA_LIMITS.maxAge}歳のつみたて投資枠は年{formatManEn(KODOMO_NISA_LIMITS.annual)}、非課税保有限度額は{formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}で、成長投資枠はありません。未成年の資金計画には上の成人枠との判定を使わず、公式案内を確認してください。</p>
          <p>{NISA_SYSTEM_DISCLAIMER} <a className="underline" href="https://www.fsa.go.jp/policy/nisa2/know/index.html">金融庁の制度案内</a></p>
        </aside>
        {narrowSubset ? <Link href="/guide/tsumitate-torikuzushi" className="inline-flex min-h-11 items-center rounded-md bg-[#263A53] px-4 py-2 text-sm font-semibold text-white">取り崩し方の考え方を読む →</Link> : targetWithdrawal ? <><Link href={targetWithdrawal.href} className="inline-flex min-h-11 items-center rounded-md bg-[#263A53] px-4 py-2 text-sm font-semibold text-white">この目標額で取り崩しを試す →</Link>{targetWithdrawal.rateNeedsInput && <p className="text-xs text-red-800">費用控除後年率が取り崩し計算機の入力範囲外です。移動先で年率を設定してください。</p>}</> : <p className="text-xs text-slate-600">物価を反映した名目目標額が取り崩し計算機の入力上限（10億円）を超えるため、自動転記できません。</p>}
        <button type="button" onClick={share} className="min-h-11 rounded-lg border border-indigo-700 px-4 py-2 text-sm font-bold text-indigo-800">この条件のURLをコピー</button>
        <p role="status" className="text-sm">{shareStatus}</p>
      </section>}
      {narrowSubset ? <p className="text-sm leading-7">積立後に資産を使う時期を考える際は、<Link href="/guide/tsumitate-torikuzushi" className="font-bold text-indigo-800 underline underline-offset-4">取り崩し方の解説</Link>も参照できます。この計算は過去の運用実績を読み込みません。</p> : <p className="text-sm leading-7">積立後の資産を取り崩す期間も試したい場合は、<Link href="/tools/withdrawal" className="font-bold text-indigo-800 underline underline-offset-4">資産取り崩しシミュレーション</Link>へ。両方とも過去の運用実績は読み込みません。</p>}
      <section className="space-y-2 text-sm leading-7"><h2 className="text-lg font-semibold">費用の差を10年・20年・30年で確認する</h2>
        <p>上の表は同じ月額と運用年率で費用率だけを変えた仮定です。<Link href="/tools/fee-impact" className="underline underline-offset-4">信託報酬0.1%と1%の比較例</Link>で、累積費用と複利の差、物価を考慮した見方を確認できます。</p>
      </section>
      <section className="space-y-2 text-xs leading-6 text-slate-700"><h2 className="text-base font-bold">計算条件と限界</h2>
        <p>毎月初めに同額を拠出し、その月に想定年率を複利換算して適用したあと、年率費用を月率換算して差し引きます。端数は必要月額を1円単位で切り上げ、積立元本はその月額×月数です。毎年同じ利回り・物価上昇率が続くという仮定で、値動き、税金、売買手数料、分配金、為替は扱いません。実際の信託報酬の計上方法や総費用とも異なる概算です。</p>
        <p>年率費用の差だけを比較するため、商品の値動き・投資対象・リスクが同じとは限りません。元本割れの可能性があります。<a className="underline" href="https://www.fsa.go.jp/policy/nisa2/invest/">金融庁の資産形成の説明</a>も参照してください。</p>
      </section>
    </div>
  </main>;
}
