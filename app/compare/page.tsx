import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, GitCompareArrows } from "lucide-react";
import { rightsSafeComparisonInfo } from "@/lib/rights-safe-comparison-info";
import { FUNDS } from "@/lib/funds";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import SiteFooter from "@/components/layout/SiteFooter";
import Breadcrumbs from "@/components/layout/Breadcrumbs";

const BASE_URL = SITE_URL;
const fundColors = Object.fromEntries(Object.values(FUNDS).map((fund) => [fund.shortName, fund.color]));
fundColors.INDA = FUNDS.india.color;
fundColors.EEM = FUNDS.emerging.color;

const PAGE_TITLE = "銘柄比較一覧";
const TITLE = `${PAGE_TITLE}｜${SITE_NAME}`;
const DESCRIPTION =
  "オルカン・S&P500・NASDAQ100・SCHD・VYM・VTIなど、主要銘柄の投資対象・費用・家計の期限を公式資料と本人入力の仮定で比較します。";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${BASE_URL}/compare` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${BASE_URL}/compare`,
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

export default function CompareIndexPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "比較", item: `${BASE_URL}/compare` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <div className="min-h-dvh bg-[#FAFAF7] text-[#263A53]">
        <div className="mx-auto max-w-2xl px-4 pt-5"><Breadcrumbs items={[{ label: "比較" }]} /></div>

        <main className="max-w-2xl mx-auto px-4 py-10 pb-20 space-y-8">
          <header className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 px-3 py-1">
              <GitCompareArrows className="h-3 w-3 text-violet-400" />
              <span className="text-xs font-bold text-violet-400">比較</span>
            </div>
            <h1
              className="text-2xl font-black text-[#263A53] leading-tight"
              style={{ fontFamily: "var(--font-serif-jp), serif" }}
            >
              銘柄比較一覧
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              主要銘柄同士の投資対象と費用を比べ、家計で使う年と金額に当てはめられます。過去の月次系列から算出した評価額は表示しません。
            </p>
          </header>

          <section className="grid gap-2 sm:grid-cols-3" aria-label="比較ページの選び方">
            {[
              ["全世界と米国", "オルカン・VTとS&P500・VTIで、地域分散と米国集中の違いを確認"],
              ["米国とハイテク", "S&P500・VTIとNASDAQ100・FANG+で、構成範囲と値動きの違いを確認"],
              ["配当方針", "VYM・SCHDで指数ルール、分配と外貨換金の違いを確認"],
            ].map(([title, body]) => (
              <div key={title} className="rounded-xl border border-[#D9E3E8] bg-white p-3">
                <p className="text-xs font-bold text-violet-300">{title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{body}</p>
              </div>
            ))}
          </section>
          <p className="text-xs leading-relaxed text-slate-500">
            商品の指数と費用を公式資料で確かめ、本人が入力した年率仮定と支払期限を各比較ページで変更できます。仮定の結果は実績や将来の予測ではありません。
          </p>

          <div className="space-y-2">
            {Object.entries(rightsSafeComparisonInfo).map(([slug, cp]) => {
              return (
                <Link
                  key={slug}
                  href={`/compare/${slug}`}
                  className="block rounded-xl border border-[#D9E3E8] p-4 hover:bg-white transition-colors group"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-sm font-bold" style={{ color: fundColors[cp.first] ?? "#263A53" }}>{cp.first}</span>
                    <span className="text-xs text-slate-500">vs</span>
                    <span className="text-sm font-bold" style={{ color: fundColors[cp.second] ?? "#263A53" }}>{cp.second}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-slate-700 transition-colors ml-auto flex-shrink-0" />
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{cp.answer}</p>
                </Link>
              );
            })}
          </div>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
