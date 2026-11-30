import type { Metadata } from "next";
import Link from "next/link";
import { formatExpenseRatio, FUNDS } from "@/lib/funds";
import type { FundId } from "@/types";

export const metadata: Metadata = {
  title: "全世界株・米国株・日本株・ゴールドの商品比較で確認する項目",
  description: "投資対象、指数、通貨、運用費用、実績期間を別々に確認。全世界株、S&P500、NASDAQ100、FANG+、米国株、日本株、ゴールドの比較の前提を整理します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/product-check" },
};

type Choice = { label: string; benchmark: string; universe: string; official: string; sampleFund?: FundId; currency: string; question: string };
const choices: Choice[] = [
  { label: "全世界株式", benchmark: "MSCI ACWI", universe: "先進国・新興国の大型・中型株", official: "https://www.msci.com/indexes/index/892400/msci-acwi-index", sampleFund: "orcan", currency: "指数は米ドル基準。国内投信の購入・評価は円建て", question: "米国などの国別比率と為替ヘッジの有無" },
  { label: "S&P500", benchmark: "S&P 500", universe: "米国の大型株", official: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/", sampleFund: "sp500", currency: "指数は米ドル基準。国内投信の購入・評価は円建て", question: "全世界株式と組み合わせた場合の米国株の重複" },
  { label: "NASDAQ100", benchmark: "Nasdaq-100", universe: "NASDAQ上場の大型非金融企業", official: "https://indexes.nasdaq.com/Index/Overview/NDX", sampleFund: "nasdaq100", currency: "指数は米ドル基準。国内投信の購入・評価は円建て", question: "S&P500との構成銘柄の重複と業種集中" },
  { label: "FANG+", benchmark: "NYSE FANG+", universe: "技術・技術関連企業を中心とする等ウェイトの10銘柄", official: "https://www.ice.com/publicdocs/data/NYSE_FANGplus_Index_Methodology.pdf", sampleFund: "fangplus", currency: "指数は米ドル基準。国内投信の購入・評価は円建て", question: "10銘柄への集中と指数の入替基準" },
  { label: "米国株式市場全体", benchmark: "Morningstar US Total Market（旧CRSP）", universe: "米国の大型・中小型株を含む市場", official: "https://indexes.morningstar.com/insights/News/blt572a569013072dee/new-name-same-trusted-benchmarks-introducing-the-morningstar-market-indexes", sampleFund: "vti", currency: "参考ETFは米ドル取引。円換算時に為替の影響", question: "ETFの取引通貨、売買費用と分配金" },
  { label: "日本株式", benchmark: "TOPIX（比較する指数の例）", universe: "日本の株式市場を幅広く対象", official: "https://www.jpx.co.jp/markets/indices/topix/", currency: "指数・国内商品の評価は円建て", question: "選ぶ商品の対象指数と運用費用を個別資料で確認" },
  { label: "ゴールド", benchmark: "LBMA Gold Price（参考指標）", universe: "金の現物価格を示す指標。株式指数とは資産が異なる", official: "https://www.lbma.org.uk/prices-and-data/about-lbma-dauly-auction-prices", currency: "基準価格は米ドル／トロイオンス。円建て商品は為替や商品設計を確認", question: "現物・ETF・投信のどの商品を比較するか、保管・運用費用" },
];
const riskByTarget: Record<string, string> = {
  "全世界株式": "株式全般の下落・米国比率・為替。国の分散は元本保証ではない",
  "S&P500": "米国大型株と米ドルの影響。全世界株式との重複",
  "NASDAQ100": "非金融大型企業への集中・業種の偏り・為替",
  "FANG+": "少数銘柄への集中・均等ウェイトでの入替・為替",
  "米国株式市場全体": "中小型株を含む米国市場全体の下落・為替・ETF取引費用",
  "日本株式": "国内株式市場への集中。選ぶ投資信託・ETFの費用は別途確認",
  "ゴールド": "金価格と為替の変動。金自体は企業利益・配当を生まない",
};

export default function ProductCheckPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
    <Link href="/tools/plan" className="inline-flex min-h-11 items-center underline underline-offset-4">資産計画へ</Link>
    <header><h1 className="text-2xl font-semibold leading-snug text-[#263A53]">商品を比べる前に、比較対象をそろえる</h1><p className="mt-3">指数は投資対象のルール、投信・ETFは購入する商品です。同じ資産名でも商品ごとに費用、通貨、分配、追跡対象が違います。以下の費用はサイトで既に扱う商品の参照値であり、カテゴリー全体の費用ではありません。</p></header>
    <section className="space-y-3"><h2 className="text-lg font-medium">対象と商品を別の列で確認</h2>
      <div className="overflow-x-auto"><table className="w-full min-w-[800px] text-left text-xs"><caption className="pb-2 text-left">指数・参考商品と比較時の確認欄。過去のリターンは掲載しません</caption><thead><tr className="border-b border-slate-400"><th scope="col">対象</th><th scope="col">指数・参考指標</th><th scope="col">範囲</th><th scope="col">参考商品の年率費用</th><th scope="col">通貨・為替</th><th scope="col">主なリスク</th></tr></thead><tbody>{choices.map(choice => <tr key={choice.label} className="border-b border-slate-200 align-top"><th scope="row" className="py-3">{choice.label}</th><td><a href={choice.official} className="underline underline-offset-4">{choice.benchmark}（公式）</a></td><td>{choice.universe}</td><td>{choice.sampleFund ? <><Link className="underline underline-offset-4" href={`/fund/${choice.sampleFund === "orcan" ? "orukan" : choice.sampleFund}`}>{FUNDS[choice.sampleFund].shortName}</Link>：{formatExpenseRatio(choice.sampleFund)}</> : "対象商品を未選定。費用比較は保留"}</td><td>{choice.currency}</td><td>{riskByTarget[choice.label]}</td></tr>)}</tbody></table></div>
      <p>データ期間：過去の価格・指数値を用いていないため該当しません。費用は既存の商品データを参照した表示値で、改定され得ます。表示値の確認元と更新状況は各商品ページで確認し、購入前には運用会社の最新の交付目論見書を確認してください。日本株式とゴールドは比較商品を特定していないため、費用・運用成績を補いません。</p>
    </section>
    <section className="space-y-3"><h2 className="text-lg font-medium">候補ごとの確認事項</h2><ul className="space-y-3">{choices.map(choice => <li key={choice.label} className="border-l-2 border-slate-300 pl-3"><strong>{choice.label}：</strong>{choice.question}</li>)}</ul></section>
    <section className="space-y-3"><h2 className="text-lg font-medium">組み合わせたときに変わるもの</h2><p>全世界株式には米国株式と日本株式が含まれます。S&P500やTOPIX連動商品を追加すると、同じ国や企業を重ねて比率を変える選択になります。NASDAQ100とFANG+も米国の大型成長企業に重なる部分があります。各指数の構成は入れ替わるため、保有商品ごとの最新組入資料で確認してください。</p><p>ゴールドは株式とは資産の性質が違い、配当や企業利益を受け取りません。異なる資産を組み合わせても損失がなくなるわけではありません。<Link href="/guide/global-us-japan-overlap" className="underline underline-offset-4">地域の重複</Link>、<Link href="/guide/nasdaq-fang-concentration" className="underline underline-offset-4">集中リスク</Link>、<Link href="/guide/gold-stock-role-comparison" className="underline underline-offset-4">金と株式の違い</Link>も確認できます。</p></section>
    <section className="space-y-3"><h2 className="text-lg font-medium">実績と将来の仮定を分ける</h2><p>このページには指数値や商品価格の期間データを転載していません。実績比較をするなら同じ起点・終点、円換算・配当再投資・費用・税の扱いを揃えます。<Link href="/tools/compare-plans" className="underline underline-offset-4">積立計画比較</Link>は商品実績を読み込まず、入力した一定年率を仮定して家計の拠出計画を比べます。</p><p><a href="https://www.fsa.go.jp/policy/nisa2/invest/" className="underline underline-offset-4">金融庁の資産形成の説明</a>は、運用商品には元本割れの可能性があると示しています。掲載候補は推奨順位ではなく、商品選択や将来成果を保証しません。</p></section>
  </article></main>;
}
