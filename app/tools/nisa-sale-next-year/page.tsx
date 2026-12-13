import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SiteFooter from "@/components/layout/SiteFooter";
import { NISA_LIMITS, NISA_SYSTEM_DISCLAIMER, formatManEn } from "@/lib/nisa";
import { SITE_URL } from "@/lib/site";
import NisaSaleNextYearClient from "./NisaSaleNextYearClient";

const TITLE = "新NISAを売却した翌年の枠と購入予定を比較";
const URL = `${SITE_URL}/tools/nisa-sale-next-year`;
export const metadata: Metadata = {
  title: TITLE,
  description: "今年売却する商品の取得価額と来年の月別購入予定を入力。売却なし・ありの2条件で、年間投資枠と非課税保有限度額のどちらが先に尽きるかを比較します。",
  robots: { index: false, follow: true },
  alternates: { canonical: URL },
};

export default function NisaSaleNextYearPage() {
  return <div className="min-h-dvh bg-[#FAFAF7] text-[#263A53]">
    <div className="mx-auto max-w-3xl px-4 pt-5"><Breadcrumbs items={[{ label: "資産計画", href: "/tools/plan" }, { label: "来年のNISA枠" }]} /></div>
    <main className="mx-auto max-w-3xl space-y-8 px-4 pb-20 pt-8">
      <header><p className="text-sm font-bold text-[#236B8E]">成人向け新NISA・売却翌年の枠</p>
        <h1 className="mt-3 text-3xl font-black leading-tight">今年売ったら、来年はいくら買える？</h1>
        <p className="mt-4 text-base leading-8 text-slate-700">売却した商品の簿価分は翌年以降の保有限度額として再利用できます。ただし来年の年間投資枠そのものには上乗せされません。売却しない場合と比べて、来年の購入予定のうち枠内に入る額を確かめます。</p>
      </header>
      <NisaSaleNextYearClient />
      <section aria-labelledby="reuse-bounds" className="space-y-3 text-sm leading-7 text-slate-700">
        <h2 id="reuse-bounds" className="text-xl font-bold">計算の前提と限界</h2>
        <p>成人向けのつみたて投資枠は年{formatManEn(NISA_LIMITS.tsumitateAnnual)}、成長投資枠は年{formatManEn(NISA_LIMITS.growthAnnual)}。取得価額による保有限度額は合計{formatManEn(NISA_LIMITS.lifetimeTotal)}、うち成長投資枠は{formatManEn(NISA_LIMITS.lifetimeGrowthOnly)}です。2024年以降の新NISA口座を対象とし、旧NISAの残高は含めません。</p>
        <p>今年の買付が各年間枠と売却前の保有枠に収まる入力のみ扱います。年内の購入後に売却し、来年の1回目から毎月同額を購入する単純化した順序です。年内の売却後に追加購入する場合や、今年すでに使った枠の内訳が異なる場合は対応しません。商品・金融機関ごとの対象可否や実際の注文条件は利用先で確認してください。</p>
        <a href="https://www.fsa.go.jp/policy/nisa2/about/nisa2024/slide_202406.pdf#page=6" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-[#236B8E] underline underline-offset-2">出典：金融庁「非課税保有限度額と売却後の再利用」</a>
        <p className="text-xs">{NISA_SYSTEM_DISCLAIMER} 制度の売却翌年の扱いは2026年12月14日に上記資料と金融庁NISA FAQで確認しました。未成年者向けの制度には適用しません。</p>
      </section>
      <nav aria-label="関連する計算" className="border-t border-slate-300 pt-5 text-sm"><Link className="text-[#236B8E] underline underline-offset-2" href="/tools/nisa-year-room">今年の残り枠の購入順を計算する</Link></nav>
    </main><SiteFooter />
  </div>;
}
