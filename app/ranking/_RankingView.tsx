import Link from "next/link";
import {
  ChevronRight,
  TrendingUp,
  ArrowRight,
  Trophy,
  BookOpen,
} from "lucide-react";
import { RankingPageData, RANKING_LABELS } from "@/lib/ranking-pages";
import { COMPARE_PAGES } from "@/lib/compare-pages";
import { FUNDS, formatExpenseRatio } from "@/lib/funds";
import { FUND_SEO_MAP } from "@/lib/fund-seo";
import { simulate, formatCurrency } from "@/lib/simulation";
import SiteFooter from "@/components/layout/SiteFooter";
import { PageVisualStory } from "@/components/visual/VisualStory";
import { getReturnSeriesDefinition } from "@/lib/return-series";
import { NISA_LIMITS, NISA_SYSTEM_DISCLAIMER, formatManEn } from "@/lib/nisa";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { analyzeSimulationPath } from "@/lib/simulation-insights";
import PartnerOfferSlot from "@/components/monetization/PartnerOfferSlot";

const BASE_URL = "https://tsumitate-timemachine.com";

// /[fundSlug]/monthly/[amount] ページが実際に生成されている銘柄のみ（lib/monthly-pages.ts の FUND_MONTHLY_CONFIG と一致させる）
const MONTHLY_PAGE_FUND_SLUGS = new Set(["orukan", "sp500", "nasdaq100"]);

interface Props {
  page: RankingPageData;
}

