import type { Metadata } from "next";
import Link from "next/link";
import ThreeGoalCashClient from "./ThreeGoalCashClient";

export const metadata: Metadata = {
  title: "教育費・住宅頭金・生活防衛資金を同時に管理｜月別現金計算",
  description: "教育費と住宅頭金の支払月、緊急支出、生活防衛資金の下限を一つの家計現金から仕分けて月別に検算。入金・支払日と投資資産は別に確認します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/three-goal-cash" },
};

export default function ThreeGoalCashPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]">
    <article className="mx-auto max-w-4xl space-y-7 text-sm leading-7 text-slate-700">
      <Link href="/tools/plan" className="inline-flex min-h-11 items-center underline underline-offset-4">資産計画の入口へ</Link>
      <header className="space-y-3">
        <p className="text-slate-600">家計の現金だけを扱う条件付き計算</p>
        <h1 className="text-2xl font-semibold leading-snug text-[#263A53] sm:text-3xl">教育費・住宅頭金・生活防衛資金を同じ現金から仕分ける</h1>
        <p>同じ預金を三つの目標へ重ねて数えず、毎月の家計余力も上限を超えて割り振らないための計算です。支払月と緊急支出を入れると、それぞれの残高と家計全体の残高を月ごとに比べられます。</p>
      </header>
      <ThreeGoalCashClient />
      <section className="space-y-2 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <h2 className="text-lg font-semibold text-[#263A53]">結果を使う順番</h2>
        <ol className="list-decimal space-y-1 pl-5">
          <li>教育費・住宅費の各支払月で目的別残高が足りるかを見る。未仕分け現金があっても自動的に移動しません。</li>
          <li>緊急支出後の予備資金が自分で決めた下限を割る月を確認し、固定費や確定請求も加味して下限を見直す。</li>
          <li>家計合計がマイナスなら、支払時期、月次余力、支出自体を本人の資料で見直す。計算上の不足を借入可能額と解釈しない。</li>
        </ol>
        <p>毎月の家計余力は、生活費・住居費・既存の返済などを支払った後に現金として残せる額です。それらを支払イベントに再入力しないでください。投資資産の将来売却額や未確定の給付金も手元現金に含めません。</p>
      </section>
      <p className="border-t border-slate-300 pt-5 text-xs">この計算は預金の利息、物価、投資成果、税金を扱いません。月内は「家計余力を確保してから支払う」順序です。実際の引落日が入金日前なら日付順の現金確認を別途行ってください。金融庁も資金状況とライフプランに合う貯蓄・投資の使い分けを案内しています（<a href="https://www.fsa.go.jp/policy/nisa2/invest/" className="underline underline-offset-4">金融庁・資産形成の基本、2026年12月確認</a>）。</p>
    </article>
  </main>;
}
