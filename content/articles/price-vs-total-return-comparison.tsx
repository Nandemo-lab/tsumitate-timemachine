import Link from "next/link";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "price-vs-total-return-comparison",
  h1: "価格指数と配当込み指数、積立比較で同じものとして扱える？",
  metaTitle: "価格指数と配当込み指数の違い｜商品基準価額まで三段階で確認",
  metaDescription: "S&P500などの指数とETF・投信を並べるとき、価格のみ、配当再投資、費用控除後の基準価額を区別。元本と分配の二重計上を防ぐ方法を解説します。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "データの読み方",
  relatedFunds: ["vti", "sp500"],
  relatedGuides: ["price-return-vs-total-return"],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="同じ指数名でも三種類の系列がある" />
      <p className="text-sm leading-7 text-slate-700">S&P500などの指数の「価格指数」は企業の配当を再投資した成果を表しません。「配当込み総収益指数」は配当の扱いを定めた別系列です。一方、実際に買えるETFの基準価額や国内投信の基準価額は、商品が負担する費用や分配方針の影響を受けます。配当込み指数を投資信託の費用控除後実績と名付けて公開すれば、費用と商品設定日の違いを隠すことになります。</p>
      <SpecCard rows={[
        ["価格指数", "構成銘柄の株価変化が主。配当の再投資を含まない定義"],
        ["配当込み指数", "指数の規則に従った配当再投資を含む。グロス／ネットの税条件も確認"],
        ["商品基準価額", "ETF・投信の実際の商品系列。費用や分配を反映するが、口座ごとの税・売買費用までは一定でない"],
        ["通貨と期間", "指数の米ドル表示と円建て商品は換算日が違う。指数開始日と商品設定日も別"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">公式資料：<a className="underline" href="https://www.spglobal.com/spdji/en/indices/equity/sp-500/">S&P Dow Jones Indicesの指数別系列</a>、<a className="underline" href="https://advisors.vanguard.com/investments/products/vti/vanguard-total-stock-market-etf">Vanguard VTIの市場価格・NAV・分配資料</a>、<a className="underline" href="https://emaxis.am.mufg.jp/fund/253266.html">国内投信の基準価額・目論見書</a>。2026年12月に定義を確認。個別の歴史値の転載は行いません。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="分配を現金として使う場合の比較例" />
      <p className="text-sm leading-7 text-slate-700">ETFを10万円購入した後に500円の分配を受け、分配後のETF価値が10万1000円なら、資産総額は10万1500円です。分配前の価格を維持したままさらに500円を加算しません。分配を使ってしまった人の運用中の残高は10万1000円、現金支出500円です。再投資する人なら受取現金を新しい購入に振り向けた時点を記録します。これは計算方法の例で、実際の商品の利回りや分配実績ではありません。</p>
      <p className="text-sm leading-7 text-slate-700">運用益の比較では分配済みの累計受取と保有残高を一度ずつ数え、拠出元本と混ぜません。受け取った分配金を生活費に使った後で再び拠出した場合は、新たな拠出として資金移動を明示します。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="費用と税を重ねて引かない" />
      <p className="text-sm leading-7 text-slate-700">国内投信の基準価額やETFのNAVはファンド内で日々発生する経費の影響を受けます。費用控除後の系列から、信託報酬率を毎月もう一度差し引くと二重計上です。逆に指数だけの系列から商品を模擬する場合は、商品の費用、配当課税、追随誤差などを指数が自動的に反映しているとは言えません。手数料の種類と控除済みかどうかを各資料で明示します。</p>
      <p className="text-sm leading-7 text-slate-700">また、ETFの分配額はドルで表示されることがあります。円で受け取る額を考えるときは支払日の為替と課税条件が関係します。商品比較で異なる税区分を同じ「円建て総収益」として並べないでください。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="過去積立を自分で検算するチェック順" />
      <p className="text-sm leading-7 text-slate-700">まず対象指数と実商品を指定し、商品が存在した共通期間を決めます。次に各系列の価格・配当・費用・通貨の定義をそろえ、同じ買付月と終了月、同じ拠出額で結果を比べます。結果画面では元本、残高、累計受取、途中の支出を別欄に置き、過去結果を将来の保証と解釈しません。許諾が確認できない系列をサイトへ転載する必要もありません。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/tools/own-data">自分で利用できる系列を端末内で検算</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
