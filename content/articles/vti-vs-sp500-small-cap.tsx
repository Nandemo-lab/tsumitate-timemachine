import Link from "next/link";
import { formatExpenseRatio } from "@/lib/funds";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "vti-vs-sp500-small-cap",
  h1: "VTIとS&P500の違いは小型株だけ？投資範囲と商品形態を分けて比較",
  metaTitle: "VTIとS&P500の比較｜米国小型株、ETFと国内投信の費用・分配",
  metaDescription: "米国株式全体のVTIと大型株中心のS&P500。小型株の追加と、米国ETF対国内投信という商品形態の違いを切り分けて積立判断に使います。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "商品比較",
  relatedFunds: ["vti", "sp500"],
  relatedGuides: ["sp500-vs-us-total-market-scope"],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="指数の範囲と買い方は別の二つの判断" />
      <p className="text-sm leading-7 text-slate-700">VTIを直接買う場合、米国大型株から小型・超小型株までを対象とする米国上場ETFを保有します。このページのS&P500側は国内のeMAXIS Slim米国株式（S&P500）です。指数の範囲だけなら米国全体と大型株ですが、実際の注文ではETFの市場価格と国内投信の基準価額、分配金の受取、取引通貨も変わります。指数比較と商品比較を混ぜずに読みます。</p>
      <SpecCard rows={[
        ["投資対象", "VTI：Morningstar US Total Market Indexの大型・中型・小型・超小型株／S&P500：米国大型株を代表する500社"],
        ["重複", "S&P500の主要企業はVTIの対象に多数含まれる。併用は独立した二市場への分散とは限らない"],
        ["費用", `VTIの経費率 ${formatExpenseRatio("vti")}／国内S&P500投信の信託報酬 ${formatExpenseRatio("sp500")}。商品単位の別の費用指標`],
        ["分配と通貨", "VTIは米ドル建てETFで四半期の分配実績あり／国内S&P500投信は円建て購入。いずれも米国株と為替の影響を受ける"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">公式資料：<a className="underline" href="https://advisors.vanguard.com/investments/products/vti/vanguard-total-stock-market-etf">Vanguard VTI商品資料</a>、<a className="underline" href="https://www.spglobal.com/spdji/en/indices/equity/sp-500/">S&P Dow Jones Indices</a>、<a className="underline" href="https://emaxis.am.mufg.jp/fund/253266.html">三菱UFJアセットマネジメントの商品情報</a>。VTIは2026年の参照指数変更後の正式な対象を確認。構成比・費用は基準日により変わります。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="小型株を足した金額をどう読むか" />
      <p className="text-sm leading-7 text-slate-700">VTIにもS&P500を構成する大型企業が大きな比率で含まれます。仮に国内S&P500投信を100万円、VTIを100万円買っても、100万円分が新しい小型株に振り向けられたわけではありません。VTIのうち小型株へ配分された割合だけが小型株への上乗せとなり、残りは大型企業への追加です。最新の構成比を基準日をそろえて確認してください。</p>
      <p className="text-sm leading-7 text-slate-700">説明のためVTI側の中小型株比率を仮に15％と置くと、VTI100万円のうち15万円がその層への概算配分で、残り85万円も米国株です。国内S&P500投信100万円と合わせた200万円に占める中小型株はこの仮定では7.5％です。15％はVTIの実際の構成比率ではなく、最新のサイズ別資料と各投信の保有内容で置き換える値です。小型株を含む指数を追加したことと、新規投資額の全額を小型株へ回したことを区別します。</p>
      <p className="text-sm leading-7 text-slate-700">米国以外への投資が目的なら、VTIを選んでも地域は広がりません。家計の他の保有商品が世界株の場合は、その世界株に含まれる米国企業も重複します。保有本数や指数の銘柄数を足すより、現在の各商品の残高に構成比率を掛けた実質的な地域配分を見る方が判断に役立ちます。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="同条件で積立を比べる際の落とし穴" />
      <p className="text-sm leading-7 text-slate-700">指数の算出開始日、VTIの設定日、国内投信の設定日は異なります。過去の指数値を国内投信の設定前に遡って購入した実績として扱わず、二商品の実在した共通期間に合わせます。VTIの市場価格・基準価額・分配込みの総収益のどれを使うかと、円換算日の違いも明示してください。国内投信の基準価額に織り込まれた信託報酬をさらに差し引くと費用の二重計上になります。</p>
      <p className="text-sm leading-7 text-slate-700">現金で受け取る分配と自動で再投資する分配は資産推移が違います。信託報酬の表示値だけで注文時の為替スプレッド、ETFの売買差、税、再投資の端数まで代用できません。過去の差を将来の優劣や成功確率に直結させず、毎月同額・同じ開始月・共通終点で評価します。</p>
      <p className="text-sm leading-7 text-slate-700">月3万円を比較する場合も、VTI本体は市場の売買単位と円から米ドルへの交換条件によって3万円全額を毎月同じ日にETFへ充てられるとは限りません。積立のモデル上で月初に全額入れた試算と、注文後の端数現金が証券口座に残る実取引を分けます。国内投信側も実際の約定基準価額と支払日を照合してください。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="購入条件から選ぶ" />
      <p className="text-sm leading-7 text-slate-700">中小型株を含む米国市場全体をETFとして保有したい場合は、VTIの注文単位と分配金の再投資方法を確認します。大型企業中心で国内投信を定額積立したい場合は、対象商品と信託報酬・分配方針を最新の目論見書で確認します。双方の併用は米国比率をさらに高める選択なので、生活費の通貨と受け入れられる値動きを一緒に見ます。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/compare/vti-vs-sp500">VTIとS&P500を同条件で比べる</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
