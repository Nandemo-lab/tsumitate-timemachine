import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SiteFooter from "@/components/layout/SiteFooter";

export type RightsSafeProductSlug = "vym" | "fangplus";

const profiles = {
  vym: {
    name: "Vanguard High Dividend Yield ETF（VYM）",
    heading: "VYMの分配金を家計に組み込む前に確認すること",
    scope: "米国の高配当株式を対象とする指数に連動するETFです。分配金の多さは、将来の受取額や元本の維持を保証しません。",
    distinct: "米国上場ETFは外貨での購入・売却と分配の受取時期が家計の円支出と一致するとは限りません。商品の分配日と支出期限を別々に記録します。",
    overlap: "S&P500やVTIも持つ場合、米国株式が重なります。二つの商品の投資額を足すだけでは地域の分散を増やしたことになりません。",
    decision: ["必要月の生活費を先に円の現金で確保", "分配の受取日と使う日を比較", "外貨から円への換金費用と課税条件を口座で確認"],
    source: "https://advisors.vanguard.com/investments/products/vym/vanguard-high-dividend-yield-etf",
    sourceLabel: "VanguardのVYM商品資料",
  },
  fangplus: {
    name: "iFreeNEXT FANG+インデックス",
    heading: "FANG+の集中度と家計の支払期限を分ける",
    scope: "NYSE FANG+指数への連動を目指す国内投資信託です。対象が少数の成長企業に集中するため、広い米国株式への分散と同じ扱いはできません。",
    distinct: "住宅頭金や教育費を使う月が決まっている場合、仮定年率の平均だけで支払い可能額を決めません。支出の直前に価格が下がる場合を別に置きます。",
    overlap: "NASDAQ100やS&P500連動商品と構成企業が重なり得ます。銘柄を入れ替えるルールと、同じ企業を重複保有する額を確認します。",
    decision: ["近い支出のための現金と投資額を分離", "運用会社の最新の構成銘柄・費用を確認", "同じ企業への投資額と下落時の家計余力を確認"],
    source: "https://www.daiwa-am.co.jp/funds/detail/3346/detail_top.html",
    sourceLabel: "大和アセットマネジメントの商品資料",
  },
} as const;

export default function RightsSafeProductProfile({ slug }: { slug: RightsSafeProductSlug }) {
  const profile = profiles[slug];
  return <div className="min-h-dvh bg-[#FAFAF7] text-[#263A53]">
    <main className="mx-auto max-w-2xl px-4 pb-16 pt-5">
      <Breadcrumbs items={[{ label: "銘柄解説", href: "/fund" }, { label: slug.toUpperCase() }]} />
      <header className="border-b border-slate-300 py-8">
        <p className="text-sm text-slate-600">{profile.name}</p>
        <h1 className="mt-2 text-2xl font-bold leading-snug sm:text-3xl">{profile.heading}</h1>
        <p className="mt-4 text-sm leading-7">{profile.scope}</p>
      </header>
      <section className="my-7 rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm leading-7" aria-labelledby="history-boundary">
        <h2 id="history-boundary" className="text-lg font-bold">商品情報と過去実績の境界</h2>
        <p className="mt-2">このページでは外部提供元の月次価格・リターンを転載した積立結果を示しません。従来の過去実績結果は利用できなくなります。将来の値動きや分配金を推定するものでもありません。</p>
      </section>
      <section className="space-y-4 text-sm leading-7" aria-labelledby="fund-decision">
        <h2 id="fund-decision" className="text-lg font-bold">購入前に家計へ当てはめる</h2>
        <p>{profile.distinct}</p>
        <p>{profile.overlap}</p>
        <ol className="list-decimal space-y-2 pl-6">{profile.decision.map(item => <li key={item}>{item}</li>)}</ol>
        <p><Link className="font-bold text-[#236B8E] underline underline-offset-4" href="/tools/goal-cost">目標額・期間・利回りを自分で入力して試算</Link>できます。この仮定計算には商品固有の過去収益率を自動転用しません。</p>
      </section>
      <section className="mt-8 rounded-xl border border-[#D2DEE4] bg-white p-5 text-sm leading-7" aria-labelledby="source-check">
        <h2 id="source-check" className="text-lg font-bold">公式資料と比較を確認</h2>
        <p className="mt-2"><a href={profile.source} target="_blank" rel="noopener noreferrer" className="font-bold text-[#236B8E] underline underline-offset-4">{profile.sourceLabel}</a>で投資対象、費用、構成、分配条件の最新版を確認してください。掲載内容の確認日：2026-12-08。</p>
      </section>
    </main><SiteFooter />
  </div>;
}
