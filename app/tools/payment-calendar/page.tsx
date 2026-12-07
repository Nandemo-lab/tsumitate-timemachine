import type { Metadata } from "next";
import Link from "next/link";
import PaymentCalendarClient from "./PaymentCalendarClient";

export const metadata: Metadata = {
  title: "教育費・住宅費の支払月と現金不足を確認｜月別資金表",
  description: "複数の請求月、確定済みの入金、未確定の給付を分け、月末の現金不足と開始時点で必要な追加現金を端末内で計算します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/payment-calendar" },
  openGraph: { title: "支払月と現金不足を確認", description: "月別の請求と入金を分ける端末内計算機", url: "https://tsumitate-timemachine.com/tools/payment-calendar" },
};

export default function PaymentCalendarPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6">
    <Link href="/tools/plan" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">資産計画の入口へ</Link>
    <header><p className="text-sm text-slate-600">教育・住宅・老後の支払日を整理</p><h1 className="mt-2 text-2xl font-semibold leading-snug">請求が来る月に、現金は足りる？</h1><p className="mt-3 text-sm leading-7 text-slate-700">長期の積立計算で目標残高に届いても、先に届く請求を払えるかは別です。確定済みの入金だけで月ごとの現金を差し引き、未確定の給付は別案として確認します。</p></header>
    <PaymentCalendarClient />
    {process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <section className="rounded-xl border border-slate-200 bg-white p-4 text-sm leading-7 text-slate-700 sm:p-5"><h2 className="text-lg font-medium">予定外の支出は別案で試す</h2><p className="mt-2">学校や住宅の支払日が確定している表と、急な医療費・修繕費を同じ「確定した支払」として混ぜないでください。費用が一度だけ発生した場合に投資積立を続けるか減らすかは<Link href="/tools/emergency-fund-rebuild" className="underline underline-offset-4">生活予備費の回復計算</Link>で二案を比較できます。ここで積み立てる元本を別の入金として加えると、現金が過大になります。</p></section>}
    <section className="space-y-2 border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700"><h2 className="text-lg font-medium">長期の積立とつなぐ</h2><p><Link href="/tools/two-goals" className="underline underline-offset-4">二つ・三つの目標の計画</Link>で投資の元本と将来仮定を試し、こちらには確保済みの現金と実際の請求月を入れます。同じ資産を投資の開始残高とこの表の現金へ満額ずつ入力しないでください。<Link href="/tools/withdrawal" className="underline underline-offset-4">取り崩し計算</Link>も現金化日や月内の支払順序は再現しません。</p><p><Link href="/tools/goal-cash-allocation" className="underline underline-offset-4">教育・住宅の目的別配分</Link>では、二つの取り置き額が各期限に足りるかと、家計全体の現金不足を分けて確認できます。<Link href="/tools/receipt-delay-stress" className="underline underline-offset-4">予定入金の遅延と生活予備費</Link>では、同じ請求に対して入金月をずらした四つの条件を比べます。</p></section>
    <section className="border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700"><h2 className="text-lg font-medium">収入が月ごとに変わる場合</h2><p className="mt-2">この表は毎月の入金額を一定として扱います。育休などで二人の収入がそれぞれ変わる月と、積立の休止を比べるには<Link href="/tools/parental-leave-cash" className="underline underline-offset-4">育休中の現金比較</Link>を使えます。給付が未確定なら入金に含めないでください。</p></section>
  </article></main>;
}
