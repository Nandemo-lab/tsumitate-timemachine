import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SiteFooter from "@/components/layout/SiteFooter";
import { FUNDS } from "@/lib/funds";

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
  orukan: {
    name: "eMAXIS Slim 全世界株式（オール・カントリー）",
    heading: "オルカンの世界分散を家計の複数目標に当てはめる",
    scope: "先進国と新興国の株式に投資する国内投信です。世界各国の株式を持っても、教育費や住宅頭金を使う日に円の必要額が確保される保証はありません。",
    distinct: "数年以内に支払う費用と、長期間置ける資金を分けます。円の支払期限が近い部分を世界株の過去平均で賄えると決めず、現金を確保してから積立額を試します。",
    overlap: "S&P500やNASDAQ100の投信を追加する場合、オルカンの米国株と同じ企業を買い増す部分があります。二本に分けた金額をそのまま地域分散の増分にしません。",
    decision: ["教育費と住宅頭金の支払月・必要な円額を別々に記録", "同日付の国・地域構成と上位企業を運用会社で確認", "積立を止める月と現金へ移す月を家計表へ置く"],
    source: "https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tp%2Fdetail_open&KEY1=0331418A",
    sourceLabel: "三菱UFJアセットマネジメントのオルカン資料",
    scenario: "例：進学費用と老後資金を同じ口座に置く場合、進学前の取り崩し額だけを先に分け、老後の長期積立可能額を計算します。",
    related: { href: "/compare/orukan-vs-sp500", label: "全世界と米国大型株の重複を比べる" },
  },
  sp500: {
    name: "eMAXIS Slim 米国株式（S&P500）",
    heading: "S&P500投信を買う前に米国集中と円の出口を確認",
    scope: "米国の大型株を対象とする指数への連動を目指す国内投信です。米国株式市場全体や世界の全銘柄へ投資する商品と同じ範囲ではありません。",
    distinct: "毎月の積立設定は円でも、実質的な投資先は米国株です。支払いを円で行う年が決まっている家計では、売却後の受渡までに必要な現金を別に計画します。",
    overlap: "オルカン、VTI、NASDAQ100などを保有している場合、共通の米国大型企業があります。購入本数を増やしても同じ企業への円換算保有額が減るとは限りません。",
    decision: ["既存投信の米国企業への配分を合算", "生活防衛資金と近い支払予定を投資予算から除外", "信託報酬と実際の売却・受渡条件を分けて確認"],
    source: "https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tpsp%2Fdetail_open&KEY1=03311187",
    sourceLabel: "三菱UFJアセットマネジメントのS&P500商品資料",
    scenario: "例：住宅頭金を払う年が近づいたら、平均利回りが続く前提で不足額を消さず、必要な円現金と投資継続分を分けます。",
    related: { href: "/compare/sp500-vs-nasdaq100", label: "米国大型株の重複と集中を比べる" },
  },
  schd: {
    name: "Schwab U.S. Dividend Equity ETF（SCHD）",
    heading: "SCHDの分配を生活費に使う前に現金不足を検算",
    scope: "米国の配当株を対象とするETFです。当サイトが保有するSCHD月次系列は原典未検証であり、このページでは過去の円換算積立成績を表示しません。",
    distinct: "分配が入る月と生活費の引落月が違うと、年額の合計が足りても月末の現金が不足します。税引後の受取、外貨から円への換金、証券会社での受渡を分けて確認します。",
    overlap: "VYMやS&P500を併用する場合、同じ米国企業を保有し得ます。配当ETFを二本持つことと投資地域を広げることは別です。",
    decision: ["分配ゼロの月も固定費を支払える円現金を用意", "ETFと国内のSCHD連動投信を別の商品として確認", "分配金を生活費へ使う案と再投資する案を二重計上せず比べる"],
    source: "https://www.schwabassetmanagement.com/products/schd",
    sourceLabel: "Schwab Asset ManagementのSCHD商品資料",
    scenario: "例：四半期ごとの分配を毎月の家賃へ充てる案は、入金のない月を生活防衛資金で埋める計画が先に必要です。",
    related: { href: "/compare/schd-vs-vym", label: "二つの米国配当ETFの指数と現金化を比べる" },
  },
  nasdaq100: {
    name: "iFreeNEXT NASDAQ100インデックス",
    heading: "NASDAQ100投信の集中度と支払期限を別々に確認",
    scope: "Nasdaq上場の大型非金融企業を対象とする指数への連動を目指す国内投信です。企業数が多いことと、業種や上位企業へ偏らないことは同じではありません。",
    distinct: "大学進学や住宅頭金に使う年が決まっていれば、過去の上昇率をその年まで一定と置かず、先に必要な円現金を分けます。積立額が増えても価格下落時に支払いを延期できるとは限りません。",
    overlap: "S&P500やオルカンとの併用では同じ大型企業を複数の商品で持ち得ます。最新の組入上位企業を同じ基準日で照合し、投資額に占める合計を確認します。",
    decision: ["指数の対象条件と上位企業の入替を公式資料で確認", "使う時期が近い円資金と積立可能額を分離", "S&P500など既存投信内の共通企業への配分を合算"],
    source: "https://www.daiwa-am.co.jp/funds/detail/3373/detail_top.html",
    sourceLabel: "大和アセットマネジメントのNASDAQ100商品資料",
    scenario: "例：進学までの年数が短くなるほど、その費用の一部は仮定年率で埋める計算だけでなく、値下がり時にも使える円現金として扱います。",
    related: { href: "/compare/sp500-vs-nasdaq100", label: "米国大型株との重複を比較する" },
  },
  vti: {
    name: "Vanguard Morningstar Total Stock Market ETF（VTI）",
    heading: "VTIの米国市場全体とETFの円支払条件を読む",
    scope: `Vanguard VTIはMorningstar US Total Market Indexへの連動を目指し、米国の大型株から小型株まで${FUNDS.vti.shareCount}を対象とするETFです。世界各国へ分散する商品ではありません。`,
    distinct: "毎月の円予算を米国上場ETFの購入へ充てるときは、口数単位の未投資現金、外貨の交換、取引費用を別に記録します。投信と同じ金額を毎月必ず全額投資したと仮定しません。",
    overlap: "国内のS&P500連動投信を追加しても、VTIに含まれる米国大型企業への投資額が増える部分があります。小型株を含む範囲と、同じ企業への配分を分けて判断します。",
    decision: ["Vanguardの指数名称・費用と分配条件の最新版を確認", "注文単位と円換金の受渡日を口座で確認", "比較先の国内投信との重複と売買費用を分けて記録"],
    source: "https://advisors.vanguard.com/investments/products/vti/vanguard-total-stock-market-etf",
    sourceLabel: "Vanguard AdvisorsのVTI商品資料",
    scenario: "例：月額予算より一口価格が高い月は未投資の円または外貨を翌月へ繰り越し、下の一定年率計算とは購入経路が異なると明示します。",
    related: { href: "/compare/vti-vs-sp500", label: "米国全体ETFと大型株投信の違いを見る" },
  },
} as const;

