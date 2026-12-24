"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "@/components/layout/HeldScopeLink";
import { parseStrictInteger, personalCashDecision } from "@/lib/simulate-personal-boundary";

const yen = (value: number) => `${new Intl.NumberFormat("ja-JP").format(value)}円`;

// Keep the server and first hydration render identical. The local calendar and
// URL are browser-owned values, not derived React state updated by an effect.
const subscribeLocal = () => () => {};
const serverSnapshot = () => null;
function localSnapshot(): string {
  const date = new Date();
  return JSON.stringify([date.getFullYear(), date.getMonth() + 1,
    new URLSearchParams(window.location.search).get("amount")]);
}

export default function PersonalScenarioClient({ fundName, detailHref, startYear }: {
  fundName: string; detailHref: string; startYear: number;
}) {
  const snapshot = useSyncExternalStore<string | null>(subscribeLocal, localSnapshot, serverSnapshot);
  const local = snapshot === null ? null : JSON.parse(snapshot) as [number, number, string | null];
  const today = local === null ? null : { year: local[0], month: local[1] };
  const [monthlyInput, setMonthly] = useState<string | null>(null);
  const monthly = monthlyInput ?? local?.[2] ?? "30000";
  const [surplus, setSurplus] = useState("50000");
  const [reserve, setReserve] = useState("0");
  const [expense, setExpense] = useState("0");
  const [actualPaid, setActualPaid] = useState("");
  const [actualBalance, setActualBalance] = useState("");

  const values = [monthly, surplus, reserve, expense].map(parseStrictInteger);
  const paid = actualPaid === "" ? null : parseStrictInteger(actualPaid);
  const balance = actualBalance === "" ? null : parseStrictInteger(actualBalance);
  let result: ReturnType<typeof personalCashDecision> | null = null;
  if (today && values.every(value => value !== null) &&
      (actualPaid === "" || paid !== null) && (actualBalance === "" || balance !== null)) {
    try {
      result = personalCashDecision({
        startYear, nowYear: today.year, nowMonth: today.month,
        plannedMonthlyYen: values[0]!, monthlySurplusYen: values[1]!,
        reserveShortfallYen: values[2]!, scheduledExpenseYen: values[3]!,
        actualPaidYen: paid, actualBalanceYen: balance,
      });
    } catch { /* Show the input correction message, never a guessed result. */ }
  }

  return <main className="min-h-dvh bg-[#FAFAF7] text-[#263A53]">
    <div className="mx-auto max-w-2xl px-4 py-12 pb-24">
      <nav className="mb-7 text-sm"><Link href="/" className="underline">トップ</Link> / {fundName} / {startYear}年</nav>
      <h1 className="text-2xl font-black leading-snug sm:text-3xl">{startYear}年からの{fundName}、自分の入金記録を確認</h1>
      <p className="mt-4 leading-7 text-slate-700">このページでは、外部提供元の過去月次系列を転載・加工した評価額、利益、利回りを表示しません。商品設定前の指数を購入できたかのように扱いません。口座の実際の入金履歴と現在残高は、ご自身の記録で確認してください。</p>
      <section className="mt-8 rounded-2xl border border-[#D2DEE4] bg-white p-5 sm:p-7" aria-labelledby="personal-cash-heading">
        <h2 id="personal-cash-heading" className="text-xl font-bold">入金元本と今後の家計余力</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">下の金額は例として入力されています。予定月額から求める過去の元本は、毎月同額を入れ続けた<strong>仮定</strong>です。実際の入金額や運用結果ではありません。数字はこの端末内で計算し、送信しません。</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold">仮の毎月入金額（円）<input className="mt-1 w-full rounded-lg border border-slate-400 p-3 text-base" inputMode="numeric" type="number" min="0" max="1000000" step="1" value={monthly} onChange={event => setMonthly(event.target.value)} /></label>
          <label className="text-sm font-semibold">今後の月間家計余力（円）<input className="mt-1 w-full rounded-lg border border-slate-400 p-3 text-base" inputMode="numeric" type="number" min="0" max="10000000" step="1" value={surplus} onChange={event => setSurplus(event.target.value)} /></label>
          <label className="text-sm font-semibold">まだ確保していない生活防衛資金（円）<input className="mt-1 w-full rounded-lg border border-slate-400 p-3 text-base" inputMode="numeric" type="number" min="0" max="100000000" step="1" value={reserve} onChange={event => setReserve(event.target.value)} /></label>
          <label className="text-sm font-semibold">今後12か月の予定支出（円）<input className="mt-1 w-full rounded-lg border border-slate-400 p-3 text-base" inputMode="numeric" type="number" min="0" max="100000000" step="1" value={expense} onChange={event => setExpense(event.target.value)} /></label>
        </div>
        {!today ? <p role="status" className="mt-5 rounded-lg bg-[#F4F7F8] p-4 text-sm">日付と入力条件を読み込んでいます。</p> : !result ? <p role="status" className="mt-5 rounded-lg bg-amber-50 p-4 text-sm">0以上の整数と入力上限を確認してください。結果を推測して表示しません。</p> :
          <div className="mt-6 space-y-3 rounded-xl bg-[#F4F7F8] p-5" aria-live="polite">
            <p>開始年1月から今月までの仮の入金回数：<strong>{result.elapsedMonths}回</strong></p>
            <p>毎月同額を入れた場合の入金元本：<strong>{yen(result.illustrationPrincipalYen)}</strong></p>
            <p>防衛資金と予定支出を12分割して残る月額：<strong>{yen(result.availableForInvestmentYen)}</strong></p>
            {result.monthlyGapYen > 0 ? <p className="font-semibold text-amber-800">予定月額に対して毎月{yen(result.monthlyGapYen)}不足します。月額、支出日、予備費を見直してください。</p> : <p>この仮定では予定月額を家計余力内に収められます。</p>}
            <p className="text-xs leading-5 text-slate-600">防衛資金と予定支出を12等分する単純な準備額です。支払月に現金が足りるかは別途、月別の支払予定と照らしてください。</p>
          </div>}
      </section>
      <section className="mt-7 rounded-2xl border border-[#D2DEE4] bg-white p-5 sm:p-7">
        <h2 className="text-xl font-bold">本人の実際の記録を照合</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">証券会社の取引履歴にある累計入金額と、同じ口座・同じ基準日の評価額を両方入力した場合だけ差額を出します。売却、分配、税や他の入出金があれば差額は純利益と一致しません。</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold">本人の累計入金額（円）<input className="mt-1 w-full rounded-lg border border-slate-400 p-3 text-base" inputMode="numeric" type="number" min="0" max="1000000000" step="1" value={actualPaid} onChange={event => setActualPaid(event.target.value)} placeholder="記録を確認して入力" /></label>
          <label className="text-sm font-semibold">同じ口座の現在評価額（円）<input className="mt-1 w-full rounded-lg border border-slate-400 p-3 text-base" inputMode="numeric" type="number" min="0" max="1000000000" step="1" value={actualBalance} onChange={event => setActualBalance(event.target.value)} placeholder="同じ基準日で入力" /></label>
        </div>
        {result?.personalDifferenceYen !== null && result?.personalDifferenceYen !== undefined &&
          <p className="mt-5 rounded-xl bg-[#F4F7F8] p-4" aria-live="polite">本人記録の単純差額：<strong>{result.personalDifferenceYen < 0 ? "−" : "+"}{yen(Math.abs(result.personalDifferenceYen))}</strong></p>}
      </section>
      <div className="mt-8 flex flex-wrap gap-3 text-sm">
        <Link className="rounded-xl border border-[#D2DEE4] bg-white px-4 py-3 underline" href={detailHref}>商品資料とリスクを見る</Link>
        <Link className="rounded-xl border border-[#D2DEE4] bg-white px-4 py-3 underline" href="/tools/plan">これからの目標額を計算</Link>
        <Link className="rounded-xl border border-[#D2DEE4] bg-white px-4 py-3 underline" href="/about/data-sources">過去系列と出典の扱い</Link>
      </div>
    </div>
  </main>;
}
