import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { ChevronRight, CheckCircle2, ArrowRight, TrendingUp, BookOpen } from "lucide-react";
import { getComparePage, COMPARE_PAGES } from "@/lib/compare-pages";
import { FUNDS } from "@/lib/funds";
import { getFundPageSlug } from "@/lib/fund-seo-pages";
import { simulate, formatCurrency } from "@/lib/simulation";
import { YEAR_PAGES } from "@/lib/year-pages";
import SiteFooter from "@/components/layout/SiteFooter";
import { getArticlesRelatedToFunds } from "@/lib/article-pages";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import ComparePageClient from "./ComparePageClient";
import ReturnQualityPill from "@/components/common/ReturnQualityPill";
import { getCommonEndMonth, getReturnSeriesDefinition, isVerifiedReturnSeries } from "@/lib/return-series";
import PageRoleGuide from "@/components/common/PageRoleGuide";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SchdCashDecision from "./SchdCashDecision";
import RightsSafeComparison, { type RightsSafeComparisonSlug } from "./RightsSafeComparison";

const BASE_URL = "https://tsumitate-timemachine.com";
const rightsSafePairs = new Set<string>(["orukan-vs-sp500", "vti-vs-orukan"]);

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return COMPARE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getComparePage(slug);
  if (!page) return {};
  if (rightsSafePairs.has(slug)) {
    const title = slug === "orukan-vs-sp500" ? "オルカンとS&P500：投資地域と家計期限の比較" : "VTIとオルカン：米国ETFと全世界投信の比較";
    const description = slug === "orukan-vs-sp500"
      ? "オルカンの全世界分散とS&P500の米国大型株を、地域の重複・費用・教育費の期限で比較。家計の目標と二つの仮定年率を自分で入力します。"
      : "VTIの米国ETF取引・外貨換金とオルカンの国内投信を、投資対象・費用・円の支払期限で比較。過去収益を転用せず二つの仮定を入力します。";
    const url = `${BASE_URL}/compare/${slug}`;
    const image = `${BASE_URL}/api/og?static=1`;
    return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "article", siteName: "積立タイムマシン", locale: "ja_JP", images: [image] }, twitter: { card: "summary_large_image", title, description, images: [image] } };
  }
  const fundA = FUNDS[page.fundAId];
  const fundB = FUNDS[page.fundBId];
  const hasReferenceSeries = getReturnSeriesDefinition(page.fundAId).quality === "G" || getReturnSeriesDefinition(page.fundBId).quality === "G";
  const ogUrl = hasReferenceSeries
    ? `${BASE_URL}/api/og?static=1`
    : `${BASE_URL}/api/og?fund=${page.fundAId}&fundB=${page.fundBId}&year=${page.simYear}&amount=${page.simAmount}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `${BASE_URL}/compare/${page.slug}` },
    openGraph: {
      title: `${fundA.shortName} vs ${fundB.shortName} | 積立タイムマシン`,
      description: page.metaDescription,
      url: `${BASE_URL}/compare/${page.slug}`,
      type: "article",
      siteName: "積立タイムマシン",
      locale: "ja_JP",
      images: [
        {
          url: ogUrl,
          width: 1200,
          height: 630,
          alt: `${fundA.shortName} vs ${fundB.shortName} 積立比較`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${fundA.shortName} vs ${fundB.shortName} | 積立タイムマシン`,
      description: page.metaDescription,
      images: [
        ogUrl,
      ],
    },
  };
}

