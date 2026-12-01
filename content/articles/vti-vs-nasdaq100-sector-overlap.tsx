import Link from "next/link";
import { formatExpenseRatio } from "@/lib/funds";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "vti-vs-nasdaq100-sector-overlap",
  h1: "VTIにNASDAQ100を足すとテック株が増える？重複と比率の読み方",
  metaTitle: "VTIとNASDAQ100の併用｜米国市場内の業種・企業重複を確認",
  metaDescription: "米国市場全体のETFにNASDAQ100投信を加えたとき、国の分散ではなく企業・業種の上乗せになる仕組みを公式資料から整理します。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "商品比較",
  relatedFunds: ["vti", "nasdaq100"],
  relatedGuides: ["nasdaq-fang-concentration"],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="二本を足しても国は米国中心のまま" />
      <p className="text-sm leading-7 text-slate-700">VTIはMorningstar US Total Market Indexに連動を目指す米国上場ETFで、大型株から小型・超小型株までの米国企業を対象とします。NASDAQ100はNasdaq市場の大型非金融企業を選ぶ指数で、このページでは国内投信のiFreeNEXT NASDAQ100インデックスを指します。NASDAQ100に含まれる多くの大型企業はVTIにも含まれ得るため、二本を買っても新しい地域への分散にはなりません。</p>
      <SpecCard rows={[
        ["対象とルール", "VTI：米国市場の広い規模帯／NASDAQ100：Nasdaq上場の大型非金融企業、修正時価総額加重"],
        ["費用", `VTI経費率 ${formatExpenseRatio("vti")}／国内NASDAQ100投信信託報酬 ${formatExpenseRatio("nasdaq100")}`],
        ["通貨", "VTIは米ドルで売買、NASDAQ100国内投信は円で買付。投資対象企業と円換算の為替影響は分けて評価"],
        ["分配", "VTIは四半期の現金分配実績あり／国内投信の実際の分配は運用会社の決算記録で確認"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">出典：<a className="underline" href="https://advisors.vanguard.com/investments/products/vti/vanguard-total-stock-market-etf">Vanguard VTI</a>、<a className="underline" href="https://indexes.nasdaqomx.com/docs/Methodology_NDX.pdf">Nasdaq方法書</a>、<a className="underline" href="https://www.daiwa-am.co.jp/funds/detail/3373/detail_top.html">大和アセットマネジメントの商品資料</a>。2026年12月確認。指数構成・商品費用は最新基準日を優先してください。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="テック企業をどれだけ上乗せするか" />
      <p className="text-sm leading-7 text-slate-700">VTIの保有額が100万円、NASDAQ100投信が20万円なら、特定企業の実質保有額は「100万円×VTI内のその企業の構成比＋20万円×NASDAQ100内の構成比」です。両指数の構成日をそろえ、家計の総額120万円を分母にします。「NASDAQ100はテクノロジー株だけの指数」とみなすのも不正確で、非金融企業の指数です。業種別比率も各指数の最新開示で確認してください。</p>
      <p className="text-sm leading-7 text-slate-700">逆に小型株の比率を維持したい人がNASDAQ100を足すと、VTI内に含まれる小型株の保有額がすぐ減るわけではありませんが、二本合計に占める小型株の割合は薄まります。比率と金額のどちらを目標にするかを決めてから追加額を考えます。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="過去結果にはETFと投信の違いが乗る" />
      <p className="text-sm leading-7 text-slate-700">VTIとNASDAQ100投信は設定日、商品費用、取引通貨、分配の扱いが異なります。VTIの分配金込みETF基準価額と国内投信の基準価額を同じ円換算・共通期間で比較する際にも、税や実際の個人口座の売買費用は別です。指数の長い履歴を投信設定前の購入実績に見せないでください。</p>
      <p className="text-sm leading-7 text-slate-700">集中商品の過去上昇だけを見て追加する前に、開始月ごとの元本割れと下落後の回復期間も確認します。積立資産残高には途中の入金が含まれ、指数自体の最大下落率と一致しません。手元の未許諾データをサイトの比較値として公開したり、共有URLへ埋め込んだりしません。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="積立予算を二本にどう配分するか" />
      <p className="text-sm leading-7 text-slate-700">VTIを米国市場全体の基礎として保ちたい場合、NASDAQ100を足す金額は大型非金融企業への追加枠です。企業・業種集中を意図しないなら、二本の合計で何が増えるのか再確認します。定額積立では各商品の取引単位と外貨の手間も違うので、毎月の実行可能な予算で比較してください。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/compare/vti-vs-nasdaq100">同じ開始月の積立結果を比べる</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
