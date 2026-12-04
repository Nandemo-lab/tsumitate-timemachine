import Link from "next/link";
import { formatExpenseRatio } from "@/lib/funds";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "orukan-vs-fangplus-budget-share",
  h1: "オルカンにFANG+を足す前に、10社への家計配分を計算する",
  metaTitle: "オルカンとFANG+の併用｜成長株の上乗せ額と目標支出の距離",
  metaDescription: "全世界株と大型テクノロジー株を併用する際、重複企業の実質比率、積立予算、教育・住宅支出までの期間を一緒に確かめます。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "商品比較",
  relatedFunds: ["orcan", "fangplus"],
  relatedGuides: ["fangplus-quarterly-reset-concentration"],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="世界株に10社を足すと集中が強まる" />
      <p className="text-sm leading-7 text-slate-700">オルカンが参照するMSCI ACWIには、先進国・新興国の大型・中型株が含まれます。FANG+はテクノロジー・関連分野の10銘柄を選び、四半期に等比率へ戻す指数です。オルカンにFANG+投信を足すと、指数同士で共通する大企業を追加購入することになります。世界株の本数が二本に増えても、全く別の10社への分散ではありません。</p>
      <SpecCard rows={[
        ["投資対象", "オルカン：世界の大型・中型株／FANG+：米国の大型テクノロジー・関連企業10社"],
        ["重み付け", "オルカン側は時価総額の比率を基本／FANG+は四半期見直しで各社ほぼ均等。日々固定の10％ではない"],
        ["費用", `オルカン信託報酬 ${formatExpenseRatio("orcan")}／iFreeNEXT FANG+インデックス信託報酬 ${formatExpenseRatio("fangplus")}`],
        ["通貨・分配", "いずれも円購入の国内投信だが海外株と為替の変動あり。各商品の分配方針・実績を別に確認"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">出典：<a className="underline" href="https://www.msci.com/indexes/index/892400/msci-acwi-index">MSCI ACWI</a>、<a className="underline" href="https://www.ice.com/publicdocs/data/NYSE_FANGplus_Index_Methodology.pdf">ICE FANG+方法書</a>、<a className="underline" href="https://www.daiwa-am.co.jp/funds/detail/3346/detail_top.html">大和アセットマネジメントの商品資料</a>、<a className="underline" href="https://www.am.mufg.jp/pdf/koumokuromi/253425/253425_20250725.pdf">オルカン目論見書</a>。2026年12月確認。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="「積立の何割か」と「資産全体の何割か」" />
      <p className="text-sm leading-7 text-slate-700">例えば毎月オルカン4万円、FANG+1万円なら、その月の新規投資に占めるFANG+は20％です。ただし既にオルカン500万円、FANG+残高ゼロなら、値動き・費用を省いた購入直後の保有資産に占めるFANG+は1万円／505万円＝約0.2％です。新規積立比率と保有残高比率を同一視しません。個別企業への集中を測るなら、両投信の保有残高にそれぞれの最新企業比率を掛けて足します。</p>
      <p className="text-sm leading-7 text-slate-700">同じ架空の505万円で、両投信に入っているある企業の比率がオルカン側1％、FANG+側10％なら、企業への概算投資額は504万円×1％＋1万円×10％＝5万1,400円です。比率と額は説明用で、実際の構成比率や将来配分ではありません。購入前のオルカン500万円だけで計算した5万円との差1,400円には、オルカンの新規4万円による400円も含まれます。FANG+の1万円だけが影響したとは読みません。</p>
      <p className="text-sm leading-7 text-slate-700">積立額を変更した後も当初の4対1が残高比率と一致するとは限りません。市場の上下で構成比率も変わります。目標比率を決めた人は追加投資での調整を検討し、売却を伴う調整なら税と売買費用を別に確認します。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="教育・住宅資金を使う月から逆算する" />
      <p className="text-sm leading-7 text-slate-700">支払いまでの期間が短い資金をFANG+側へ集中させると、支出月に一時的な下落が重なったとき必要額を確保しにくくなります。家計の総合計画には「現在資産」「毎月額」「使う月」「一時支出」を一度ずつ置き、同じ教育費や住宅費を両商品の資金目標へ二重配分しないでください。どちらの商品でも株式市場全体が下落する時期があります。</p>
      <p className="text-sm leading-7 text-slate-700">例えば半年後の学費30万円に対し、使える円預金が20万円、残り10万円をFANG+の売却に頼る架空案では、支払日の評価額が10万円でも受渡しが納付後なら当日不足は10万円のままです。価格が8万円になれば税・売買費用を省いてもさらに2万円の不足です。預金20万円を学費と住宅費の両方へ割り当てません。金額は商品実績や値下がりの予測ではありません。</p>
      <p className="text-sm leading-7 text-slate-700">過去比較ではFANG+指数の公表前に遡及した値を実際の投信履歴と混ぜず、共通の実在期間と円建て条件を使います。基準価額に反映された信託報酬は追加で差し引きません。開始月別の好結果を将来の成功確率にしないでください。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="上乗せを目的にした金額か確認" />
      <p className="text-sm leading-7 text-slate-700">FANG+を足すなら「特定企業と分野の実質保有額を何円増やすか」を先に決めます。単に高い過去リターンを追うつもりなら、共通期間の分布と損失時の家計余力を確認してから判断します。予算の不足や一時支出は価格予測と切り離して、計画に明示できます。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/compare/orukan-vs-fangplus">共通期間の積立を比較</Link><span className="mx-2 text-slate-400">／</span><Link className="inline-block font-semibold text-[#236B8E] underline" href="/tools/plan">複数目標と支出月を計画する</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
