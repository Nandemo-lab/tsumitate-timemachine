import type { Metadata } from "next";
import Link from "@/components/layout/HeldScopeLink";
import BudgetClient from "./BudgetClient";

export const metadata: Metadata = {
  title: "教育・住宅・老後など二つか三つの目標を一つの予算で分ける",
  description: "支払時期が異なる二つか三つの目標へ現在資産と毎月予算を一度だけ配分。各期限後に月額だけ振り替え、同じ入力から別の予算配分も比較。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/two-goals" },
};

export default function TwoGoalsPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
    <Link href="/tools/plan" className="inline-flex min-h-11 items-center underline underline-offset-4">資産計画の入口へ</Link>
    <header><h1 className="text-2xl font-semibold leading-snug text-[#263A53]">二つか三つの目標を一つの毎月予算で計画する</h1><p className="mt-3">教育・住宅・老後など使用日が違うお金へ、現在の運用資産と今後の毎月予算を分けます。三つの期限がある場合は選択肢を開いて、中間の目標を追加できます。現在資産を一度だけ分配し、目標を支払った後に空いた毎月の予算だけを次へ振り替えます。</p></header>
    <BudgetClient />
    {process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"><h2 className="text-lg font-medium">予算配分を家計の現金で検算</h2><p className="mt-2">目標別の必要月額が分かっても、その予算を毎月の手取りから出せるとは限りません。住宅を購入する予定なら<Link href="/tools/housing-purchase-cash" className="underline underline-offset-4">頭金・諸費用・返済の現金比較</Link>で購入直後の予備費を先に確認します。もし急な支出で積立を減らすなら<Link href="/tools/emergency-fund-rebuild" className="underline underline-offset-4">積立減額と現金回復</Link>を比較し、ここで入力した月額と両画面の投資額を重ねて家計から差し引かないでください。</p></section>}
    <section className="space-y-3"><h2 className="text-lg font-medium">計算の前提と限界</h2><p>目標は今の価値で入力し、各期限まで同じ物価上昇率の仮定を適用します。各資金は月初に拠出し、費用控除後の一定年率を月率に換算します。先の目標の支払い後、その資金の余りを後の目標に再投資する計算ではありません。</p><p>三目標の追加条件では、選んだ一つの資金から指定月の一時支出を一度引き、不足分を別に示します。目標額に含めた費用を重ねて入力しないでください。この予算は生活費から拠出できると自動判定しません。税金、投資商品の個別価格、為替、実際の値動きの順序、目標以外の現金は含まず、将来の運用成果や支払能力を保証しません。使用時期が近い資金の現金化も別途確認してください。</p><p><Link href="/tools/education-two-deadlines" className="underline underline-offset-4">教育資金の二つの期限の例</Link>では、支払日の分け方を確認できます。<a href="https://www.fsa.go.jp/policy/nisa2/invest/" className="underline underline-offset-4">金融庁の資産形成の説明</a>は元本割れの可能性を示しています。</p></section>
    <p className="border-t border-slate-300 pt-5 text-xs">入力は端末内で計算し、サイト側への保存・送信は行いません。共有URLには現在資産の配分を含む入力した数値が含まれます。</p>
  </article></main>;
}
