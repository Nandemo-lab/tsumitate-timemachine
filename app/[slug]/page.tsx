import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { TrendingUp, ArrowRight, ShieldCheck } from "lucide-react";
import { getFundSeoPage, FUND_SEO_PAGES, FundSeoPage } from "@/lib/fund-seo";
import { FUNDS } from "@/lib/funds";
import { simulate, formatCurrency } from "@/lib/simulation";
import SiteFooter from "@/components/layout/SiteFooter";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import ReturnQualityPill from "@/components/common/ReturnQualityPill";
import PageRoleGuide from "@/components/common/PageRoleGuide";
import { getReturnSeriesDefinition } from "@/lib/return-series";
import { getFundPageSlug } from "@/lib/fund-seo-pages";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { analyzeSimulationPath } from "@/lib/simulation-insights";
import RightsSafeFundLanding, { type RightsSafeSlug } from "./RightsSafeFundLanding";

const BASE_URL = "https://tsumitate-timemachine.com";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return FUND_SEO_PAGES.filter((p) => p.slug !== "schd").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "schd") return {};
  const page = getFundSeoPage(slug);
  if (!page) return {};
  if (slug === "orukan" || slug === "sp500") {
    const title = `${slug === "orukan" ? "オルカン" : "S&P500"}の投資対象と家計の積立額を考える`;
    const description = slug === "orukan"
      ? "オルカンの全世界株式の対象範囲と米国株との重なりを確認。過去実績を転用せず、家計の目標額・積立額・年率を自分で入力して不足額を試算します。"
      : "S&P500連動投信の米国大型株への集中と円建て評価の注意点を確認。過去実績を転用せず、家計の使う時期・積立額・年率を自分で入力します。";
    return { title, description, alternates: { canonical: `${BASE_URL}/${slug}` },
      openGraph: { title, description, url: `${BASE_URL}/${slug}`, type: "article", siteName: "積立タイムマシン", locale: "ja_JP", images: [`${BASE_URL}/api/og?static=1`] },
      twitter: { card: "summary_large_image", title, description, images: [`${BASE_URL}/api/og?static=1`] },
    };
  }
  const fund = FUNDS[page.fundId];
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `${BASE_URL}/${page.slug}` },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `${BASE_URL}/${page.slug}`,
      type: "article",
      siteName: "積立タイムマシン",
      locale: "ja_JP",
      images: [
        {
          url: `${BASE_URL}/api/og?fund=${page.fundId}&year=${page.simYear}&amount=${page.simAmount}`,
          width: 1200,
          height: 630,
          alt: `${fund.shortName}の積立シミュレーション結果`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
      images: [`${BASE_URL}/api/og?fund=${page.fundId}&year=${page.simYear}&amount=${page.simAmount}`],
    },
  };
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-lg font-bold text-[#263A53] mb-5"
      style={{ fontFamily: "var(--font-serif-jp), serif", letterSpacing: "0.01em" }}
    >
      {children}
    </h2>
  );
}

