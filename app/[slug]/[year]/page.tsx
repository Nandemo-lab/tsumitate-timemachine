import type { Metadata } from "next";
import Link from "@/components/layout/HeldScopeLink";
import { notFound } from "next/navigation";
import OwnRecordClient from "./OwnRecordClient";

const ORIGIN = "https://tsumitate-timemachine.com";
const YEARS = [2020, 2021, 2022, 2023, 2024] as const;
const PRODUCTS = {
  orukan: {
    name: "オルカン", scope: "日本を含む世界株式の国内投信",
    decision: "米国株式への比重と、他の米国株商品との保有の重なりを確認します。",
    source: "https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tp%2Fdetail_open&KEY1=0331418A",
    issuer: "三菱UFJアセットマネジメントの商品資料",
  },
  sp500: {
    name: "S&P500", scope: "米国の大型株式を対象とする国内投信",
    decision: "全世界株式と併用する際は米国株の保有額を合算し、家計の集中度を確認します。",
    source: "https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tpsp%2Fdetail_open&KEY1=03311187",
    issuer: "三菱UFJアセットマネジメントの商品資料",
  },
  nasdaq100: {
    name: "NASDAQ100", scope: "Nasdaq上場の大型非金融企業を対象とする国内投信",
    decision: "S&P500などと重なる大型企業への集中額を確認し、使う時期が近い資金と分けて考えます。",
    source: "https://www.daiwa-am.co.jp/funds/detail/3373/detail_top.html",
    issuer: "大和アセットマネジメントの商品資料",
  },
  vti: {
    name: "VTI", scope: "米国の大型株から小型株までを対象とする上場ETF",
    decision: "円で支払う予定がある場合、売却・外貨から円への換金・入金日と取引費用を確認します。国内投信の楽天VTIと混同しません。",
    source: "https://advisors.vanguard.com/investments/products/vti/vanguard-total-stock-market-etf",
    issuer: "Vanguard AdvisorsのVTI商品資料",
  },
} as const;
type ProductSlug = keyof typeof PRODUCTS;
const validProduct = (slug: string): slug is ProductSlug => Object.hasOwn(PRODUCTS, slug);
const validYear = (year: string): year is `${typeof YEARS[number]}` => YEARS.some(value => String(value) === year);
type Props = { params: Promise<{ slug: string; year: string }> };

export function generateStaticParams() {
  return Object.keys(PRODUCTS).flatMap(slug => YEARS.map(year => ({ slug, year: String(year) })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, year } = await params;
  if (!validProduct(slug) || !validYear(year)) return {};
  const title = `${year}年から${PRODUCTS[slug].name}を積み立てた人へ｜自分の入金記録と評価額を照合`;
  const description = `第三者の過去価格系列を使わず、${year}年開始の拠出元本を本人の入金月数と口座評価額で確認。${PRODUCTS[slug].name}の投資対象は公式資料で照合します。`;
  return { title, description, robots: { index: false, follow: true }, alternates: { canonical: null },
    openGraph: { title, description, url: `${ORIGIN}/${slug}/${year}`, type: "article", images: [] },
    twitter: { card: "summary", title, description } };
}

export default async function YearOwnRecordPage({ params }: Props) {
  const { slug, year } = await params;
  if (!validProduct(slug) || !validYear(year)) notFound();
  const product = PRODUCTS[slug];
  // Complete calendar months through November 2026. Never interpolate an
  // unfinished month, product price, distribution, or third-party return.
  const completedMonths = (2026 - Number(year)) * 12 + 11;
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6 text-sm leading-7 text-slate-700">
    <Link href={`/fund/${slug}`} className="inline-flex min-h-11 items-center underline underline-offset-4">{product.name}の商品条件へ</Link>
    <header><p className="text-sm text-slate-600">{year}年開始・本人の記録で照合</p><h1 className="mt-2 text-2xl font-semibold leading-snug text-[#263A53]">{year}年から{product.name}を積み立てていたら、入金と評価額はいくら？</h1><p className="mt-3">開始年だけで現在の評価額は決まりません。毎月の入金額、実際に払った月数、追加拠出と保有口座の評価額を本人の記録から入力します。ここでは第三者の過去価格や円換算系列を読み込まず、実際のリターンを推測しません。</p></header>
    <OwnRecordClient defaultMonths={completedMonths} />
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">{product.name}で確かめる条件</h2><p className="mt-2">{product.scope}です。{product.decision}制度、費用、投資対象、分配の扱いは更新されるため、<a href={product.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{product.issuer}</a>の最新版を購入前に確認してください。資料のリンク確認日：2026年12月8日。</p><p className="mt-2">開始年と現時点の損益だけで今後の購入適否は判断できません。家計で使う予定日が決まっている資金は、<Link href="/tools/payment-calendar" className="underline underline-offset-4">支払月の現金</Link>、一定年率の仮定を置く将来計画は<Link href="/tools/goal-cost" className="underline underline-offset-4">目標額の逆算</Link>でそれぞれ分けて検討してください。</p></section>
    <section className="border-t border-slate-300 pt-5"><h2 className="text-lg font-semibold text-[#263A53]">「いくらになった？」の確認手順</h2><ol className="mt-2 list-decimal space-y-2 pl-5"><li>証券会社の積立履歴で、同じ商品へ実際に入金した回数と追加投資の元本を確認する。</li><li>同じ保有分の現時点の評価額だけを入力し、預金や別の商品を加えない。</li><li>評価額と元本の差がプラスでも、支払日までの換金・税金・費用を別に見積もる。結果を将来の年率として流用しない。</li></ol><p className="mt-3 text-xs">初期例は{year}年1月から2026年11月まで毎月払った仮定で、未払い月は含めず本人が変更してください。口座情報は送信しません。第三者系列の利用権が未確認のため過去実績値は公開保留です。</p></section>
  </article></main>;
}