export default async function ComparePage({ params }: Props) {
  const { slug } = await params;
  const page = getComparePage(slug);
  if (!page) notFound();
  if (rightsSafePairs.has(slug)) return <RightsSafeComparison slug={slug as RightsSafeComparisonSlug} />;

  const fundA = FUNDS[page.fundAId];
  const fundB = FUNDS[page.fundBId];
  const definitionA = getReturnSeriesDefinition(page.fundAId);
  const definitionB = getReturnSeriesDefinition(page.fundBId);
  const hasReferenceSeries = definitionA.quality === "G" || definitionB.quality === "G";
  const commonEnd = getCommonEndMonth([page.fundAId, page.fundBId]);
  const commonEndYear = Number(commonEnd.slice(0, 4));
  const commonEndMonth = Number(commonEnd.slice(5, 7));
  const relatedArticle = getArticlesRelatedToFunds([page.fundAId, page.fundBId])
    .find((article) => {
      const relatedFunds = article.relatedFunds ?? [];
      return relatedFunds.includes(page.fundAId) && relatedFunds.includes(page.fundBId);
    });

  const resultA = hasReferenceSeries ? null : simulate({
    fundId: page.fundAId,
    startYear: page.simYear,
    startMonth: page.simMonth,
    monthlyAmount: page.simAmount,
    endYear: commonEndYear,
    endMonth: commonEndMonth,
  });
  const resultB = hasReferenceSeries ? null : simulate({
    fundId: page.fundBId,
    startYear: page.simYear,
    startMonth: page.simMonth,
    monthlyAmount: page.simAmount,
    endYear: commonEndYear,
    endMonth: commonEndMonth,
  });

  // JSON-LD
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "比較", item: `${BASE_URL}/compare` },
      { "@type": "ListItem", position: 3, name: `${fundA.shortName} vs ${fundB.shortName}`, item: `${BASE_URL}/compare/${slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="min-h-dvh overflow-x-hidden bg-[#FAFAF7] text-[#263A53]">
        <div className="mx-auto w-full min-w-0 max-w-3xl space-y-10 px-4 pb-16 pt-8">

          <Breadcrumbs items={[
            { label: "比較", href: "/compare" },
            { label: `${fundA.shortName} vs ${fundB.shortName}` },
          ]} />

          {/* ── ファーストビュー ────────────────────────────────── */}
          <section className="space-y-4">
            <h1
              className="text-2xl font-black leading-tight text-[#263A53]"
              style={{ fontFamily: "var(--font-serif-jp), serif" }}
            >
              {page.h1}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">{page.intro}</p>
            {page.searchIntentAnswer && (
              <div className="rounded-xl border border-[#B9DCEB] bg-[#EEF8FC] p-4">
                <p className="mb-1 text-[11px] font-bold tracking-wide text-[#236B8E]">検索者への短い回答</p>
                <p className="text-sm leading-relaxed text-slate-700">{page.searchIntentAnswer}</p>
              </div>
            )}
            <div className="grid min-w-0 grid-cols-1 gap-2 sm:flex sm:flex-wrap">
              <span className="flex min-w-0 flex-wrap items-center gap-1.5 text-xs text-slate-600">{fundA.shortName}<ReturnQualityPill fundId={page.fundAId} /></span>
              <span className="flex min-w-0 flex-wrap items-center gap-1.5 text-xs text-slate-600">{fundB.shortName}<ReturnQualityPill fundId={page.fundBId} /></span>
            </div>
            {hasReferenceSeries && (
              <p className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-950">
                SCHDの表示値は参考データ・原典未検証です。A品質系列と同じ信頼度の公式実績ではなく、実績ランキングにも使用していません。<Link href="/about/data-sources" className="ml-1 underline underline-offset-2">データ詳細</Link>
              </p>
            )}

            {/* 結論カード */}
            <div className="rounded-2xl bg-[#F7FAFB] border border-[#D9E3E8] p-5 space-y-3">
              <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">結論</p>
              {[
                { text: page.conclusionA, color: fundA.color },
                { text: page.conclusionB, color: fundB.color },
              ].map(({ text, color }) => (
                <div key={text} className="flex items-center gap-3">
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0" style={{ color }} />
                  <span className="text-sm font-bold text-[#263A53]">{text}</span>
                </div>
              ))}
            </div>
          </section>

          <nav aria-label="このページの案内" className="flex gap-4 overflow-x-auto border-y border-[#D9E3E8] py-3 text-sm font-bold text-[#236B8E]">
            <a href="#comparison-result" className="min-h-11 shrink-0 content-center">比較結果</a>
            <a href="#product-differences" className="min-h-11 shrink-0 content-center">商品の違い</a>
            <a href="#questions" className="min-h-11 shrink-0 content-center">よくある質問</a>
          </nav>

          {/* ── 積立シミュレーション比較（クライアント） ─────────── */}
          <div id="comparison-result" className="scroll-mt-4">
          {hasReferenceSeries ? (
            <section className="rounded-2xl border border-amber-300 bg-amber-50 p-5 space-y-2">
              <h2 className="text-sm font-bold text-amber-950">未検証系列を使う収益グラフは表示しません</h2>
              <p className="text-xs leading-relaxed text-slate-600">
                G品質系列を含むため、評価額・利益・推移グラフは表示しません。投資対象、銘柄選定、分散範囲、費用、分配方法を確認できます。月次原典、通貨、配当、費用、為替の扱いを検証できるまでは、A品質商品との実績優劣を数値で示しません。
              </p>
            </section>
          ) : resultA && resultB && <ComparePageClient resultA={resultA} resultB={resultB} />}
          </div>

          {slug === "schd-vs-sp500" && <SchdCashDecision />}

          {/* ── 比較表 ─────────────────────────────────────────── */}
          <section id="product-differences" className="scroll-mt-4">
            <h2
              className="text-base font-bold text-[#263A53] mb-4"
              style={{ fontFamily: "var(--font-serif-jp), serif" }}
            >
              {fundA.shortName} vs {fundB.shortName} スペック比較表
            </h2>
            <div className="rounded-xl border border-[#D9E3E8] overflow-hidden">
              {/* ヘッダー */}
              <div className="grid grid-cols-[minmax(4.5rem,0.8fr)_minmax(0,1fr)_minmax(0,1fr)] bg-[#EFF5F7] px-3 py-2.5 min-[390px]:px-4">
                <span className="text-xs text-slate-500">項目</span>
                <span className="text-xs font-bold" style={{ color: fundA.color }}>{fundA.shortName}</span>
                <span className="text-xs font-bold" style={{ color: fundB.color }}>{fundB.shortName}</span>
              </div>
              {page.specs.map((spec, i) => (
                <div
                  key={spec.label}
                  className={`grid grid-cols-[minmax(4.5rem,0.8fr)_minmax(0,1fr)_minmax(0,1fr)] gap-2 px-3 py-3 min-[390px]:px-4 ${i % 2 === 0 ? "bg-white" : ""}`}
                >
                  <span className="text-xs text-slate-500 self-center">{spec.label}</span>
                  <span className="min-w-0 break-words text-xs text-slate-700 self-center">{spec.a}</span>
                  <span className="min-w-0 break-words text-xs text-slate-700 self-center">{spec.b}</span>
                  {spec.note && (
                    <p className="col-span-3 text-xs text-slate-600 leading-relaxed">{spec.note}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          <PageRoleGuide
            label={slug === "schd-vs-sp500" ? "分配月の現金不足を検算する" : hasReferenceSeries ? "商品構造とデータ品質を確認する" : "同じ開始月・月額・共通終端で数値を比べる"}
            description={slug === "schd-vs-sp500"
              ? "この比較ページでは、入金を当てにしない案と、仮定の入金が請求前に届く案の現金不足を計算します。商品設計とデータ品質の詳しい解説は比較コラムへ。"
              : hasReferenceSeries
              ? "G品質の参考系列を含むため、未検証の評価額・利益・優劣は表示しません。投資対象、費用、商品設定日、公式出典を確認できます。"
              : "元本をそろえ、期間末評価額と推移を検証済み月次系列で比較します。商品構造や選択時の確認事項は比較コラムと役割を分けています。"}
            counterpartHref={relatedArticle ? `/articles/${relatedArticle.slug}` : undefined}
            counterpartLabel={relatedArticle ? slug === "schd-vs-sp500" ? "商品構造とデータ品質を詳しく読む" : "商品構造と比較結果の読み方を見る" : undefined}
          />

          {!hasReferenceSeries && resultA && resultB && page.mixExamples && page.mixExamples.length > 0 && (
            <section className="space-y-4">
              <div className="space-y-2">
                <h2
                  className="text-base font-bold text-[#263A53]"
                  style={{ fontFamily: "var(--font-serif-jp), serif" }}
                >
                  {fundA.shortName}と{fundB.shortName}を両方持つ場合の割合
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  2本を組み合わせても投資先が完全に分かれるわけではありません。
                  重複する銘柄への集中度と値動きがどう変わるかを確認して割合を考えます。
                </p>
              </div>
              <div className="space-y-3">
                {page.mixExamples.map((example) => {
                  const bWeight = 1 - example.aWeight;
                  const mixedValue = resultA.finalValue * example.aWeight + resultB.finalValue * bWeight;
                  const mixedProfit = resultA.profit * example.aWeight + resultB.profit * bWeight;
                  const mixedReturn = resultA.returnRate * example.aWeight + resultB.returnRate * bWeight;
                  return (
                    <div
                      key={example.label}
                      className="rounded-xl bg-white border border-[#D9E3E8] p-4 space-y-3"
                    >
                      <h3 className="text-sm font-bold text-[#263A53]">{example.label}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{example.description}</p>
                      <div className="rounded-lg bg-white px-3 py-2.5 space-y-1">
                        <p className="text-[10px] text-slate-500">
                          2020年から月{page.simAmount / 10000}万円を同じ割合で積み立てた過去実績
                        </p>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                          <span className="text-slate-600">
                            評価額 <strong className="text-slate-700">{formatCurrency(mixedValue)}</strong>
                          </span>
                          <span className="text-slate-600">
                            利益 <strong className={mixedProfit >= 0 ? "text-emerald-700" : "text-red-400"}>
                              {mixedProfit >= 0 ? "+" : ""}{formatCurrency(mixedProfit)}
                            </strong>
                          </span>
                          <span className="text-slate-600">
                            リターン <strong className={mixedReturn >= 0 ? "text-emerald-700" : "text-red-400"}>
                              {mixedReturn >= 0 ? "+" : ""}{mixedReturn.toFixed(1)}%
                            </strong>
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                表示値は過去データによる試算で、将来の成果を示すものではありません。配分は投資期間・目的・許容できる値動きによって異なります。
              </p>
            </section>
          )}

          {/* ── CTA ────────────────────────────────────────────── */}
          <section className="rounded-2xl bg-gradient-to-br from-emerald-900/40 to-emerald-800/20 border border-emerald-500/20 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-700" />
              <h2 className="text-base font-bold text-[#263A53]" style={{ fontFamily: "var(--font-serif-jp), serif" }}>
                自分の条件でシミュレーション
              </h2>
            </div>
            <p className="text-sm text-slate-600">
              積立開始年・月額を変えて、あなたの「たられば」を計算できます。
            </p>
            <div className="flex flex-col gap-2">
              <Link
                href={isVerifiedReturnSeries(page.fundAId) ? `/simulate/${page.fundAId}/2020` : `/fund/${getFundPageSlug(page.fundAId) ?? "schd"}`}
                className="flex items-center justify-between rounded-xl px-4 py-3 font-bold text-sm text-[#263A53] transition-opacity hover:opacity-90"
                style={{ background: fundA.color }}
              >
                {isVerifiedReturnSeries(page.fundAId) ? `${fundA.shortName}でシミュレーション` : `${fundA.shortName}の商品属性を見る`}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={isVerifiedReturnSeries(page.fundBId) ? `/simulate/${page.fundBId}/2020` : `/fund/${getFundPageSlug(page.fundBId) ?? "schd"}`}
                className="flex items-center justify-between rounded-xl px-4 py-3 font-bold text-sm text-[#263A53] transition-opacity hover:opacity-90"
                style={{ background: fundB.color }}
              >
                {isVerifiedReturnSeries(page.fundBId) ? `${fundB.shortName}でシミュレーション` : `${fundB.shortName}の商品属性を見る`}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* ── FAQ ────────────────────────────────────────────── */}
          <section id="questions" className="scroll-mt-4">
            <h2
              className="text-base font-bold text-[#263A53] mb-5"
              style={{ fontFamily: "var(--font-serif-jp), serif" }}
            >
              {fundA.shortName}と{fundB.shortName}のよくある質問
            </h2>
            <div className="space-y-4">
              {page.faqs.map((faq, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-white border border-[#DDE6EA] p-4 space-y-2"
                >
                  <p className="text-sm font-bold text-[#263A53]">Q. {faq.q}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">A. {faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── 関連コラム ─────────────────────────────────────── */}
          {(() => {
            const articles = getArticlesRelatedToFunds([page.fundAId, page.fundBId]);
            if (articles.length === 0) return null;
            return (
              <section>
                <h2
                  className="text-base font-bold text-[#263A53] mb-4"
                  style={{ fontFamily: "var(--font-serif-jp), serif" }}
                >
                  関連コラム
                </h2>
                <div className="space-y-2">
                  {articles.map((a) => (
                    <Link
                      key={a.slug}
                      href={`/articles/${a.slug}`}
                      className="flex items-center justify-between rounded-xl bg-[#F7FAFB] border border-[#D9E3E8] px-4 py-3 hover:bg-white/[0.07] transition-colors"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <BookOpen className="h-3.5 w-3.5 text-[#236B8E] flex-shrink-0" />
                        <span className="text-sm text-slate-700 leading-snug line-clamp-2">{a.h1}</span>
                      </div>
                      <ChevronRight className="h-3.5 w-3.5 text-slate-500 flex-shrink-0 ml-2" />
                    </Link>
                  ))}
                </div>
              </section>
            );
          })()}

          {/* ── 関連する比較 ────────────────────────────────────── */}
          {(() => {
            // 両銘柄に関連するものを優先、それ以外で補完して最大4件
            const involved = new Set([page.fundAId, page.fundBId]);
            const priority = COMPARE_PAGES.filter(
              (p) => p.slug !== page.slug && (involved.has(p.fundAId) || involved.has(p.fundBId))
            );
            const others = COMPARE_PAGES.filter(
              (p) => p.slug !== page.slug && !priority.includes(p)
            );
            const related = [...priority, ...others].slice(0, 4);
            if (related.length === 0) return null;
            return (
              <section>
                <h2
                  className="text-base font-bold text-[#263A53] mb-4"
                  style={{ fontFamily: "var(--font-serif-jp), serif" }}
                >
                  関連する条件を比べる
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {related.map((p) => {
                    const fA = FUNDS[p.fundAId];
                    const fB = FUNDS[p.fundBId];
                    return (
                      <Link
                        key={p.slug}
                        href={`/compare/${p.slug}`}
                        className="flex flex-col gap-1 rounded-xl bg-[#F7FAFB] border border-[#D9E3E8] px-4 py-3 hover:bg-white/[0.07] transition-colors"
                      >
                        <span className="flex items-center gap-2 text-sm font-bold text-[#263A53]">
                          <span style={{ color: fA.color }}>{fA.shortName}</span>
                          <span className="text-slate-500 text-xs">vs</span>
                          <span style={{ color: fB.color }}>{fB.shortName}</span>
                        </span>
                        <span className="text-xs text-slate-500">{p.relatedDescription}</span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })()}

          {/* ── 同じ銘柄の開始年別シミュレーション ────────────────── */}
          {(() => {
            const involved = new Set([page.fundAId, page.fundBId]);
            const simLinks = YEAR_PAGES.filter((yp) => involved.has(yp.fundId) && isVerifiedReturnSeries(yp.fundId)).slice(0, 4);
            if (simLinks.length === 0) return null;
            return (
              <section>
                <h2
                  className="text-base font-bold text-[#263A53] mb-4"
                  style={{ fontFamily: "var(--font-serif-jp), serif" }}
                >
                  同じ銘柄を開始年別に見る
                </h2>
                <div className="grid grid-cols-1 gap-2">
                  {simLinks.map((yp) => {
                    const f = FUNDS[yp.fundId];
                    const r = simulate({
                      fundId: yp.fundId,
                      startYear: yp.year,
                      startMonth: yp.simMonth,
                      monthlyAmount: yp.simAmount,
                    });
                    return (
                      <Link
                        key={`${yp.fundSlug}-${yp.year}`}
                        href={`/${yp.fundSlug}/${yp.year}`}
                        className="flex items-center justify-between rounded-xl bg-[#F7FAFB] border border-[#D9E3E8] px-4 py-3 hover:bg-white/[0.07] transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="h-2 w-2 rounded-full flex-shrink-0"
                            style={{ background: f.color }}
                          />
                          <span className="text-sm text-slate-700">
                            {yp.year}年から{f.encyclopedia.nickname}を積み立てていたら
                          </span>
                        </div>
                        <span
                          className="text-xs font-bold font-number flex-shrink-0"
                          style={{ color: r.profit >= 0 ? "#10b981" : "#ef4444" }}
                        >
                          {r.profit >= 0 ? "+" : ""}{r.returnRate.toFixed(1)}%
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })()}

          {/* ── 関連する銘柄解説 ─────────────────────────────────── */}
          {(() => {
            const fundLinks = [
              { fundId: page.fundAId, fund: fundA },
              { fundId: page.fundBId, fund: fundB },
            ].flatMap(({ fundId, fund: f }) => {
              const s = getFundPageSlug(fundId);
              return s ? [{ slug: s, fund: f }] : [];
            });
            if (fundLinks.length === 0) return null;
            return (
              <section>
                <h2
                  className="text-base font-bold text-[#263A53] mb-4"
                  style={{ fontFamily: "var(--font-serif-jp), serif" }}
                >
                  関連する銘柄解説
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {fundLinks.map(({ slug: fSlug, fund: f }) => (
                    <Link
                      key={fSlug}
                      href={`/fund/${fSlug}`}
                      className="flex items-center gap-3 rounded-xl bg-[#F7FAFB] border border-[#D9E3E8] px-4 py-3 hover:bg-white/[0.07] transition-colors"
                    >
                      <span
                        className="h-2 w-2 rounded-full flex-shrink-0"
                        style={{ background: f.color }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-[#263A53]">{f.shortName}とは？</p>
                        <p className="text-[10px] text-slate-500 truncate">{f.encyclopedia.catchCopy}</p>
                      </div>
                      <ChevronRight className="h-3.5 w-3.5 text-slate-500 flex-shrink-0" />
                    </Link>
                  ))}
                </div>
              </section>
            );
          })()}

          <DisclaimerBar />
        </div>
        <SiteFooter />
      </div>
    </>
  );
}