export default function RankingView({ page }: Props) {
  const isRoot = page.slug === "";
  const isNisa = page.slug === "nisa";
  const isHighReturn = page.slug === "high-return";
  const isHighDividend = page.slug === "high-dividend";
  const breadcrumbSlug = isRoot ? null : page.slug;
  const preparedEntries = page.funds.map((entry) => {
    const verified = getReturnSeriesDefinition(entry.fundId).quality === "A";
    const result = verified ? simulate({
      fundId: entry.fundId,
      startYear: page.simYear,
      startMonth: page.simMonth,
      monthlyAmount: page.simAmount,
    }) : null;
    return { entry, verified, result };
  });
  const rankedEntries = preparedEntries
    .filter((item) => item.verified && item.result)
    .map((item) => ({ ...item, result: item.result! }))
    .sort((a, b) => (b.result?.finalValue ?? 0) - (a.result?.finalValue ?? 0));
  const referenceEntries = preparedEntries.filter((item) => !item.verified || !item.result);
  const displayedCriteria = page.criteria;
  const displayedFaqs = page.faqs;
  const comparisonResult = rankedEntries[0]?.result;
  const pathSummaries = rankedEntries.map(({ entry, result }) => ({
    entry,
    result,
    insight: analyzeSimulationPath(result.dataPoints),
  }));
  const shallowestPath = [...pathSummaries].sort(
    (a, b) => b.insight.worstShortfallRate - a.insight.worstShortfallRate,
  )[0];

  // fangplus には /fund/fangplus がある
  const FUND_SLUG_MAP: Record<string, string> = {
    orcan:    "orukan",
    sp500:    "sp500",
    nasdaq100:"nasdaq100",
    schd:     "schd",
    vym:      "vym",
    vti:      "vti",
    // vt has no /fund/ page — keep undefined so button is hidden
    fangplus: "fangplus",
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム",         item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "ランキング",     item: `${BASE_URL}/ranking` },
      ...(breadcrumbSlug
        ? [{ "@type": "ListItem", position: 3, name: RANKING_LABELS[page.slug], item: `${BASE_URL}/ranking/${page.slug}` }]
        : []),
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: displayedFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <div className="min-h-dvh bg-[#FAFAF7] text-[#263A53]">
        <div className="mx-auto max-w-3xl px-4 pb-16 pt-8 space-y-10">

          <Breadcrumbs items={isRoot
            ? [{ label: "ランキング" }]
            : [{ label: "ランキング", href: "/ranking" }, { label: RANKING_LABELS[page.slug] }]}
          />

          {/* ── H1 ────────────────────────────────────────────── */}
          <section className="space-y-3">
            <div className="flex items-start gap-3">
              <Trophy className="h-6 w-6 flex-shrink-0 text-orange-600 mt-0.5" />
              <h1
                className="text-2xl font-black text-[#263A53] leading-tight"
                style={{ fontFamily: "var(--font-serif-jp), serif" }}
              >
                {page.h1}
              </h1>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{page.intro}</p>
          </section>

          <section className="border-y border-[#B9DCEB] bg-[#F4F9FB] px-1 py-4" aria-label="ランキングの集計条件">
            <p className="text-xs font-bold text-[#236B8E]">この順位の条件</p>
            <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              <div><dt className="text-slate-500">期間</dt><dd className="font-bold text-[#263A53]">{page.simYear}年{page.simMonth}月〜2026年9月</dd></div>
              <div><dt className="text-slate-500">毎月の金額</dt><dd className="font-bold text-[#263A53]">{formatCurrency(page.simAmount)}</dd></div>
              <div><dt className="text-slate-500">元本</dt><dd className="font-bold text-[#263A53]">{comparisonResult ? formatCurrency(comparisonResult.totalPrincipal) : "対象結果で確認"}</dd></div>
              <div><dt className="text-slate-500">並び順</dt><dd className="font-bold text-[#263A53]">期間末評価額</dd></div>
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">元本は全商品で同じ積立回数・月額から計算しています。過去の同一条件による結果であり、将来予測や商品の推奨順ではありません。</p>
          </section>

          {/* ── ランキング一覧 ────────────────────────────────── */}
          <section id="ranking-results" className="scroll-mt-20 space-y-4">
            <h2
              className="text-base font-bold text-[#263A53]"
              style={{ fontFamily: "var(--font-serif-jp), serif" }}
            >
              {isHighDividend ? "検証済み実績" : "条件別の比較結果"}
            </h2>
            {rankedEntries.map(({ entry, result }, index) => {
              const fund = FUNDS[entry.fundId];
              const enc = fund.encyclopedia;
              const isProfit = (result?.profit ?? 0) >= 0;
              const fundPageSlug = entry.fundSlug ?? FUND_SLUG_MAP[entry.fundId];

              return (
                <div
                  key={entry.fundId}
                  className="rounded-2xl border border-[#D9E3E8] overflow-hidden"
                  style={{ background: `${fund.color}08` }}
                >
                  {/* ランク＋銘柄名ヘッダー */}
                  <div className="px-4 pt-4 pb-3 space-y-2">
                    <div className="flex items-center gap-3">
                      {!isHighDividend && <span className="rounded-md bg-[#E8F2F6] px-2 py-1 text-xs font-bold text-[#236B8E]">実績 {index + 1}位</span>}
                      <div className="flex-1 min-w-0">
                        <span
                          className="text-base font-black text-[#263A53]"
                          style={{ fontFamily: "var(--font-serif-jp), serif" }}
                        >
                          {enc.nickname}
                        </span>
                      </div>
                      <span
                        className="text-xs font-black px-2 py-0.5 rounded flex-shrink-0"
                        style={{ background: `${fund.color}25`, color: fund.color }}
                      >
                        {isHighDividend ? "A品質・検証済み実績" : "A品質・実績順位"}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-snug">
                      {fund.description}。構成は{fund.shareCount}、費用は{formatExpenseRatio(entry.fundId)}です。
                      {isNisa ? ` NISA対象は${enc.nisaSupport.tsumitate ? "つみたて投資枠・" : ""}${enc.nisaSupport.growth ? "成長投資枠" : "対象外"}です。` : ""}
                    </p>
                  </div>

                  {/* シミュレーション結果 */}
                  {result ? <div
                    className="mx-4 mb-3 rounded-xl px-3 py-2.5 space-y-1"
                    style={{ background: `${fund.color}12`, border: `1px solid ${fund.color}25` }}
                  >
                    <p className="text-[9px] text-slate-500">
                      {page.simYear}年{page.simMonth}月から月{page.simAmount / 10000}万円積立の場合
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <p className="text-[10px] text-slate-500">元本</p>
                        <p className="mt-0.5 text-xs font-bold text-[#263A53]">{formatCurrency(result.totalPrincipal)}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500">期間末評価額</p>
                        <p className="mt-0.5 text-sm font-black text-[#263A53]">{formatCurrency(result.finalValue)}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500">損益</p>
                        <p className="mt-0.5 text-xs font-bold font-number" style={{ color: isProfit ? "#047857" : "#b91c1c" }}>
                          {isProfit ? "+" : ""}{formatCurrency(result.profit)}
                        </p>
                        <p className="text-[10px] font-semibold" style={{ color: isProfit ? "#047857" : "#b91c1c" }}>
                          {isProfit ? "+" : ""}{result.returnRate.toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  </div> : null}

                  <div className="px-4 pb-3 text-xs leading-relaxed text-slate-500">
                    数値順位とは別に、投資対象、費用、商品設定日、NISAの対象枠、許容できる値動きを商品詳細で確認してください。
                  </div>

                  {/* リンク行 */}
                  <div className={`border-t border-[#E1E8EC] ${fundPageSlug ? "grid grid-cols-2 divide-x divide-white/[0.06]" : "flex"}`}>
                    {fundPageSlug && (
                      <Link
                        href={`/fund/${fundPageSlug}`}
                        className="min-h-11 px-3 py-2.5 flex items-center justify-center gap-1 text-xs font-bold text-slate-700 hover:bg-[#EFF5F7] transition-colors"
                      >
                        {enc.nickname}とは？
                        <ChevronRight className="h-3 w-3" />
                      </Link>
                    )}
                    {entry.yearSlug ? (
                      <Link
                        href={`/${entry.yearSlug}/${page.simYear}`}
                        className="min-h-11 flex-1 px-3 py-2.5 flex items-center justify-center gap-1 text-xs font-bold text-[#236B8E] hover:bg-[#EFF5F7] transition-colors"
                      >
                        {page.simYear}年積立を見る
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    ) : fundPageSlug && MONTHLY_PAGE_FUND_SLUGS.has(fundPageSlug) ? (
                      <Link
                        href={`/${fundPageSlug}/monthly/30000`}
                        className="min-h-11 flex-1 px-3 py-2.5 flex items-center justify-center gap-1 text-xs font-bold text-[#236B8E] hover:bg-[#EFF5F7] transition-colors"
                      >
                        月3万円を見る
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    ) : fundPageSlug && FUND_SEO_MAP.has(fundPageSlug) ? (
                      <Link
                        href={`/${fundPageSlug}`}
                        className="min-h-11 flex-1 px-3 py-2.5 flex items-center justify-center gap-1 text-xs font-bold text-[#236B8E] hover:bg-[#EFF5F7] transition-colors"
                      >
                        詳しく見る
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </section>

          <PageVisualStory kind="ranking" />

          {isHighReturn && (
            <section className="border-y border-[#B9DCEB] py-4 space-y-3" aria-labelledby="high-return-path-title">
              <div>
                <h2 id="high-return-path-title" className="text-sm font-bold text-[#263A53]">期間末順位だけでは分からない値動き</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">同じ積立条件でも、元本を下回った月数と最大月末評価損率は商品ごとに異なります。</p>
              </div>
              <div className="space-y-2">
                {rankedEntries.map(({ entry, result }) => {
                  const insight = analyzeSimulationPath(result.dataPoints);
                  return (
                    <div key={entry.fundId} className="grid grid-cols-[1fr_auto_auto] items-center gap-3 border-b border-[#D9E3E8] pb-2 text-xs last:border-b-0 last:pb-0">
                      <span className="font-bold text-[#263A53]">{FUNDS[entry.fundId].shortName}</span>
                      <span className="text-slate-600">元本割れ {insight.belowPrincipalMonths}か月</span>
                      <span className="font-semibold text-rose-700">最大 {insight.worstShortfallRate.toFixed(1)}%</span>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs leading-relaxed text-slate-500">月初の積立後に月次収益を反映した月末値で判定しています。日中の最大下落や将来の回復期間を示す指標ではありません。</p>
            </section>
          )}

          {isRoot && (
            <section className="border-y border-[#D9E3E8] py-4 space-y-3">
              <div>
                <h2 className="text-sm font-bold text-[#263A53]">期間末1位と、途中の値動きは別の情報</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">同じ条件の期間末評価額を並べた順位です。開始月・終了月・比較対象が変われば、途中経路と順位も変わり得ます。</p>
              </div>
              <dl className="grid grid-cols-2 gap-4 border-y border-[#E1E8EC] py-3 text-xs">
                <div>
                  <dt className="text-slate-500">期間末評価額 1位</dt>
                  <dd className="mt-1 font-bold text-[#263A53]">{pathSummaries[0] ? FUNDS[pathSummaries[0].entry.fundId].shortName : "—"}</dd>
                  <dd className="mt-1 text-emerald-700">{pathSummaries[0] ? formatCurrency(pathSummaries[0].result.finalValue) : "—"}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">最大月末評価損率が浅い</dt>
                  <dd className="mt-1 font-bold text-[#263A53]">{shallowestPath ? FUNDS[shallowestPath.entry.fundId].shortName : "—"}</dd>
                  <dd className="mt-1 text-rose-700">{shallowestPath ? `${shallowestPath.insight.worstShortfallRate.toFixed(1)}%` : "—"}</dd>
                </div>
              </dl>
              <p className="text-xs leading-relaxed text-slate-600">投資対象、費用、分散範囲、資金を使う時期も商品詳細で確認してください。数値順位は初心者適性や将来の推奨順を示しません。</p>
            </section>
          )}

          <section className="border-y border-[#B9DCEB] py-4 space-y-2">
            <h2 className="text-xs font-bold text-[#236B8E]">{isHighDividend ? "実績と商品属性の分け方" : "計算方法とデータ品質"}</h2>
            <p className="text-xs leading-relaxed text-slate-600">{isHighDividend ? `VYMは2020年1月から2026年9月までのA品質・検証済み結果を表示し、SCHDはG品質のため数値順位へ含めません。` : `期間全体を計算できるA品質系列だけを順位付けし、商品設定前や欠損月を別系列で補いません。`}</p>
            <Link href="/about/data-sources" className="inline-flex min-h-11 items-center gap-1 text-xs font-bold text-[#236B8E]">対象系列と検証方法を見る<ArrowRight className="h-3 w-3" /></Link>
          </section>

          {isNisa && (
            <section className="border-y border-emerald-400/20 py-4 space-y-3">
              <h2 className="text-sm font-bold text-emerald-800">新NISAの制度条件（2026年10月11日確認）</h2>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div><p className="text-slate-500">つみたて投資枠／年</p><p className="mt-1 font-bold text-[#263A53]">{formatManEn(NISA_LIMITS.tsumitateAnnual)}</p></div>
                <div><p className="text-slate-500">成長投資枠／年</p><p className="mt-1 font-bold text-[#263A53]">{formatManEn(NISA_LIMITS.growthAnnual)}</p></div>
                <div><p className="text-slate-500">非課税保有限度額</p><p className="mt-1 font-bold text-[#263A53]">{formatManEn(NISA_LIMITS.lifetimeTotal)}</p></div>
                <div><p className="text-slate-500">うち成長投資枠</p><p className="mt-1 font-bold text-[#263A53]">{formatManEn(NISA_LIMITS.lifetimeGrowthOnly)}</p></div>
              </div>
              <p className="text-xs leading-relaxed text-slate-500">{NISA_SYSTEM_DISCLAIMER}</p>
              <a href="https://www.fsa.go.jp/policy/nisa2/know/index.html" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-xs font-bold text-emerald-700">金融庁「NISAを知る」<ArrowRight className="h-3 w-3" /></a>
            </section>
          )}

          <section>
            <h2 className="mb-3 text-sm font-bold text-slate-600">評価基準</h2>
            <div className="grid grid-cols-2 gap-3">
              {displayedCriteria.map((c) => <div key={c.label}><p className="text-xs font-bold text-orange-600">{c.label}</p><p className="mt-1 text-xs leading-snug text-slate-500">{c.description}</p></div>)}
            </div>
          </section>

          <section className="border-y border-[#D9E3E8] py-4 space-y-3" aria-labelledby="ranking-decision-title">
            <div>
              <p className="text-xs font-bold text-[#236B8E]">このページ固有の判断材料</p>
              <h2 id="ranking-decision-title" className="mt-1 text-base font-bold text-[#263A53]">{page.decisionHeading}</h2>
            </div>
            <ol className="space-y-3">
              {page.decisionSteps.map((step, index) => (
                <li key={step.label} className="grid grid-cols-[1.75rem_1fr] gap-2 text-xs leading-relaxed">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E8F2F6] font-bold text-[#236B8E]">{index + 1}</span>
                  <div><p className="font-bold text-[#263A53]">{step.label}</p><p className="mt-0.5 text-slate-600">{step.detail}</p></div>
                </li>
              ))}
            </ol>
            <p className="text-xs leading-relaxed text-slate-500">{page.evidenceLimit}</p>
          </section>

          <PartnerOfferSlot
            category={isNisa ? "securities_account" : "asset_planning"}
            surface="ranking"
            placement="after_decision_support"
          />

          {referenceEntries.length > 0 && (
            <section className="space-y-3">
              <div>
                <h2 className="text-base font-bold text-[#263A53]">{isHighDividend ? "公式に確認できる商品属性" : "順位外の参考商品"}</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">原典未検証のG品質系列、または対象期間全体を計算できない商品です。商品属性は確認できますが、上の数値順位には混ぜません。</p>
              </div>
              {referenceEntries.map(({ entry }) => {
                const fund = FUNDS[entry.fundId];
                const fundPageSlug = entry.fundSlug ?? FUND_SLUG_MAP[entry.fundId];
                return (
                  <div key={entry.fundId} className="rounded-xl border border-amber-500/20 bg-amber-500/[0.05] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold" style={{ color: fund.color }}>{fund.shortName}</p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500">{fund.description}。費用は{formatExpenseRatio(entry.fundId)}です。</p>
                      </div>
                      <span className="shrink-0 rounded bg-amber-500/10 px-2 py-1 text-xs font-bold text-amber-700">G品質・数値比較外</span>
                    </div>
                    {fundPageSlug && <Link href={`/fund/${fundPageSlug}`} className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-amber-200">商品属性を確認<ArrowRight className="h-3 w-3" /></Link>}
                  </div>
                );
              })}
            </section>
          )}

          {/* ── 関連比較ページ ───────────────────────────────── */}
          {page.relatedCompareSlugs.length > 0 && (
            <section>
              <h2
                className="text-base font-bold text-[#263A53] mb-4"
                style={{ fontFamily: "var(--font-serif-jp), serif" }}
              >
                詳しく比較する
              </h2>
              <div className="space-y-2">
                {page.relatedCompareSlugs.map((cs) => {
                  const cp = COMPARE_PAGES.find((p) => p.slug === cs);
                  if (!cp) return null;
                  const fA = FUNDS[cp.fundAId];
                  const fB = FUNDS[cp.fundBId];
                  return (
                    <Link
                      key={cs}
                      href={`/compare/${cs}`}
                      className="flex items-center justify-between rounded-xl bg-[#F7FAFB] border border-[#D9E3E8] px-4 py-3 hover:bg-white/[0.07] transition-colors"
                    >
                      <span className="flex items-center gap-2 text-sm font-bold text-[#263A53]">
                        <span style={{ color: fA.color }}>{fA.shortName}</span>
                        <span className="text-slate-500 text-xs">vs</span>
                        <span style={{ color: fB.color }}>{fB.shortName}</span>
                      </span>
                      <ChevronRight className="h-3.5 w-3.5 text-slate-500 flex-shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* ── よくある質問 ─────────────────────────────────── */}
          <section>
            <h2
              className="text-base font-bold text-[#263A53] mb-5"
              style={{ fontFamily: "var(--font-serif-jp), serif" }}
            >
              よくある質問
            </h2>
            <div className="space-y-4">
              {displayedFaqs.map((faq, i) => (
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

          {/* ── 他のランキング ───────────────────────────────── */}
          <section>
            <h2
              className="text-base font-bold text-[#263A53] mb-4"
              style={{ fontFamily: "var(--font-serif-jp), serif" }}
            >
              他のランキングを見る
            </h2>
            <div className="space-y-2">
              {page.relatedRankingSlugs.map((rs) => {
                const href = rs === "" ? "/ranking" : `/ranking/${rs}`;
                return (
                  <Link
                    key={rs}
                    href={href}
                    className="flex items-center justify-between rounded-xl bg-[#F7FAFB] border border-[#D9E3E8] px-4 py-3 hover:bg-white/[0.07] transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <Trophy className="h-3.5 w-3.5 text-orange-600 flex-shrink-0" />
                      <span className="text-sm text-slate-700">{RANKING_LABELS[rs]}</span>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-500 flex-shrink-0" />
                  </Link>
                );
              })}
            </div>
          </section>

          {/* ── 関連ガイド ───────────────────────────────────── */}
          <section>
            <h2
              className="text-sm font-bold text-slate-600 mb-3"
              style={{ fontFamily: "var(--font-serif-jp), serif" }}
            >
              関連する投資ガイド
            </h2>
            <div className="space-y-2">
              {page.relatedGuides.map(({ label, href, reason }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center justify-between rounded-xl bg-white border border-[#E1E8EC] px-4 py-3 hover:bg-[#EFF5F7] transition-colors"
                >
                  <div className="flex items-start gap-2">
                    <BookOpen className="h-3.5 w-3.5 text-[#236B8E] flex-shrink-0" />
                    <span>
                      <span className="block text-sm font-semibold text-slate-700">{label}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">{reason}</span>
                    </span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 text-slate-500 flex-shrink-0" />
                </Link>
              ))}
            </div>
          </section>

          {/* ── CTA ────────────────────────────────────────── */}
          <section className="rounded-2xl bg-gradient-to-br from-emerald-900/40 to-emerald-800/20 border border-emerald-500/20 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-700" />
              <h2
                className="text-base font-bold text-[#263A53]"
                style={{ fontFamily: "var(--font-serif-jp), serif" }}
              >
                自分の条件でシミュレーション
              </h2>
            </div>
            <p className="text-sm text-slate-600">
              気になった銘柄の積立開始年・月額を自由に変えて、あなただけの「たられば」を計算できます。
            </p>
            <Link
              href="/"
              className="flex items-center justify-between rounded-xl px-4 py-3 font-bold text-sm text-[#263A53] bg-emerald-600 hover:bg-emerald-500 transition-colors"
            >
              積立タイムマシンで試す
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section>

        </div>
        <SiteFooter />
      </div>
    </>
  );
}
