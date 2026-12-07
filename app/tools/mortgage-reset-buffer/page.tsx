import type { Metadata } from "next";
import Link from "next/link";
import MortgageResetClient from "./MortgageResetClient";

export const metadata: Metadata = {
  title: "住宅ローンの金利変更と生活予備費｜残債から月別現金を比較",
  description: "現在の残債と変更月・仮定金利を入力し、返済額と生活予備費を月別に比較。契約固有の据置き・上限規則は予測しません。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/mortgage-reset-buffer" },
};

export default function Page() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6">
    <Link href="/tools/housing-purchase-cash" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">購入時の現金・ローン比較へ</Link>
    <header><p className="text-sm text-slate-600">購入後の家計を再点検</p><h1 className="mt-2 text-2xl font-semibold leading-snug">金利が変わる月に、生活予備費はいくら必要？</h1><p className="mt-3 text-sm leading-7 text-slate-700">購入時の借入額ではなく、現在の残債から計算します。二案とも毎月の手取り・生活費・積立額は同じ入力値を使い、返済額だけ変えます。金利差より前に現金不足が起きる場合も表示します。</p></header>
    <MortgageResetClient />
    <section className="border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700"><h2 className="text-lg font-semibold">契約書で確認すること</h2><p>元利均等・毎月返済・金利変更月の最初の支払から再計算、収入は同月の支払前に利用可能という仮定です。ボーナス払い、繰上返済、諸税、団信、金利の将来予測は含みません。変動金利の見直し日と返済額変更規則は契約ごとに異なります。金融機関の返済予定表と、<a className="underline underline-offset-4" href="https://www.jhf.go.jp/simulation_loan/index.html">住宅金融支援機構の住宅ローンシミュレーション</a>で照合してください。</p><p className="mt-2">教育費など別の請求が予定される月は<Link href="/tools/payment-calendar" className="underline underline-offset-4">支払月別の現金表</Link>で確認できます。このページの現金と投資残高を二重計上しないでください。</p></section>
  </article></main>;
}
