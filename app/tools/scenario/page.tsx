import type { Metadata } from "next";
import Link from "next/link";
import { planningScenarios } from "@/lib/planning-scenarios";

export const metadata: Metadata = {
  title: "家計の変化から積立計画を考える19の比較例",
  description: "休止、減額、賞与、教育費、住居費、退職期日など、家計の変化から2つの積立計画を比較。元本差と期末不足の読み方を確認します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/scenario" },
};

export default function ScenariosPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
    <Link href="/tools/plan" className="inline-flex min-h-11 items-center underline underline-offset-4">資産計画の入口へ</Link>
    <header><h1 className="text-2xl font-semibold leading-snug">家計が変わるときの積立計画</h1><p className="mt-3">同じ月額を続ける前提だけでは、収入減、教育費の支出、休止後の再開、追加投資の不確実さが見えません。下の例は実在商品の実績ではなく、仮定条件を固定した計算です。</p></header>
    <section><h2 className="text-lg font-medium">自分に近い支出・収入の変化から探す</h2><ul className="mt-3 divide-y divide-slate-300 border-y border-slate-300">{planningScenarios.map(entry => <li key={entry.slug} className="py-4"><Link href={`/tools/scenario/${entry.slug}`} className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">{entry.title}</Link><p className="text-xs leading-6">{entry.description}</p></li>)}</ul></section>
    <section className="space-y-3"><h2 className="text-lg font-medium">表を読む順番</h2><p>各例は二つの積立元本を先に比べ、その後に期間末の名目額と今の購買力を確認します。元本が違う場合、残高差をすべて利回りの差と呼べません。必要な月の家計現金は、期間末の残高とは別に確認してください。</p><Link href="/tools/compare-plans" className="inline-flex min-h-11 items-center underline underline-offset-4">自分の二計画を入力する →</Link></section>
    <p className="border-t border-slate-300 pt-5 text-xs">一定年率と費用の仮定であり、将来の運用成果を予測・保証しません。元本割れや支出の変化があり得ます。</p>
  </article></main>;
}
