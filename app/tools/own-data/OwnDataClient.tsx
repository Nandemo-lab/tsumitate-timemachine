"use client";

import { useEffect, useState } from "react";
import Link from "@/components/layout/HeldCalculatorLink";
import { compareOwnCashflowChange, compareOwnContributionEnd, compareOwnContributionEndEqualPrincipal, compareOwnLumpSumVsMonthly, compareOwnReturns, compareOwnReturnsOnOverlap, compareOwnRollingDurations, compareOwnRollingFeeInflation, compareOwnRollingSeries, compareOwnStartMonths, compareOwnStartMonthsEqualPrincipal, compareOwnWithdrawalStarts, parseOwnReturns, simulateOwnReturns, summarizeOwnRollingStarts } from "@/lib/own-return-simulation";
import { goalBudgetCashflowHref, goalBudgetReturnHref, goalCostFromPlanHref, localGoalBudgetCashflowPrefill, localPlanCashflowPrefill, planCashflowReturnHref, planReturnHref } from "@/lib/plan-handoff";
import { compareOwnPortfolio, summarizeOwnPortfolioRolling } from "@/lib/own-portfolio-simulation";
import { localHistoryWithdrawalHref } from "@/lib/withdrawal-handoff";

const yen = (amount: number) => `${amount.toLocaleString("ja-JP")}円`;

