import Link from "next/link";
import { formatExpenseRatio } from "@/lib/funds";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "qqq-vs-domestic-nasdaq100",
  h1: "QQQと国内NASDAQ100投信、同じ指数でも積立条件は同じ？",
  metaTitle: "QQQとiFreeNEXT NASDAQ100｜米国ETFと国内投信の費用・分配",
  metaDescription: "Nasdaq-100を参照するQQQと国内投信を、米ドルのETF売買、円建て基準価額、分配金と費用を分けて比較します。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "商品比較",
  relatedFunds: ["nasdaq100"],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="指数が同じでも商品形態は異なる" />
      <p className="text-sm leading-7 text-slate-700">Invesco QQQ Trustは米国上場のETF、iFreeNEXT NASDAQ100インデックスは国内投資信託です。双方が参照するNasdaq-100はNasdaq市場の大型非金融企業を対象としますが、ETF市場価格と国内投信の円建て基準価額は同一ではありません。Nasdaq指数の2026年の重み付け・維持方法の変更を確認する際も、商品そのものの費用や分配と分けて読みます。</p>
      <SpecCard rows={[
        ["対象", "Nasdaq-100の大型非金融企業。構成と重み付けはNasdaq公式方法書で確認"],
        ["費用", `QQQの2026年商品資料上の総経費率0.18％／iFreeNEXT投信の信託報酬${formatExpenseRatio("nasdaq100")}。取引費用は別`],
        ["取引通貨", "QQQは米ドル市場価格で注文、国内投信は円で基準価額による買付。両者の円評価には為替の影響"],
        ["分配", "QQQは四半期の分配を行う場合がある。国内投信の分配実績は運用会社の決算記録で確認"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">出典：<a className="underline" href="https://www.invesco.com/us/en/financial-products/etfs/invesco-qqq-trust-series-1.html">Invesco QQQ</a>、<a className="underline" href="https://www.daiwa-am.co.jp/funds/detail/3373/detail_top.html">大和アセットマネジメントNASDAQ100投信</a>、<a className="underline" href="https://indexes.nasdaqomx.com/docs/Methodology_NDX.pdf">Nasdaq指数方法書</a>。2026年12月確認。率は資料基準日を付けて再確認してください。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="ETFの注文価格とNAVを選ぶ" />
      <p className="text-sm leading-7 text-slate-700">QQQを市場で買うときの約定価格は、一日の資産評価であるETFのNAVからずれる場合があります。画面の現在値をそのまま国内投信の次の基準価額と比較して「割高」と判断しません。売買市場の時刻と時差、為替の換算日、取引単位、売買差を確認します。国内投信の約定日の扱いも販売会社ごとに確認してください。</p>
      <p className="text-sm leading-7 text-slate-700">分配を現金で受け取るQQQと国内投信の分配込み基準価額を並べると、途中の現金移動が抜けます。分配を生活費へ使う案は受取円額と残高を別に示し、再投資案は再購入月と税の条件を決めます。ETFの経費率や投信の信託報酬を費用反映後のNAVから再び引きません。</p>
      <p className="text-sm leading-7 text-slate-700">架空に両商品へ各10万円を投じ、QQQの市場売却見積りがその日に9万8,000円、国内投信の表示基準価額による評価が10万円なら、この差2,000円を「指数の追跡差」と断定できません。米国と日本の評価時刻、円換算日、ETFの売買差、投信の約定基準価額と受渡日を先にそろえます。表示額は架空の計算例で、実商品の市場価格や過去成績ではありません。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="過去データを投信設定日に合わせる" />
      <p className="text-sm leading-7 text-slate-700">Nasdaq-100指数の履歴は両商品の購入可能な期間と一致しません。QQQ側の長い商品履歴を使う場合も、国内投信と比べるなら両方が存在する共通期間で同じ円の拠出を置きます。指数のドル建て価格収益と国内投信の円建て費用控除後実績を直接比べません。QQQの分配再投資やETF市場価格とNAVをどちらにしたかを記録します。</p>
      <p className="text-sm leading-7 text-slate-700">当サイトに登録したNASDAQ100系列はiFreeNEXT国内投信の条件で読み、QQQを保有していた実績へ置き換えません。手元のQQQデータは利用条件を確認したものだけ端末内分析に入力し、共有URLへ系列を保存しないでください。</p>
      <p className="text-sm leading-7 text-slate-700">共通期間をそろえても、QQQのドル建て分配再投資系列をそのまま円建て投信の基準価額と比較しません。QQQを円で毎月定額購入した条件にするなら、各月の取引時点の為替、購入単位、売買差と分配再投資後の扱いを定義します。これらが確かめられないときは、積立額の数値順位を保留し、対象指数と商品条件の比較にとどめます。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="商品形態を選ぶ前に" />
      <p className="text-sm leading-7 text-slate-700">ETFの市場注文と分配金の受取を管理したいか、国内投信の円定額買付を続けたいかで、実際の運用方法が違います。どちらも同じ大型非金融企業への集中を広げる商品で、銘柄の値動きと為替の影響を避けられません。教育費や住宅資金の支払月が近い場合は必要な円の現金を別に計画します。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/fund/nasdaq100">国内NASDAQ100投信の資料を確認</Link><span className="mx-2 text-slate-400">／</span><Link className="inline-block font-semibold text-[#236B8E] underline" href="/tools/own-data">許諾済みQQQ系列を端末内で確認</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
