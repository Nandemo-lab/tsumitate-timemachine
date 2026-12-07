import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import RightsSafeAssumptionClient from "./RightsSafeAssumptionClient";

export type RightsSafeSlug = "orukan" | "sp500" | "nasdaq100" | "vti" | "vt";

const pages = {
  orukan: {
    label: "オルカン", fullName: "eMAXIS Slim 全世界株式（オール・カントリー）",
    coverage: "日本を含む先進国・新興国の株式を対象とします。国・地域を同じ比率に配分する商品ではありません。",
    decision: "教育費など使う時期が決まった資金では、全世界への分散と、必要月の価格下落への備えを別々に考えます。",
    overlap: "米国株を別に持つ場合、全世界株式にも米国株が含まれるため、二つを別地域として足し算しません。",
    sourceUrl: "https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tp%2Fdetail_open&KEY1=0331418A",
    sourceLabel: "公式の商品・投資対象情報",
  },
  sp500: {
    label: "S&P500", fullName: "eMAXIS Slim 米国株式（S&P500）",
    coverage: "米国の大型株で構成する指数への連動を目指します。米国市場の全銘柄や全世界株式を一括で買う商品ではありません。",
    decision: "使う時期が近い支出を米国株の過去上昇率で賄えると決めず、必要額を家計の予算から分けて確認します。",
    overlap: "オルカンと合わせて持つ場合、オルカン側の米国株式と投資対象が重なります。地域分散を増やす目的と区別します。",
    sourceUrl: "https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tpsp%2Fdetail_open&KEY1=03311187",
    sourceLabel: "公式の商品・投資対象情報",
  },
  nasdaq100: {
    label: "NASDAQ100", fullName: "iFreeNEXT NASDAQ100インデックス",
    coverage: "Nasdaq上場の大型非金融企業を対象にした指数への連動を目指す国内投資信託です。米国市場全体や全世界の株式を等しく保有する商品ではありません。",
    decision: "教育費や住宅資金の支払月が決まっているなら、株式の集中度と支払期限に間に合う現金を分けて考えます。",
    overlap: "S&P500連動商品と合わせる場合、米国大型企業への投資が重なります。銘柄数を足して独立した分散先の数とみなさず、両商品で共通する保有額を確認します。",
    sourceUrl: "https://www.daiwa-am.co.jp/funds/detail/3373/detail_top.html",
    sourceLabel: "大和アセットマネジメントの商品資料",
  },
  vti: {
    label: "VTI", fullName: "Vanguard Morningstar Total Stock Market ETF",
    coverage: "米国の大型株から小型株までを対象とする指数への連動を目指すETFです。全世界株式への投資とは対象地域が異なります。",
    decision: "円で支払う予定がある場合は、ETFの市場価格と円換算時の為替、売却後に使える時期を別々に確認します。",
    overlap: "S&P500連動商品と併用すると大型株部分が重なります。小型株を含む範囲と、同じ大型株に再投資する額を分けて判断します。",
    sourceUrl: "https://advisors.vanguard.com/investments/products/vti/vanguard-total-stock-market-etf",
    sourceLabel: "Vanguardの商品資料",
  },
  vt: {
    label: "VT", fullName: "Vanguard Total World Stock ETF",
    coverage: "世界の大型株から小型株までを対象とする指数への連動を目指す米国上場ETFです。国内投資信託のオルカンと同じ商品ではありません。",
    decision: "教育費など円で支払う資金は、価格だけでなく外貨売却から円で使えるまでの手続きと期限を確認します。",
    overlap: "オルカンと併用しても投資対象の地域が大きく重なります。二つの全世界商品を足して国・地域の分散が倍になるわけではありません。",
    sourceUrl: "https://advisors.vanguard.com/investments/products/vt/vanguard-total-world-stock-etf",
    sourceLabel: "Vanguardの商品資料",
  },
} as const;

export default function RightsSafeFundLanding({ slug }: { slug: RightsSafeSlug }) {
  const page = pages[slug];
  return <div className="min-h-dvh bg-[#FAFAF7] text-[#263A53]">
    <main className="mx-auto max-w-2xl px-4 pb-16 pt-5">
      <Breadcrumbs items={[{ label: page.label }]} />
      <header className="border-b border-slate-300 py-8">
        <p className="text-sm text-slate-600">{page.fullName}</p>
        <h1 className="mt-2 text-2xl font-bold leading-snug sm:text-3xl">{page.label}の投資対象と、家計から考える積立額</h1>
        <p className="mt-4 text-sm leading-7 text-slate-700">{page.coverage}</p>
        <p className="mt-3 text-sm leading-7 text-slate-700">{page.decision}</p>
      </header>
      <section className="my-7 border-l-4 border-amber-600 bg-amber-50 p-4" aria-labelledby="data-boundary">
        <h2 id="data-boundary" className="font-bold">過去実績と仮定計算の区別</h2>
        <p className="mt-2 text-sm leading-7">このページは外部提供元の過去月次系列を転載・加工した評価額を掲載しません。従来の「過去に積み立てていたら」の結果は利用できなくなります。下の計算は利用者が入力する条件だけを使い、{page.label}固有の収益を推定しません。</p>
      </section>
      <RightsSafeAssumptionClient />
      <section className="mt-8 space-y-3 text-sm leading-7" aria-labelledby="fund-steps">
        <h2 id="fund-steps" className="text-lg font-bold">商品の情報と家計条件を分けて確認</h2>
        <p>{page.overlap}</p>
        <p>商品の投資対象、費用、制度上の取扱いは運用会社の資料で確認できます。必要な時期と目標額を先に決める場合は、<Link href="/tools/goal-cost" className="font-bold text-[#236B8E] underline underline-offset-4">目標額から月額を逆算する計算機</Link>も利用できます。</p>
        <p><a href={page.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-[#236B8E] underline underline-offset-4">{page.sourceLabel}</a>（確認日: 2026-12-07）。資料の記載内容や費用は更新されるため、購入前に最新版の目論見書を確認してください。</p>
      </section>
      <section className="mt-8 rounded-xl border border-[#D2DEE4] bg-white p-5 text-sm leading-7" aria-labelledby="decision-limit">
        <h2 id="decision-limit" className="font-bold">この結果だけでは決められないこと</h2>
        <p className="mt-2">仮定年率を変えると残高も変わりますが、実際の価格変動や為替の順序は計算しません。近く使う資金を投資に充てるか、生活防衛資金をいくら保つかは、この画面の結果とは別に確認してください。</p>
      </section>
    </main>
    <SiteFooter />
  </div>;
}