export default function OwnDataClient() {
  const [raw, setRaw] = useState("");
  const [comparisonRaw, setComparisonRaw] = useState("");
  const [overlapOnly, setOverlapOnly] = useState(false);
  const [portfolioMode, setPortfolioMode] = useState(false);
  const [allocationAPercent, setAllocationAPercent] = useState("50");
  const [portfolioComparison, setPortfolioComparison] = useState<ReturnType<typeof compareOwnPortfolio> | null>(null);
  const [portfolioRolling, setPortfolioRolling] = useState<ReturnType<typeof summarizeOwnPortfolioRolling> | null>(null);
  const [delayMonths, setDelayMonths] = useState("0");
  const [stoppedMonths, setStoppedMonths] = useState("0");
  const [equalEndPrincipal, setEqualEndPrincipal] = useState(false);
  const [compareWithdraw, setCompareWithdraw] = useState(false);
  const [monthlyWithdrawal, setMonthlyWithdrawal] = useState("10000");
  const [withdrawDelayMonths, setWithdrawDelayMonths] = useState("1");
  const [equalPrincipal, setEqualPrincipal] = useState(false);
  const [includeLump, setIncludeLump] = useState(false);
  const [rollingStarts, setRollingStarts] = useState(false);
  const [rollingMonths, setRollingMonths] = useState("12");
  const [secondRollingMonths, setSecondRollingMonths] = useState("");
  const [showFeeSensitivity, setShowFeeSensitivity] = useState(false);
  const [additionalAnnualFee, setAdditionalAnnualFee] = useState("0");
  const [assumedInflation, setAssumedInflation] = useState("0");
  const [amount, setAmount] = useState("30000");
  const [cashflowMode, setCashflowMode] = useState(false);
  const [cashflowPrefillSource, setCashflowPrefillSource] = useState<"goals" | "plan" | null>(null);
  const [changeAfterMonth, setChangeAfterMonth] = useState("0");
  const [monthlyAfterYen, setMonthlyAfterYen] = useState("30000");
  const [pauseStartMonth, setPauseStartMonth] = useState("0");
  const [pauseMonths, setPauseMonths] = useState("0");
  const [spendingMonth, setSpendingMonth] = useState("0");
  const [spendingYen, setSpendingYen] = useState("0");
  const [cashflowComparison, setCashflowComparison] = useState<ReturnType<typeof compareOwnCashflowChange> | null>(null);
  const [planConditions, setPlanConditions] = useState<string | null>(null);
  const [goalBudgetConditions, setGoalBudgetConditions] = useState<string | null>(null);
  const [goalBudgetScope, setGoalBudgetScope] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof simulateOwnReturns> | null>(null);
  const [comparison, setComparison] = useState<ReturnType<typeof compareOwnReturnsOnOverlap> | null>(null);
  const [startComparison, setStartComparison] = useState<ReturnType<typeof compareOwnStartMonths> | null>(null);
  const [equalStartComparison, setEqualStartComparison] = useState<ReturnType<typeof compareOwnStartMonthsEqualPrincipal> | null>(null);
  const [lumpComparison, setLumpComparison] = useState<ReturnType<typeof compareOwnLumpSumVsMonthly> | null>(null);
  const [endComparison, setEndComparison] = useState<ReturnType<typeof compareOwnContributionEnd> | null>(null);
  const [equalEndComparison, setEqualEndComparison] = useState<ReturnType<typeof compareOwnContributionEndEqualPrincipal> | null>(null);
  const [withdrawComparison, setWithdrawComparison] = useState<ReturnType<typeof compareOwnWithdrawalStarts> | null>(null);
  const [rollingSummary, setRollingSummary] = useState<ReturnType<typeof summarizeOwnRollingStarts> | null>(null);
  const [rollingPair, setRollingPair] = useState<ReturnType<typeof compareOwnRollingSeries> | null>(null);
  const [rollingDurations, setRollingDurations] = useState<ReturnType<typeof compareOwnRollingDurations> | null>(null);
  const [feeSensitivity, setFeeSensitivity] = useState<ReturnType<typeof compareOwnRollingFeeInflation> | null>(null);
  const [error, setError] = useState("");
  function edit<T>(setter: (value: T) => void, value: T) {
    setter(value); setResult(null); setComparison(null); setStartComparison(null); setEqualStartComparison(null); setLumpComparison(null); setEndComparison(null); setEqualEndComparison(null); setWithdrawComparison(null); setRollingSummary(null); setRollingPair(null); setRollingDurations(null); setFeeSensitivity(null); setCashflowComparison(null); setPortfolioComparison(null); setPortfolioRolling(null); setError("");
  }

  useEffect(() => {
    const search = new URLSearchParams(location.search);
    const fromPlan = search.get("monthlyAmount");
    const fromGoals = localGoalBudgetCashflowPrefill(search.get("goalBudgetConditions"), search.get("goalBudgetScope"), fromPlan);
    const fromThreePlans = localPlanCashflowPrefill(search.get("planConditions"), fromPlan);
    const prefill = fromGoals ?? fromThreePlans;
    queueMicrotask(() => setPlanConditions(search.get("planConditions")));
    queueMicrotask(() => setGoalBudgetConditions(search.get("goalBudgetConditions")));
    queueMicrotask(() => setGoalBudgetScope(search.get("goalBudgetScope")));
    if (prefill) queueMicrotask(() => {
      setCashflowMode(true);
      setCashflowPrefillSource(fromGoals ? "goals" : "plan");
      setChangeAfterMonth(prefill.changeAfterMonth); setMonthlyAfterYen(prefill.monthlyAfterYen);
      setPauseStartMonth(prefill.pauseStartMonth); setPauseMonths(prefill.pauseMonths);
    });
    if (fromPlan && /^\d+$/.test(fromPlan) && Number(fromPlan) >= 1 && Number(fromPlan) <= 1_000_000) {
      queueMicrotask(() => setAmount(fromPlan));
    }
  }, []);

  function calculate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(null); setComparison(null); setStartComparison(null); setEqualStartComparison(null); setLumpComparison(null); setEndComparison(null); setEqualEndComparison(null); setWithdrawComparison(null); setRollingSummary(null); setRollingPair(null); setRollingDurations(null); setFeeSensitivity(null); setCashflowComparison(null); setPortfolioComparison(null); setPortfolioRolling(null); setError("");
    try {
      const first = parseOwnReturns(raw);
      if (portfolioMode) {
        if (!comparisonRaw.trim()) throw new RangeError("配分比較には2系列目の月次騰落率を入力してください");
        if (cashflowMode || Number(delayMonths) > 0 || Number(stoppedMonths) > 0 || includeLump) throw new RangeError("配分比較は開始遅延・停止・家計変更・一括比較と分けて計算してください");
        if (!/^\d+$/.test(allocationAPercent)) throw new RangeError("系列Aの配分率は0〜100%の整数にしてください");
        const second = parseOwnReturns(comparisonRaw);
        if (rollingStarts && (!/^\d+$/.test(rollingMonths) || secondRollingMonths || showFeeSensitivity)) throw new RangeError("配分の開始月分布は1期間で計算します。期間は整数にし、追加費用・二つ目の期間を解除してください");
        const rolling = rollingStarts ? summarizeOwnPortfolioRolling(first, second, Number(amount), Number(allocationAPercent), Number(rollingMonths), overlapOnly) : null;
        const mixed = rolling ?? compareOwnPortfolio(first, second, Number(amount), Number(allocationAPercent), overlapOnly);
        setPortfolioRolling(rolling);
        setPortfolioComparison(mixed); setResult(mixed.singleA);
        return;
      }
      if (cashflowMode) {
        if (comparisonRaw.trim() || rollingStarts || Number(delayMonths) > 0 || Number(stoppedMonths) > 0 || includeLump) throw new RangeError("家計変更は1系列の全期間で比較します。2系列・開始月分布・開始遅延・停止比較・一括比較を解除してください");
        const fields = [changeAfterMonth, monthlyAfterYen, pauseStartMonth, pauseMonths, spendingMonth, spendingYen];
        if (fields.some(value => !/^\d+$/.test(value))) throw new RangeError("家計変更の月数と金額は0以上の整数で入力してください");
        const compared = compareOwnCashflowChange(first, Number(amount), {
          changeAfterMonth: Number(changeAfterMonth), monthlyAfterYen: Number(monthlyAfterYen),
          pauseStartMonth: Number(pauseStartMonth), pauseMonths: Number(pauseMonths),
          spendingMonth: Number(spendingMonth), spendingYen: Number(spendingYen),
        });
        setCashflowComparison(compared); setResult(compared.baseline);
        return;
      }
      if (rollingStarts) {
        if (Number(delayMonths) > 0 || Number(stoppedMonths) > 0 || includeLump) throw new RangeError("開始月の分布では開始遅延・積立停止・一括比較を解除してください");
        if (!/^\d+$/.test(rollingMonths)) throw new RangeError("比較期間は2か月以上の整数にしてください");
        if (showFeeSensitivity) {
          if (comparisonRaw.trim() || secondRollingMonths) throw new RangeError("追加費用・物価の感度比較は1系列・1期間で確認してください");
          if (!/^\d+(?:\.\d+)?$/.test(additionalAnnualFee) || !/^\d+(?:\.\d+)?$/.test(assumedInflation)) throw new RangeError("追加費用と物価の仮定を数値で入力してください");
          const sensitivity = compareOwnRollingFeeInflation(first, Number(amount), Number(rollingMonths), Number(additionalAnnualFee), Number(assumedInflation));
          setFeeSensitivity(sensitivity); setRollingSummary(sensitivity.baseline);
        } else if (comparisonRaw.trim()) {
          if (secondRollingMonths) throw new RangeError("2系列の比較と積立期間2通りの比較は分けて計算してください");
          const paired = compareOwnRollingSeries(first, parseOwnReturns(comparisonRaw), Number(amount), Number(rollingMonths), overlapOnly);
          setRollingPair(paired); setRollingSummary(paired.a);
        } else if (secondRollingMonths) {
          if (!/^\d+$/.test(secondRollingMonths)) throw new RangeError("二つ目の積立期間は整数にしてください");
          const durations = compareOwnRollingDurations(first, Number(amount), Number(rollingMonths), Number(secondRollingMonths));
          setRollingDurations(durations); setRollingSummary(durations.shorter);
        } else setRollingSummary(summarizeOwnRollingStarts(first, Number(amount), Number(rollingMonths)));
        setResult(simulateOwnReturns(first, Number(amount)));
        return;
      }
      if (!/^\d+$/.test(delayMonths)) throw new RangeError("開始を遅らせる月数は0〜599の整数にしてください");
      if (!/^\d+$/.test(stoppedMonths)) throw new RangeError("積立を停止する月数は0〜599の整数にしてください");
      if (Number(stoppedMonths) > 0 && (comparisonRaw.trim() || Number(delayMonths) > 0 || includeLump)) throw new RangeError("積立停止比較は1系列で、開始月比較・一括比較と分けて使ってください");
      if (includeLump && (comparisonRaw.trim() || Number(delayMonths) > 0)) throw new RangeError("一括と積立の比較は1系列・開始月を遅らせない条件で使ってください");
      if (comparisonRaw.trim()) {
        if (Number(delayMonths) !== 0) throw new RangeError("2系列比較と開始月比較は同時に使えません。どちらか一方を選んでください");
        const second = parseOwnReturns(comparisonRaw);
        const compared = overlapOnly ? compareOwnReturnsOnOverlap(first, second, Number(amount)) : {
          ...compareOwnReturns(first, second, Number(amount)), excludedA: 0, excludedB: 0,
        };
        setComparison(compared); setResult(compared.a);
      } else if (Number(delayMonths) > 0) {
        const compared = compareOwnStartMonths(first, Number(amount), Number(delayMonths));
        const equalCompared = equalPrincipal ? compareOwnStartMonthsEqualPrincipal(first, Number(amount), Number(delayMonths)) : null;
        setStartComparison(compared); setResult(compared.early);
        setEqualStartComparison(equalCompared);
      } else if (includeLump) { const compared = compareOwnLumpSumVsMonthly(first, Number(amount)); setResult(compared.monthly); setLumpComparison(compared); }
      else if (Number(stoppedMonths) > 0) {
        const compared = compareOwnContributionEnd(first, Number(amount), Number(stoppedMonths));
        const equalCompared = equalEndPrincipal ? compareOwnContributionEndEqualPrincipal(first, Number(amount), Number(stoppedMonths)) : null;
        const withdrawalCompared = compareWithdraw ? compareOwnWithdrawalStarts(first, Number(amount), Number(stoppedMonths), Number(monthlyWithdrawal), Number(withdrawDelayMonths)) : null;
        setResult(compared.full); setEndComparison(compared); setEqualEndComparison(equalCompared); setWithdrawComparison(withdrawalCompared);
      }
      else setResult(simulateOwnReturns(first, Number(amount)));
    }
    catch (cause) { setError(cause instanceof Error ? cause.message : "入力を確認してください"); }
  }

  const threeGoalHandoff = cashflowComparison && goalBudgetScope === "total"
    ? goalBudgetCashflowHref(goalBudgetConditions, Number(amount), {
      changeAfterMonth: Number(changeAfterMonth), monthlyAfterYen: Number(monthlyAfterYen),
      pauseStartMonth: Number(pauseStartMonth), pauseMonths: Number(pauseMonths),
    }) : null;
  const planCashflowHandoff = cashflowComparison && planConditions ? planCashflowReturnHref(planConditions, amount, {
    changeAfterMonth: Number(changeAfterMonth), monthlyAfterYen: Number(monthlyAfterYen),
    pauseStartMonth: Number(pauseStartMonth), pauseMonths: Number(pauseMonths),
    spendingMonth: Number(spendingMonth), spendingYen: Number(spendingYen),
  }) : null;
  const withdrawalHref = localHistoryWithdrawalHref(planConditions, goalBudgetConditions);

  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-10 text-[#263A53]">
    <div className="mx-auto max-w-2xl space-y-6">
      <Link href="/" className="text-sm underline underline-offset-4">トップへ戻る</Link>
      <header className="space-y-3"><h1 className="text-2xl font-black sm:text-3xl">手元の月次データで積立を試算</h1>
        <p className="text-sm leading-7 text-slate-700">ご自身で利用権限を確認した月次騰落率を貼り付けてください。2系列を同じ月・同じ積立額で比較できます。計算はブラウザ内だけで行い、入力値を送信・保存・共有しません。銘柄の実績や将来の利益を保証するものではありません。</p></header>
      <form onSubmit={calculate} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5">
        <label className="block text-sm font-bold" htmlFor="own-amount">毎月の積立額（円）</label>
        <input id="own-amount" type="number" inputMode="numeric" min="1" max="1000000" step="1" value={amount} onChange={e => edit(setAmount, e.target.value)} className="min-h-11 w-full rounded-lg border border-slate-400 px-3" required />
        <label className="block text-sm font-bold" htmlFor="own-returns">月次騰落率（%）: 1行につき YYYY-MM,騰落率</label>
        <textarea id="own-returns" value={raw} onChange={e => edit(setRaw, e.target.value)} placeholder={"2025-01,2.5\n2025-02,-1.2"} rows={8} className="w-full rounded-lg border border-slate-400 p-3 font-mono text-sm" spellCheck={false} required />
        <p className="text-xs text-slate-600">月次データは前月までの確定済み期間を入力してください。当月・未来月の数値は過去の積立実績として扱いません。</p>
        <label className="block text-sm font-bold" htmlFor="comparison-returns">比較する2系列目（任意。同じ年月の月次騰落率）</label>
        <textarea id="comparison-returns" value={comparisonRaw} onChange={e => edit(setComparisonRaw, e.target.value)} placeholder={"2025-01,1.4\n2025-02,-0.8"} rows={8} className="w-full rounded-lg border border-slate-400 p-3 font-mono text-sm" spellCheck={false} />
        <label className="flex items-start gap-3 text-sm leading-6"><input type="checkbox" checked={overlapOnly} onChange={e => edit(setOverlapOnly, e.target.checked)} className="mt-1 size-5 shrink-0" />開始・終了が異なる場合、両系列に共通する月だけで比較する</label>
        <p className="text-xs leading-6 text-slate-600">選択すると共通期間外の月は計算から除外し、元本も共通期間の初月から積み立て直します。除外月数を結果に表示します。共通する月がなければ比較できません。</p>
        <label className="flex items-start gap-3 text-sm leading-6"><input type="checkbox" checked={portfolioMode} onChange={e => edit(setPortfolioMode, e.target.checked)} className="mt-1 size-5 shrink-0" />手元の2系列を一つの月予算で組み合わせる</label>
        {portfolioMode && <div className="space-y-2 text-sm leading-6"><label className="block font-bold" htmlFor="own-allocation-a">系列Aへの拠出配分（0〜100%）<input id="own-allocation-a" type="number" inputMode="numeric" min="0" max="100" step="1" value={allocationAPercent} onChange={e => edit(setAllocationAPercent, e.target.value)} className="mt-2 min-h-11 w-full rounded-lg border border-slate-400 px-3 font-normal" /></label><div className="flex flex-wrap gap-2" aria-label="配分率の入力例">{[25, 50, 75].map(percent => <button key={percent} type="button" aria-pressed={allocationAPercent === String(percent)} onClick={() => edit(setAllocationAPercent, String(percent))} className="min-h-11 rounded-md border border-slate-400 px-3">A {percent}%</button>)}</div><p className="text-xs text-slate-600">配分を変えたら、系列と期間の条件は保持したまま「端末内で計算」を押してください。総月額は増やさず、残りを系列Bへ入れます。最初の月から両系列がある同じ期間を使い、2系列目と併せて入力してください。月末に配分を元へ戻す場合と、追加拠出だけ配分して保有分を動かさない場合を比較します。費用・税・売買単位を再現せず、既に費用控除済みの騰落率へ費用を重ねません。</p></div>}
        <label className="flex items-start gap-3 text-sm leading-6"><input type="checkbox" checked={rollingStarts} onChange={e => edit(setRollingStarts, e.target.checked)} className="mt-1 size-5 shrink-0" />開始月を全通りずらし、同じ積立期間の結果の分布を見る</label>
        {rollingStarts && <label className="block text-sm font-bold" htmlFor="own-rolling-months">各案の積立期間（月）<input id="own-rolling-months" type="number" inputMode="numeric" min="2" max="599" step="1" value={rollingMonths} onChange={e => edit(setRollingMonths, e.target.value)} className="mt-2 min-h-11 w-full rounded-lg border border-slate-400 px-3 font-normal" required /></label>}
        {rollingStarts && <label className="block text-sm font-bold" htmlFor="own-second-rolling-months">二つ目の積立期間（月・任意。1系列のときだけ）<input id="own-second-rolling-months" type="number" inputMode="numeric" min="3" max="599" step="1" value={secondRollingMonths} onChange={e => edit(setSecondRollingMonths, e.target.value)} className="mt-2 min-h-11 w-full rounded-lg border border-slate-400 px-3 font-normal" /></label>}
        {rollingStarts && <label className="flex items-start gap-3 text-sm leading-6"><input type="checkbox" checked={showFeeSensitivity} onChange={e => edit(setShowFeeSensitivity, e.target.checked)} className="mt-1 size-5 shrink-0" />1系列の追加費用・物価の仮定を重ねて確認する</label>}
        {rollingStarts && showFeeSensitivity && <div className="grid gap-3 sm:grid-cols-2"><label className="text-sm font-bold">仮に追加で差し引く年率費用（%）<input type="number" min="0" max="3" step="0.01" inputMode="decimal" value={additionalAnnualFee} onChange={e => edit(setAdditionalAnnualFee, e.target.value)} className="mt-2 min-h-11 w-full rounded-lg border border-slate-400 px-3 font-normal" /></label><label className="text-sm font-bold">仮定する年率物価上昇（%）<input type="number" min="0" max="15" step="0.1" inputMode="decimal" value={assumedInflation} onChange={e => edit(setAssumedInflation, e.target.value)} className="mt-2 min-h-11 w-full rounded-lg border border-slate-400 px-3 font-normal" /></label><p className="text-xs leading-6 text-slate-600 sm:col-span-2">費用控除前の騰落率を入力した場合だけ追加費用を設定します。投信の基準価額など費用控除後の系列なら0%のままにして二重計上を避けてください。物価は実際の過去の物価データではなく一定年率の仮定です。2系列・2期間との同時比較はしません。</p></div>}
        {rollingStarts && <p className="text-xs leading-6 text-slate-600">同じ月数・月額で開始月をずらします。2系列目を入力すれば同じ暦月の窓で比較し、共通期間の選択も使えます。配分比較を選んだ場合は、各窓で配分を初期状態から計算し、月末入替の有無を比べます。二つ目の期間を入力すれば期間別の分布を比べますが、元本・期末・観測窓数が異なります。この過去の割合を将来確率とは扱いません。開始遅延・積立停止・一括比較とは併用できません。</p>}
        <label className="block text-sm font-bold" htmlFor="own-delay">1系列で開始を遅らせる月数（0なら比較なし）</label>
        <input id="own-delay" type="number" inputMode="numeric" min="0" max="599" step="1" value={delayMonths} onChange={e => { edit(setDelayMonths, e.target.value); if (e.target.value === "0") setEqualPrincipal(false); }} className="min-h-11 w-full rounded-lg border border-slate-400 px-3" required />
        <p className="text-xs leading-6 text-slate-600">2系列目が空欄のときだけ使えます。同じ終了月で、元の開始月と遅らせた開始月を比較します。遅い案は拠出回数と元本が少ないため、評価額差を商品の優劣や将来の開始時期の予測と読まないでください。</p>
        {Number(delayMonths) > 0 && <label className="flex items-start gap-3 text-sm leading-6"><input type="checkbox" checked={equalPrincipal} onChange={e => { setEqualPrincipal(e.target.checked); setResult(null); setComparison(null); setStartComparison(null); setEqualStartComparison(null); setEndComparison(null); setError(""); }} className="mt-1 size-5 shrink-0" />遅い開始も積立元本を同額にそろえた案を追加</label>}
        {Number(delayMonths) > 0 && <p className="text-xs leading-6 text-slate-600">同じ期末・同じ元本にするため、遅い案の月額を増やします。端数は早い月から1円ずつ加えます。必要月額が100万円を超える場合は計算できません。元本が同じでも入金時期と運用期間は異なります。</p>}
        <label className="block text-sm font-bold" htmlFor="own-stop">終了月より前に積立を停止する月数（0なら比較なし）</label>
        <input id="own-stop" type="number" inputMode="numeric" min="0" max="599" step="1" value={stoppedMonths} onChange={e => { edit(setStoppedMonths, e.target.value); if (e.target.value === "0") setEqualEndPrincipal(false); if (Number(e.target.value) < 2) setCompareWithdraw(false); }} className="min-h-11 w-full rounded-lg border border-slate-400 px-3" required />
        <p className="text-xs leading-6 text-slate-600">1系列のみ。停止した後は追加拠出せず、保有中の資産には入力した残りの月次騰落率を適用します。全期間の積立と期末をそろえますが、元本は異なります。開始月比較・一括比較と同時には使えません。</p>
        {Number(stoppedMonths) > 0 && <label className="flex items-start gap-3 text-sm leading-6"><input type="checkbox" checked={equalEndPrincipal} onChange={e => { setEqualEndPrincipal(e.target.checked); setResult(null); setEndComparison(null); setEqualEndComparison(null); setError(""); }} className="mt-1 size-5 shrink-0" />停止前の月額を増やし、全期間案と積立元本をそろえる</label>}
        {Number(stoppedMonths) > 0 && <p className="text-xs leading-6 text-slate-600">停止前に全期間分の元本を拠出するには、毎月の余力が必要です。端数は早い月から1円ずつ加えます。月額が100万円を超える条件は計算しません。</p>}
        {Number(stoppedMonths) >= 2 && <label className="flex items-start gap-3 text-sm leading-6"><input type="checkbox" checked={compareWithdraw} onChange={e => { setCompareWithdraw(e.target.checked); setResult(null); setEndComparison(null); setEqualEndComparison(null); setWithdrawComparison(null); setError(""); }} className="mt-1 size-5 shrink-0" />積立停止後の取り崩し開始月も比べる（手元系列内のみ）</label>}
        {compareWithdraw && <div className="grid gap-3 sm:grid-cols-2"><label className="text-sm font-bold">毎月初めの希望取崩額（円）<input type="number" inputMode="numeric" min="1" max="1000000" step="1" required value={monthlyWithdrawal} onChange={e => edit(setMonthlyWithdrawal, e.target.value)} className="mt-2 min-h-11 w-full rounded-lg border border-slate-400 px-3 font-normal" /></label><label className="text-sm font-bold">取り崩し開始を遅らせる月数<input type="number" inputMode="numeric" min="1" max="599" step="1" required value={withdrawDelayMonths} onChange={e => edit(setWithdrawDelayMonths, e.target.value)} className="mt-2 min-h-11 w-full rounded-lg border border-slate-400 px-3 font-normal" /></label></div>}
        {compareWithdraw && <p className="text-xs leading-6 text-slate-600">二案とも積立終了月と評価終了月は同じです。すぐ取り崩す案は回数が多く、遅らせた案は回数が少なくなります。受取総額・不足額・残高を一緒に確認してください。月初に引き出した残高へ入力した月次率を適用します。</p>}
        <label className="flex items-start gap-3 text-sm leading-6"><input type="checkbox" checked={includeLump} onChange={e => { setIncludeLump(e.target.checked); setResult(null); setComparison(null); setStartComparison(null); setEqualStartComparison(null); setLumpComparison(null); setEndComparison(null); setError(""); }} className="mt-1 size-5 shrink-0" />同じ元本の一括投資と毎月積立を比較する（1系列のみ）</label>
        <p className="text-xs leading-6 text-slate-600">一括案は全期間分の積立元本を初月に用意して月初に投入します。積立案は各月初に入金します。将来の給与から積み立てる場合、初月に同額を持っているという仮定は成立しません。2系列比較・開始月を遅らせる案と同時には使えません。</p>
        <label className="flex items-start gap-3 text-sm leading-6"><input type="checkbox" checked={cashflowMode} onChange={e => edit(setCashflowMode, e.target.checked)} className="mt-1 size-5 shrink-0" />家計変更（月額変更・一時停止・一時支出）を通常の積立と比較する</label>
        {cashflowMode && <div className="space-y-3 border-t border-slate-200 pt-4 text-sm">
          <p className="leading-7">手元の1系列を同じ開始月・終了月で使います。月は入力の最初を1か月目として数え、0は変更なしです。</p>
          {cashflowPrefillSource && <p className="text-xs leading-6 text-slate-600">{cashflowPrefillSource === "goals" ? "三目標の合計月予算" : "3計画比較の計画A"}から、月額変更と積立停止だけを入力欄へ移しました。貼り付ける系列の初月を計画の1か月目として、変更月と停止期間が系列内に収まるか確認してください。{cashflowPrefillSource === "goals" ? "一時支出は資金の指定と支払順序が異なるため転記しません。" : "賞与・一時支出・現在資産はこの手元実績の計算へ転記しません。"}過去実績や結果はURLへ含めません。</p>}
          <div className="grid gap-3 sm:grid-cols-2">
            <label>何か月目まで元の月額にするか<input aria-label="月額変更までの月数" type="number" inputMode="numeric" min="0" max="599" step="1" value={changeAfterMonth} onChange={e => edit(setChangeAfterMonth, e.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-slate-400 px-3" /></label>
            <label>変更後の月額（円）<input aria-label="変更後の月額" type="number" inputMode="numeric" min="0" max="1000000" step="1" value={monthlyAfterYen} onChange={e => edit(setMonthlyAfterYen, e.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-slate-400 px-3" /></label>
            <label>積立停止の開始月<input aria-label="積立停止の開始月" type="number" inputMode="numeric" min="0" max="600" step="1" value={pauseStartMonth} onChange={e => edit(setPauseStartMonth, e.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-slate-400 px-3" /></label>
            <label>停止する月数<input aria-label="停止する月数" type="number" inputMode="numeric" min="0" max="600" step="1" value={pauseMonths} onChange={e => edit(setPauseMonths, e.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-slate-400 px-3" /></label>
            <label>一時支出の月<input aria-label="一時支出の月" type="number" inputMode="numeric" min="0" max="600" step="1" value={spendingMonth} onChange={e => edit(setSpendingMonth, e.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-slate-400 px-3" /></label>
            <label>一時支出の希望額（円）<input aria-label="一時支出の希望額" type="number" inputMode="numeric" min="0" max="100000000" step="1" value={spendingYen} onChange={e => edit(setSpendingYen, e.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-slate-400 px-3" /></label>
          </div>
          <p className="text-xs leading-6 text-slate-600">月初に積立・支出を行い、残高へ当月の騰落率を適用します。積立停止中も保有分は値動きします。支出時点の残高が足りない分は不足額として表示し、借入や別の目標の資産を計上しません。変更後月額は変更月が0のとき使いません。</p>
        </div>}
        <p className="text-xs leading-6 text-slate-600">1〜600か月、連続した月のみ対応。積立は月初、当月の騰落率を適用。税金・信託報酬・為替・分配金は入力系列に反映された範囲のみで、別途加算しません。数値は整数円へ表示時に丸めます。</p>
        <button type="submit" className="min-h-12 w-full rounded-xl bg-indigo-700 px-4 py-3 font-bold text-white">端末内で計算</button>
      </form>
      {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{error}</p>}
      {result && <section aria-live="polite" className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-xl font-bold">{rollingSummary ? "全入力期間の参考結果" : `過去データを適用した結果${comparison || portfolioComparison ? "（系列Aだけを積み立てた場合）" : ""}`}</h2>
        {rollingSummary && <p className="mt-2 text-xs leading-6 text-slate-600">以下は入力した全期間を積み立てた値です。開始月ごとの分布は同じ積立期間にそろえて別に計算します。元本と期末を混同しないでください。</p>}
        <dl className="mt-4 grid grid-cols-2 gap-4 text-sm"><div><dt>積立元本</dt><dd className="mt-1 font-bold">{yen(result.principal)}</dd></div><div><dt>最終評価額</dt><dd className="mt-1 font-bold">{yen(result.finalValue)}</dd></div><div><dt>損益</dt><dd className="mt-1 font-bold">{yen(result.profit)}</dd></div><div><dt>元本割れ月数</dt><dd className="mt-1 font-bold">{result.underwaterMonths}か月</dd></div></dl>
        <p className="mt-3 text-xs leading-6 text-slate-600">入力した月次率を順に掛け、追加拠出なしで1単位を保有した場合の期間変化は{result.unitGrowthPercent.toFixed(1)}%です。積立損益率や年率ではありません。各月に入金する積立結果と区別してください。</p>
        <p className="mt-4 text-xs text-slate-600">最大下落率（入力騰落率から計算した単位投資の過去ピーク比。積立残高の下落率ではありません）: {(result.maxDrawdown * 100).toFixed(1)}%。将来の値動きを示すものではありません。</p>
        <p className="mt-2 text-xs leading-6 text-slate-600">一方、積立資産の月末残高が以前の月末最高残高から下がった最大幅は{(result.savingsBalanceMaxDrawdown * 100).toFixed(1)}%{result.savingsBalanceDrawdownTroughMonth && `（${result.savingsBalanceDrawdownPeakMonth}→${result.savingsBalanceDrawdownTroughMonth}）`}。毎月の新規入金を含む残高の変化です。価格自体の最大下落率や元本割れ率と同じ意味ではなく、追加入金によって見かけの下落が小さくなる場合があります。</p>
        <p className="mt-2 text-xs leading-6 text-slate-600">元本割れ月数は、各月末の評価額がその月までの累計拠出額を下回った回数です。連続の最長は{result.longestUnderwaterStreakMonths}か月、最終月まで続く期間は{result.ongoingUnderwaterStreakMonths}か月。実際の購入日・税・売却損益ではありません。</p>
        {result.firstUnderwaterMonth && <p className="mt-2 text-xs leading-6 text-slate-600">初めて月末の累計元本を下回ったのは{result.firstUnderwaterMonth}。{result.firstSavingsRecoveryMonth ? `${result.firstSavingsRecoveryMonth}に最初の元本回復（${result.monthsToFirstSavingsRecovery}か月後）を確認しました。` : "入力終了月まで、その後の月末元本回復は確認できません。"} その後に再び元本割れした月があっても、ここでは最初の回復だけを示します。</p>}
        <p className="mt-2 text-xs leading-6 text-slate-600">単位投資の最大下落は{result.maxDrawdownPeakMonth ?? "該当なし"}の月末（開始直前を含む）から{result.maxDrawdownTroughMonth ?? "該当なし"}の月末まで。{result.maxDrawdownTroughMonth ? result.maxDrawdownRecoveryMonth ? `${result.maxDrawdownRecoveryMonth}の月末に以前の高値以上へ回復しました。` : "入力終了月まで月末高値に回復していません。" : "下落した月はありません。"} 月中の安値や積立残高の回復時期ではありません。</p>
        {!process.env.NEXT_PUBLIC_RIGHTS_SAFE_CANDIDATE && <p className="mt-2 text-xs leading-6 text-slate-600"><Link href="/guide/monthly-close-drawdown-limit" className="underline underline-offset-4">月末下落率の限界</Link>、<Link href="/guide/index-recovery-vs-savings-breakeven" className="underline underline-offset-4">高値回復と元本回復の違い</Link>、<Link href="/guide/underwater-months-total-vs-streak" className="underline underline-offset-4">元本割れ合計と連続期間</Link>を確認できます。</p>}
        {cashflowComparison && <div className="mt-6 border-t border-slate-200 pt-5"><h3 className="font-bold">同じ入力期間の家計変更案</h3>
          <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[480px] text-left text-sm"><caption className="pb-2 text-left text-xs text-slate-600">同じ月次騰落率。元本と一時支出が異なるため残高差を運用益の差とは呼びません</caption><thead><tr className="border-b"><th scope="col">案</th><th scope="col">累計積立額</th><th scope="col">引き出した額</th><th scope="col">最終残高</th></tr></thead><tbody><tr className="border-b"><th scope="row" className="py-2">元の月額</th><td>{yen(cashflowComparison.baseline.principal)}</td><td>0円</td><td>{yen(cashflowComparison.baseline.finalValue)}</td></tr><tr><th scope="row" className="py-2">家計変更</th><td>{yen(cashflowComparison.scenario.contributedYen)}</td><td>{yen(cashflowComparison.scenario.withdrawnYen)}</td><td>{yen(cashflowComparison.scenario.endingBalanceYen)}</td></tr></tbody></table></div>
          <p className="mt-3 text-sm leading-7">変更案の元本差は{yen(cashflowComparison.differenceInContributionsYen)}、最終残高差は{yen(cashflowComparison.differenceInEndingBalanceYen)}です。一時支出の不足額は{yen(cashflowComparison.scenario.unfundedYen)}{cashflowComparison.scenario.firstShortfallMonth && `（${cashflowComparison.scenario.firstShortfallMonth}）`}。支払いは1円単位で、円未満の残高は運用に残し、不足分は支払われていません。</p>
          <details className="mt-3 text-sm"><summary className="cursor-pointer underline underline-offset-4">年末と最終月の積立額・支出・残高</summary><div className="mt-3 max-h-80 overflow-auto"><table className="w-full min-w-[480px] text-left"><thead><tr className="border-b"><th scope="col">年月</th><th scope="col">累計積立</th><th scope="col">累計支出</th><th scope="col">月末残高</th></tr></thead><tbody>{cashflowComparison.scenario.points.filter((point, index, points) => point.month.endsWith("-12") || index === points.length - 1).map(point => <tr key={point.month} className="border-b"><th scope="row" className="py-2">{point.month}</th><td>{yen(point.contributedYen)}</td><td>{yen(point.withdrawnYen)}</td><td>{yen(point.nominalYen)}</td></tr>)}</tbody></table></div></details>
          <p className="mt-3 text-xs leading-6 text-slate-600">資産残高は支出後の金額です。手元の月次騰落率と過去の計算結果はURL・ブラウザ保存領域・サーバーへ送りません。条件を引き継ぐリンクには入力した月予算や現在資産が含まれます。共有前に数値を確認してください。</p>
          {threeGoalHandoff && <p className="mt-3 text-sm leading-7"><Link href={threeGoalHandoff} className="underline underline-offset-4">月予算変更・停止条件を三目標の将来計画へ渡す</Link>。元の目標額・現在資産の配分・年率費用・物価の仮定を保ち、月予算と家計変更の条件を確認し直せます。過去の月次率・期末残高は渡しません。一時支出は目標資金の指定と支払い順序が異なるため転記せず、移動先で別の支出として設定してください。既存の家計変更案があれば、この比較案の条件に置き換わります。</p>}
          {planCashflowHandoff && <p className="mt-3 text-sm leading-7"><Link href={planCashflowHandoff} className="underline underline-offset-4">月額変更・停止・一時支出を計画Aの数値条件へ反映する</Link>。元の計画Aの条件を置き換え、計画B・Cと現在資産の入力額を維持します。年単位で表せる変更・停止月に限り利用できます。過去の騰落率や期末残高は渡さず、元の現在資産を含めて移動先で再計算してください。</p>}
          {cashflowComparison && planConditions && !planCashflowHandoff && <p className="mt-3 text-xs leading-6 text-slate-600">計画Aは変更と停止を年単位で入力します。今の月次条件を同じ時期に表せない場合や一時支出が計画Aの入力上限を超える場合は自動転記しません。元の3計画へ戻って入力条件を確認してください。</p>}
          {cashflowComparison && goalBudgetScope === "total" && !threeGoalHandoff && <p className="mt-3 text-xs leading-6 text-slate-600">三目標計算機の家計変更は年単位で開始月を設定します。今の変更月・停止開始月を同じ月に表せない場合、または合計月予算と元の配分条件が合わない場合は自動転記しません。元の三目標計画へ戻り、条件を手入力で確認してください。</p>}
        </div>}
        {portfolioComparison && <div className="mt-6 border-t border-slate-200 pt-5"><h3 className="font-bold">2系列を組み合わせた過去の積立結果</h3>
          <p className="mt-2 text-sm leading-7">{portfolioComparison.firstMonth}〜{portfolioComparison.lastMonth}の{portfolioComparison.months}か月。毎月の合計{yen(Number(amount))}をAへ{portfolioComparison.allocationAPercent}%、Bへ{portfolioComparison.allocationBPercent}%を目標に配分。初月はAへ{yen(portfolioComparison.monthlyDepositAYen)}、Bへ{yen(portfolioComparison.monthlyDepositBYen)}、全期間ではAへ{yen(portfolioComparison.cumulativeDepositAYen)}、Bへ{yen(portfolioComparison.cumulativeDepositBYen)}を月初に拠出します。整数円の端数は翌月以降へ繰り越すため、月ごとの内訳は変わる場合があります。{overlapOnly && `Aの${portfolioComparison.excludedA}か月、Bの${portfolioComparison.excludedB}か月を除外しました。`}</p>
          <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[480px] text-left text-sm"><caption className="pb-2 text-left text-xs text-slate-600">全案は同じ元本・同じ暦月。運用益は名目円額の差</caption><thead><tr className="border-b"><th scope="col">拠出先と運用</th><th scope="col">積立元本</th><th scope="col">最終名目額</th><th scope="col">元本との差</th><th scope="col">月末元本割れ</th></tr></thead><tbody>{([
            ["Aのみ", portfolioComparison.singleA.principal, portfolioComparison.singleA.finalValue, portfolioComparison.singleA.profit, portfolioComparison.singleA.underwaterMonths],
            ["Bのみ", portfolioComparison.singleB.principal, portfolioComparison.singleB.finalValue, portfolioComparison.singleB.profit, portfolioComparison.singleB.underwaterMonths],
            ["A/B、保有分の入替なし", portfolioComparison.contributionsOnly.principalYen, portfolioComparison.contributionsOnly.finalValueYen, portfolioComparison.contributionsOnly.profitYen, portfolioComparison.contributionsOnly.underwaterMonths],
            ["A/B、毎月末に配分を戻す", portfolioComparison.monthlyRebalanced.principalYen, portfolioComparison.monthlyRebalanced.finalValueYen, portfolioComparison.monthlyRebalanced.profitYen, portfolioComparison.monthlyRebalanced.underwaterMonths],
          ] as const).map(([name, principal, value, profit, months]) => <tr key={name} className="border-b"><th scope="row" className="py-2">{name}</th><td>{yen(principal)}</td><td>{yen(value)}</td><td>{yen(profit)}</td><td>{months}か月</td></tr>)}</tbody></table></div>
          <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[420px] text-left text-sm"><caption className="pb-2 text-left text-xs text-slate-600">期末の保有内訳。拠出比率と期末の資産比率は異なり得る</caption><thead><tr className="border-b"><th scope="col">配分案</th><th scope="col">系列Aの期末額</th><th scope="col">系列Bの期末額</th><th scope="col">Aの期末比率</th></tr></thead><tbody>{([
            ["保有分の入替なし", portfolioComparison.contributionsOnly],
            ["月末に配分を戻す", portfolioComparison.monthlyRebalanced],
          ] as const).map(([label, row]) => <tr key={label} className="border-b"><th scope="row" className="py-2">{label}</th><td>{yen(row.finalAYen)}</td><td>{yen(row.finalBYen)}</td><td>{row.finalAllocationAPercent === null ? "残高0円のため算出不可" : `${row.finalAllocationAPercent.toFixed(1)}%`}</td></tr>)}</tbody></table></div>
          <p className="mt-2 text-xs leading-6 text-slate-600">期末比率は円未満を丸める前の保有額で計算します。保有額は表示上の合計と一致するよう円単位で配分しています。月末に配分を戻す案も最終月の月末には売買せず、最後の値動きで目標比率からずれる場合があります。</p>
          <p className="mt-3 text-sm leading-7">組み合わせた2案の最終名目額の差（毎月末に配分を戻す−保有分の入替なし）は{yen(portfolioComparison.monthlyRebalanced.finalValueYen - portfolioComparison.contributionsOnly.finalValueYen)}。同じ追加元本でも、保有分を売買するタイミングにより結果が変わります。</p>
          <p className="mt-2 text-sm leading-7">毎月末に配分を戻す案は、最終月を除く{portfolioComparison.monthlyRebalanced.rebalanceCount}回で、系列間を片側換算で合計{yen(portfolioComparison.monthlyRebalanced.tradedYen)}動かす計算です。AからBへ動かす場合も逆の場合も、売却と購入を同じ移動額として一度だけ数えます。入替なしの案は保有分の売買0円です。</p>
          <details className="mt-3 text-sm"><summary className="cursor-pointer underline underline-offset-4">各年末と最終月の残高を見る</summary><div className="mt-3 max-h-80 overflow-auto"><table className="w-full min-w-[480px] text-left"><thead><tr className="border-b"><th scope="col">年月</th><th scope="col">累計拠出</th><th scope="col">入替なし</th><th scope="col">月末入替</th></tr></thead><tbody>{portfolioComparison.contributionsOnly.checkpoints.filter((point, index, all) => point.month.endsWith("-12") || index === all.length - 1).map((point) => <tr key={point.month} className="border-b"><th scope="row" className="py-2">{point.month}</th><td>{yen(point.contributedYen)}</td><td>{yen(point.nominalYen)}</td><td>{yen(portfolioComparison.monthlyRebalanced.checkpoints.find(rebalanced => rebalanced.month === point.month)!.nominalYen)}</td></tr>)}</tbody></table></div></details>
          {portfolioRolling && <div className="mt-5 border-t border-slate-200 pt-4"><h4 className="font-bold">開始月ごとの同期間・同元本比較</h4><p className="mt-2 text-sm leading-7">共通する{portfolioRolling.firstMonth}〜{portfolioRolling.lastMonth}から{portfolioRolling.windowMonths}か月ずつ{portfolioRolling.count}通り。どの窓も元本は{yen(portfolioRolling.principalYen)}で、両配分案の開始・終了月は同じです。窓同士の終了月は異なります。</p>
            <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[460px] text-left text-sm"><caption className="pb-2 text-left text-xs text-slate-600">各分布は期末名目額を並べ、位置（件数−1）×25%・50%・75%を線形補間して円へ丸めた値</caption><thead><tr className="border-b"><th scope="col">配分方法</th><th scope="col">第1四分位</th><th scope="col">中央値</th><th scope="col">第3四分位</th><th scope="col">元本割れで終了</th></tr></thead><tbody><tr className="border-b"><th scope="row" className="py-2">保有分の入替なし</th><td>{yen(portfolioRolling.lowerQuartileNoRebalanceYen)}</td><td>{yen(portfolioRolling.medianNoRebalanceYen)}</td><td>{yen(portfolioRolling.upperQuartileNoRebalanceYen)}</td><td>{portfolioRolling.noRebalanceLossCount} / {portfolioRolling.count}</td></tr><tr><th scope="row" className="py-2">毎月末に配分を戻す</th><td>{yen(portfolioRolling.lowerQuartileRebalancedYen)}</td><td>{yen(portfolioRolling.medianRebalancedYen)}</td><td>{yen(portfolioRolling.upperQuartileRebalancedYen)}</td><td>{portfolioRolling.rebalancedLossCount} / {portfolioRolling.count}</td></tr></tbody></table></div>
            <p className="mt-2 text-sm leading-7">同じ暦月の窓ごとの差（毎月末に配分を戻す−入替なし）の中央値は{yen(portfolioRolling.medianPairedDifferenceYen)}。月末入替の方が期末額が大きかった窓は{portfolioRolling.rebalancedHigherCount}、入替なしの方が大きかった窓は{portfolioRolling.noRebalanceHigherCount}、同額は{portfolioRolling.equalCount}です。各窓の入替額を並べた中央値は片側換算で{yen(portfolioRolling.medianTradedYen)}。入替に伴う費用や課税は含んでいません。</p>
            <p className="mt-2 text-sm leading-7">各窓の途中で、月末残高がその時点までの累計拠出を下回った最大額を調べると、入替なしの中央値は{yen(portfolioRolling.medianNoRebalancePeakShortfallYen)}、毎月末に配分を戻す案は{yen(portfolioRolling.medianRebalancedPeakShortfallYen)}です。各窓内の最大不足額を先に求めてから並べています。期末の元本割れ件数や商品の価格下落率とは別です。</p>
            <details className="mt-3 text-sm"><summary className="cursor-pointer underline underline-offset-4">開始月ごとの期末残高と差を見る</summary><div className="mt-3 max-h-80 overflow-auto"><table className="w-full min-w-[460px] text-left"><thead><tr className="border-b"><th scope="col">期間</th><th scope="col">入替なし</th><th scope="col">月末入替</th><th scope="col">差</th></tr></thead><tbody>{portfolioRolling.windows.map(window => <tr key={window.startMonth} className="border-b"><th scope="row" className="py-2">{window.startMonth}〜{window.endMonth}</th><td>{yen(window.noRebalanceYen)}</td><td>{yen(window.rebalancedYen)}</td><td>{yen(window.rebalancingDifferenceYen)}</td></tr>)}</tbody></table></div></details>
            <p className="mt-2 text-xs leading-6 text-slate-600">元本割れ件数は円単位へ丸める前の期末額で判定します。表示損益が0円でも円未満の不足は含まれます。窓は重なり、独立した試行ではありません。過去に観測された窓の件数や中央値を将来の収益率、元本割れ確率、配分の推奨に使いません。</p>
          </div>}
          <p className="mt-3 text-xs leading-6 text-slate-600">同じ通貨・分配金・費用・為替の扱いにそろえた月次系列か、計算前に確認してください。月末の配分調整は実際には売買費用や課税が生じる場合があります。単一商品や組合せを推奨する表ではなく、結果は過去の入力期間だけの値です。手元系列と結果は端末内だけで計算し、共有URLや将来利回りへ転用しません。</p>
          <p className="mt-2 text-sm leading-7"><Link href={withdrawalHref} className="underline underline-offset-4">実際の残高から取り崩し計画を始める</Link>。過去の評価額、月次騰落率、組合せ結果は持ち出しません。元の将来計画から来た場合は物価上昇率の仮定だけ引き継ぎます。移動先で実際に利用できる資産と将来用の費用控除後年率を入力してください。</p>
        </div>}
        {rollingSummary && <div className="mt-6 border-t border-slate-200 pt-5"><h3 className="font-bold">開始月ごとの積立結果の分布</h3>
          {rollingPair && <p className="mt-2 text-xs leading-6 text-slate-600">以下の分布は系列Aです。系列Bとの同じ窓の差は続く表で確認してください。</p>}
          <p className="mt-2 text-sm leading-7">入力した{result.points[0].month}〜{result.points.at(-1)?.month}から、{rollingSummary.windowMonths}か月ずつ{rollingSummary.count}通りを計算。各案の元本は{yen(rollingSummary.principalYen)}です。開始月が違うと終了月も変わります。</p>
          <dl className="mt-3 grid grid-cols-2 gap-4 text-sm"><div><dt>期末額の最小値</dt><dd className="font-bold">{yen(rollingSummary.worst.finalValueYen)}</dd><dd className="text-xs">{rollingSummary.worst.startMonth}〜{rollingSummary.worst.endMonth}</dd></div><div><dt>期末額の中央値</dt><dd className="font-bold">{yen(rollingSummary.medianFinalValueYen)}</dd></div><div><dt>期末額の最大値</dt><dd className="font-bold">{yen(rollingSummary.best.finalValueYen)}</dd><dd className="text-xs">{rollingSummary.best.startMonth}〜{rollingSummary.best.endMonth}</dd></div><div><dt>最大と最小の差</dt><dd className="font-bold">{yen(rollingSummary.spreadYen)}</dd></div><div><dt>元本割れで終えた案</dt><dd className="font-bold">{rollingSummary.lossCount} / {rollingSummary.count}通り</dd></div></dl>
          <p className="mt-3 text-sm leading-7">期末額の第1四分位は{yen(rollingSummary.lowerQuartileFinalValueYen)}、第3四分位は{yen(rollingSummary.upperQuartileFinalValueYen)}。同額元本を引いた損益の四分位は{yen(rollingSummary.lowerQuartileProfitYen)}〜{yen(rollingSummary.upperQuartileProfitYen)}です。観測した期末額を小さい順に並べ、位置（件数−1）×25%・75%の間を線形補間し、最後に円単位へ丸めています。</p>
          <p className="mt-3 text-sm leading-7">途中で元本を下回った最大の円額を各開始月の案で求めると、中央値は{yen(rollingSummary.medianPeakPrincipalShortfallYen)}。最も大きかった案は{rollingSummary.worstInterimShortfall.startMonth}〜{rollingSummary.worstInterimShortfall.endMonth}で、{rollingSummary.worstInterimShortfall.peakPrincipalShortfallMonth ?? "元本割れなし"}に{yen(rollingSummary.worstInterimShortfall.peakPrincipalShortfallYen)}でした。丸め前の月末残高で判定し、円未満の不足も必要な円額へ切り上げます。各月までの累計拠出と月末残高の差であり、期末損失や投資商品の下落率とは別です。</p>
          <div className="mt-4 space-y-2 text-sm leading-7"><h4 className="font-bold">元本割れが続いた長さ</h4><p>期間中に一度でも月末の元本割れがあった案は{rollingSummary.anyUnderwaterCount} / {rollingSummary.count}通り。各案で最長の連続期間を求め、その中央値は{rollingSummary.medianLongestUnderwaterStreakMonths}か月です。</p><p>最長は{rollingSummary.longestUnderwater.longestUnderwaterStreakMonths}か月（{rollingSummary.longestUnderwater.startMonth}〜{rollingSummary.longestUnderwater.endMonth}の案）。この案で最終月まで続いた期間は{rollingSummary.longestUnderwater.ongoingUnderwaterStreakMonths}か月です。</p></div>
          <p className="mt-2 text-sm leading-7">各開始月の窓で最大下落率を求めると、単位投資（追加拠出なし）の中央値は{rollingSummary.medianUnitMaxDrawdownPercent.toFixed(1)}%、入金を含む積立資産残高の月末ピーク比の中央値は{rollingSummary.medianSavingsBalanceMaxDrawdownPercent.toFixed(1)}%です。二つの下落率は別々の系列から求めており、積立資産の追加拠出が価格下落を見えにくくすることがあります。</p>
          <p className="mt-2 text-xs leading-6 text-slate-600">元本割れは月ごとの累計拠出額と月末残高の比較です。最初の元本割れからその窓の終了まで一度も元本を回復しなかった案は{rollingSummary.noFirstSavingsRecoveryCount} / {rollingSummary.count}通り。別に、追加拠出しない単位投資の最大下落から月末高値へ戻らなかった案は{rollingSummary.unrecoveredUnitDrawdownCount} / {rollingSummary.count}通りです。両者は異なる基準で、月中の安値や回復日も示しません。{!process.env.NEXT_PUBLIC_RIGHTS_SAFE_CANDIDATE && <><Link href="/guide/underwater-months-total-vs-streak" className="underline underline-offset-4">合計月数と連続期間の違い</Link>も確認できます。</>}</p>
          <p className="mt-3 text-xs leading-6 text-slate-600">最小・最大の期間は丸める前の期末評価額で選び、金額は円単位で表示します。このため最小と最大が同じ円表示でも期間が異なる場合があります。中央値は期末評価額を並べた中央の値（偶数件は中央2件の平均を整数円に四捨五入）です。元本割れの件数も丸める前の期末額で判定するため、表示上の損益が0円でも含まれる場合があります。各案は共通月を重複して使うため独立した標本や発生確率ではありません。税・費用・為替・分配金は入力済みの月次率に反映された範囲のみ。入力系列を送信・URL共有・将来利回りへ転用しません。</p>
        </div>}
        {rollingPair && <div className="mt-6 border-t border-slate-200 pt-5"><h3 className="font-bold">2系列を同じ開始月・終了月で比較</h3>
          <p className="mt-2 text-sm leading-7">{rollingPair.firstMonth}〜{rollingPair.lastMonth}の共通期間から{rollingPair.a.windowMonths}か月の窓を{rollingPair.count}通り作成。両系列とも月額{yen(Number(amount))}、各窓の元本は{yen(rollingPair.a.principalYen)}です。{overlapOnly && `共通期間外は系列Aで${rollingPair.excludedA}か月、系列Bで${rollingPair.excludedB}か月を除外しました。`}</p>
          <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[430px] text-left text-sm"><caption className="pb-2 text-left text-xs text-slate-600">系列ごとの期末額分布。中央値は各系列を別に並べた値</caption><thead><tr className="border-b"><th scope="col" className="py-2">系列</th><th scope="col">最小</th><th scope="col">中央値</th><th scope="col">最大</th><th scope="col">元本割れで終了</th></tr></thead><tbody>{([["A", rollingPair.a], ["B", rollingPair.b]] as const).map(([label, summary]) => <tr key={label} className="border-b"><th scope="row" className="py-2">{label}</th><td>{yen(summary.worst.finalValueYen)}</td><td>{yen(summary.medianFinalValueYen)}</td><td>{yen(summary.best.finalValueYen)}</td><td>{summary.lossCount} / {summary.count}</td></tr>)}</tbody></table></div>
          <p className="mt-3 text-sm leading-7">同じ暦月の窓で期末額が高かった回数：Aは{rollingPair.aHigherCount}通り、Bは{rollingPair.bHigherCount}通り、同額は{rollingPair.equalCount}通り。</p>
          <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[340px] text-left text-sm"><caption className="pb-2 text-left text-xs text-slate-600">同じ開始月・終了月の期末元本割れを組み合わせて集計</caption><thead><tr className="border-b"><th scope="col" className="py-2">期末の判定</th><th scope="col">開始月の窓</th></tr></thead><tbody>{([
            ["A・Bとも元本割れ", rollingPair.pairedLosses.both],
            ["Aだけ元本割れ", rollingPair.pairedLosses.aOnly],
            ["Bだけ元本割れ", rollingPair.pairedLosses.bOnly],
            ["どちらも元本割れなし", rollingPair.pairedLosses.neither],
          ] as const).map(([label, count]) => <tr key={label} className="border-b"><th scope="row" className="py-2">{label}</th><td>{count} / {rollingPair.count}通り</td></tr>)}</tbody></table></div>
          <p className="mt-2 text-xs leading-6 text-slate-600">期末額が高い系列の回数と元本割れの判定には、円表示へ丸める前の期末額を使います。開始月ごとの差が表示上0円でも、円未満の差がある窓は同額へ数えません。表示が元本と同額でも円未満の不足は元本割れに含みます。期末額が高い系列も元本割れの場合があります。途中の元本割れ月数、損失の大きさ、将来の確率はこの表からは分かりません。</p>
          <p className="mt-2 text-sm leading-7">各窓の差（A−B）の第1四分位は{yen(rollingPair.lowerQuartileDifferenceYen)}、中央値は{yen(rollingPair.medianDifferenceYen)}、第3四分位は{yen(rollingPair.upperQuartileDifferenceYen)}。同じ暦月・同じ拠出元本の差額を並べ、期間外の月は含めません。</p>
          <details className="mt-3 text-sm"><summary className="cursor-pointer underline underline-offset-4">開始月ごとの差額を表示</summary><div className="mt-3 max-h-80 overflow-auto"><table className="w-full min-w-[440px] text-left"><thead><tr className="border-b"><th scope="col">期間</th><th scope="col">A</th><th scope="col">B</th><th scope="col">差（A−B）</th></tr></thead><tbody>{rollingPair.pairs.map(pair => <tr key={pair.startMonth} className="border-b"><th scope="row" className="py-2">{pair.startMonth}〜{pair.endMonth}</th><td>{yen(pair.aFinalValueYen)}</td><td>{yen(pair.bFinalValueYen)}</td><td>{yen(pair.differenceYen)}</td></tr>)}</tbody></table></div></details>
          <p className="mt-3 text-xs leading-6 text-slate-600">窓は重なり独立した試行ではありません。この割合は将来の優劣や成功確率ではありません。系列の通貨、分配金、費用、為替の反映条件をそろえない限り商品差として解釈できません。貼り付けた系列は端末内だけで処理します。</p>
        </div>}
        {feeSensitivity && <div className="mt-6 border-t border-slate-200 pt-5"><h3 className="font-bold">追加費用と物価の感度比較</h3><p className="mt-2 text-sm leading-7">同じ{feeSensitivity.baseline.count}通りの開始月と元本{yen(feeSensitivity.baseline.principalYen)}で、追加費用なしの期末中央値{yen(feeSensitivity.baseline.medianFinalValueYen)}に対し、年{additionalAnnualFee}%を月割りで追加控除した名目中央値は{yen(feeSensitivity.withFee.medianFinalValueYen)}。各窓の費用差の中央値は{yen(feeSensitivity.medianAdditionalFeeDifferenceYen)}です。</p><p className="mt-2 text-sm leading-7">さらに年{assumedInflation}%の一定物価上昇で、各窓の開始月時点の購買力に換算した中央値は{yen(feeSensitivity.medianAfterFeeStartMonthValueYen)}、四分位は{yen(feeSensitivity.lowerQuartileAfterFeeStartMonthValueYen)}〜{yen(feeSensitivity.upperQuartileAfterFeeStartMonthValueYen)}。名目元本から実質額を直接引いて損益とは呼びません。</p><p className="mt-2 text-xs leading-6 text-slate-600">年率費用は(1−年率)の12乗根を各月末に掛ける概算です。信託報酬の実際の日割りや税・為替・分配金は追加再現しません。費用控除済みの月次率に同じ費用を重ねないでください。各窓の開始月・終了月は異なり、この感度は過去の順位から将来の成果を予測しません。</p></div>}
        {rollingDurations && <div className="mt-6 border-t border-slate-200 pt-5"><h3 className="font-bold">積立期間を変えた場合の分布</h3>
          <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[510px] text-left text-sm"><caption className="pb-2 text-left text-xs text-slate-600">期間ごとに元本と採用できる開始月数が変わります</caption><thead><tr className="border-b"><th scope="col" className="py-2">期間</th><th scope="col">開始月数</th><th scope="col">元本</th><th scope="col">期末中央値</th><th scope="col">元本割れで終了</th></tr></thead><tbody>{([rollingDurations.shorter, rollingDurations.longer] as const).map(summary => <tr key={summary.windowMonths} className="border-b"><th scope="row" className="py-2">{summary.windowMonths}か月</th><td>{summary.count}通り</td><td>{yen(summary.principalYen)}</td><td>{yen(summary.medianFinalValueYen)}</td><td>{summary.lossCount} / {summary.count}</td></tr>)}</tbody></table></div>
          <p className="mt-3 text-xs leading-6 text-slate-600">二つの分布は元本、終了月、観測窓数が異なるため、期末中央値の差を積立期間だけの効果とは解釈できません。分母は過去に観測できた開始月の数です。将来の元本割れ確率ではありません。</p>
        </div>}
        {lumpComparison && <div className="mt-6 border-t border-slate-200 pt-5"><h3 className="font-bold">同額元本の一括投資と毎月積立</h3>
          <p className="mt-2 text-sm leading-7">両案とも{lumpComparison.firstMonth}〜{lumpComparison.endMonth}、期末と投資元本は同じ{yen(lumpComparison.monthly.principal)}。一括案は全額を初月の月初に投入し、毎月案は{lumpComparison.monthly.points.length}回に分けて月初に投入します。</p>
          <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[390px] text-left text-sm"><caption className="pb-2 text-left text-xs text-slate-600">一括案は初月に全額を保有する仮定</caption><thead><tr className="border-b"><th scope="col" className="py-2">案</th><th scope="col">元本</th><th scope="col">期末評価額</th><th scope="col">損益</th></tr></thead><tbody>{([["一括", lumpComparison.lumpSum], ["毎月", lumpComparison.monthly]] as const).map(([label, row]) => <tr key={label} className="border-b"><th scope="row" className="py-2">{label}</th><td>{yen(row.principal)}</td><td>{yen(row.finalValue)}</td><td>{yen(row.profit)}</td></tr>)}</tbody></table></div>
          <p className="mt-3 text-sm leading-7">期末評価額差（一括−毎月）は{yen(lumpComparison.finalDifferenceYen)}。積立を待つ資金の利息・運用・税は含まず、後から有利な期間を選んだ結果を将来の予測へ使えません。</p>
          {!process.env.NEXT_PUBLIC_RIGHTS_SAFE_CANDIDATE && <p className="mt-2 text-xs leading-6 text-slate-600">まとまった資金が初月にある場合の判断は<Link href="/guide/ikkatsu-vs-tsumitate-booraku" className="ml-1 underline underline-offset-4">一括と積立を暴落時に比べる条件</Link>も確認してください。</p>}
        </div>}
        {comparison && <div className="mt-6 border-t border-slate-200 pt-5"><h3 className="font-bold">同じ年月・同じ積立額で比較</h3>
          <p className="mt-2 text-sm leading-7">期間：{comparison.points[0].month}〜{comparison.points.at(-1)?.month}。両系列とも追加元本は{yen(comparison.a.principal)}です。</p>
          {overlapOnly && <p className="mt-2 text-sm leading-7">共通期間の採用を選択：系列Aから{comparison.excludedA}か月、系列Bから{comparison.excludedB}か月を除外しました。除外した月の値動きや積立元本は結果に含みません。</p>}
          <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[500px] text-left text-sm"><caption className="pb-2 text-left text-xs text-slate-600">評価額の差は系列Aから系列Bを引いた値。期間変化は年率ではありません</caption><thead><tr className="border-b"><th scope="col" className="py-2">系列</th><th scope="col">最終評価額</th><th scope="col">元本割れ月数</th><th scope="col">単位投資の期間変化</th><th scope="col">単位投資の最大下落率</th></tr></thead><tbody>{([["A", comparison.a], ["B", comparison.b]] as const).map(([name, row]) => <tr key={name} className="border-b"><th scope="row" className="py-2">{name}</th><td>{yen(row.finalValue)}</td><td>{row.underwaterMonths}か月</td><td>{row.unitGrowthPercent.toFixed(1)}%</td><td>{(row.maxDrawdown * 100).toFixed(1)}%</td></tr>)}</tbody></table></div>
          <p className="mt-3 text-sm">最終評価額の差（A−B）：{yen(comparison.finalDifferenceYen)}</p>
          <details className="mt-4 text-sm"><summary className="cursor-pointer underline underline-offset-4">各年末と最終月の評価額を見る</summary>
            <div className="mt-3 max-h-80 overflow-auto"><table className="w-full min-w-[420px] text-left tabular-nums"><thead><tr className="border-b"><th scope="col">年月</th><th scope="col">系列A</th><th scope="col">系列B</th><th scope="col">差（A−B）</th></tr></thead><tbody>{comparison.points.filter((point, index) => point.month.endsWith("-12") || index === comparison.points.length - 1).map(point => <tr key={point.month} className="border-b"><th scope="row" className="py-2">{point.month}</th><td>{yen(point.aYen)}</td><td>{yen(point.bYen)}</td><td>{yen(point.differenceYen)}</td></tr>)}</tbody></table></div>
          </details>
          <p className="mt-3 text-xs leading-6 text-slate-600">費用・配当・為替などの系列条件が異なる場合、差を商品の優劣や将来のリターン差とは解釈できません。入力した期間の値動きだけを比較しています。</p>
        </div>}
        {startComparison && <div className="mt-6 border-t border-slate-200 pt-5"><h3 className="font-bold">同じ月次系列で積立開始月を比較</h3>
          <p className="mt-2 text-sm leading-7">終了月は両案とも{startComparison.end}。開始を{startComparison.delayedMonths}か月遅らせた場合を、同じ毎月額で計算しました。</p>
          <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[410px] text-left text-sm"><caption className="pb-2 text-left text-xs text-slate-600">同じ終了月でも期間・元本が異なる比較</caption><thead><tr className="border-b"><th scope="col" className="py-2">開始月</th><th scope="col">拠出月数</th><th scope="col">積立元本</th><th scope="col">最終評価額</th><th scope="col">損益</th></tr></thead><tbody>{([[startComparison.earlyStart, startComparison.early], [startComparison.laterStart, startComparison.later]] as const).map(([month, row]) => <tr key={month} className="border-b"><th scope="row" className="py-2">{month}</th><td>{row.points.length}か月</td><td>{yen(row.principal)}</td><td>{yen(row.finalValue)}</td><td>{yen(row.profit)}</td></tr>)}</tbody></table></div>
          <p className="mt-3 text-sm leading-7">早く始めた案と遅く始めた案の最終評価額差は{yen(startComparison.finalDifferenceYen)}。このうち積立元本差は{yen(startComparison.principalDifferenceYen)}、損益差は{yen(startComparison.profitDifferenceYen)}です。</p>
          <p className="mt-2 text-xs leading-6 text-slate-600">遅い案の未投資資金は運用・利息とも計算しません。期間が違うため単位投資の期間変化も直接比べず、後から有利な開始月を選ぶ将来予測には使えません。</p>
          {equalStartComparison && <div className="mt-5 border-t border-slate-200 pt-4"><h4 className="font-bold">同じ積立元本にそろえた場合</h4>
            <p className="mt-2 text-sm leading-7">遅い開始の月額は{yen(equalStartComparison.monthlyFloorYen)}{equalStartComparison.extraOneYenMonths > 0 && <>、最初の{equalStartComparison.extraOneYenMonths}か月だけ{yen(equalStartComparison.monthlyCeilingYen)}</>}です。早い案の{startComparison.early.points.length}か月と遅い案の{equalStartComparison.later.points.length}か月で、元本はどちらも{yen(equalStartComparison.early.principal)}です。</p>
            <p className="mt-2 text-sm leading-7">早い案の期末額は{yen(equalStartComparison.early.finalValue)}、同額元本の遅い案は{yen(equalStartComparison.later.finalValue)}。期末差（早い案−遅い案）は{yen(equalStartComparison.finalDifferenceYen)}で、元本差0円のため損益差も{yen(equalStartComparison.profitDifferenceYen)}です。</p>
            <p className="mt-2 text-xs leading-6 text-slate-600">遅い案の毎月予算は大きくなります。実際にその額を入金できるか、待機資金の扱い、税・購入日を別に確認してください。過去のこの期間だけの比較で、今後の有利な開始月を示しません。</p>
          </div>}
        </div>}
        {endComparison && <div className="mt-6 border-t border-slate-200 pt-5"><h3 className="font-bold">積立を先に止めて同じ終了月まで保有</h3>
          <p className="mt-2 text-sm leading-7">全期間案は{endComparison.end}まで毎月拠出します。停止案は{endComparison.lastContributionMonth}を最後の拠出月とし、{endComparison.firstHoldMonth}から{endComparison.end}まで{endComparison.stoppedMonths}か月は追加拠出せずに保有します。両案に同じ月次率を月初拠出後に適用します。</p>
          <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[430px] text-left text-sm"><caption className="pb-2 text-left text-xs text-slate-600">同じ評価月、異なる積立元本と拠出期間</caption><thead><tr className="border-b"><th scope="col" className="py-2">案</th><th scope="col">積立元本</th><th scope="col">期末評価額</th><th scope="col">損益</th></tr></thead><tbody>{([["全期間積立", endComparison.full], ["早期停止", endComparison.stopped]] as const).map(([label, row]) => <tr key={label} className="border-b"><th scope="row" className="py-2">{label}</th><td>{yen(row.principal)}</td><td>{yen(row.finalValue)}</td><td>{yen(row.profit)}</td></tr>)}</tbody></table></div>
          <p className="mt-3 text-sm leading-7">期末評価額差（全期間−停止）は{yen(endComparison.finalDifferenceYen)}。積立元本差{yen(endComparison.principalDifferenceYen)}と損益差{yen(endComparison.profitDifferenceYen)}に分けられます。停止した月の未投資資金の使い道・利息・税は計算しません。</p>
          <p className="mt-2 text-xs leading-6 text-slate-600">停止月を後から選んで得た過去期間内の比較です。これを将来の停止時期や年率へ転用しないでください。取り崩し開始時の資産は実際の残高を別に確認します。</p>
          {equalEndComparison && <div className="mt-5 border-t border-slate-200 pt-4"><h4 className="font-bold">積立元本を同額にそろえた停止案</h4>
            <p className="mt-2 text-sm leading-7">停止前の月額は{yen(equalEndComparison.monthlyFloorYen)}{equalEndComparison.extraOneYenMonths > 0 && <>、最初の{equalEndComparison.extraOneYenMonths}か月のみ{yen(equalEndComparison.monthlyCeilingYen)}</>}。全期間案と同じ追加元本{yen(equalEndComparison.full.principal)}を、{equalEndComparison.lastContributionMonth}までに拠出します。</p>
            <p className="mt-2 text-sm leading-7">期末額は全期間案{yen(equalEndComparison.full.finalValue)}、同額元本の停止案{yen(equalEndComparison.stopped.finalValue)}。差（全期間−停止）は{yen(equalEndComparison.finalDifferenceYen)}で、元本差0円のため損益差と同じです。月ごとの必要予算を確保できるかを先に確かめてください。</p>
          </div>}
          {withdrawComparison && <div className="mt-5 border-t border-slate-200 pt-4"><h4 className="font-bold">積立停止後の取り崩し開始月を比較</h4>
            <p className="mt-2 text-sm leading-7">追加元本は両案とも{yen(withdrawComparison.principalYen)}。最後の拠出は{withdrawComparison.lastContributionMonth}、評価終了は{withdrawComparison.end}。希望取崩額は毎月初めに{yen(Number(monthlyWithdrawal))}です。停止前に増額する同額元本案は、この取り崩し比較に含めません。</p>
            <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[580px] text-left text-sm"><caption className="pb-2 text-left text-xs text-slate-600">開始時期が違うため希望取崩回数・総額も異なる</caption><thead><tr className="border-b"><th scope="col" className="py-2">初回月</th><th scope="col">希望総額</th><th scope="col">実際に取り出せた額</th><th scope="col">不足額</th><th scope="col">初めて不足した月</th><th scope="col">期末残高</th></tr></thead><tbody>{([withdrawComparison.immediate, withdrawComparison.later] as const).map(row => <tr key={row.firstWithdrawalMonth} className="border-b"><th scope="row" className="py-2">{row.firstWithdrawalMonth}</th><td>{yen(row.requestedTotalYen)}</td><td>{yen(row.actualWithdrawnYen)}</td><td>{yen(row.unfundedYen)}</td><td>{row.firstShortfallMonth ?? "期間中は不足なし"}</td><td>{yen(row.endingBalanceYen)}</td></tr>)}</tbody></table></div>
            <p className="mt-2 text-sm leading-7">希望額を満額取り出せた月：すぐ始める案は{withdrawComparison.immediate.fullyFundedWithdrawalMonths}／{withdrawComparison.immediate.requestedWithdrawalMonths}か月、{withdrawComparison.laterDelayMonths}か月待つ案は{withdrawComparison.later.fullyFundedWithdrawalMonths}／{withdrawComparison.later.requestedWithdrawalMonths}か月。開始時期が違うため分母も異なり、回数だけで有利不利は決まりません。</p>
            <p className="mt-2 text-xs leading-6 text-slate-600">取崩しは1円単位で支払い、円未満の残高は運用に残します。実際に取り出せた額と不足額は希望総額と円単位で一致します。</p>
            <p className="mt-2 text-xs leading-6 text-slate-600">遅い案は{withdrawComparison.laterDelayMonths}か月待つ間の生活費を運用資産から支払わない仮定です。どちらがよいかを期末残高だけで判断できません。税・手数料・待機資金・月中の値動きは含まず、この過去入力系列を将来年率や取り崩し計画へ自動転用しません。</p>
          </div>}
        </div>}
        <p className="mt-5 text-sm leading-7"><Link href={planReturnHref(planConditions, amount)} className="underline underline-offset-4">{planConditions ? "計画Aの月額を更新して、元の3計画へ戻る" : "同じ毎月額を将来の3計画比較へ渡す"}</Link>。元の計画から来た場合は既存の数値条件を維持します。貼り付けた月次実績は共有せず、将来年率へ転用しません。URLに含まれる資産額は共有前に確認してください。</p>
        {goalBudgetConditions && <p className="text-sm leading-7"><Link href={goalBudgetReturnHref(goalBudgetConditions)} className="underline underline-offset-4">元の二・三目標の予算配分へ戻る</Link>。家計予算、期限、現在資産の数値条件を復元します。この画面で月額を変えても元の配分を自動変更しません。貼り付けた月次系列や過去の期末額は戻り先URLに含めません。</p>}
        <p className="text-sm leading-7"><Link href={goalCostFromPlanHref(planConditions, amount)} className="underline underline-offset-4">同じ月額で将来の費用差・目標額を試す</Link>。元の3計画から来た場合は目標額、期間、想定年率、物価、低い方の年率費用の数値条件も引き継ぎます。移動先で仮定を確認・変更してください。過去の期末評価額を今ある資産として扱いません。</p>
        <p className="text-sm leading-7"><Link href={withdrawalHref} className="underline underline-offset-4">実際の手元残高から取り崩しを試す</Link>。元の将来計画から来た場合は物価上昇率の仮定だけ引き継ぎます。過去の仮定計算から開始資産を自動設定しないため、実際に利用できる額と必要支出を入力してください。</p>
      </section>}
      {!process.env.NEXT_PUBLIC_RIGHTS_SAFE_CANDIDATE && <p className="text-sm leading-7 text-slate-700">比較条件を確かめるには<Link href="/guide/past-returns-same-months" className="ml-1 underline underline-offset-4">開始月と終了月をそろえる手順</Link>、<Link href="/guide/best-start-month-hindsight-bias" className="ml-1 underline underline-offset-4">有利な開始月だけを選ばない方法</Link>、<Link href="/guide/acwi-vs-acwi-ex-japan" className="ml-1 underline underline-offset-4">全世界株式の日本株の扱い</Link>、<Link href="/guide/nav-fee-double-count" className="ml-1 underline underline-offset-4">基準価額と費用の扱い</Link>、<Link href="/guide/fund-annual-return-vs-monthly-savings-result" className="ml-1 underline underline-offset-4">商品年率と積立損益の違い</Link>を参照してください。</p>}
    </div>
  </main>;
}
