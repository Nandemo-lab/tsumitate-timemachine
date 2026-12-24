import type { Metadata } from "next";
import Link from "next/link";
import PaydayDebitClient from "./PaydayDebitClient";

export const metadata: Metadata = {
  title: "給与日と引落日の順序を確認｜日付別の現金計算",
  description: "月末残高だけでは見えない、給与振込前の教育費・住宅費・投資積立の引落し不足を日付順に計算します。必要な初期現金と生活予備費を確認。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/payday-debit-order" },
  openGraph: { title: "給与日と引落日の順序を確認", description: "日付別の現金残高と予備費不足を端末内で計算", url: "https://tsumitate-timemachine.com/tools/payday-debit-order" },
};

export default function PaydayDebitOrderPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6">
    <Link href="/tools/plan" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">資産計画の入口へ</Link>
    <header><p className="text-sm text-slate-600">家計・教育費・住宅費の引落し順序</p><h1 className="mt-2 text-2xl font-semibold leading-snug">月末は黒字でも、給与日の前に足りる？</h1><p className="mt-3 text-sm leading-7 text-slate-700">住宅ローン、学校の納付、投資積立が給与振込より先なら、月末だけの資金表では一時的な不足を見落とします。自分の口座の振込日と引落日を入れ、支払直後の最も少ない現金と予備費を確認できます。</p></header>
    <PaydayDebitClient />
    <section className="space-y-3 border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700"><h2 className="text-lg font-semibold">月別計画との使い分け</h2><p><Link href="/tools/payment-calendar" className="underline underline-offset-4">月別の支払計画</Link>は複数月の支払総額と未確定の入金を比較します。この計算は同じ月の中で現金が不足する日を調べます。すでに月別計画で差し引いた学校費や住宅費を、両計算の結果に足して「家計の合計不足」としないでください。</p><p>給与日、引落日、同日中の処理順序は勤務先や金融機関の通知で確認してください。未確定の給付や投資商品の将来利益を確定した入金に含めず、年金・税・借入可能額も計算しません。</p></section>
    <section className="space-y-2 border-t border-slate-300 pt-5 text-xs leading-6 text-slate-600"><h2 className="text-base font-semibold">確認に使う一次資料</h2><p><a className="underline underline-offset-4" href="https://www.fsa.go.jp/policy/nisa2/index.html" target="_blank" rel="noopener noreferrer">金融庁・NISA特設サイト</a>で制度を、実際の口座の引落し設定は契約先で確認してください。支払日と振込額の確定情報は、各請求書・給与明細・入金通知を優先します。入力は端末内で計算し、URLやサーバーへ送信しません。</p></section>
  </article></main>;
}
