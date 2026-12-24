import type { Metadata } from "next";
import Link from "next/link";
import { projectAnnualBonus, type GoalInputs } from "@/lib/goal-fee-simulation";

export const metadata: Metadata = {
  title: "ボーナスを年一回積み立てると？月額と追加月を分けた試算",
  description: "毎月の積立と年一回の追加投資を、同じ元本・到達年で比べます。追加月が残高と到達時期に与える影響を確認できます。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/annual-bonus" },
};
const assumptions: GoalInputs = { targetToday: 10_000_000, years: 20, grossAnnualPercent: 4, inflationAnnualPercent: 2, annualFeeLowPercent: 0.1, annualFeeHighPercent: 0.1 };
const first = projectAnnualBonus(assumptions, 30_000, 240_000, 1);
const last = projectAnnualBonus(assumptions, 30_000, 240_000, 12);
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export default function AnnualBonusPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
    <Link href="/tools/plan" className="inline-flex min-h-11 items-center underline underline-offset-4">資産計画の入口へ</Link>
    <header><h1 className="text-2xl font-semibold leading-snug text-[#263A53]">毎月の積立に、年一回の追加投資を組み合わせる</h1><p className="mt-3">年間投資額が同じでも、追加する月を変えると資金が運用される期間は変わります。ボーナスを受け取る月の予測ではなく、投資する月を選んで比較するための例です。</p></header>
    <section className="space-y-3"><h2 className="text-lg font-medium text-[#263A53]">月額と年間追加額を分ける</h2><p>月3万円を毎月初めに積み立て、年一回24万円を追加する仮定です。追加月は開始から数えた各年の1か月目または12か月目。どちらも20年で元本は{yen(first.contributedYen)}です。</p>
      <div className="overflow-x-auto"><table className="w-full min-w-[380px] border-collapse text-left text-xs"><caption className="pb-2 text-left">年率4%、年率費用0.1%、物価上昇年2%を一定とする仮定</caption><thead><tr className="border-b border-slate-400"><th scope="col" className="py-2">追加する月</th><th scope="col">積立元本</th><th scope="col">20年後の名目額</th><th scope="col">今の購買力</th></tr></thead><tbody>{[{ label: "各年の1か月目", value: first }, { label: "各年の12か月目", value: last }].map(row => <tr key={row.label} className="border-b border-slate-200"><th scope="row" className="py-3 font-medium">{row.label}</th><td>{yen(row.value.contributedYen)}</td><td>{yen(row.value.nominalYen)}</td><td>{yen(row.value.realYen)}</td></tr>)}</tbody></table></div>
      <p>同じ元本で早く拠出した分には、仮定した年率を長く適用します。負の年率では大小が逆転し得ます。追加投資できる時期は家計の資金繰りによって決まります。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">自分の金額と追加月で計算</h2><p className="mt-2">まず目標額と期間を指定し、毎月の予算、年一回の追加額、追加月を変えてください。月額と追加額の元本合計と、期間末の目標までの不足額を同時に表示します。追加額0円なら毎月積立だけの比較になります。</p><Link href="/tools/goal-cost?targetToday=10000000&years=20&grossAnnualPercent=4&inflationAnnualPercent=2&annualFeeLowPercent=0.1&annualFeeHighPercent=0.1&monthlyBudget=30000&bonusYen=240000&bonusMonth=12" className="mt-3 inline-flex min-h-11 items-center underline underline-offset-4">この条件を計算機で変更する →</Link></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">NISA口座を使う場合</h2><p className="mt-2">年末にまとめて追加する設定でも、実際に注文を受け付ける時点と適用される制度枠は証券会社で確認してください。この計算は税制や非課税枠を自動配分しません。<Link href="/tools/nisa-budget" className="underline underline-offset-4">年間元本とNISA枠の照合方法</Link>を参照できます。</p></section>
    <p className="border-t border-slate-300 pt-5 text-xs">実績系列は使わず、年率と物価上昇率が一定という仮定です。税金、売買費用、賞与の支給有無、途中の値動きは含みません。元本割れもあり得ます。</p>
  </article></main>;
}
