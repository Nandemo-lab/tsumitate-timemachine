import type { Metadata } from "next";
import Link from "next/link";
import { evaluateMonthlyBudget, projectGoal, type GoalInputs } from "@/lib/goal-fee-simulation";

export const metadata: Metadata = {
  title: "毎月の予算では目標額に足りないとき｜期間と目標を比較",
  description: "月額を固定したまま期間を変え、目標額との差を確認。必要月額と実際の予算を混同せず、条件変更の効果を見ます。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/budget-shortfall" },
};
const base: GoalInputs = { targetToday: 10_000_000, years: 20, grossAnnualPercent: 0, inflationAnnualPercent: 0, annualFeeLowPercent: 0, annualFeeHighPercent: 0 };
const cases = [10, 20, 30].map(years => ({ years, goal: projectGoal({ ...base, years }), budget: evaluateMonthlyBudget({ ...base, years }, 30_000) }));
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export default function BudgetShortfallPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
    <Link href="/tools/plan" className="inline-flex min-h-11 items-center underline underline-offset-4">資産計画の入口へ</Link>
    <header><h1 className="text-2xl font-semibold leading-snug text-[#263A53]">必要な月額と、家計から出せる月額が違うとき</h1><p className="mt-3">目標から逆算した必要額が予算を上回るときは、差額を明示します。無理な積立額を前提にせず、期限や使う金額を変えた複数の条件を比べます。</p></header>
    <section className="space-y-3"><h2 className="text-lg font-medium text-[#263A53]">月3万円の予算で、期限を変える</h2><p>今の価値で1,000万円を目標とし、月初に3万円を拠出する仮定です。運用年率、物価、費用を0%に固定し、期限だけを変えます。表は将来の利回りを示しません。</p>
      <div className="overflow-x-auto"><table className="w-full min-w-[480px] border-collapse text-left text-xs"><caption className="pb-2 text-left">月額と目標額は共通、期間のみ変更</caption><thead><tr className="border-b border-slate-400"><th scope="col" className="py-2">期限</th><th scope="col">必要月額</th><th scope="col">月3万円の積立元本</th><th scope="col">目標との差</th></tr></thead><tbody>{cases.map(item => <tr key={item.years} className="border-b border-slate-200"><th scope="row" className="py-3 font-medium">{item.years}年後</th><td>{yen(item.goal.monthlyA)}</td><td>{yen(item.budget.projectedA)}</td><td>{item.budget.shortfallA ? `${yen(item.budget.shortfallA)}不足` : "不足なし"}</td></tr>)}</tbody></table></div>
      <p>この条件では運用・物価が0%なので、期間を延ばした分だけ元本が増えます。期限を延ばせない教育資金などには、そのまま当てはめられません。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">期限を変えられない場合</h2><p className="mt-2">目標額を分割し、必要日が早い支出を先に確認します。手元資金や別の貯蓄を差し引く場合、同じ資金を二回数えないようにします。<Link href="/tools/education-two-deadlines" className="underline underline-offset-4">二つの期限を分ける例</Link>でも、支払日が違う資金の扱いを確認できます。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">利回りを仮定して再計算</h2><p className="mt-2">試算画面では今の価値での目標、費用、物価、利回りと毎月の予算を指定します。利回りを高くするだけで不足が消えても、将来の成果が確実になったわけではありません。予算を変える場合は生活費と現金の備えを別途確認してください。</p><Link href="/tools/goal-cost?targetToday=10000000&years=20&grossAnnualPercent=0&inflationAnnualPercent=0&annualFeeLowPercent=0&annualFeeHighPercent=0&monthlyBudget=30000" className="mt-3 inline-flex min-h-11 items-center underline underline-offset-4">表の条件を開いて変更する →</Link></section>
    <p className="border-t border-slate-300 pt-5 text-xs">この表は計算方法の例です。元本割れ、税金、途中の値動き、実際の物価や費用は反映しません。個別の投資判断や必要額の推奨ではありません。</p>
  </article></main>;
}