export default async function FundLandingPage({ params }: Props) {
  const { slug } = await params;
  // SCHD's return series is reference-only; its sourced product page is the
  // canonical destination. The retired landing must not return a second 200.
  if (slug === "schd") permanentRedirect("/fund/schd");
  const page = getFundSeoPage(slug);
  if (!page) notFound();
  if (slug === "orukan" || slug === "sp500") return <RightsSafeFundLanding slug={slug as RightsSafeSlug} />;

  const fund = FUNDS[page.fundId];
  const fundDetailSlug = getFundPageSlug(page.fundId);
  const returnDefinition = getReturnSeriesDefinition(page.fundId);
  const objectiveFeatures = [
    { title: "投資対象", description: fund.description },
    { title: "構成銘柄数", description: fund.shareCount },
    { title: "費用", description: fund.encyclopedia.managementFee },
    { title: "検証できる実績期間", description: returnDefinition.quality === "A" ? `${returnDefinition.startMonth}〜${returnDefinition.endMonth}` : "参考データ・月次原典未検証" },
  ];
  const result = simulate({
    fundId: page.fundId,
    startYear: page.simYear,
    startMonth: page.simMonth,
    monthlyAmount: page.simAmount,
  });
  const pathInsight = analyzeSimulationPath(result.dataPoints);
  const displayedFaqs = [
    {
      q: `${page.simYear}年${page.simMonth}月開始では、途中で元本割れしましたか？`,
      a: `月初積立後の月末値で見ると、元本を下回った月は${pathInsight.belowPrincipalMonths}か月、最大月末評価損率は${pathInsight.worstShortfallRate.toFixed(1)}%でした。日中の最大下落や、別の開始月・積立条件の結果を示すものではありません。`,
    },
    { q: "このページの積立結果は将来予測ですか？", a: "いいえ。商品設定後の収録済み月次データに同じ計算条件を適用した過去結果です。税金、売買手数料、実際の約定価格は個別計算していません。" },
    { q: "データ品質はどこで確認できますか？", a: returnDefinition.quality === "A" ? `A品質です。${returnDefinition.seriesName}を${returnDefinition.startMonth}から${returnDefinition.endMonth}まで収録しています。` : "G品質（参考データ・原典未検証）です。検証済み実績と同じ確度の数値比較には使用しません。" },
  ];

  const relatedPages = page.relatedSlugs
    .map((s) => FUND_SEO_PAGES.find((p) => p.slug === s))
    .filter((p): p is FundSeoPage => p !== undefined);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: displayedFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "積立タイムマシン", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: page.heroTitle, item: `${BASE_URL}/${page.slug}` },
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

      <div
        className="min-h-dvh bg-[#FAFAF7] text-[#263A53]"
        style={{ fontFamily: "var(--font-sans-jp), sans-serif" }}
      >
        <div className="relative mx-auto max-w-2xl px-4 pt-5">
          <Breadcrumbs items={[{ label: fund.shortName }]} />
        </div>

        <div className="relative max-w-2xl mx-auto px-4 pb-20">

          {/* ── Hero ─────────────────────────────────────────────── */}
          <section className="pt-10 pb-10 text-center">
            <div
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold mb-5"
              style={{
                borderColor: `${fund.color}55`,
                color: fund.color,
                background: `${fund.color}12`,
              }}
            >
              {fund.shortName} · {fund.encyclopedia.managementFee}
            </div>
            <h1
              className="text-3xl font-bold text-[#263A53] mb-2"
              style={{ fontFamily: "var(--font-serif-jp), serif", letterSpacing: "0.01em" }}
            >
              {fund.shortName}の過去積立を条件別に確認
            </h1>
            <p className="text-base text-slate-600 mb-4">{fund.encyclopedia.formalName}</p>
            <p className="text-sm text-slate-600 leading-relaxed max-w-lg mx-auto mb-8">
              {fund.description}。このページでは商品設定後の収録データだけを使い、開始年と積立額を変えて期間末評価額を確認できます。
            </p>
            <Link
              href={`/simulate/${page.fundId}/${page.simYear}`}
              className="inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white transition-all hover:opacity-90 active:scale-98"
              style={{
                background: `linear-gradient(135deg, ${fund.color} 0%, ${fund.color}cc 100%)`,
                boxShadow: `0 8px 24px ${fund.color}30`,
              }}
            >
              <TrendingUp className="h-4 w-4" />
              積立シミュレーションをしてみる
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section>

          <PageRoleGuide
            label="条件を変えて積立結果を確かめる入口"
            description="開始年と月額を変え、検証済み月次実績による元本・期間末評価額・利益を確認します。商品仕様や一次情報は銘柄詳細に分けています。"
            counterpartHref={fundDetailSlug ? `/fund/${fundDetailSlug}` : undefined}
            counterpartLabel={fundDetailSlug ? `${fund.shortName}の正式商品・費用・データ品質を見る` : undefined}
          />

          {page.planningPrompt && <aside className="mb-10 border-l-2 border-[#236B8E] bg-white px-4 py-4 text-sm leading-7 sm:px-6" aria-label="目標額から積立額を考える">
            <h2 className="font-bold text-[#263A53]">過去実績と分けて、必要額を考える</h2>
            <p className="mt-2 text-slate-700">{page.planningPrompt}</p>
            <Link href="/tools/goal-cost" className="mt-3 inline-flex min-h-11 items-center font-bold text-[#236B8E] underline underline-offset-4">目標額から毎月の必要額を計算 →</Link>
            <p className="text-xs text-slate-600">この計算機は実在商品の過去実績を読み込まず、入力した仮定だけを使います。</p>
          </aside>}

          <section className="mb-12 border-y border-[#D2DEE4] py-5" aria-labelledby="landing-source-title">
            <h2 id="landing-source-title" className="text-base font-bold text-[#263A53]">この試算の原典と収録範囲</h2>
            <dl className="mt-3 grid gap-2 text-sm leading-6 sm:grid-cols-2">
              <div><dt className="font-bold text-slate-700">収録期間</dt><dd className="text-slate-600">{returnDefinition.startMonth}〜{returnDefinition.endMonth}</dd></div>
              <div><dt className="font-bold text-slate-700">原典確認日</dt><dd className="text-slate-600">{returnDefinition.retrievedAt}</dd></div>
            </dl>
            <a
              href={returnDefinition.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center text-sm font-bold text-[#236B8E] underline underline-offset-4"
            >
              {returnDefinition.sourceName}を確認する
            </a>
            <p className="mt-2 text-xs leading-5 text-slate-500">商品設定前の期間や欠損値は別系列で補わず、表示条件に含めません。</p>
          </section>

          <section className="mb-12 border-y border-[#B9DCEB] py-5" aria-labelledby="evidence-reading-title">
            <h2 id="evidence-reading-title" className="text-lg font-bold text-[#263A53]">{fund.shortName}の数字をどう読むか</h2>
            <dl className="mt-4 space-y-4 text-sm leading-relaxed">
              <div>
                <dt className="font-bold text-[#236B8E]">このページで確かめること</dt>
                <dd className="mt-1 text-slate-700">{page.evidenceReading.focus}</dd>
              </div>
              <div>
                <dt className="font-bold text-rose-700">商品固有の注意点</dt>
                <dd className="mt-1 text-slate-700">{page.evidenceReading.risk}</dd>
              </div>
              <div>
                <dt className="font-bold text-slate-700">この結果では分からないこと</dt>
                <dd className="mt-1 text-slate-600">{page.evidenceReading.limitation}</dd>
              </div>
              {page.decisionCheck && <div>
                <dt className="font-bold text-[#236B8E]">{page.decisionCheck.heading}</dt>
                <dd className="mt-1 text-slate-700">{page.decisionCheck.body}</dd>
                <dd className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                  <a href={page.decisionCheck.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 text-[#236B8E]">{page.decisionCheck.sourceLabel}</a>
                  <Link href={page.decisionCheck.compareHref} className="underline underline-offset-4 text-[#236B8E]">{page.decisionCheck.compareLabel}</Link>
                </dd>
              </div>}
            </dl>
          </section>

          {/* ── Features ─────────────────────────────────────────── */}
          <section className="mb-12">
            <SectionHeading>{fund.shortName}の確認できる商品情報</SectionHeading>
            <div className="grid grid-cols-2 gap-3">
              {objectiveFeatures.map((f) => (
                <div
                  key={f.title}
                  className="rounded-xl border border-[#D9E3E8] p-4"
                  style={{ background: "#FFFFFF" }}
                >
                  <p className="font-bold text-[#263A53] text-sm mb-1">{f.title}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{f.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── For Whom ─────────────────────────────────────────── */}
          <section className="mb-12">
            <SectionHeading>商品選択時の確認ポイント</SectionHeading>
            <div
              className="rounded-2xl border border-[#D2DEE4] p-5 space-y-3"
              style={{ background: "#F8FBFC" }}
            >
              <p className="text-sm text-slate-700 leading-relaxed">投資対象、構成銘柄数、費用、商品設定日、NISA対象区分、資金を使う時期、許容できる値動きを確認してください。過去の一期間の結果だけでは、将来の成果や個人への適性は判断できません。</p>
            </div>
          </section>

          {/* ── Simulation Result ─────────────────────────────────── */}
          {returnDefinition.quality === "A" ? <section className="mb-12">
            <SectionHeading>{returnDefinition.quality === "A" ? "公式月次データによるシミュレーション" : "参考データによるシミュレーション"}</SectionHeading>
            <div className="mb-3"><ReturnQualityPill fundId={page.fundId} /></div>
            <p className="text-xs text-slate-600 mb-4">
              {page.simYear}年{page.simMonth}月から毎月{formatCurrency(page.simAmount)}を積み立てた場合（{result.dataPoints.at(-1)?.date.replace("/", "年")}月時点）
            </p>
            <div
              className="rounded-2xl border p-6 mb-4"
              style={{
                background: `linear-gradient(145deg, ${fund.color}14 0%, transparent 70%)`,
                borderColor: `${fund.color}40`,
              }}
            >
              {/* Fund name */}
              <p
                className="text-sm font-bold mb-3"
                style={{ color: fund.color, fontFamily: "var(--font-serif-jp), serif" }}
              >
                {fund.shortName}
              </p>

              {/* Profit hero */}
              <div className="flex items-baseline gap-2 mb-2">
                <p
                  className="text-5xl font-bold"
                  style={{
                    color: "#10b981",
                    fontFamily: "var(--font-geist-mono), monospace",
                    letterSpacing: "-0.02em",
                    filter: "drop-shadow(0 0 12px #10b98140)",
                  }}
                >
                  +{formatCurrency(result.profit)}
                </p>
                <p className="text-lg font-bold text-emerald-700">
                  （+{result.returnRate.toFixed(1)}%）
                </p>
              </div>

              {/* Sub numbers */}
              <div className="flex items-center gap-3 text-xs text-slate-600 mt-3">
                <span>元本 {formatCurrency(result.totalPrincipal)}</span>
                <span>→</span>
                <span className="text-slate-700 font-bold">{formatCurrency(result.finalValue)}</span>
              </div>

              {/* Trust line */}
              <div className="mt-4 pt-3 border-t border-[#D9E3E8] flex items-center gap-1.5 text-[10px] text-slate-500">
                <ShieldCheck className="h-3 w-3 flex-shrink-0" />
                <span>{returnDefinition.quality === "A" ? `${returnDefinition.seriesName}（${returnDefinition.startMonth}〜${returnDefinition.endMonth}）` : "参考データ・原典未検証。A品質の実績順位には使用していません"}</span>
              </div>
            </div>

            <div className="mb-4 border-y border-[#D9E3E8] py-3">
              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">元本を下回った月</dt>
                  <dd className="mt-1 font-bold text-[#263A53]">{pathInsight.belowPrincipalMonths}か月</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">最大月末評価損率</dt>
                  <dd className="mt-1 font-bold text-rose-700">{pathInsight.worstShortfallRate.toFixed(1)}%</dd>
                </div>
              </dl>
              <p className="mt-2 text-[11px] leading-relaxed text-slate-500">月初積立後の月末値で判定。期間末の利益だけでは分からない途中経過です。</p>
            </div>

            <Link
              href={`/simulate/${page.fundId}/${page.simYear}`}
              className="flex items-center justify-center gap-2 rounded-2xl border border-[#D2DEE4] bg-[#F4F7F8] py-3.5 text-sm font-bold text-slate-700 hover:bg-[#EAF3F7] transition-colors"
            >
              自分の条件でシミュレーションしてみる
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section> : <section className="mb-12 rounded-2xl border border-amber-400/20 bg-amber-400/[0.05] p-5 space-y-2">
            <ReturnQualityPill fundId={page.fundId} />
            <p className="text-sm font-bold text-amber-200">参考系列の評価額は表示しません</p>
            <p className="text-xs leading-relaxed text-slate-600">月次原典、通貨、配当、費用、為替の扱いが未検証のため、積立評価額・利益・推移を検証済み実績として表示しません。商品属性と一次情報を確認できます。</p>
          </section>}

          {/* ── Related Funds ─────────────────────────────────────── */}
          <section className="mb-12">
            <SectionHeading>{fund.shortName}と比較される銘柄</SectionHeading>
            <div className="space-y-2">
              {relatedPages.map((rp) => {
                const rf = FUNDS[rp.fundId];
                return (
                  <Link
                    key={rp.slug}
                    href={`/${rp.slug}`}
                    className="flex min-h-11 items-center gap-3 rounded-xl border border-[#D9E3E8] p-4 hover:bg-[#F4F7F8] transition-colors group"
                    style={{ background: "#FFFFFF" }}
                  >
                    <div
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ background: rf.color }}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold group-hover:opacity-90" style={{ color: rf.color }}>{rf.shortName}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-slate-600">{rp.heroSubtitle}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </Link>
                );
              })}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">商品ごとに開始可能月が異なるため、ここでは異なる条件のリターン率を横並びにしません。比較ページでは共通期間・同額にそろえて確認できます。</p>
          </section>

          {/* ── All Funds Footer Links ────────────────────────────── */}
          <section className="mb-12">
            <p className="text-[10px] font-bold tracking-widest uppercase text-slate-500 mb-3">
              その他の銘柄を見る
            </p>
            <div className="flex flex-wrap gap-2">
              {FUND_SEO_PAGES.filter((p) => p.slug !== page.slug && p.slug !== "schd").map((p) => {
                const f = FUNDS[p.fundId];
                return (
                  <Link
                    key={p.slug}
                    href={`/${p.slug}`}
                    className="flex items-center gap-1.5 rounded-full border border-[#D9E3E8] bg-white/3 px-3 py-1.5 text-xs font-bold hover:bg-white/6 transition-colors"
                    style={{ color: f.color, borderColor: `${f.color}30` }}
                  >
                    {f.shortName}
                  </Link>
                );
              })}
            </div>
          </section>

          {/* ── FAQ ──────────────────────────────────────────────── */}
          <section className="mb-12">
            <SectionHeading>よくある質問（FAQ）</SectionHeading>
            <div className="space-y-3">
              {displayedFaqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[#D9E3E8] p-5"
                  style={{ background: "#FFFFFF" }}
                >
                  <p className="font-bold text-[#263A53] text-sm mb-2 leading-snug">
                    Q. {faq.q}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ── Bottom CTA ───────────────────────────────────────── */}
          <section
            className="rounded-2xl border border-[#D2DEE4] p-8 text-center"
            style={{ background: "#F8FBFC" }}
          >
            <p
              className="text-lg font-bold text-[#263A53] mb-2"
              style={{ fontFamily: "var(--font-serif-jp), serif" }}
            >
              もし積み立てていたら、いくらになった？
            </p>
            <p className="text-sm text-slate-600 mb-6">
              開始年・積立額・銘柄を選んでシミュレーション
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white transition-all hover:opacity-90"
              style={{
                background: "#236B8E",
                boxShadow: "0 8px 24px #6366f130",
              }}
            >
              積立タイムマシンで試してみる
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="text-[10px] text-slate-500 mt-4">
              {returnDefinition.quality === "A" ? "※ 一次情報から検証した月次実績を使用しています。税金・売買コスト等は個別計算していません。" : "※ 参考データ・原典未検証の系列です。公式月次データとして扱わず、将来の運用成果を示すものではありません。"}
            </p>
          </section>
          <DisclaimerBar />
        </div>
      </div>

      <SiteFooter />
    </>
  );
}
