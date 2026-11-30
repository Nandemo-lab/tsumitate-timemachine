"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { compareOwnReturns, compareOwnReturnsOnOverlap, parseOwnReturns, simulateOwnReturns } from "@/lib/own-return-simulation";
import { planReturnHref } from "@/lib/plan-handoff";

const yen = (amount: number) => `${amount.toLocaleString("ja-JP")}円`;

export default function OwnDataClient() {
  const [raw, setRaw] = useState("");
  const [comparisonRaw, setComparisonRaw] = useState("");
  const [overlapOnly, setOverlapOnly] = useState(false);
  const [amount, setAmount] = useState("30000");
  const [planConditions, setPlanConditions] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof simulateOwnReturns> | null>(null);
  const [comparison, setComparison] = useState<ReturnType<typeof compareOwnReturnsOnOverlap> | null>(null);
  const [error, setError] = useState("");
  function edit(setter: (value: string) => void, value: string) {
    setter(value); setResult(null); setComparison(null); setError("");
  }

  useEffect(() => {
    const search = new URLSearchParams(location.search);
    const fromPlan = search.get("monthlyAmount");
    queueMicrotask(() => setPlanConditions(search.get("planConditions")));
    if (fromPlan && /^\d+$/.test(fromPlan) && Number(fromPlan) >= 1 && Number(fromPlan) <= 1_000_000) {
      queueMicrotask(() => setAmount(fromPlan));
    }
  }, []);

  function calculate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(null); setComparison(null); setError("");
    try {
      const first = parseOwnReturns(raw);
      if (comparisonRaw.trim()) {
        const second = parseOwnReturns(comparisonRaw);
        const compared = overlapOnly ? compareOwnReturnsOnOverlap(first, second, Number(amount)) : {
          ...compareOwnReturns(first, second, Number(amount)), excludedA: 0, excludedB: 0,
        };
        setComparison(compared); setResult(compared.a);
      } else setResult(simulateOwnReturns(first, Number(amount)));
    }
    catch (cause) { setError(cause instanceof Error ? cause.message : "入力を確認してください"); }
  }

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
        <label className="block text-sm font-bold" htmlFor="comparison-returns">比較する2系列目（任意。同じ年月の月次騰落率）</label>
        <textarea id="comparison-returns" value={comparisonRaw} onChange={e => edit(setComparisonRaw, e.target.value)} placeholder={"2025-01,1.4\n2025-02,-0.8"} rows={8} className="w-full rounded-lg border border-slate-400 p-3 font-mono text-sm" spellCheck={false} />
        <label className="flex items-start gap-3 text-sm leading-6"><input type="checkbox" checked={overlapOnly} onChange={e => { setOverlapOnly(e.target.checked); setResult(null); setComparison(null); setError(""); }} className="mt-1 size-5 shrink-0" />開始・終了が異なる場合、両系列に共通する月だけで比較する</label>
        <p className="text-xs leading-6 text-slate-600">選択すると共通期間外の月は計算から除外し、元本も共通期間の初月から積み立て直します。除外月数を結果に表示します。共通する月がなければ比較できません。</p>
        <p className="text-xs leading-6 text-slate-600">1〜600か月、連続した月のみ対応。積立は月初、当月の騰落率を適用。税金・信託報酬・為替・分配金は入力系列に反映された範囲のみで、別途加算しません。数値は整数円へ表示時に丸めます。</p>
        <button type="submit" className="min-h-12 w-full rounded-xl bg-indigo-700 px-4 py-3 font-bold text-white">端末内で計算</button>
      </form>
      {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{error}</p>}
      {result && <section aria-live="polite" className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-xl font-bold">過去データを適用した結果{comparison ? "（系列A）" : ""}</h2>
        <dl className="mt-4 grid grid-cols-2 gap-4 text-sm"><div><dt>積立元本</dt><dd className="mt-1 font-bold">{yen(result.principal)}</dd></div><div><dt>最終評価額</dt><dd className="mt-1 font-bold">{yen(result.finalValue)}</dd></div><div><dt>損益</dt><dd className="mt-1 font-bold">{yen(result.profit)}</dd></div><div><dt>元本割れ月数</dt><dd className="mt-1 font-bold">{result.underwaterMonths}か月</dd></div></dl>
        <p className="mt-4 text-xs text-slate-600">最大下落率（入力騰落率から計算した単位投資の過去ピーク比。積立残高の下落率ではありません）: {(result.maxDrawdown * 100).toFixed(1)}%。将来の値動きを示すものではありません。</p>
        {comparison && <div className="mt-6 border-t border-slate-200 pt-5"><h3 className="font-bold">同じ年月・同じ積立額で比較</h3>
          <p className="mt-2 text-sm leading-7">期間：{comparison.points[0].month}〜{comparison.points.at(-1)?.month}。両系列とも追加元本は{yen(comparison.a.principal)}です。</p>
          {overlapOnly && <p className="mt-2 text-sm leading-7">共通期間の採用を選択：系列Aから{comparison.excludedA}か月、系列Bから{comparison.excludedB}か月を除外しました。除外した月の値動きや積立元本は結果に含みません。</p>}
          <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[400px] text-left text-sm"><caption className="pb-2 text-left text-xs text-slate-600">評価額の差は系列Aから系列Bを引いた値</caption><thead><tr className="border-b"><th scope="col" className="py-2">系列</th><th scope="col">最終評価額</th><th scope="col">元本割れ月数</th><th scope="col">単位投資の最大下落率</th></tr></thead><tbody>{([["A", comparison.a], ["B", comparison.b]] as const).map(([name, row]) => <tr key={name} className="border-b"><th scope="row" className="py-2">{name}</th><td>{yen(row.finalValue)}</td><td>{row.underwaterMonths}か月</td><td>{(row.maxDrawdown * 100).toFixed(1)}%</td></tr>)}</tbody></table></div>
          <p className="mt-3 text-sm">最終評価額の差（A−B）：{yen(comparison.finalDifferenceYen)}</p>
          <details className="mt-4 text-sm"><summary className="cursor-pointer underline underline-offset-4">各年末と最終月の評価額を見る</summary>
            <div className="mt-3 max-h-80 overflow-auto"><table className="w-full min-w-[420px] text-left tabular-nums"><thead><tr className="border-b"><th scope="col">年月</th><th scope="col">系列A</th><th scope="col">系列B</th><th scope="col">差（A−B）</th></tr></thead><tbody>{comparison.points.filter((point, index) => point.month.endsWith("-12") || index === comparison.points.length - 1).map(point => <tr key={point.month} className="border-b"><th scope="row" className="py-2">{point.month}</th><td>{yen(point.aYen)}</td><td>{yen(point.bYen)}</td><td>{yen(point.differenceYen)}</td></tr>)}</tbody></table></div>
          </details>
          <p className="mt-3 text-xs leading-6 text-slate-600">費用・配当・為替などの系列条件が異なる場合、差を商品の優劣や将来のリターン差とは解釈できません。入力した期間の値動きだけを比較しています。</p>
        </div>}
        <p className="mt-5 text-sm leading-7"><Link href={planReturnHref(planConditions, amount)} className="underline underline-offset-4">{planConditions ? "計画Aの月額を更新して、元の3計画へ戻る" : "同じ毎月額を将来の3計画比較へ渡す"}</Link>。元の計画から来た場合は既存の数値条件を維持します。貼り付けた月次実績は共有せず、将来年率へ転用しません。URLに含まれる資産額は共有前に確認してください。</p>
        <p className="text-sm leading-7"><Link href={`/tools/goal-cost?${new URLSearchParams({ monthlyBudget: amount })}`} className="underline underline-offset-4">同じ月額で将来の費用差・目標額を試す</Link>。渡すのは月額だけです。目標額、想定年率、物価、年率費用は移動先で確認・変更してください。過去の期末評価額を今ある資産として扱いません。</p>
        <p className="text-sm leading-7"><Link href="/tools/withdrawal" className="underline underline-offset-4">実際の手元残高から取り崩しを試す</Link>。過去の仮定計算から開始資産を自動設定しないため、実際に利用できる額と必要支出を入力してください。</p>
      </section>}
      <p className="text-sm leading-7 text-slate-700">比較条件を確かめるには<Link href="/guide/past-returns-same-months" className="ml-1 underline underline-offset-4">開始月と終了月をそろえる手順</Link>、<Link href="/guide/nav-fee-double-count" className="ml-1 underline underline-offset-4">基準価額と費用の扱い</Link>、<Link href="/guide/fund-annual-return-vs-monthly-savings-result" className="ml-1 underline underline-offset-4">商品年率と積立損益の違い</Link>を参照してください。</p>
    </div>
  </main>;
}
