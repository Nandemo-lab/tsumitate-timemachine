import type { Metadata } from "next";
import Link from "@/components/layout/HeldScopeLink";
import EducationDeadlinesClient from "./EducationDeadlinesClient";

export const metadata: Metadata = {
  title: "教育資金を二つの支出時期に分ける｜入学前と進学前の積立計画",
  description: "教育資金を一つの将来目標額にまとめず、使う時期ごとに必要月額を逆算。仮の支出額と年率を使い、実際の学費統計と混同せずに計画します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/education-two-deadlines" },
};
export default function EducationTwoDeadlinesPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
    <Link href="/tools/education" className="inline-flex min-h-11 items-center underline underline-offset-4">教育資金の考え方へ</Link>
    <header><h1 className="text-2xl font-semibold leading-snug text-[#263A53]">教育資金は、使う時期を二つに分けてみる</h1><p className="mt-3">「16年後に合計300万円」という一つの目標では、10年後に必要な支出を見落とします。支払時期が違う資金は、別の期限で逆算してください。</p></header>
    <EducationDeadlinesClient />
    <section><h2 className="text-lg font-medium text-[#263A53]">家計に合わせて直す順序</h2><ol className="mt-2 list-decimal space-y-2 pl-5"><li>使う時期と金額を二つ以上に分け、必要時点に使える現金を引く。</li><li>それぞれの期限で<Link href="/tools/goal-cost" className="underline underline-offset-4">目標額から必要月額を逆算</Link>する。今の価値と将来額を二重に物価調整しない。</li><li>最初に必要な資金を後の期限まで運用できると仮定しない。支払日が近い資金は現金化まで含めて考える。</li></ol></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">収入が変わる場合</h2><p className="mt-2">二つの月額を同時に払えないときは、期限・予算・現金準備を調整します。<Link href="/tools/two-goals" className="underline underline-offset-4">二つの目標の予算配分</Link>では、最初の支払い後に月額をもう一方へ振り替える条件を入力できます。<Link href="/tools/contribution-changes" className="underline underline-offset-4">積立額の途中変更と休止の例</Link>では単一の目標で変更時期を入力できます。いずれも支払いそのものや家計の余力を保証しません。</p></section>
    <p className="border-t border-slate-300 pt-5 text-xs">実際の授業料や投資成果を予測しません。公的な学費資料の平均値を家庭固有の請求額として代入せず、学校の通知を確認してください。<a href="https://www.mext.go.jp/b_menu/toukei/chousa03/gakushuuhi/1268091.htm" target="_blank" rel="noopener noreferrer" className="underline">文部科学省・子供の学習費調査</a>は費目と統計の定義を確認する出発点です。</p>
    {process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"><h2 className="text-lg font-medium text-[#263A53]">支払月の現金と働き方を重ねて確認</h2><p className="mt-2">二つの期限に向けた積立額の合計が払えるかどうかは、実際の保育・通勤費にも左右されます。復職を控える家計では<Link href="/tools/childcare-return-budget" className="underline underline-offset-4">復帰後の働き方二案</Link>を入力し、教育資金に回せる月額を確かめます。学校の請求月が支給金の入金より早い場合は<Link href="/tools/payment-calendar" className="underline underline-offset-4">月別の確定入出金</Link>へ分けて入力し、未確定の給付を前倒ししません。</p></section>}
  </article></main>;
}
