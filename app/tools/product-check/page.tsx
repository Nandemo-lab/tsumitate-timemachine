import type { Metadata } from "next";
import Link from "next/link";
import { formatExpenseRatio, FUNDS } from "@/lib/funds";
import { getReturnSeriesDefinition } from "@/lib/return-series";
import { PRODUCT_CHOICES } from "@/lib/product-selection";

export const metadata: Metadata = {
  title: "全世界株・米国株・日本株・ゴールドの商品比較で確認する項目",
  description: "投資対象、指数、通貨、運用費用、実績期間を別々に確認。全世界株、S&P500、NASDAQ100、FANG+、米国株、日本株、ゴールドの比較の前提を整理します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/product-check" },
};

export default function ProductCheckPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
    <Link href="/tools/plan" className="inline-flex min-h-11 items-center underline underline-offset-4">資産計画へ</Link>
    <header><h1 className="text-2xl font-semibold leading-snug text-[#263A53]">商品を比べる前に、比較対象をそろえる</h1><p className="mt-3">指数は投資対象のルール、投信・ETFは購入する商品です。同じ資産名でも商品ごとに費用、通貨、分配、追跡対象が違います。指数の公式資料と参考商品の運用会社の資料を別々に開いて確認できます。</p></header>
    <section className="space-y-3"><h2 className="text-lg font-medium">対象と商品を別の列で確認</h2>
      <div className="overflow-x-auto"><table className="w-full min-w-[900px] text-left text-xs"><caption className="pb-2 text-left">指数・参考商品・検証期間の確認欄。ここでは指数値や過去のリターンを転載しません</caption><thead><tr className="border-b border-slate-400"><th scope="col">対象</th><th scope="col">指数と公式ルール</th><th scope="col">対象範囲・分散</th><th scope="col">参考商品と年率費用</th><th scope="col">通貨</th><th scope="col">主なリスク</th><th scope="col">別ページの検証済み月次期間</th></tr></thead><tbody>{PRODUCT_CHOICES.map(choice => { const series = choice.sampleFund ? getReturnSeriesDefinition(choice.sampleFund) : null; return <tr key={choice.id} className="border-b border-slate-200 align-top"><th scope="row" className="py-3">{choice.label}</th><td><a href={choice.indexUrl} className="underline underline-offset-4">{choice.benchmark}（公式）</a></td><td>{choice.universe}<span className="mt-1 block">{choice.diversification}</span></td><td>{choice.sampleFund && choice.issuerUrl ? <><Link className="underline underline-offset-4" href={`/fund/${choice.sampleFund === "orcan" ? "orukan" : choice.sampleFund}`}>{FUNDS[choice.sampleFund].shortName}</Link>：{formatExpenseRatio(choice.sampleFund)}<a href={choice.issuerUrl} className="mt-1 block underline underline-offset-4">運用会社の商品・資料</a></> : "対象商品を未選定。費用比較は保留"}</td><td>{choice.currency}</td><td>{choice.mainRisk}</td><td>{series?.quality === "A" ? <>{series.startMonth}〜{series.endMonth}<span className="mt-1 block">原典確認 {series.retrievedAt}</span></> : "対象商品を未選定"}</td></tr>; })}</tbody></table></div>
      <p>この表の費用は特定の参考商品だけの表示値で、資産カテゴリー全体の費用ではありません。国内投信の信託報酬と米国ETFの経費率は、売買・為替交換・税金を含む総費用とは異なります。商品ごとの改定があり得るため、運用会社の最新の交付目論見書・ファクトシートを確認してください。日本株式とゴールドは商品を選んでいないため費用や期間を補いません。</p>
    </section>
    <section className="space-y-3"><h2 className="text-lg font-medium">候補ごとの確認事項</h2><ul className="space-y-3">{PRODUCT_CHOICES.map(choice => <li key={choice.id} className="border-l-2 border-slate-300 pl-3"><strong>{choice.label}：</strong>{choice.question}</li>)}</ul></section>
    <p>同じ名称の資産でも指数の範囲と購入時の価格は別です。<Link href="/guide/acwi-imi-small-cap-scope" className="underline underline-offset-4">全世界株と小型株の範囲</Link>、<Link href="/guide/etf-market-price-vs-nav" className="underline underline-offset-4">ETFの市場価格と基準価額</Link>、<Link href="/guide/expense-ratio-not-all-costs" className="underline underline-offset-4">年率費用以外の費用</Link>から比較条件を確認できます。</p>
    <section className="space-y-3"><h2 className="text-lg font-medium">組み合わせたときに変わるもの</h2><p>全世界株式には米国株式と日本株式が含まれます。S&P500やTOPIX連動商品を追加すると、同じ国や企業を重ねて比率を変える選択になります。NASDAQ100とFANG+も米国の大型成長企業に重なる部分があります。各指数の構成は入れ替わるため、保有商品ごとの最新組入資料で確認してください。</p><p>ゴールドは株式とは資産の性質が違い、配当や企業利益を受け取りません。異なる資産を組み合わせても損失がなくなるわけではありません。<Link href="/guide/global-us-japan-overlap" className="underline underline-offset-4">地域の重複</Link>、<Link href="/guide/nasdaq-fang-concentration" className="underline underline-offset-4">集中リスク</Link>、<Link href="/guide/gold-stock-role-comparison" className="underline underline-offset-4">金と株式の違い</Link>も確認できます。</p></section>
    <section className="space-y-3"><h2 className="text-lg font-medium">実績と将来の仮定を分ける</h2><p>このページには指数値や商品価格の期間データを転載していません。右端の期間は別ページで検証済みの参考商品の月次系列で、指数そのものの全履歴ではありません。実績比較をするなら同じ起点・終点、円換算・配当再投資・費用・税の扱いを揃えます。<Link href="/guide/price-return-vs-total-return" className="underline underline-offset-4">配当込み指数と価格指数</Link>、<Link href="/guide/index-backtest-vs-live-return" className="underline underline-offset-4">指数開始前の参考値</Link>、<Link href="/guide/hedged-unhedged-same-index" className="underline underline-offset-4">為替ヘッジの有無</Link>を分けて確認してください。</p><p>利用権限を確認した2系列の月次騰落率がある場合は、<Link href="/tools/own-data" className="underline underline-offset-4">手元の月次データで同じ期間・月額を比較</Link>できます。入力系列は端末内だけで計算し、ここに第三者の値は用意していません。期間が異なる場合は利用者が共通期間を明示的に選び、除外月数を確認できます。</p><p>家計へ取り入れるときは<Link href="/tools/compare-plans" className="underline underline-offset-4">3計画比較</Link>で現在資産、積立変更、休止と途中支出を同じ仮定で比較し、<Link href="/tools/fee-impact" className="underline underline-offset-4">費用差の試算</Link>では年率費用だけを変えます。どちらも商品実績を読み込まず、入力した一定年率が将来続くとの予測ではありません。</p><p><a href="https://www.fsa.go.jp/policy/nisa2/invest/" className="underline underline-offset-4">金融庁の資産形成の説明</a>は元本割れの可能性を示しています。掲載候補は推奨順位ではなく、商品選択や将来成果を保証しません。</p></section>
  </article></main>;
}
