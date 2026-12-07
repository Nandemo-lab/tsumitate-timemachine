import type { Metadata } from "next";
import Link from "next/link";
import RentBuyEducationCashClient from "./RentBuyEducationCashClient";

export const metadata: Metadata = {
  title: "教育費が重なる時期の賃貸・購入｜月別現金を比較",
  description: "賃貸と住宅購入に同じ世帯収入・生活費・二つの教育費期限を置き、初期費用と毎月の支出を分けて現金不足の月を比べます。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/rent-buy-education-cash" },
  openGraph: { title: "教育費の期限と住宅費を同時に確認", description: "賃貸・購入の月別現金を同じ家計条件で比較します。", url: "https://tsumitate-timemachine.com/tools/rent-buy-education-cash" },
};

export default function RentBuyEducationCashPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]">
    <article className="mx-auto max-w-3xl space-y-6">
      <Link href="/tools/plan" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">資金計画の入口へ</Link>
      <header className="space-y-3">
        <p className="text-sm text-slate-600">住宅費と教育費の月別現金</p>
        <h1 className="text-2xl font-semibold leading-snug">教育費が重なる時期に、賃貸と購入で現金は足りる？</h1>
        <p className="text-sm leading-7 text-slate-700">同じ手元現金と家計収支から、賃貸を続ける場合と住宅を購入する場合を別々に計算します。二つの教育費の支払月を置き、初期費用直後、請求月、期間末の現金を比べてください。住宅の持分や敷金は、請求前に使える現金へ加えません。</p>
      </header>
      <RentBuyEducationCashClient />
      <section className="space-y-3 border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700">
        <h2 className="text-lg font-semibold">入力の根拠と計算の限界</h2>
        <p>収入、学費、家賃、借入金利、住宅の売却価格はすべてご自身の入力です。初期値は架空例です。住宅ローンは入力した固定年率で元利均等返済と仮定し、将来の変動金利、税金、保険、住宅ローン控除、物件価格の変化、賃貸の原状回復費を自動計算しません。月別の現金残高がマイナスなら、その月までに不足する計算です。後の売却代金や返還敷金で過去の請求を払った扱いにはしません。</p>
        <p>住宅ローンの契約条件は<a href="https://www.jhf.go.jp/simulation_loan/" className="underline underline-offset-4">住宅金融支援機構の公式シミュレーション</a>と金融機関の正式見積で確認してください。教育費は学校の納付通知を優先し、<a href="https://www.mext.go.jp/b_menu/toukei/chousa03/gakushuuhi/seigo_001.html" className="underline underline-offset-4">文部科学省の学習費調査訂正案内</a>を参照する場合も統計値を個別の請求額や支払期限と混同しないでください。</p>
        <p><Link href="/tools/goal-cash-allocation" className="underline underline-offset-4">教育費と住宅費の取り置き配分</Link>は、購入と賃貸の比較を行わず、目的別の現金不足を確認します。両方の計算へ同じ預金を二重に加算しないでください。</p>
      </section>
    </article>
  </main>;
}
