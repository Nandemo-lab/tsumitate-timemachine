import Link from "next/link";
import { formatExpenseRatio } from "@/lib/funds";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "vti-morningstar-name-change",
  h1: "VTIがMorningstarに改称。CRSP時代の積立履歴は分断される？",
  metaTitle: "VTIの2026年改称｜旧CRSPと新Morningstar指数の履歴を確認",
  metaDescription: "VTIの名称・参照指数名が2026年に変わりました。公式説明に沿って保有商品の連続性、過去データの重複、費用と分配を区別します。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "商品の更新",
  relatedFunds: ["vti"],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="2026年の変更は名称の変更" />
      <p className="text-sm leading-7 text-slate-700">Vanguardは2026年7月29日付で、Vanguard Total Stock Market ETF（VTI）をVanguard Morningstar Total Stock Market ETFへ改称しました。参照指数もCRSP US Total Market IndexからMorningstar US Total Market Indexという名称に変わりました。公式説明では指数の構築方法・投資方針・保有資産の連続性は変わらない名称変更です。旧名と新名を別のETFとして二重計上しないでください。</p>
      <SpecCard rows={[
        ["対象", "米国の投資可能な大型・中型・小型・超小型株。名称変更後も対象となる米国株式市場の趣旨は継続"],
        ["識別", "ティッカーVTIは継続。検索結果の旧CRSPと新Morningstarは同一の保有履歴へつながる"],
        ["費用", `VTI経費率 ${formatExpenseRatio("vti")}。名称変更自体による費用・商品条件変更は公式説明上なし`],
        ["通貨・分配", "米国市場でドル建て売買し、四半期の分配実績あり。円での保有残高は為替の影響を受ける"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">出典：<a className="underline" href="https://corporate.vanguard.com/content/corporatesite/us/en/corp/who-we-are/pressroom/press-release-vanguard-to-update-names-of-us-equity-index-funds-tracking-morningstar-indexes-042926.html">Vanguardの2026年4月改称発表</a>、<a className="underline" href="https://advisors.vanguard.com/investments/products/vti/vanguard-total-stock-market-etf">VTI商品資料</a>、<a className="underline" href="https://newsroom.morningstar.com/news/news-details/2026/Morningstar-Completes-Rebrand-of-CRSP-Market-Indexes-to-Morningstar-Market-Indexes/default.aspx">Morningstarの指数名変更説明</a>。2026年12月確認。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="過去データを二本の別投資として足さない" />
      <p className="text-sm leading-7 text-slate-700">証券口座やCSVの古い取引履歴に旧名、現在の保有画面に新名が表示されても、ティッカーと口座の保有数量を確認して一つの残高にまとめます。旧名で取得した月次系列の末尾に新名の同じ月を重ねて登録すると、同じ市場の同じ値動きを二度数えます。名前が切り替わった日を新たな投資商品の設定日として扱うのも誤りです。</p>
      <p className="text-sm leading-7 text-slate-700">反対に、別の「米国全市場」投信までVTIと同一商品にしてはいけません。ETF本体と国内投信では販売単位、信託報酬、分配・税、円換算条件が異なります。指数名だけでは取引した商品の実績は決まりません。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="長期積立のグラフでそろえる条件" />
      <p className="text-sm leading-7 text-slate-700">過去比較には一貫したVTIの商品系列を用い、価格だけか分配再投資込みか、ETF基準価額か市場価格かを固定します。名称変更前後のデータを継ぐ際、分配やETFの経費率がすでに基準価額に反映されているか確認します。費用控除後のNAVへ経費率を重ねて引きません。ドル建ての値動きと円建ての積立額も為替換算日をそろえます。</p>
      <p className="text-sm leading-7 text-slate-700">VTIの過去履歴が連続することと、今後の収益率が続くことは別です。旧指数名の良い期間だけを取り、新指数名の期間と別々に優劣を判定して将来予測を作りません。期間別結果は同じ口数・同じ分配条件で検算します。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="商品検索と手元データの整理" />
      <p className="text-sm leading-7 text-slate-700">検索では旧称と新称のどちらでもVTIを探せます。手元の保有履歴では同一ティッカーの改称を注記し、購入月、ドルでの支払い、分配受取、円換算を一列の履歴に保ちます。別商品の重複登録を避ければ、積立元本や株式への地域配分を実際の投資額に合わせて確認できます。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/fund/vti">VTIの商品情報を確認</Link><span className="mx-2 text-slate-400">／</span><Link className="inline-block font-semibold text-[#236B8E] underline" href="/tools/own-data">手元の系列を端末内で検算</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
