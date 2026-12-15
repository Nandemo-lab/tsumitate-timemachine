import type { Metadata } from "next";
import Link from "next/link";
import { projectGoal } from "@/lib/goal-fee-simulation";

export const metadata: Metadata = {
  title: "物価上昇で将来の500万円はいくら必要？積立目標を今の価値から計算",
  description: "20年後の目標額を今の購買力から換算。想定物価0・2・3%の差を示し、既存の必要積立額計算へつなぐ条件付きガイド。",
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/inflation" },
  robots: { index: false, follow: false },
  openGraph: { title: "目標資産を今の価値から考える", description: "現在の目標額と将来の名目額を分けて計算します。", url: "https://tsumitate-timemachine.com/tools/inflation", images: [] },
};

const examples = [0, 2, 3].map(inflationAnnualPercent => ({
  rate: inflationAnnualPercent,
  result: projectGoal({ targetToday: 5_000_000, years: 20, grossAnnualPercent: 0, inflationAnnualPercent, annualFeeLowPercent: 0, annualFeeHighPercent: 0 }),
}));

export default function InflationPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]">
    <article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
      <header><p>物価と目標資産</p><h1 className="mt-2 text-2xl font-semibold leading-snug text-[#263A53]">今の500万円で買えるものを、20年後にも買うには</h1><p className="mt-3">「20年後に500万円」と「今の500万円と同じ購買力を20年後に用意する」は別の目標です。物価上昇を仮定して将来必要な名目額を計算し、その額に向けた積立予算を試します。</p></header>
      <section><h2 className="text-lg font-medium text-[#263A53]">同じ500万円でも、置き方で結果が変わる</h2><p className="mt-2">目標額を今の価値で500万円、期間を20年とした場合の単純計算です。将来額は500万円×（1＋想定物価上昇率）<sup>20</sup>。日銀の2%は金融政策の目標であり、この先20年の物価を予測する数字ではありません。0%と3%も並べ、前提を一つに固定しないでください。</p><div className="mt-3 overflow-x-auto"><table className="min-w-full border-collapse text-left"><thead><tr className="border-b border-slate-300"><th scope="col" className="py-2 pr-4">毎年の仮定</th><th scope="col" className="py-2">20年後に必要な名目額</th></tr></thead><tbody>{examples.map(({ rate, result }) => <tr key={rate} className="border-b border-slate-200"><th scope="row" className="py-2 pr-4 font-medium">{rate}%</th><td className="py-2 tabular-nums">約{Math.round(result.nominalTarget / 10_000).toLocaleString("ja-JP")}万円</td></tr>)}</tbody></table></div><p className="mt-2">円単位の計算結果を万円単位で四捨五入しています。税金、品目別の価格差、途中の価格変動は含みません。</p></section>
      <section><h2 className="text-lg font-medium text-[#263A53]">入力時に二重計算しない</h2><p className="mt-2">既存の逆算ツールの「今の価値で必要な目標額」に500万円を入力し、物価上昇率を別に指定します。自分で将来額に換算した約743万円をこの欄へ入れてさらに2%を設定すると、物価を二重に上乗せしてしまいます。すでに将来価格で決めた契約金や確定支出なら、物価を上乗せするかを別に判断してください。</p></section>
      <section className="border-t border-slate-300 pt-6"><h2 className="text-lg font-medium text-[#263A53]">毎月の積立予算と比較</h2><p className="mt-2">次の画面では今の価値の目標、期間、物価、想定利回り、運用費用を変えられます。必要積立額と自分の予算の到達見込みを同じ前提で比較してください。費用率や開始時期を動かしても、将来の値動きや支出の確実性は分かりません。</p><Link className="mt-3 inline-flex min-h-11 items-center font-medium underline underline-offset-4" href="/tools/goal-cost?targetToday=5000000&years=20">今の価値500万円から逆算を始める →</Link></section>
      <section><h2 className="text-lg font-medium text-[#263A53]">使う時期が複数ある場合</h2><p className="mt-2">教育資金の入学時と毎年の授業料、老後の開始時とその後の生活費など、支払いが複数年にわたる場合は一時点の目標だけでは足りません。支出の時期ごとに目標を分け、積立の試算後に取り崩し画面で残高を確かめてください。</p><p><Link href="/tools/education" className="underline">教育資金の考え方</Link> ・ <Link href="/tools/retirement" className="underline">老後資金の考え方</Link> ・ <Link href="/tools/withdrawal" className="underline">取り崩しの試算</Link></p></section>
      <p className="border-t border-slate-300 pt-5 text-xs">金融商品の推奨や将来予測ではありません。物価と運用の年率は利用者が置く仮定です。<a href="https://www.boj.or.jp/mopo/outline/target.htm" className="underline">日本銀行の物価安定目標</a>と、個人の資金計画を混同しないでください。</p>
    </article>
  </main>;
}
