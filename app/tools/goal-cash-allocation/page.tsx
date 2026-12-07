import type { Metadata } from "next";
import Link from "next/link";
import GoalCashAllocationClient from "./GoalCashAllocationClient";

export const metadata: Metadata = {
  title: "教育費と住宅費の現金配分を月別に計算｜二つの期限",
  description: "教育・住宅それぞれの取り置き額と請求月を入力し、配分不足と家計全体の現金不足を分けて検算する端末内計算機。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/goal-cash-allocation" },
};

export default function GoalCashAllocationPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6">
    <Link href="/tools/payment-calendar" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">一つの現金表で複数の請求と入金を見る</Link>
    <header><p className="text-sm text-slate-600">教育費と住宅費を同時に準備する家計</p><h1 className="mt-2 text-2xl font-semibold leading-snug">二つの目標へ分けた現金は、請求月に足りる？</h1><p className="mt-3 text-sm leading-7 text-slate-700">教育費用と住宅費用へ分けた現金を月ごとに積み上げ、請求を差し引きます。一方の目的の取り置きが不足しても、家計全体には現金が残る場合があります。配分の見直しで足りるか、現金そのものが足りないかを別々に示します。</p></header>
    <GoalCashAllocationClient />
    {process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <section className="rounded-xl border border-slate-200 bg-white p-4 text-sm leading-7 text-slate-700 sm:p-5"><h2 className="text-lg font-medium">目的別の現金と生活予備費を分ける</h2><p className="mt-2">教育費と住宅費の配分を調整しても、病気や修繕の後に使える共通現金が残るとは限りません。取り置き済みの教育・住宅費を生活予備費に再計上せず、別に残す現金額を決めます。予定外の出費の後に積立を減らすかは<Link href="/tools/emergency-fund-rebuild" className="underline underline-offset-4">現金回復と積立元本の比較</Link>で試してください。出費が確定したらこの画面の配分と請求額を更新します。</p></section>}
    <section className="space-y-3 border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700"><h2 className="text-lg font-medium">公式資料と実際の支払日</h2><p>金融庁は、家計の収支と生活設計を確認し、貯蓄と投資を目的に応じて使い分けるよう案内しています。JASSOの予約採用も、採用候補者の初回振込は進学届の提出後、4〜6月のいずれかと案内されます。学校の納付期限より先に着金すると決めつけず、本人の通知と学校・住宅契約の資料で月と金額を置き換えてください。</p><ul className="list-disc space-y-1 pl-5"><li><a className="underline" href="https://www.fsa.go.jp/policy/nisa2/invest/">金融庁：資産形成の基本</a></li><li><a className="underline" href="https://www.jasso.go.jp/shogakukin/saiyochu/kyufu/tuuti.html">JASSO：給付奨学金の採用通知・振込開始</a></li></ul><p><Link href="/tools/two-goals" className="underline">年単位の二つの目標計算</Link>では将来の積立資産を比較できます。こちらは値上がりを0とした現金の仕分けです。同じ預金を両方の開始額へ満額入れず、運用資産を現金と二重に数えないでください。</p></section>
  </article></main>;
}
