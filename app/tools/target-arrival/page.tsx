import type { Metadata } from "next";
import Link from "next/link";
import { projectAnnualBonus, type GoalInputs } from "@/lib/goal-fee-simulation";

export const metadata: Metadata = {
  title: "目標資産にいつ届く？物価を考慮した到達月の読み方",
  description: "一定利回りの仮定で目標資産への到達月を確認。固定した将来額と、その月の購買力で見た目標額の違いを解説します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/target-arrival" },
};
const base: GoalInputs = { targetToday: 1_000_000, years: 10, grossAnnualPercent: 0, inflationAnnualPercent: 0, annualFeeLowPercent: 0, annualFeeHighPercent: 0 };
const monthly = projectAnnualBonus(base, 10_000, 0, 12);
const extra = projectAnnualBonus(base, 10_000, 120_000, 12);
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export default function TargetArrivalPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
    <Link href="/tools/plan" className="inline-flex min-h-11 items-center underline underline-offset-4">資産計画の入口へ</Link>
    <header><h1 className="text-2xl font-semibold leading-snug text-[#263A53]">目標額には開始から何か月目に届くか</h1><p className="mt-3">目標を「今の価値で必要な金額」として決めた場合、10年後の目標額をそのまま1年目に当てはめると、到達の判定がずれます。各月の残高を、その月の物価を考慮した目標と比べます。</p></header>
    <section className="space-y-3"><h2 className="text-lg font-medium text-[#263A53]">物価と運用を0%にした検算例</h2><p>今の価値で100万円を目標に、月初に1万円を積み立てる仮定です。年率運用・物価上昇・費用をいずれも0%とすると、月末残高と目標額を直接比較できます。</p><div className="overflow-x-auto"><table className="w-full min-w-[360px] border-collapse text-left text-xs"><caption className="pb-2 text-left">投資成果を予測する例ではありません</caption><thead><tr className="border-b border-slate-400"><th scope="col" className="py-2">積立条件</th><th scope="col">初めて届く月</th><th scope="col">10年間の元本</th></tr></thead><tbody><tr className="border-b border-slate-200"><th scope="row" className="py-3 font-medium">月1万円</th><td>{monthly.reachedMonth}か月目</td><td>{yen(monthly.contributedYen)}</td></tr><tr className="border-b border-slate-200"><th scope="row" className="py-3 font-medium">月1万円＋毎年末12万円</th><td>{extra.reachedMonth}か月目</td><td>{yen(extra.contributedYen)}</td></tr></tbody></table></div><p>追加投資をすると元本も増えるため、この差を運用成果とみなすことはできません。到達した後も、表の元本は10年間積み立て続けた場合の金額です。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">途中で届いた後に値下がりする場合</h2><p className="mt-2">画面は最初に届いた月だけを表示します。値動きのない一定年率を仮定するため、実際の市場で起きる再下落や達成の確実性は判断できません。使う期限が決まっている場合は、資金を取り出す日と運用しない現金の準備も別に考えます。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">予算から計算する</h2><p className="mt-2">年率や物価上昇率は予測値ではなく比較のための仮定です。予算と追加投資額を入力し、到達しないときは期間末の不足額も確認できます。</p><Link href="/tools/goal-cost?targetToday=1000000&years=10&grossAnnualPercent=0&inflationAnnualPercent=0&annualFeeLowPercent=0&annualFeeHighPercent=0&monthlyBudget=10000&bonusYen=0&bonusMonth=12" className="mt-3 inline-flex min-h-11 items-center underline underline-offset-4">検算例を自分の条件に変更する →</Link></section>
    <p className="border-t border-slate-300 pt-5 text-xs">税金・市場の変動・費用の実際の差し引き方は含みません。目標到達月は一定年率を前提とする計算値で、将来の到達時期を保証しません。</p>
  </article></main>;
}
