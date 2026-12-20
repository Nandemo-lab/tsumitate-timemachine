import { notFound } from "next/navigation";
import Link from "@/components/layout/HeldScopeLink";
import { inHeldRouteScope } from "@/lib/held-route-scope";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { getMonthlyPage, MONTHLY_PAGES } from "@/lib/monthly-pages";
import { FUNDS } from "@/lib/funds";
import SiteFooter from "@/components/layout/SiteFooter";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import MonthlyBudgetClient from "./MonthlyBudgetClient";

const BASE_URL = "https://tsumitate-timemachine.com";
const officialProduct: Record<string, { label: string; href: string }> = {
  orukan: { label: "三菱UFJアセットマネジメント：オルカン商品資料", href: "https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tp%2Fdetail_open&KEY1=0331418A" },
  sp500: { label: "三菱UFJアセットマネジメント：S&P500商品資料", href: "https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tpsp%2Fdetail_open&KEY1=03311187" },
  nasdaq100: { label: "大和アセットマネジメント：NASDAQ100商品資料", href: "https://www.daiwa-am.co.jp/funds/detail/3373/detail_top.html" },
};

interface Props { params: Promise<{ slug: string; amount: string }> }
export function generateStaticParams() {
  return MONTHLY_PAGES.map(p => ({ slug: p.fundSlug, amount: String(p.amount) }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, amount } = await params;
  const page = getMonthlyPage(slug, amount);
  if (!page) return {};
  return {
    title: page.metaTitle, description: page.metaDescription,
    robots: { index: false, follow: true },
    alternates: { canonical: null },
    openGraph: { title: page.metaTitle, description: page.metaDescription,
      url: `${BASE_URL}/${slug}/monthly/${amount}`, type: "article", siteName: "積立タイムマシン", locale: "ja_JP" },
    twitter: { card: "summary", title: page.metaTitle, description: page.metaDescription },
  };
}
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const label = (n: number) => `月${n / 10000}万円`;

export default async function MonthlyAmountPage({ params }: Props) {
  const { slug, amount } = await params;
  const page = getMonthlyPage(slug, amount);
  if (!page) notFound();
  const nickname = FUNDS[page.fundId].encyclopedia.nickname;
  const source = officialProduct[slug];
  const faq = { "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: page.faqs.map(f => ({ "@type": "Question", name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  const breadcrumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: nickname, item: `${BASE_URL}/${slug}` },
      { "@type": "ListItem", position: 3, name: `${label(page.amount)}の家計判断`, item: `${BASE_URL}/${slug}/monthly/${page.amount}` },
    ] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
    <main className="min-h-dvh bg-[#FAFAF7] text-[#263A53]">
      <div className="mx-auto max-w-2xl space-y-8 px-4 pb-16 pt-8">
        <nav aria-label="パンくず" className="flex flex-wrap items-center gap-1 text-xs text-slate-600">
          <Link href="/">ホーム</Link><ChevronRight className="h-3 w-3" />
          <Link href={`/${slug}`}>{nickname}</Link><ChevronRight className="h-3 w-3" /><span>{label(page.amount)}の家計判断</span>
        </nav>
        <header className="space-y-3">
          <h1 className="text-2xl font-black leading-tight">{label(page.amount)}を{nickname}に積み立てる前に</h1>
          <p className="text-sm leading-7 text-slate-700">生活予備費と予定支出を先に確保すると、この月額を続けられるか。本人の家計条件を入力して比較します。商品実績や将来の利回りは、この判定へ使用しません。</p>
          <p className="text-xs text-slate-600">内容確認：2026年12月8日。制度と商品条件は利用時点の公式資料を確認してください。</p>
        </header>
        <MonthlyBudgetClient amount={page.amount} />
        <section className="rounded-xl border border-slate-300 bg-white p-5 space-y-3">
          <h2 className="text-lg font-bold">積立元本だけを期間別に比較</h2>
          <p className="text-sm leading-7">運用結果ではありません。毎月同額を拠出し続けた場合の入金合計だけを表示します。</p>
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[5, 10, 20].map(years => <div key={years} className="rounded-lg bg-slate-50 p-3">
              <dt className="text-xs">{years}年間の拠出元本</dt><dd className="font-bold">{yen(page.amount * 12 * years)}</dd>
            </div>)}
          </dl>
          <p className="text-xs leading-6 text-slate-600">元本は利益や評価額ではありません。値下がり、為替、費用、税金により実際の受取額は異なります。</p>
        </section>
        <section className="rounded-xl border border-slate-300 bg-white p-5 space-y-3">
          <h2 className="text-lg font-bold">この商品の確認順序</h2>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-7">
            <li>近い将来に必要な現金と生活予備費を入力し、月額に回せる余剰を確かめる。</li>
            <li>公式商品資料で投資対象、信託報酬、為替と元本割れのリスクを確認する。</li>
            <li>利用する証券会社で取扱商品、積立設定日、手数料、NISA対象枠を確認する。</li>
          </ol>
          <p className="text-sm">公式出典：<a className="underline underline-offset-4" href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a>、
            <a className="underline underline-offset-4" href="https://www.fsa.go.jp/policy/nisa2/know/index.html" target="_blank" rel="noopener noreferrer">金融庁「NISAを知る」</a>。</p>
        </section>
        <section className="space-y-3">
          <h2 className="text-lg font-bold">他の月額と比べる</h2>
          <div className="grid gap-2 sm:grid-cols-3">{page.otherAmounts.filter(other => inHeldRouteScope(`/${slug}/monthly/${other}`)).map(other => <Link key={other} href={`/${slug}/monthly/${other}`} className="flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium">{label(other)}の家計判断 →</Link>)}</div>
          <p className="text-sm leading-7">同じ家計条件でも月額を変えると、残る現金と拠出元本が変わります。各ページの初期値は説明用です。</p>
        </section>
        <section className="space-y-3">
          <h2 className="text-lg font-bold">よくある質問</h2>
          {page.faqs.map(f => <div key={f.q} className="rounded-xl border border-slate-300 bg-white p-4 text-sm leading-7"><h3 className="font-bold">{f.q}</h3><p>{f.a}</p></div>)}
        </section>
        <p className="text-sm leading-7"><Link className="underline underline-offset-4" href="/tools/plan">教育費・住宅費・老後の支出を同じ家計計画で確認する →</Link></p>
        <p className="text-xs text-slate-600">旧月次リターン系列の転載・加工による過去評価額は権利確認まで公開保留です。このページは家計の本人入力と拠出元本のみを扱います。</p>
        <DisclaimerBar />
      </div>
      <SiteFooter />
    </main>
  </>;
}
