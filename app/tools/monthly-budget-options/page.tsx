import type { Metadata } from "next";
import Link from "next/link";
import { evaluateMonthlyBudget, type GoalInputs } from "@/lib/goal-fee-simulation";

export const metadata: Metadata = {
  title: "月1万・3万・5万・10万円を一つの目標で比較｜不足額の見方",
  description: "金額ごとの記事を量産せず、月額1万・3万・5万・10万円を同じ目標、期間、年率条件で比較。元本と不足額を分けて表示します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/monthly-budget-options" },
};
const assumption: GoalInputs = { targetToday: 10_000_000, years: 20, grossAnnualPercent: 4, inflationAnnualPercent: 2, annualFeeLowPercent: 0.1, annualFeeHighPercent: 0.1 };
const options = [10_000, 30_000, 50_000, 100_000].map(amount => ({ amount, outcome: evaluateMonthlyBudget(assumption, amount) }));
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export default function MonthlyBudgetOptionsPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
    <Link href="/tools/plan" className="inline-flex min-h-11 items-center underline underline-offset-4">資産計画の入口へ</Link>
    <header><h1 className="text-2xl font-semibold leading-snug text-[#263A53]">月額を四つ並べ、同じ目標との差を確かめる</h1><p className="mt-3">毎月の積立額だけを変えます。月1万・3万・5万・10万円を別々の仮定で示すと、何が差の原因か分からなくなります。同じ年率、目標と期間で元本と不足額を並べます。</p></header>
    <section className="space-y-3"><h2 className="text-lg font-medium text-[#263A53]">20年後、今の価値で1,000万円を目標にした例</h2><p>月初に拠出し、費用前の運用年率4%、物価上昇年2%、年率費用0.1%が一定と仮定します。将来の名目目標は{yen(options[0].outcome.target)}で、全行共通です。数字は実績でも将来予測でもありません。</p>
      <div className="overflow-x-auto"><table className="w-full min-w-[480px] border-collapse text-left text-xs"><caption className="pb-2 text-left">月額以外はすべて共通の条件</caption><thead><tr className="border-b border-slate-400"><th scope="col" className="py-2">毎月の積立額</th><th scope="col">20年間の元本</th><th scope="col">20年後の名目額</th><th scope="col">目標までの不足</th></tr></thead><tbody>{options.map(row => <tr key={row.amount} className="border-b border-slate-200"><th scope="row" className="py-3 font-medium">{yen(row.amount)}</th><td>{yen(row.amount * 240)}</td><td>{yen(row.outcome.projectedA)}</td><td>{row.outcome.shortfallA ? yen(row.outcome.shortfallA) : "不足なし"}</td></tr>)}</tbody></table></div>
      <p>名目額と積立元本の差には運用と費用の仮定が含まれます。月額が大きい行ほど拠出元本も大きいため、資産差を運用成果の差とは呼べません。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">予算が途中で変わる場合</h2><p className="mt-2">20年間同額を出せないなら、四つの行の平均を取っても正確な残高にはなりません。増減の時期や一時停止を指定するには<Link href="/tools/contribution-changes" className="underline underline-offset-4">途中変更の計算</Link>を使います。年一回の追加投資を考える場合は<Link href="/tools/annual-bonus" className="underline underline-offset-4">追加する月の差</Link>も確認できます。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">自分の条件で試す</h2><p className="mt-2">目標額、期間、年率、物価を自分の仮定に変えた後、月額のボタンで同じ条件のまま比較してください。利回りを高くするだけで不足を解消する方法は、実際の値動きや損失を反映しません。</p><Link href="/tools/goal-cost?targetToday=10000000&years=20&grossAnnualPercent=4&inflationAnnualPercent=2&annualFeeLowPercent=0.1&annualFeeHighPercent=0.1&monthlyBudget=30000" className="mt-3 inline-flex min-h-11 items-center underline underline-offset-4">例を計算機で変更する →</Link></section>
    <p className="border-t border-slate-300 pt-5 text-xs">値動き、税金、追加購入時の費用や予算の継続可能性は含みません。実際の資産形成額を予測・保証せず、投資額の推奨でもありません。</p>
  </article></main>;
}
