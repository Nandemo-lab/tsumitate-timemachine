import type { Metadata } from "next";
import Link from "next/link";
import TuitionPaymentChoiceClient from "./TuitionPaymentChoiceClient";

export const metadata: Metadata = {
  title: "学校の一括納付と分割納付｜教育費の支払月と予備費を比較",
  description: "学校が提示した一括と分割の納付額・期限、預け金と確定した返金月を入力。総支払額と月別の現金不足を分けて比較します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/tuition-payment-choice" },
  openGraph: { title: "教育費の一括・分割納付を現金で比較", description: "実際の請求額と期限から月別の予備費を確認", url: "https://tsumitate-timemachine.com/tools/tuition-payment-choice" },
};

export default function TuitionPaymentChoicePage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6">
    <Link href="/tools/education" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">教育費の納付月へ戻る</Link>
    <header><p className="text-sm text-slate-600">学費の請求額と支払時期を分ける</p><h1 className="mt-2 text-2xl font-semibold leading-snug">一括納付と分割納付、予備費はどの月に変わる？</h1><p className="mt-3 text-sm leading-7 text-slate-700">実際に学校から二つの納付案が提示された場合に、その金額と期限を入力します。分割を選ぶことで支払総額が変わる場合と、早い納付月に手元現金が不足する場合を同時に確認します。</p></header>
    <TuitionPaymentChoiceClient />
    <section className="space-y-3 border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700"><h2 className="text-lg font-medium">学校の請求書で照合</h2><p>分割の可否、手数料、預け金の充当・返還条件は学校ごとに異なります。入金が確定していない給付や返金を先取りせず、実際の請求書に記載された支払月と金額を使ってください。税、投資収益、奨学金の受給資格は計算しません。</p><p><Link href="/tools/education" className="underline underline-offset-4">納付と確定入金の期限計算</Link>もあります。二つの画面で同じ預け金や学費を家計から重ねて引かないでください。</p></section>
  </article></main>;
}
