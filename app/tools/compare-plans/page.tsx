import type { Metadata } from "next";
import Link from "next/link";
import PlanComparisonClient from "./PlanComparisonClient";

export const metadata: Metadata = {
  title: "積立を続ける・減額・休止する2計画を比較",
  description: "同じ到達年、想定年率、費用、物価条件で2つの積立計画を比較。毎月の変更、休止、年1回の追加投資を一緒に試算します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/compare-plans" },
};

export default function ComparePlansPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
    <Link href="/tools/plan" className="inline-flex min-h-11 items-center underline underline-offset-4">資産計画の入口へ</Link>
    <header><h1 className="text-2xl font-semibold leading-snug text-[#263A53]">積立を続ける計画と、家計の変化に合わせる計画</h1><p className="mt-3">月額変更・休止・年一回の追加投資を同じ時間軸で比べます。元本が違う計画の資産差を、すべて運用益と解釈しないために積立元本も表示します。</p></header>
    <PlanComparisonClient />
    <section className="space-y-3"><h2 className="text-lg font-medium text-[#263A53]">結果の読み方</h2><p>両計画の目標時期、想定年率、費用率、物価上昇率は共通です。月の初めに拠出した後、月率に換算した年率を掛けます。休止中は毎月の拠出も年一回の追加も止め、既存残高への年率の適用は続きます。</p><p>計算上の到達月は、その月の物価を反映した目標と月末残高の比較です。一定年率は仮定であり、将来の到達時期を予測しません。値動き、税金、個別の商品の手数料、為替、途中の支出は含まれません。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">次に確かめること</h2><p className="mt-2">費用率の違いは<Link href="/tools/fee-impact" className="underline underline-offset-4">信託報酬の長期差</Link>、使い始めてからの資金不足時期は<Link href="/tools/withdrawal" className="underline underline-offset-4">取り崩し試算</Link>で条件を揃えて確認できます。途中で必要になる教育費は、最終残高だけで判断せず<Link href="/tools/education-two-deadlines" className="underline underline-offset-4">二つの支払期限</Link>を分けて考えます。</p></section>
    <p className="border-t border-slate-300 pt-5 text-xs">このページは入力された仮定だけを使います。入力内容はサイト側に保存・送信しません。URL共有では入力した数値がURLに含まれます。</p>
  </article></main>;
}