export type RightsSafeProductSlug = keyof typeof profiles;
export const rightsSafeProductInfo = profiles;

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
        {"scenario" in profile && <p className="rounded-lg border-l-4 border-[#236B8E] bg-[#F1F7F8] p-4">{profile.scenario}</p>}
        <p><Link className="font-bold text-[#236B8E] underline underline-offset-4" href="/tools/goal-cost">目標額・期間・利回りを自分で入力して試算</Link>できます。この仮定計算には商品固有の過去収益率を自動転用しません。</p>
        {"related" in profile && <p><Link className="font-bold text-[#236B8E] underline underline-offset-4" href={profile.related.href}>{profile.related.label}</Link>で、投資範囲の重複も確認できます。</p>}
      </section>
      <section className="mt-8 rounded-xl border border-[#D2DEE4] bg-white p-5 text-sm leading-7" aria-labelledby="source-check">
        <h2 id="source-check" className="text-lg font-bold">公式資料と比較を確認</h2>
        <p className="mt-2"><a href={profile.source} target="_blank" rel="noopener noreferrer" className="font-bold text-[#236B8E] underline underline-offset-4">{profile.sourceLabel}</a>で投資対象、費用、構成、分配条件の最新版を確認してください。ページ更新日：2026-12-08。</p>
      </section>
    </main><SiteFooter />
  </div>;
}
