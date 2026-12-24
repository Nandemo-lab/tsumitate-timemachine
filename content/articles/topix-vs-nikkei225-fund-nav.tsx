import Link from "next/link";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "topix-vs-nikkei225-fund-nav",
  h1: "TOPIXと日経平均の投信、指数の上げ幅だけで選ばないための比較",
  metaTitle: "TOPIXと日経225｜株価平均と時価総額、投信基準価額の違い",
  metaDescription: "二つの国内株指数の重み付けと実際の投資信託の費用・分配を区別。同じ円建てでも指数ポイント差で積立成果は比べられません。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "指数と商品",
  relatedGuides: ["topix-vs-nikkei225-weighting"],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="同じ日本株でも、企業の重みが違う" />
      <p className="text-sm leading-7 text-slate-700">JPXが算出するTOPIXは日本株市場を広く対象に、浮動株調整時価総額で企業の比率を付けます。日経平均株価（日経225）は東証プライムの225銘柄を対象にする株価平均型です。指数のポイント水準や構成銘柄数だけを見ても、家計にある特定企業の円建て持分は分かりません。購入する投信の組入明細で、同じ基準日の企業比率を比較します。</p>
      <SpecCard rows={[
        ["指数", "TOPIX：浮動株調整時価総額加重／日経225：株価平均型。構成・調整の規則は各算出者の方法書を参照"],
        ["商品", "比較例：eMAXIS Slim国内株式（TOPIX）と国内株式（日経平均）。いずれも円で購入する国内株投信"],
        ["費用", "二商品の最新交付目論見書の信託報酬と運用報告書の総経費を別々に確認。価格指数のポイント差は費用を示さない"],
        ["分配・期間", "各投信の決算と分配方針を確認し、両商品が設定された後の共通期間だけで基準価額を比較"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">公式資料：<a className="underline" href="https://www.jpx.co.jp/english/markets/indices/topix/index.html">JPX TOPIX</a>、<a className="underline" href="https://indexes.nikkei.co.jp/en/nkave/index/profile">日経指数 日経225</a>、<a className="underline" href="https://www.am.mufg.jp/pdf/seimokuromi/252634/252634_20250725.pdf">運用会社のTOPIX投信目論見書</a>。2026年12月確認。商品費用は変動し得るため最新の目論見書を優先。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="二本の投信にある同じ企業を数える" />
      <p className="text-sm leading-7 text-slate-700">例えばTOPIX投信60万円と日経225投信40万円を保有し、ある企業がそれぞれの最新組入で仮に2％・5％なら、家計のその企業への持分は60万円×2％＋40万円×5％＝3万2000円です。両指数に採用されても企業は一社です。例の比率は実際の構成比ではなく、計算方法の説明です。指数間の企業重複は保有資産の分散先を増やしません。</p>
      <p className="text-sm leading-7 text-slate-700">TOPIXだけ、日本株だけで株式資産を構成すれば、海外の企業へ直接投資する地域分散にはなりません。国内企業に海外売上があることと海外の株式を持つことも別です。必要な地域・業種をどの保有商品が担うか、家計全体で整理します。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="指数の価格値と投信残高をそろえる" />
      <p className="text-sm leading-7 text-slate-700">TOPIXには価格指数と配当込み指数があり、日経225にも配当込みの派生指数があります。日々のニュースに出るポイント増減を、投信の費用控除後・分配反映後の残高に直接貼り付けないでください。両投信の設定後に共通する月を使い、同じ毎月額、買付日、円建て基準価額をそろえます。目論見書記載の信託報酬が基準価額に反映済みなら再度差し引きません。</p>
      <p className="text-sm leading-7 text-slate-700">指数の過去値を比較用データとして利用する場合には、JPXと日経それぞれの利用条件も確認します。このサイトは権利確認のない歴史系列を公開用の積立実績として転載しません。手元データ分析では本人が利用できる系列の条件を端末内で確かめます。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="円で使う予定の資金も区別する" />
      <p className="text-sm leading-7 text-slate-700">国内株投信を円で持っていても、将来の教育費や住宅頭金が必ず確保できるわけではありません。支払いの月に二商品とも下落する可能性があります。支出を先に置き、売却候補の金額と現金で確保する金額を分けてから積立額を決めます。指数の名称より、支払月までの余裕と実際に保有する企業の比率が重要です。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/tools/product-check">手元の二商品の目論見書を照合</Link><span className="mx-2 text-slate-400">／</span><Link className="inline-block font-semibold text-[#236B8E] underline" href="/tools/own-data">許諾済み系列を端末内で比較</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
