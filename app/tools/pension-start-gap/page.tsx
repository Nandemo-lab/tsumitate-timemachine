import type { Metadata } from "next";
import Link from "next/link";
import PensionStartClient from "./PensionStartClient";

export const metadata: Metadata = {
  title: "退職から年金初回入金までの現金不足｜入金月をずらして比較",
  description: "退職後の手元現金、生活費、確実な収入と年金初回入金の予定月を入力。入金が遅れた比較案の生活予備費を月別に確認します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/pension-start-gap" },
};

export default function Page() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6"><Link href="/tools/retirement" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">長期の老後資金試算へ</Link><header><p className="text-sm text-slate-600">年額では見えない入金前の現金</p><h1 className="mt-2 text-2xl font-semibold leading-snug">退職後、最初の年金入金まで現金は足りる？</h1><p className="mt-3 text-sm leading-7 text-slate-700">老後資金の総額があっても、生活費を払う前に現金化できるとは限りません。予定する最初の入金月と、比較用に遅らせた場合を同じ支出条件で比べます。権利の発生時期や公的年金額をサイトが決めるものではありません。</p></header><PensionStartClient />
    <section className="border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700"><h2 className="text-lg font-semibold">入力の出典と範囲</h2><p>本人の年金額は<a className="underline underline-offset-4" href="https://www.nenkin.go.jp/denshibenri_kojin/n_net/introduction/estimatedamount.html">日本年金機構の「ねんきんネット」見込額試算</a>で確認してください。見込額と初回振込日、税・社会保険料差引後の使える額は同じ数字ではありません。初回入金月は自分の通知・振込予定で確認し、この画面には月の支払前に使える収入として入力します。</p><p className="mt-2">この計算に運用収益、投資資産の売却日、税金・給付の確定額は含みません。現金化のタイミングは<Link href="/tools/withdrawal-cash-bucket" className="underline underline-offset-4">取り崩しと入金月の計算</Link>で別に確かめ、両方の開始現金へ同じ資産を重ねないでください。</p></section></article></main>;
}
