import type { Metadata } from "next";
import Link from "next/link";
import { projectContributionSchedule, type GoalInputs } from "@/lib/goal-fee-simulation";

export const metadata: Metadata = {
  title: "積立額を途中で変える・休むとどうなる？同じ到達年で比較",
  description: "月5万円から月3万円へ変更する例と、1年休む例を同じ到達年・想定条件で比較。積立元本と将来の名目額を分けて確認します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/contribution-changes" },
};

const assumptions: GoalInputs = {
  targetToday: 10_000_000, years: 20, grossAnnualPercent: 4,
  inflationAnnualPercent: 2, annualFeeLowPercent: 0.1, annualFeeHighPercent: 1,
};
const basic = { initialMonthlyYen: 50_000, laterMonthlyYen: 50_000, changeAfterYears: 0, pauseAfterYears: 0, pauseMonths: 0 };
const rows = [
  { label: "月5万円を継続", value: projectContributionSchedule(assumptions, basic) },
  { label: "10年後から月3万円", value: projectContributionSchedule(assumptions, { ...basic, changeAfterYears: 10, laterMonthlyYen: 30_000 }) },
  { label: "10年後から1年間休止", value: projectContributionSchedule(assumptions, { ...basic, pauseAfterYears: 10, pauseMonths: 12 }) },
];
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export default function ContributionChangesPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
    <Link href="/tools/plan" className="inline-flex min-h-11 items-center underline underline-offset-4">資産計画の入口へ</Link>
    <header><h1 className="text-2xl font-semibold leading-snug text-[#263A53]">積立額を途中で変える・休む場合</h1><p className="mt-3">毎月の予算は変わります。「同じ月額を20年続ける」結果だけで判断せず、変更後の月額と休止期間を別々に入力して比較します。</p></header>
    <section className="space-y-3"><h2 className="text-lg font-medium text-[#263A53]">期間を延ばさず比較する</h2><p>下の例は20年間、毎月初めに拠出し、費用を引く前の年率4%、年率費用0.1%、物価上昇率2%が一定と仮定します。実在商品の過去実績や将来予測ではありません。</p>
      <div className="overflow-x-auto"><table className="w-full min-w-[460px] border-collapse text-left text-xs"><caption className="pb-2 text-left">目標到達時期と年率条件は全行で共通</caption><thead><tr className="border-b border-slate-400"><th scope="col" className="py-2">積立方法</th><th scope="col">積立元本</th><th scope="col">20年後の名目額</th><th scope="col">今の購買力</th></tr></thead><tbody>{rows.map(row => <tr key={row.label} className="border-b border-slate-200"><th scope="row" className="py-3 font-medium">{row.label}</th><td>{yen(row.value.contributedYen)}</td><td>{yen(row.value.nominalYen)}</td><td>{yen(row.value.realYen)}</td></tr>)}</tbody></table></div>
      <p>月額を下げる場合と積立を休む場合は、拠出した元本も異なります。資産差をすべて運用損益や費用と呼ぶことはできません。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">変更する時期を入力する</h2><p className="mt-2">家計の変化が見込まれる年を指定し、変更後の月額を入力します。休止だけを比べたい場合は変更前後の額を同じにしてください。休止中も既存残高には仮定した運用率と費用率を適用します。</p><Link href="/tools/goal-cost?targetToday=10000000&years=20&grossAnnualPercent=4&inflationAnnualPercent=2&annualFeeLowPercent=0.1&annualFeeHighPercent=1&monthlyBudget=50000&changeAfterYears=10&laterMonthlyYen=30000&pauseAfterYears=0&pauseMonths=0" className="mt-3 inline-flex min-h-11 items-center underline underline-offset-4">例の条件を開き、自分の月額で計算する →</Link></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">使う時期が決まっている資金は別に確認</h2><p className="mt-2">教育費など途中で使う資金は、20年後の合計額だけでは支払いに間に合うか分かりません。<Link href="/tools/education-two-deadlines" className="underline underline-offset-4">支出時期を二つに分ける例</Link>を先に確認し、必要時点ごとに別の条件で試算してください。</p></section>
    <p className="border-t border-slate-300 pt-5 text-xs">価格変動、税金、売買手数料、生活費の変動は含みません。元本割れもあり得ます。計算結果は個別商品の推奨ではありません。</p>
  </article></main>;
}
