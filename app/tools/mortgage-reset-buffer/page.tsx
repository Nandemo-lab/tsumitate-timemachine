import type { Metadata } from "next";
import Link from "next/link";
import MortgageResetClient from "./MortgageResetClient";

export const metadata: Metadata = {
  title: "住宅ローンの金利変更と生活予備費｜残債から月別現金を比較",
  description: "残債・金利変更月と修繕等の一時支払、後日の確定入金を入力。月別の借入残高と入金前の生活予備費不足を比較します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/mortgage-reset-buffer" },
};

export default function Page() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6">
    <Link href="/tools/housing-purchase-cash" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">購入時の現金・ローン比較へ</Link>
    <header><p className="text-sm text-slate-600">購入後の家計を再点検</p><h1 className="mt-2 text-2xl font-semibold leading-snug">金利が変わる月に、生活予備費はいくら必要？</h1><p className="mt-3 text-sm leading-7 text-slate-700">購入時の借入額ではなく、現在の残債から計算します。二案とも毎月の手取り・生活費・積立額、一時支払と確定入金は同じ入力を使い、返済額だけ変えます。修繕費の支払が入金に先行する月の不足も確認できます。</p></header>
    <MortgageResetClient />
    {process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <section className="rounded-xl border border-slate-200 bg-white p-4 text-sm leading-7 text-slate-700 sm:p-5"><h2 className="text-lg font-semibold">別の金融機関へ借り換える場合</h2><p className="mt-2">現行と借換後の返済予定表、借換時に払う諸費用が揃ったら<Link href="/tools/mortgage-refinance-cash" className="underline underline-offset-4">借換費用の回収月と生活予備費</Link>を比較できます。金利の将来値を予測せず、見積書の月額をそのまま入力します。</p></section>}
    <section className="border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700"><h2 className="text-lg font-semibold">契約書で確認すること</h2><p>元利均等・毎月返済を仮定し、月利息は残債×年率÷12を円切上げ、返済期間内に完済する円単位の最小月額で計算します。仮定年率が変わる月の最初の支払から再計算し、同じ年率なら再計算しません。毎月の収入は同月の通常支出より先に利用可能、一時支払は後日の入金より先に発生する仮定です。月内の実際の入金日・支払日は別途確認してください。ボーナス払い、繰上返済、入力しない諸税、団信、金利の将来予測は含みません。変動金利の見直し日と返済額変更規則は契約ごとに異なります。金融機関の返済予定表と、<a className="underline underline-offset-4" href="https://www.jhf.go.jp/simulation_loan/index.html">住宅金融支援機構の住宅ローンシミュレーション</a>で照合してください。</p><p className="mt-2">教育費など別の請求が予定される月は<Link href="/tools/payment-calendar" className="underline underline-offset-4">支払月別の現金表</Link>で確認できます。このページの現金と投資残高を二重計上しないでください。</p></section>
  </article></main>;
}
