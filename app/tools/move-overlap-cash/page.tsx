import type { Metadata } from "next";
import Link from "next/link";
import MoveOverlapCashClient from "./MoveOverlapCashClient";

export const metadata: Metadata = {
  title: "引越し前後の二重家賃と住宅ローン｜月別現金と予備費を比較",
  description: "旧居の家賃と新居の住居費が重なる月、引越費用、確定した敷金返金を入力。積立の継続と一時休止で予備費がいつ不足するか月別に比較します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/move-overlap-cash" },
  openGraph: {
    title: "引越し前後の二重住居費と現金を比較",
    description: "旧居家賃・新居住居費・引越費用の支払月を分ける",
    url: "https://tsumitate-timemachine.com/tools/move-overlap-cash",
  },
};

export default function MoveOverlapCashPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6">
    <Link href="/tools/housing-purchase-cash" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">住宅購入時の現金比較へ戻る</Link>
    <header><p className="text-sm text-slate-600">旧居と新居の支払時期を分ける</p><h1 className="mt-2 text-2xl font-semibold leading-snug">家賃と住宅ローンが重なる月、現金はいくら必要？</h1><p className="mt-3 text-sm leading-7 text-slate-700">物件の引渡しと退去が同じ月とは限りません。旧居の家賃最終月、新居の返済開始月、引越し費用、確認済みの返金月をそれぞれ入力し、積立を続ける案と一時休止する案で手元現金を比較します。</p></header>
    <MoveOverlapCashClient />
    <section className="space-y-3 border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700"><h2 className="text-lg font-medium">契約書と請求日で確認</h2><p>この計算は入力した月額を現金から差し引くだけです。借入審査、金利変動、控除、保証料、引越し契約の実費、敷金の返還可否は判定しません。新居の月額は金融機関の返済予定表と管理費等を合わせた本人確認済み額、旧居の最終支払は賃貸契約と管理会社の請求で照合してください。</p><p><Link href="/tools/housing-purchase-cash" className="underline underline-offset-4">頭金と二つの仮定金利の比較</Link>で得た手元現金を開始額に使う場合、ここで頭金や諸費用をもう一度計上しないでください。<Link href="/tools/payment-calendar" className="underline underline-offset-4">月別の請求・入金表</Link>で月内の支払順序も確認できます。</p></section>
  </article></main>;
}
