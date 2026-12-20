import Link from "next/link";
import { inHeldRouteScope } from "@/lib/held-route-scope";
import { Metadata } from "next";
import { ArrowRight, BookOpen } from "lucide-react";
import { ARTICLE_PAGES } from "@/lib/article-pages";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import SiteFooter from "@/components/layout/SiteFooter";
import Breadcrumbs from "@/components/layout/Breadcrumbs";

const BASE_URL = SITE_URL;

export const metadata: Metadata = {
  title: "コラム一覧",
  description: "オルカン・S&P500・NASDAQ100・SCHDなど主要銘柄の比較コラムを商品構造と比較条件から解説します。",
  alternates: { canonical: `${BASE_URL}/articles` },
  openGraph: {
    title: `コラム一覧 | ${SITE_NAME}`,
    description: "主要銘柄の比較コラムを商品構造と比較条件から解説します。",
    url: `${BASE_URL}/articles`,
    type: "website",
    siteName: SITE_NAME,
    locale: "ja_JP",
    images: [{ url: `${BASE_URL}/api/og?static=1`, width: 1200, height: 630, alt: "コラム一覧" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `コラム一覧 | ${SITE_NAME}`,
    description: "主要銘柄の比較コラムを商品構造と比較条件から解説します。",
    images: [`${BASE_URL}/api/og?static=1`],
  },
};

export default function ArticlesIndexPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "コラム", item: `${BASE_URL}/articles` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <div className="min-h-dvh bg-[#FAFAF7] text-[#263A53]">
        <div className="mx-auto max-w-2xl px-4 pt-5"><Breadcrumbs items={[{ label: "コラム" }]} /></div>

        <main className="max-w-2xl mx-auto px-4 py-10 pb-20 space-y-8">
          <header className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 px-3 py-1">
              <BookOpen className="h-3 w-3 text-[#236B8E]" />
              <span className="text-xs font-bold text-[#236B8E]">コラム</span>
            </div>
            <h1
              className="text-2xl font-black text-[#263A53] leading-tight"
              style={{ fontFamily: "var(--font-serif-jp), serif" }}
            >
              コラム一覧
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              主要銘柄の違いを、投資対象・費用・比較条件から整理したコラムです。
            </p>
          </header>

          <section className="rounded-xl border border-[#B9DCEB] bg-indigo-400/[0.05] p-4 space-y-2">
            <h2 className="text-xs font-bold text-[#236B8E]">コラムで確認すること</h2>
            <p className="text-xs leading-relaxed text-slate-600">
              商品形態、投資対象、費用、分配方針、重複する投資先など、数値差が生じる背景を整理します。仮定条件の評価額や元本は、対応する比較ページで試算できます。
            </p>
            <Link href="/compare" className="inline-flex items-center gap-1 text-xs font-bold text-[#236B8E]">
              数値を同条件で比較する<ArrowRight className="h-3 w-3" />
            </Link>
          </section>

          <div className="space-y-3">
            {ARTICLE_PAGES.filter(({ slug }) => inHeldRouteScope(`/articles/${slug}`)).map((article) => (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}`}
                className="block rounded-xl border border-[#D9E3E8] p-5 hover:bg-white transition-colors group"
              >
                <p className="text-xs font-bold text-[#236B8E] mb-1.5">{article.category}</p>
                <p className="text-base font-bold text-[#263A53] leading-snug mb-1.5">{article.h1}</p>
                <p className="text-sm leading-6 text-slate-600">{article.metaDescription}</p>
                <p className="mt-2 text-xs text-slate-500">{article.lastUpdated}更新</p>
                <div className="flex items-center gap-1 mt-2 text-xs text-slate-600 group-hover:text-slate-700 transition-colors">
                  続きを読む <ArrowRight className="h-3 w-3" />
                </div>
              </Link>
            ))}
          </div>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
