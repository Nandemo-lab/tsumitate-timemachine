import type { Metadata } from "next";
import Link from "next/link";
import WithdrawalCashBucketClient from "./WithdrawalCashBucketClient";

export const metadata: Metadata = {
  title: "取り崩しの売却入金月と生活費｜現金・運用資産の分離計算",
  description: "生活費を払う現金と運用中の資産を別口座として入力。売却入金予定月と仮定の下落月を変え、現金不足が先に生じないか月別に比較します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/withdrawal-cash-bucket" },
  openGraph: { title: "売却前の現金不足を確認", description: "現金と運用口座を分けた取り崩しの月別比較", url: "https://tsumitate-timemachine.com/tools/withdrawal-cash-bucket" },
};

export default function WithdrawalCashBucketPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6">
    <Link href="/tools/withdrawal" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">長期の取り崩し試算へ</Link>
    <header><p className="text-sm text-slate-600">現金・運用口座・売却入金月</p><h1 className="mt-2 text-2xl font-semibold leading-snug">投資を売る前に、生活費の現金は足りる？</h1><p className="mt-3 text-sm leading-7 text-slate-700">現金と運用資産を分け、売却代金が入る月までの請求を確認します。同じ資産を両方へ満額入力せず、売却を外部からの収入として二重に加えません。入力した仮の下落が売却前に起きた場合も比較します。</p></header>
    <WithdrawalCashBucketClient />
    <section className="space-y-3 border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700"><h2 className="text-lg font-medium">計算の仮定と使い分け</h2><p>入力した売却月の初めに評価額から売却し、その代金が支払より先に使えると仮定します。受渡しが支払より遅い場合は売却入金月を翌月に置いて確認してください。複数回の売却が運用残高を超える部分は入金できない額として表示します。税金、売買手数料、価格の日々の変化は含みません。</p><p>下落率はご自身の仮定を一度だけ入力します。過去の市場系列を読み込まず、下落が起こる確率も将来の価格も予測しません。長期の一定年率と物価上昇を試すなら<Link href="/tools/withdrawal" className="underline underline-offset-4">取り崩し試算</Link>、確定入金と支払期日を現金だけで見るなら<Link href="/tools/payment-calendar" className="underline underline-offset-4">月別の支払表</Link>を参照してください。</p></section>
  </article></main>;
}
