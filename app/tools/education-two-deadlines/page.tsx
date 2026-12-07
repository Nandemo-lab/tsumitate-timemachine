import type { Metadata } from "next";
import Link from "next/link";
import { projectGoal } from "@/lib/goal-fee-simulation";

export const metadata: Metadata = {
  title: "教育資金を二つの支出時期に分ける｜入学前と進学前の積立計画",
  description: "教育資金を一つの将来目標額にまとめず、使う時期ごとに必要月額を逆算。仮の支出額と年率を使い、実際の学費統計と混同せずに計画します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/education-two-deadlines" },
};
const common = { grossAnnualPercent: 0, inflationAnnualPercent: 2, annualFeeLowPercent: 0, annualFeeHighPercent: 0 };
const first = projectGoal({ ...common, years: 10, targetToday: 1_000_000 });
const second = projectGoal({ ...common, years: 16, targetToday: 2_000_000 });
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export default function EducationTwoDeadlinesPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
    <Link href="/tools/education" className="inline-flex min-h-11 items-center underline underline-offset-4">教育資金の考え方へ</Link>
    <header><h1 className="text-2xl font-semibold leading-snug text-[#263A53]">教育資金は、使う時期を二つに分けてみる</h1><p className="mt-3">「16年後に合計300万円」という一つの目標では、10年後に必要な支出を見落とします。支払時期が違う資金は、別の期限で逆算してください。</p></header>
    <section className="space-y-3"><h2 className="text-lg font-medium text-[#263A53]">二つの仮の期限を計算</h2><p>10年後に現在の価値で100万円、16年後に200万円を使う仮定です。これは学費の相場ではありません。実際には学校・住居・給付金など家族固有の見積額に置き換えます。</p>
      <div className="overflow-x-auto"><table className="w-full min-w-[380px] border-collapse text-left text-xs"><caption className="pb-2 text-left">年率運用0%、物価上昇年2%、費用0%の仮定</caption><thead><tr className="border-b border-slate-400"><th scope="col" className="py-2">支払期限</th><th scope="col">今の価値の目標</th><th scope="col">物価を考慮した将来額</th><th scope="col">必要月額</th></tr></thead><tbody><tr className="border-b border-slate-200"><th scope="row" className="py-3 font-medium">10年後</th><td>{yen(1_000_000)}</td><td>{yen(first.nominalTarget)}</td><td>{yen(first.monthlyA)}</td></tr><tr className="border-b border-slate-200"><th scope="row" className="py-3 font-medium">16年後</th><td>{yen(2_000_000)}</td><td>{yen(second.nominalTarget)}</td><td>{yen(second.monthlyA)}</td></tr></tbody></table></div>
      <p>最初の10年間に両方の月額を並行して用意するなら、月{yen(first.monthlyA + second.monthlyA)}が仮の必要額です。10年後に最初の資金を支払った後も、二つ目の積立を16年後まで続ける想定です。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">家計に合わせて直す順序</h2><ol className="mt-2 list-decimal space-y-2 pl-5"><li>使う時期と金額を二つ以上に分け、必要時点に使える現金を引く。</li><li>それぞれの期限で<Link href="/tools/goal-cost" className="underline underline-offset-4">目標額から必要月額を逆算</Link>する。今の価値と将来額を二重に物価調整しない。</li><li>最初に必要な資金を後の期限まで運用できると仮定しない。支払日が近い資金は現金化まで含めて考える。</li></ol></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">収入が変わる場合</h2><p className="mt-2">二つの月額を同時に払えないときは、期限・予算・現金準備を調整します。<Link href="/tools/two-goals" className="underline underline-offset-4">二つの目標の予算配分</Link>では、最初の支払い後に月額をもう一方へ振り替える条件を入力できます。<Link href="/tools/contribution-changes" className="underline underline-offset-4">積立額の途中変更と休止の例</Link>では単一の目標で変更時期を入力できます。いずれも支払いそのものや家計の余力を保証しません。</p></section>
    <p className="border-t border-slate-300 pt-5 text-xs">一定の物価上昇率を仮定した説明です。実際の授業料や投資成果を予測せず、税金・値動き・支払日の違いも計算に含みません。</p>
    {process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"><h2 className="text-lg font-medium text-[#263A53]">支払月の現金と働き方を重ねて確認</h2><p className="mt-2">二つの期限に向けた積立額の合計が払えるかどうかは、実際の保育・通勤費にも左右されます。復職を控える家計では<Link href="/tools/childcare-return-budget" className="underline underline-offset-4">復帰後の働き方二案</Link>を入力し、教育資金に回せる月額を確かめます。学校の請求月が支給金の入金より早い場合は<Link href="/tools/payment-calendar" className="underline underline-offset-4">月別の確定入出金</Link>へ分けて入力し、未確定の給付を前倒ししません。</p></section>}
  </article></main>;
}
