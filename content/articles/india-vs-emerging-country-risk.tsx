import Link from "next/link";
import { formatExpenseRatio } from "@/lib/funds";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "india-vs-emerging-country-risk",
  h1: "インド株ETFと新興国ETFを併用したら？国別配分と通貨リスクを確認",
  metaTitle: "INDAとEEMの比較｜インド株を新興国ETFに上乗せする実質配分",
  metaDescription: "INDAとEEMは独立した地域ではありません。MSCI IndiaとMSCI Emerging Marketsの重複、ETF費用、米ドル取引と現地通貨、共通の過去期間を整理します。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "商品比較",
  relatedFunds: ["india", "emerging"],
  relatedGuides: ["india-stock-vs-emerging-markets-overlap"],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="INDAはEEMの外にある国を買う商品ではない" />
      <p className="text-sm leading-7 text-slate-700">iShares MSCI India ETF（INDA）はインド株に対象を絞る米国上場ETFです。iShares MSCI Emerging Markets ETF（EEM）は新興国の大型・中型株を対象とします。インドは新興国指数の構成国にも含まれるため、両方を保有すればインド分が上乗せされます。インド以外の国が不要だからINDAを選ぶ判断と、広い新興国市場にインドを意図的に追加する判断は別です。</p>
      <SpecCard rows={[
        ["投資対象", "INDA：MSCI India Indexのインド株／EEM：MSCI Emerging Markets Indexの新興国大型・中型株"],
        ["費用", `INDA経費率 ${formatExpenseRatio("india")}／EEM経費率 ${formatExpenseRatio("emerging")}。米国ETF売買・外貨交換などは別条件`],
        ["通貨", "両ETFは米ドルで取引しても、背後の投資先企業は各国の株式。円評価には米ドルだけでなく現地株価・通貨の影響も及ぶ"],
        ["分配", "両ETFとも半期の分配スケジュール。過去の分配額は将来の受取を保証しない"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">出典：<a className="underline" href="https://www.ishares.com/us/products/239659/">BlackRock INDA商品資料</a>、<a className="underline" href="https://www.ishares.com/us/products/239637/ishares-msci-emerging-markets-etf-eem">BlackRock EEM商品資料</a>、<a className="underline" href="https://www.msci.com/indexes/index/891800/msci-emerging-markets-index">MSCI Emerging Markets</a>。2026年12月確認。構成国と費用は最新資料で更新してください。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="インドへの実質配分を残高で計算する" />
      <p className="text-sm leading-7 text-slate-700">計算の順序は、EEM保有額にEEMの最新インド比率を掛け、INDA保有額を加えて、ETF二本の保有額合計で割ることです。たとえばEEM100万円とINDA20万円なら、インドの実質配分は「EEM内のインド部分＋20万円」を120万円で割ります。EEMのインド比率を調べずに20万円／120万円だけで評価すると、元から入っていたインド株を落とします。具体的な構成比は日付と使用する指数・ETFのどちらの開示かを記録します。</p>
      <p className="text-sm leading-7 text-slate-700">さらに全世界株投信を持つ場合、その中にもインド株が含まれ得ます。家計全体で同じ計算を行う際は、世界株側の地域構成も足してから総資産を分母にします。国の数が増えたように見えても、単一国への偏りは大きくなる可能性があります。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="ETFと指数の履歴を混ぜない" />
      <p className="text-sm leading-7 text-slate-700">EEMの設定は2003年、INDAは2012年です。長いEEMの履歴に合わせて、INDAの設定前も実際にINDAを買えたように表示しません。共通期間と円換算日を固定し、分配再投資後のETF基準価額を比較するのか、受け取った分配を現金として残すのかを選びます。MSCIの指数収益率はETFの費用、現地の課税要因、売買差まで表すものではありません。</p>
      <p className="text-sm leading-7 text-slate-700">同じ積立額と期間で結果を見た後も、過去の勝敗を将来の確率とは読まないでください。新興国の国別分類や構成比率が期間内で変わる点も、現在の構成表を過去全期間に当てはめない理由です。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="国を絞る目的から比較する" />
      <p className="text-sm leading-7 text-slate-700">新興国全体を持つことが目的なら、EEMの対象範囲と費用を確認します。インドを上乗せしたいなら、既存の世界株・新興国株に含まれるインド比率を計算してから金額を決めます。取り崩し予定の近い家計資金を単一国へ寄せる場合は、必要月に下落しても支出を満たせるか計画側でも試します。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/compare/india-vs-emerging">共通期間でINDAとEEMを比較</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
