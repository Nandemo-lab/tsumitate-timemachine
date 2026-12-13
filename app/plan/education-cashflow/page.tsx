import type { Metadata } from "next";
import Link from "next/link";
import EducationCashflowCalculator from "@/components/plan/EducationCashflowCalculator";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SiteFooter from "@/components/layout/SiteFooter";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = "教育費の支払い時期から現金積立額を逆算";
const DESCRIPTION = "入学費用など複数の支払い時期と金額から、毎月の現金積立額と各支払い後の残高を計算。運用利回りを仮定せず、資金が最初に不足する時期も確認できます。";
const URL = `${SITE_URL}/plan/education-cashflow`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // Publish only after the fixed 98+39 route gate is expanded and audited.
  robots: { index: false, follow: true },
  alternates: { canonical: URL },
  openGraph: { title: `${TITLE}｜${SITE_NAME}`, description: DESCRIPTION, url: URL, type: "website", siteName: SITE_NAME, locale: "ja_JP", images: [{ url: `${SITE_URL}/api/og?static=1`, width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`${SITE_URL}/api/og?static=1`] },
};

export default function EducationCashflowPage() {
  const breadcrumbJsonLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "投資ガイド", item: `${SITE_URL}/guide` },
    { "@type": "ListItem", position: 3, name: TITLE, item: URL },
  ] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
    <div className="min-h-dvh bg-[#FAFAF7] text-[#263A53]">
      <div className="mx-auto max-w-3xl px-4 pt-5"><Breadcrumbs items={[{ label: "投資ガイド", href: "/guide" }, { label: "教育費の現金積立" }]} /></div>
      <main className="mx-auto max-w-3xl space-y-8 px-4 pb-20 pt-8">
        <header><p className="text-sm font-bold text-[#236B8E]">教育費の現金計画</p><h1 className="mt-3 text-3xl font-black leading-tight">教育費の支払い時期から<br />毎月の現金積立額を考える</h1><p className="mt-4 text-base leading-8 text-slate-700">教育費は一度に払うとは限りません。最終的な合計額が足りていても、途中の支払い時点で不足することがあります。支払いを複数入力し、それぞれの直後の残高を確認できます。</p></header>
        <EducationCashflowCalculator />
        <section className="space-y-4 text-sm leading-8 text-slate-700" aria-labelledby="how-to-read"><h2 id="how-to-read" className="text-xl font-bold">結果の読み方</h2><p>必要月額は、各支払いまでの「累計支払額 − 現在の現金」を経過月数で割り、全時点の中で最も大きい値を採用しています。同じ月に複数の支払いがある場合も、その月の合計を含みます。必要月額が0円なら、入力した支払いは現時点の現金だけで賄える計算です。</p><p>この計算は運用成果の予測ではありません。実際の支払額や時期は変わり得ます。預貯金で準備する額と、長期に運用する額の区分は家計と使う時期に応じて確認してください。金融庁もライフプランと必要な時期を考え、預貯金と投資の特徴を踏まえて使い分けることを説明しています。</p><a href="https://www.fsa.go.jp/policy/nisa2/invest/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-[#236B8E] underline underline-offset-2">出典：金融庁「資産形成の基本」</a></section>
        <nav className="border-t border-[#D9E3E8] pt-6 text-sm leading-7" aria-label="関連ページ"><p className="font-bold">あわせて確認</p><div className="mt-2 flex flex-col gap-2"><Link className="min-h-11 text-[#236B8E] underline underline-offset-2" href="/guide/kodomo-nisa-daigaku-shikin-deguchi">こどもNISAで大学資金を準備する場合の出口設計</Link><Link className="min-h-11 text-[#236B8E] underline underline-offset-2" href="/guide/money-not-to-invest">近く使うお金と投資に回すお金の分け方</Link></div></nav>
      </main>
      <SiteFooter />
    </div>
  </>;
}
