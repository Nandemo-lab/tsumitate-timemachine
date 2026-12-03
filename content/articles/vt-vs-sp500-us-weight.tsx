import Link from "next/link";
import { formatExpenseRatio } from "@/lib/funds";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "vt-vs-sp500-us-weight",
  h1: "VTにS&P500を足すと米国比率はどう変わる？世界株の重複を計算",
  metaTitle: "VTとS&P500の組み合わせ｜米国比率・分配・通貨を残高から確認",
  metaDescription: "世界株ETFのVTと国内S&P500投信を併用する際、米国株の上乗せ額と家計の地域配分を残高から計算。費用・分配と過去比較の期間も確認します。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "商品比較",
  relatedFunds: ["vt", "sp500"],
  relatedGuides: ["ftse-all-world-vs-global-all-cap"],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="世界株の中に米国株はすでにある" />
      <p className="text-sm leading-7 text-slate-700">VTはFTSE Global All Cap Indexに連動を目指し、先進国・新興国の大型・中型・小型株へ広く投資する米国ETFです。このページでいうS&P500は国内のeMAXIS Slim米国株式（S&P500）。S&P500投信を追加すれば、VTで既に保有する米国大型企業への上乗せが生じます。「世界に加えて米国を買う」は世界以外の新しい資産を買う意味ではありません。</p>
      <SpecCard rows={[
        ["投資対象", "VT：世界の大型・中型・小型株／国内S&P500投信：米国大型株。双方とも株式"],
        ["取引通貨", "VTは米国市場で米ドル建て売買／国内投信は円建て購入。円の評価額はそれぞれ為替の影響を受ける"],
        ["費用", `VT経費率 ${formatExpenseRatio("vt")}／国内S&P500投信信託報酬 ${formatExpenseRatio("sp500")}。外貨売買費用等は別`],
        ["分配", "VTは四半期の現金分配実績／国内投信は目論見書の分配方針に従う。総収益の比較では再投資をそろえる"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">公式資料：<a className="underline" href="https://advisors.vanguard.com/investments/products/vt/vanguard-total-world-stock-etf">Vanguard VT</a>、<a className="underline" href="https://www.spglobal.com/spdji/en/indices/equity/sp-500/">S&P 500</a>、<a className="underline" href="https://emaxis.am.mufg.jp/fund/253266.html">国内S&P500投信</a>。2026年12月確認。国別比率・費用は更新されます。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="追加後の地域配分は現在の残高を分母に" />
      <p className="text-sm leading-7 text-slate-700">VTを100万円保有している人が国内S&P500投信を50万円追加した場合、米国株の実質金額は「100万円×VTの最新米国比率＋50万円」です。これを150万円で割った値が二商品内の米国比率です。VT内の米国比率をゼロと置いたり、逆にVT100万円をすべて米国とみなしたりすると、どちらも誤ります。実際の組入国比率はETFの報告日で変わるため、固定の割合をここで断定しません。</p>
      <p className="text-sm leading-7 text-slate-700">式の検算として、VT内の米国比率を仮に60％と置けば、VT100万円分の米国株は60万円、S&amp;P500の50万円を足して110万円です。二商品150万円に対する米国株比率は約73.3％。60％はVTの実際の直近比率ではなく、購入時にはVanguardの国別比率へ置き換えます。S&amp;P500投信を追加した50万円だけで全体を割ってはいけません。</p>
      <p className="text-sm leading-7 text-slate-700">さらに日本株や現金を保有するなら、家計全体の資産配分を測る分母にはそれも含めます。一方、株式部分だけの地域配分を測りたいなら、現金を含まない分母を明記します。何を割合の母数としたかが違えば、同じ保有額でも見え方が変わります。</p>
      <p className="text-sm leading-7 text-slate-700">上の架空例に円預金50万円が別にあるなら、家計全資産は200万円で、米国株110万円は全資産の55％です。株式二商品だけの約73.3％とはどちらも計算上正しく、分母が異なります。預金を株式の地域配分へ割り込ませず、家計の支払予定に使う現金として別に管理します。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="過去の「米国優位」を将来の配分へ直結しない" />
      <p className="text-sm leading-7 text-slate-700">二商品を過去積立で比べる際は、国内投信の設定前に指数値だけで架空の購入履歴を足さず、共通の実在期間と同じ円換算条件を使います。VTの分配を再投資した総収益と投信基準価額を使うなら、現金で受け取った場合とは違うことを表示します。費用を含む商品価格を使った結果から信託報酬をもう一度控除しません。</p>
      <p className="text-sm leading-7 text-slate-700">開始月別の結果は過去の市場と為替をともに反映します。特定の一期間でS&P500側の評価額が高くても、将来も同じ優位が続く根拠とはなりません。地域の上乗せは期待リターンの予測より、家計の集中をどこまで受け入れるかで判断します。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="世界株の広さを保つか、米国株を増やすか" />
      <p className="text-sm leading-7 text-slate-700">世界の小型株まで含む一つのETFを中心にするか、国内投信を加えて米国大型株の割合を意図的に高めるかで判断が分かれます。ETFの分配金・外貨取引を管理する負担も比較条件です。家計で使う円の予定額に照らし、株式評価額と現金余力を別に確認します。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/compare/vt-vs-sp500">VTとS&P500の共通期間を確認</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
