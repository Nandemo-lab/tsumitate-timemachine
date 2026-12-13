import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SiteFooter from "@/components/layout/SiteFooter";
import NisaYearRoomClient from "./NisaYearRoomClient";
import { NISA_LIMITS, NISA_SYSTEM_DISCLAIMER, formatManEn } from "@/lib/nisa";
import { SITE_URL } from "@/lib/site";

const TITLE = "新NISAの今年の残り枠と購入予定を月別に照合";
const DESCRIPTION = "つみたて・成長の年間枠、保有中の取得価額、今年の売却分を区別し、今年の購入予定が各枠に収まるかを月別に確認します。";
const URL = `${SITE_URL}/tools/nisa-year-room`;
export const metadata: Metadata = {
  title: TITLE, description: DESCRIPTION,
  robots: { index: false, follow: true },
  alternates: { canonical: URL },
};

export default function NisaYearRoomPage() {
  return <div className="min-h-dvh bg-[#FAFAF7] text-[#263A53]">
    <div className="mx-auto max-w-3xl px-4 pt-5"><Breadcrumbs items={[{ label: "資産計画", href: "/tools/plan" }, { label: "今年のNISA枠" }]} /></div>
    <main className="mx-auto max-w-3xl space-y-8 px-4 pb-20 pt-8">
      <header><p className="text-sm font-bold text-[#236B8E]">新NISA・成人向けの枠確認</p><h1 className="mt-3 text-3xl font-black leading-tight">今年のNISA枠に、残りの買付予定は収まる？</h1>
        <p className="mt-4 text-base leading-8 text-slate-700">年間投資枠と非課税保有限度額は別々に確認する必要があります。さらに今年売却した商品の簿価分は今年中の再利用には回りません。自分の口座の購入・保有・売却額を入力し、残りの購入回数ごとに枠内へ割り当てられる額を確認できます。</p></header>
      <NisaYearRoomClient />
      <section className="space-y-4 text-sm leading-8 text-slate-700" aria-labelledby="limits-heading">
        <h2 id="limits-heading" className="text-xl font-bold">制度と計算の境界</h2>
        <p>この計算は18歳以上の新NISA口座を対象に、つみたて投資枠の年間{formatManEn(NISA_LIMITS.tsumitateAnnual)}、成長投資枠の年間{formatManEn(NISA_LIMITS.growthAnnual)}、合計の非課税保有限度額{formatManEn(NISA_LIMITS.lifetimeTotal)}、うち成長投資枠{formatManEn(NISA_LIMITS.lifetimeGrowthOnly)}を適用します。取得価額だけで判定し、時価や利益は使いません。</p>
        <p>今年の売却分は現時点の保有簿価に足し戻して計算します。翌年以降の再利用額や来年の年間枠は計算しません。商品が各枠の対象か、注文単位、約定・受渡、金融機関による設定可能額は別途確認が必要です。「枠外」は課税口座で購入すべき額を示すものではありません。投資で将来いくら増えるかも予測しません。</p>
        <a href="https://www.fsa.go.jp/policy/nisa2/know/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-[#236B8E] underline underline-offset-2">出典：金融庁「NISAを知る」</a>
        <p className="text-xs">{NISA_SYSTEM_DISCLAIMER} 2026年12月に上記の金融庁資料を照合しました。2027年からの未成年者向け区分にはこの計算を使用できません。</p>
      </section>
      <nav className="flex flex-col gap-2 border-t border-[#D9E3E8] pt-6 text-sm leading-7" aria-label="関連ページ"><Link href="/tools/nisa-budget" className="text-[#236B8E] underline underline-offset-2">必要積立額とNISA枠を照合する手順</Link><Link href="/tools/nisa-sale-next-year" className="text-[#236B8E] underline underline-offset-2">今年売却した後、来年の枠に入る購入額を比較する</Link></nav>
    </main><SiteFooter />
  </div>;
}
