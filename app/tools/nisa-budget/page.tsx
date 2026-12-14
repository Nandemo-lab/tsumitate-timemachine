import type { Metadata } from "next";
import Link from "next/link";
import { KODOMO_NISA_LIMITS, NISA_LIMITS, NISA_SYSTEM_DISCLAIMER, formatManEn } from "@/lib/nisa";

export const metadata: Metadata = {
  title: "必要積立額とNISA枠の照合｜年間枠と生涯枠は別に確認",
  description: "目標額から逆算した月額を年間投資枠・非課税保有限度額と照らす手順。年の途中の購入額や既存保有額、課税口座への配分は計算結果だけでは分かりません。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/nisa-budget" },
};

export default function NisaBudgetPage() {
  const narrowSubset = process.env.NEXT_PUBLIC_RIGHTS_SAFE_CANDIDATE === "1" && process.env.NEXT_PUBLIC_RIGHTS_SAFE_SUBSET === "1";
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
    <Link href={narrowSubset ? "/guide" : "/tools/plan"} className="inline-flex min-h-11 items-center underline underline-offset-4">{narrowSubset ? "投資ガイド一覧へ" : "資産計画の入口へ"}</Link>
    <header><h1 className="text-2xl font-semibold leading-snug text-[#263A53]">必要積立額とNISA枠を分けて考える</h1><p className="mt-3">目標額から逆算した「毎月いくら必要か」は、すべてをNISAで購入できるかという問いとは別です。月額を年額へ直し、年間枠と保有限度額を順に照合します。</p><p className="mt-3">以下の年間・生涯枠は、利用する年の1月1日時点で{KODOMO_NISA_LIMITS.adultTransitionAge}歳以上の人を対象とする制度の数字です。必要積立額の計算例を子どものNISA枠の上限として使わないでください。</p></header>
    <section><h2 className="text-lg font-medium text-[#263A53]">まず一年の購入予定額</h2><p className="mt-2">つみたて投資枠の年間上限は{formatManEn(NISA_LIMITS.tsumitateAnnual)}、成長投資枠は{formatManEn(NISA_LIMITS.growthAnnual)}、両枠を合わせた年間上限は{formatManEn(NISA_LIMITS.tsumitateAnnual + NISA_LIMITS.growthAnnual)}です。仮に毎月5万円なら年60万円、毎月10万円なら年120万円の購入予定額です。商品や買付方法が対象となるかは別途確認してください。</p><p className="mt-2">年の途中から始める場合は残り月数と既に購入した額を数えます。毎月の予算が年額上限以下でも、同じ年に既に枠を使っているなら残り枠は少なくなります。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">次に生涯の保有枠</h2><p className="mt-2">非課税保有限度額は取得価額で総枠{formatManEn(NISA_LIMITS.lifetimeTotal)}、うち成長投資枠の上限は{formatManEn(NISA_LIMITS.lifetimeGrowthOnly)}です。たとえば月5万円を30年続けるなら拠出額の合計は1,800万円です。ただし「合計が枠以内」とだけ見て全期間のNISA利用可能額を判断できません。現在の保有分と売却による翌年以降の枠再利用、対象商品を別途確認してください。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">未成年の枠は別に確認</h2><p className="mt-2">金融庁の案内では、{KODOMO_NISA_LIMITS.startYear}年1月から{KODOMO_NISA_LIMITS.minAge}〜{KODOMO_NISA_LIMITS.maxAge}歳のつみたて投資枠は年{formatManEn(KODOMO_NISA_LIMITS.annual)}、非課税保有限度額は{formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}で、成長投資枠はありません。子どもの資金計画には上記の成人向け上限を当てはめず、利用時点の公式案内を確認してください。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">試算結果を照合する手順</h2><ol className="mt-2 list-decimal space-y-2 pl-5"><li><Link href="/tools/goal-cost" className="underline underline-offset-4">必要月額を逆算</Link>し、月額×その年の購入月数で年間の予定額を出す。</li><li>年間枠から今年の購入済み額を差し引き、対象商品と購入枠を確認する。</li><li>保有済み商品の取得価額と総枠を照合する。枠を超える部分は課税口座などの扱いを別途検討する。</li></ol><p className="mt-3">計算機の利回りや費用は仮定であり、NISA枠は運用成果を保証するものではありません。投資判断や税務上の個別判断はこのページでは扱いません。</p></section>
    <p className="border-t border-slate-300 pt-5 text-xs">{NISA_SYSTEM_DISCLAIMER} 制度の上限と再利用の説明は<a href="https://www.fsa.go.jp/policy/nisa2/know/" className="underline underline-offset-4">金融庁のNISA案内</a>を参照。将来の法改正時は公式情報を優先してください。</p>
  </article></main>;
}
