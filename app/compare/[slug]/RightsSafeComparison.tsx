import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SiteFooter from "@/components/layout/SiteFooter";
import RightsSafePairClient from "./RightsSafePairClient";

import { rightsSafeComparisonInfo as pairs } from "@/lib/rights-safe-comparison-info";
export { rightsSafeComparisonInfo } from "@/lib/rights-safe-comparison-info";
export type { RightsSafeComparisonSlug } from "@/lib/rights-safe-comparison-info";
import type { RightsSafeComparisonSlug } from "@/lib/rights-safe-comparison-info";

export default function RightsSafeComparison({ slug }: { slug: RightsSafeComparisonSlug }) {
  const pair = pairs[slug];
  return <div className="min-h-dvh bg-[#FAFAF7] text-[#263A53]"><main className="mx-auto max-w-2xl space-y-8 px-4 pb-16 pt-5">
    <Breadcrumbs items={[{ label: "比較", href: "/compare" }, { label: `${pair.first} vs ${pair.second}` }]} />
    <header className="border-b border-slate-300 pb-7"><h1 className="text-2xl font-bold leading-snug sm:text-3xl">{pair.title}</h1><p className="mt-4 text-sm leading-7">{pair.answer}</p><p className="mt-3 text-sm leading-7">{pair.decision}</p></header>
    <section className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm leading-7" aria-labelledby="rights-boundary"><h2 id="rights-boundary" className="text-lg font-bold">過去実績と仮定の区別</h2><p className="mt-2">この比較では外部提供元の過去月次系列を転載・加工した積立評価額を表示しません。従来の過去積立結果は利用できなくなります。下の計算は入力した年率・費用だけを適用し、商品の実績や将来の優劣を示しません。</p></section>
    <section aria-labelledby="pair-facts" className="space-y-4 text-sm leading-7"><h2 id="pair-facts" className="text-lg font-bold">同じ条件で比較する前に</h2><dl className="grid gap-3 sm:grid-cols-2"><div className="rounded-xl border border-slate-300 bg-white p-4"><dt className="font-bold">{pair.first}</dt><dd>{pair.checkA}</dd></div><div className="rounded-xl border border-slate-300 bg-white p-4"><dt className="font-bold">{pair.second}</dt><dd>{pair.checkB}</dd></div></dl><p>{pair.extra}</p>{"scenario" in pair && <p className="rounded-lg border-l-4 border-[#236B8E] bg-[#F1F7F8] p-4">{pair.scenario}</p>}</section>
    <RightsSafePairClient labelA={pair.first} labelB={pair.second} />
    <section className="rounded-xl border border-[#D2DEE4] bg-white p-5 text-sm leading-7" aria-labelledby="official-sources"><h2 id="official-sources" className="text-lg font-bold">商品条件の一次資料</h2><ul className="mt-2 list-disc space-y-2 pl-5"><li><a className="font-bold text-[#236B8E] underline underline-offset-4" href={pair.sourceA.url} target="_blank" rel="noopener noreferrer">{pair.sourceA.label}</a></li><li><a className="font-bold text-[#236B8E] underline underline-offset-4" href={pair.sourceB.url} target="_blank" rel="noopener noreferrer">{pair.sourceB.label}</a></li>{"sourceIndex" in pair && <li><a className="font-bold text-[#236B8E] underline underline-offset-4" href={pair.sourceIndex.url} target="_blank" rel="noopener noreferrer">{pair.sourceIndex.label}</a></li>}</ul><p className="mt-3">ページ更新日：{"updatedAt" in pair ? pair.updatedAt : "2026-12-08"}。投資対象や費用は更新されます。購入前には各社の最新の目論見書と取扱金融機関の条件を確認してください。</p></section>
  </main><SiteFooter /></div>;
}
