import Link from "next/link";
import { formatExpenseRatio } from "@/lib/funds";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "eem-index-tax-difference",
  h1: "EEMと新興国指数の騰落率が違う理由は費用だけ？税と価格の条件",
  metaTitle: "EEMとMSCI新興国指数の差｜ETF費用・課税要因・分配を確認",
  metaDescription: "新興国ETFのEEMは指数と完全一致しません。iShares公式が示す税費用要因、ETFのNAVと市場価格、分配と円換算の違いを整理します。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "データの読み方",
  relatedFunds: ["emerging"],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="指数の収益率はETFの受取額ではない" />
      <p className="text-sm leading-7 text-slate-700">iShares MSCI Emerging Markets ETF（EEM）はMSCI Emerging Markets Index（Net）への連動を目指します。iSharesはEEMの総収益が参照指数と異なり得る理由の一つとして、ETF内で発生するキャピタルゲイン課税の計上を挙げています。これに商品費用と売買価格・基準価額の差も加わり得ます。「指数が何％上がったから自分のETFも同率」とは扱わないでください。</p>
      <SpecCard rows={[
        ["対象", "EEMは新興国の大型・中型株を対象とする米国上場ETF。参照はMSCI Emerging Markets Index（Net）"],
        ["費用", `EEM経費率 ${formatExpenseRatio("emerging")}。市場売買の差額、外貨交換、個人口座の税は別`],
        ["価格・通貨", "ドル建てのETF市場価格、ドル建てNAV、円建て口座評価額は定義と換算時点が異なる"],
        ["分配・期間", "半期の分配スケジュール。EEM設定後の実際の履歴と指数のそれ以前の値は分ける"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">公式資料：<a className="underline" href="https://www.ishares.com/us/products/239637/ishares-msci-emerging-markets-etf-eem">BlackRock EEM商品ページ（収益率差と費用・分配）</a>、<a className="underline" href="https://www.msci.com/indexes/index/891800/msci-emerging-markets-index">MSCI新興国指数</a>。2026年12月確認。市場価格や費用は基準日ごとに変化します。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="三つの価格を一つの線に混ぜない" />
      <p className="text-sm leading-7 text-slate-700">指数は運用可能な比較目標、ETFのNAVは保有資産の一口当たり評価、市場価格は取引所で実際に売買される価格です。市場価格がNAVより高い日や低い日もあります。円口座での最終評価には為替換算も加わります。異なる二商品を比較するときは同じ終値時点、同じ分配再投資条件、同じ円換算日を選んでください。</p>
      <p className="text-sm leading-7 text-slate-700">例えば指数のドル建て上昇率からEEMの経費率だけを引いて投資家の円建て収益を作ると、税、追随誤差、売買価格、為替が抜けます。逆にETFの費用控除後NAVから経費率を重ねて差し引くと二重計上です。何の系列から出発したかを記録します。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="分配と税を誰の負担として読むか" />
      <p className="text-sm leading-7 text-slate-700">iSharesの注記にあるファンド内の税要因は、保有者の口座で生じる課税と同じ項目ではありません。ETFが分配した後に個人が負担する税や外貨交換は口座の条件で変わります。商品NAVの計算、分配再投資の総収益、個人が手元に受け取る円額を三段階に分ければ、同じ税を二度引いたり、分配を二度足したりする誤りを防げます。</p>
      <p className="text-sm leading-7 text-slate-700">EEMの分配は半年ごとの実績がありますが、同じ金額の継続支払いではありません。将来の生活費にあてるなら、分配日と円での不足月を別に計画します。分配を現金化する案と再投資する案の元本・期末残高は同じ条件で並べます。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="期間と資料をそろえて検証" />
      <p className="text-sm leading-7 text-slate-700">EEMの設定日は2003年です。指数のそれ以前の履歴をETFの実購入実績と呼ばず、投資家が保有できた共通期間へ比較対象をそろえます。比較商品の目論見書や商品ページで、追跡指数がネット収益かグロスか、表示がNAVか市場価格か、分配再投資かを確認してください。手元の歴史系列は利用権を確認したものだけ端末内で扱います。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/compare/india-vs-emerging">EEMを同条件の積立比較で確認</Link><span className="mx-2 text-slate-400">／</span><Link className="inline-block font-semibold text-[#236B8E] underline" href="/tools/own-data">手元の許諾済み系列を照合</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
