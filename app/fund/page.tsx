import Link from "@/components/layout/HeldScopeLink";
import { Metadata } from "next";
import { ArrowRight, BookOpen } from "lucide-react";
import { FUND_PAGES } from "@/lib/fund-seo-pages";
import { FUNDS, FUND_CATEGORIES, formatExpenseRatio } from "@/lib/funds";
import { getReturnSeriesDefinition } from "@/lib/return-series-metadata";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import SiteFooter from "@/components/layout/SiteFooter";
import { PageVisualStory } from "@/components/visual/VisualStory";
import Breadcrumbs from "@/components/layout/Breadcrumbs";

const BASE_URL = SITE_URL;

const PAGE_TITLE = "銘柄解説一覧";
const TITLE = `${PAGE_TITLE}｜${SITE_NAME}`;
const DESCRIPTION =
  "オルカン・S&P500・NASDAQ100・SCHD・VYM・VTI・FANG+など、主要銘柄の特徴・信託報酬・NISA対応・積立実績を解説したページ一覧です。";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${BASE_URL}/fund` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${BASE_URL}/fund`,
    type: "website",
    siteName: SITE_NAME,
    locale: "ja_JP",
    images: [{ url: `${BASE_URL}/api/og?static=1`, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${BASE_URL}/api/og?static=1`],
  },
};

export default function FundIndexPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "銘柄解説", item: `${BASE_URL}/fund` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <div className="min-h-dvh bg-[#FAFAF7] text-[#263A53]">
        <div className="mx-auto max-w-2xl px-4 pt-5"><Breadcrumbs items={[{ label: "銘柄解説" }]} /></div>

        <main className="max-w-2xl mx-auto px-4 py-10 pb-20 space-y-8">
          <header className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1">
              <BookOpen className="h-3 w-3 text-emerald-700" />
              <span className="text-xs font-bold text-emerald-700">銘柄解説</span>
            </div>
            <h1 className="text-2xl font-black text-[#263A53] leading-tight">
              銘柄解説一覧
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              詳細解説のある7商品を、投資対象・費用・データ品質から比べられます。試算画面では全10系列を確認できます。
            </p>
          </header>

          <section className="space-y-2 border-y border-[#D9E3E8] py-4 text-sm leading-7 text-slate-700">
            <h2 className="text-base font-bold text-[#263A53]">指数と商品を分けて候補を絞る</h2>
            <p>全世界株式に米国株式を足すと、同じ大型株を重ねる場合があります。VTIは現在Morningstar US Total Market Indexを参照する米国ETFで、かつてのCRSP指数名の資料も残っています。商品名や指数名が変わっても、対象と費用は運用会社の現行資料で確認してください。</p>
            <p><Link href="/tools/product-check" className="underline underline-offset-4">全世界・米国・日本株・金の投資対象を並べる</Link>と、指数ルール、参考商品の費用、通貨、検証済みデータ期間を別々に確認できます。金や日本株はこの一覧に特定商品がないため、費用を他の投信から流用しません。</p>
          </section>

          <section aria-labelledby="fund-list-title">
            <div className="mb-3 flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#236B8E]">商品を先に選ぶ</p>
                <h2 id="fund-list-title" className="mt-1 text-lg font-black text-[#263A53]">投資対象から探す</h2>
              </div>
              <Link href="/about/data-sources" className="min-h-11 content-center text-xs font-bold text-[#236B8E]">データ品質</Link>
            </div>
            <div className="divide-y divide-[#E2EAEE] border-y border-[#D9E3E8]">
            {FUND_PAGES.map((fp) => {
              const fund = FUNDS[fp.fundId];
              const quality = getReturnSeriesDefinition(fp.fundId).quality;
              return (
                <Link
                  key={fp.slug}
                  href={`/fund/${fp.slug}`}
                  className="flex min-h-16 items-center justify-between gap-3 px-1 py-3 hover:bg-white transition-colors group"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="text-[11px] font-semibold text-slate-600">{FUND_CATEGORIES[fund.category].label}</span>
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: fund.color }} aria-hidden="true" />
                      <span className="text-sm font-bold text-[#263A53]">{fund.shortName}</span>
                    </div>
                    <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">{fund.description}</p>
                    <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] leading-5 text-slate-600">
                      <span>費用 {formatExpenseRatio(fp.fundId)}</span>
                      <span>{quality === "A" ? "公式月次データ A" : "参考データ G"}</span>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-slate-700 transition-colors flex-shrink-0" />
                </Link>
              );
            })}
            </div>
          </section>

          <PageVisualStory kind="fund" />

          <section className="space-y-2 border-y border-[#CFE1E8] bg-[#F4FAF7] px-4 py-4">
            <h2 className="text-xs font-bold text-emerald-800">商品詳細で確認できること</h2>
            <p className="text-xs leading-relaxed text-slate-600">
              正式商品名、投資対象、費用、NISA区分、設定日、検証可能な実績期間、一次情報を確認できます。利益額は条件をそろえた比較ページで確認します。
            </p>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
