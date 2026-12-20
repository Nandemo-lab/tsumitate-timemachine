import Link from "@/components/layout/HeldScopeLink";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SiteFooter from "@/components/layout/SiteFooter";
import RankingCashCalculator from "./RankingCashCalculator";

const link = "font-semibold text-[#236B8E] underline underline-offset-4";

export default function RankingHeldDecision({ highReturn = false }: { highReturn?: boolean }) {
  return <div className="min-h-dvh bg-[#FAFAF7] text-[#263A53]"><main className="mx-auto max-w-2xl space-y-7 px-4 pb-16 pt-5 text-sm leading-7">
    <Breadcrumbs items={highReturn ? [{ label: "商品比較", href: "/compare" }, { label: "高リターン順位の公開保留" }] : [{ label: "商品比較", href: "/compare" }, { label: "実績順位の公開保留" }]} />
    <header className="border-b border-slate-300 pb-7"><h1 className="text-2xl font-bold leading-snug sm:text-3xl">{highReturn ? "高リターンの順位を使う前に、家計の支払期限を確認" : "投資商品を順位だけで選ばないための資金計画"}</h1>
      <p className="mt-4">{highReturn ? "過去の一期間に成績が高い商品と、支払日まで安心して保有できる商品は同じとは限りません。本人の現金と支出期限を先に入力し、その後で商品の投資範囲と費用を公式資料で照合します。" : "複数の商品を同じ過去実績の数字で並べる前に、利用できる家計の資金と必要な現金を整理します。商品ごとの対象範囲、費用、売却・受渡条件を分けて確認できます。"}</p>
    </header>
    <section className="rounded-xl border border-amber-300 bg-amber-50 p-5" aria-labelledby="ranking-hold"><h2 id="ranking-hold" className="text-lg font-bold">過去実績順位の公開を保留</h2><p className="mt-2">従来の外部提供元の月次系列から作った積立評価額と順位は表示しません。系列の利用範囲と派生結果の権利確認が済むまで、この旧経路を検索対象から外しています。代わりに商品へ想定利回りを自動入力したり、将来の高収益を保証したりしません。</p></section>
    <RankingCashCalculator />
    <section className="space-y-3" aria-labelledby="ranking-scope"><h2 id="ranking-scope" className="text-lg font-bold">候補の違いを公式資料で確認</h2>
      <p><Link href="/fund/orukan" className={link}>オルカン</Link>は世界株式、<Link href="/fund/sp500" className={link}>S&P500連動投信</Link>は米国大型株式、<Link href="/fund/nasdaq100" className={link}>NASDAQ100連動投信</Link>は米国の大型非金融企業を対象とします。三本に分けても共通企業への投資額が増える場合があり、本数を分散度の代わりにはできません。</p>
      <p>対象と費用は<a className={link} href="https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tp%2Fdetail_open&KEY1=0331418A" target="_blank" rel="noopener noreferrer">三菱UFJアセットマネジメントのオルカン資料</a>、<a className={link} href="https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tpsp%2Fdetail_open&KEY1=03311187" target="_blank" rel="noopener noreferrer">S&P500商品資料</a>、<a className={link} href="https://www.daiwa-am.co.jp/funds/detail/3373/detail_top.html" target="_blank" rel="noopener noreferrer">NASDAQ100商品資料</a>の各最新版を確認してください。投資信託の費用と口座での受渡日は別の確認事項です。</p>
      <p>高い過去実績を理由に生活費を投資へ移す前に、<Link href="/tools/product-check" className={link}>投資対象と通貨</Link>、<Link href="/tools/compare-plans" className={link}>本人条件による3計画の比較</Link>も確かめてください。</p>
    </section>
    <p className="text-xs text-slate-600">ページ更新日：2026-12-08。本人入力に商品固有の過去系列を使用しません。旧経路の検索意図と代替内容の整合は公開前に再評価します。</p>
  </main><SiteFooter /></div>;
}
