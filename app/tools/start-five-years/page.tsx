import type { Metadata } from "next";
import Link from "next/link";
import { compareStartDelay, projectGoal, type GoalInputs } from "@/lib/goal-fee-simulation";

export const metadata: Metadata = {
  title: "積立開始を5年遅らせると？同じ到達年の必要月額を比較",
  description: "目標を使う時期を変えず、積立開始だけを5年遅らせる計算。必要月額・拠出元本・運用条件をそろえて比較します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/start-five-years" },
};
const assumption: GoalInputs = { targetToday: 10_000_000, years: 20, grossAnnualPercent: 0, inflationAnnualPercent: 2, annualFeeLowPercent: 0, annualFeeHighPercent: 0 };
const now = projectGoal(assumption);
const fiveYearsLater = compareStartDelay(assumption, 5)!;
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export default function StartFiveYearsPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
    <Link href="/tools/plan" className="inline-flex min-h-11 items-center underline underline-offset-4">資産計画の入口へ</Link>
    <header><h1 className="text-2xl font-semibold leading-snug text-[#263A53]">同じ支払日までに、積立開始を5年遅らせる場合</h1><p className="mt-3">「いつから始めるか」を比べるときは、支払う日をそろえます。5年後に始めて目標日まで15年積み立てる条件を、今から20年積み立てる条件と並べます。</p></header>
    <section className="space-y-3"><h2 className="text-lg font-medium text-[#263A53]">期限が20年後の検算例</h2><p>今の価値で1,000万円を目標とし、将来の名目目標を{yen(now.nominalTarget)}とする仮定です。物価年2%、運用年率と費用は0%。物価は目標額に一度だけ適用します。</p>
      <div className="overflow-x-auto"><table className="w-full min-w-[410px] border-collapse text-left text-xs"><caption className="pb-2 text-left">同じ将来目標額と到達年で月額だけを逆算</caption><thead><tr className="border-b border-slate-400"><th scope="col" className="py-2">開始時期</th><th scope="col">積立月数</th><th scope="col">必要月額</th><th scope="col">拠出元本</th></tr></thead><tbody><tr className="border-b border-slate-200"><th scope="row" className="py-3 font-medium">今から</th><td>240か月</td><td>{yen(now.monthlyA)}</td><td>{yen(now.contributionA)}</td></tr><tr className="border-b border-slate-200"><th scope="row" className="py-3 font-medium">5年後から</th><td>180か月</td><td>{yen(fiveYearsLater.monthlyDelayed)}</td><td>{yen(fiveYearsLater.contributionDelayed)}</td></tr></tbody></table></div><p>月額は1円単位で切り上げるため、拠出元本は将来目標額をわずかに超えます。運用0%の例では差の中心は積立できる月数です。運用年率を仮定する場合は、早く拠出した資金にその率を適用する期間も変わります。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">開始を遅らせる間の資金</h2><p className="mt-2">この比較は最初の5年間に拠出も運用もしない仮定です。その間に別の貯蓄をしている人の計画とは条件が異なります。<Link href="/tools/contribution-changes" className="underline underline-offset-4">途中で月額を変えたり休んだりする例</Link>では、積立開始後の家計変化を別に扱えます。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">目標と自分の予算に合わせる</h2><p className="mt-2">計算機では目標額、到達までの年数、利回り、費用、物価を変え、5年後に開始した場合の必要月額を同時に表示します。期限が5年以下のときは遅延開始の計算ができません。</p><Link href="/tools/goal-cost?targetToday=10000000&years=20&grossAnnualPercent=0&inflationAnnualPercent=2&annualFeeLowPercent=0&annualFeeHighPercent=0" className="mt-3 inline-flex min-h-11 items-center underline underline-offset-4">同じ到達年で条件を変更する →</Link></section>
    <p className="border-t border-slate-300 pt-5 text-xs">市場の値動き、税金、元本割れはこの例に反映されません。早く始めれば将来額が保証されるという説明ではありません。</p>
  </article></main>;
}
