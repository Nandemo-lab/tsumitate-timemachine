import Link from "next/link";
import { formatExpenseRatio } from "@/lib/funds";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "fangplus-distribution-policy",
  h1: "FANG+投信の通常型と毎月決算型は同じ？分配金と積立残高の読み方",
  metaTitle: "FANG+通常型と毎月決算型｜分配は利益や将来の固定収入と別",
  metaDescription: "同じFANG+指数を参照しても分配方針の異なる投信があります。通常型と毎月決算型の受取、基準価額、費用、履歴の起点を区別します。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "商品比較",
  relatedFunds: ["fangplus"],
  relatedGuides: ["fangplus-before-launch-backtest-boundary"],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="まず商品名の末尾まで確認する" />
      <p className="text-sm leading-7 text-slate-700">「iFreeNEXT FANG+インデックス」と「iFreeNEXT FANG+インデックス（毎月決算／予想分配金提示型）」は別商品です。参照するNYSE FANG+指数の説明が似ていても、毎月決算型は基準価額の水準などを考慮して分配を決定します。決算のたびに決まった金額が支払われる保証ではありません。積立の月額と、取り崩し中に使いたい現金額を決める際に、この差が直接効きます。</p>
      <SpecCard rows={[
        ["対象", "両商品ともFANG+関連の10銘柄への集中を前提。指数は四半期に構成と等ウェイトを見直す"],
        ["通常型", `信託報酬 ${formatExpenseRatio("fangplus")}。年一回の決算・直近の分配実績は公式商品ページで確認`],
        ["毎月決算型", "別の投資信託。毎月決算時に分配額を判断し、不払いもあり得る。費用はその商品の最新目論見書で確認"],
        ["通貨", "円で購入する国内投信だが、米国上場企業の価格と円換算の為替変動の影響を受ける"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">公式資料：<a className="underline" href="https://www.daiwa-am.co.jp/funds/detail/3346/detail_top.html">大和アセットマネジメント通常型</a>、<a className="underline" href="https://www.daiwa-am.co.jp/news/20251120_5153.pdf">毎月決算型の設定通知・分配方針</a>、<a className="underline" href="https://www.ice.com/publicdocs/data/NYSE_FANGplus_Index_Methodology.pdf">ICE指数方法書</a>。2026年12月確認。最新の目論見書に優先して従ってください。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="分配金を利息と見なすと残高を誤る" />
      <p className="text-sm leading-7 text-slate-700">分配金はファンドの資産から支払われ、分配に伴い基準価額はその分下がります。受取額を資産残高の外に足しながら、分配前の基準価額も維持されたものとして計算すれば資産を二重に数えます。さらに購入時期によっては、受取分の一部または全部が実質的に元本の払い戻しとなる場合もあります。現金を受け取ったことと、運用益を得たことを同義にしないでください。</p>
      <p className="text-sm leading-7 text-slate-700">月々の生活費へ充てるなら「投資信託残高＋受け取った現金－生活費」を同じ月末で追います。再投資するなら、分配受取後の買付時期と税・販売条件を別に確認します。毎月の現金を一定にしたい場合には、想定分配額に依存せず、残高からの取り崩しを別条件として計算する方法もあります。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="過去実績の起点を商品ごとに区切る" />
      <p className="text-sm leading-7 text-slate-700">通常型の投信設定前に遡及した指数値は通常型の実売買履歴ではありません。新しい毎月決算型の設定前には、同商品を購入した実績もありません。片方の長期リターンをもう片方へ貼り付ける比較はできません。比較する場合は双方が存在する共通期間を指定し、分配込みで再投資した系列か、分配金を現金として保持した系列かも固定します。</p>
      <p className="text-sm leading-7 text-slate-700">当サイトで表示するFANG+の結果は通常型を対象とする検証済み月次系列の条件で読み、毎月決算型の購入履歴を代用した結果とは扱わないでください。手元に権利条件を確認した商品の実績がある人は、端末内の分析へ取り込み、期間と分配の定義を自分で確かめます。アップロードされた系列を共有URLへ含める必要はありません。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="積立と取り崩しを分けて試す" />
      <p className="text-sm leading-7 text-slate-700">積立期には月々の予算と許容できる価格変動を、取り崩し期には必要な円の現金と支払日を先に置きます。FANG+の10銘柄集中を維持しつつ毎月決算型に移せば、分配頻度は変わっても値下がりへの備えが自動的にできるわけではありません。商品の費用・課税・分配方針を確認したうえで、取り崩し額を支出予定から決めます。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/tools/withdrawal">分配を仮定せず必要支出から取り崩しを試す</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
