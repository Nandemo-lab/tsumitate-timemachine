import type { Metadata } from "next";
import Link from "next/link";
import ParentalLeaveCashClient from "./ParentalLeaveCashClient";

export const metadata: Metadata = {
  title: "育休中の収入減と積立維持・減額・休止を比較｜月別現金計算",
  description: "二人の手取り収入が変わる月、住宅費、生活費、積立維持・減額・休止、一時支出を入力し、生活予備費を守れるか月別に比較します。給付の資格や金額は推定しません。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/parental-leave-cash" },
  openGraph: { title: "育休中の月別現金計算", description: "収入減少期間と積立休止を分けて比較", url: "https://tsumitate-timemachine.com/tools/parental-leave-cash" },
};

export default function ParentalLeaveCashPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6">
    <Link href="/tools/plan" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">資産計画の入口へ</Link>
    <header><p className="text-sm text-slate-600">家計の現金と積立を分けて考える</p><h1 className="mt-2 text-2xl font-semibold leading-snug">育休中、積立を続けたら現金は足りる？</h1><p className="mt-3 text-sm leading-7 text-slate-700">本人とパートナーの手取り額を、通常月と収入減少月に分けて入力します。積立の維持・一時的な減額・休止を月ごとに比べ、予備費が不足する時期を確認できます。家族構成や実際の受給額を決めつけません。</p></header>
    <ParentalLeaveCashClient />
    {process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <section className="rounded-xl border border-slate-200 bg-white p-4 text-sm leading-7 text-slate-700 sm:p-5"><h2 className="text-lg font-medium">復帰後の給与だけで判断しない</h2><p className="mt-2">この画面は休業中の収入減と積立休止を比べます。復帰後は保育・通勤費が新たに発生し、給与が増えても月末現金が減る場合があります。休業中の最終月の現金を二重に足さず、<Link href="/tools/childcare-return-budget" className="underline underline-offset-4">働き方二案の保育費込み比較</Link>では同じ時点の手元現金を開始額として入力し、復帰月の一時費用も確認してください。</p></section>}
    <section className="space-y-3 border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700"><h2 className="text-lg font-medium">結果を使う前に</h2><p>給付の受給資格、申請日、実際の振込月、税金、社保、相場、住宅ローンの審査は判定しません。休業中の手取り額には、入金月まで本人が確認した金額だけを置き、未確定の給付を先に足さないでください。</p><p>一時支出を毎月の生活費にも入れたり、開始現金に投資残高を重ねて足したりしないでください。月内の支払が入金より先なら、入金は翌月に置いて保守的に試算します。<Link href="/tools/payment-calendar" className="underline underline-offset-4">請求と確定入金を複数整理する計算</Link>、<Link href="/tools/receipt-delay-stress" className="underline underline-offset-4">未確定の入金が遅れる比較</Link>も使えます。</p></section>
  </article></main>;
}
