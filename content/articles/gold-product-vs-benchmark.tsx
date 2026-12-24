import Link from "next/link";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "gold-product-vs-benchmark",
  h1: "金価格と金ETFの過去積立は同じ？円換算・費用・権利を分ける",
  metaTitle: "金価格と金ETFの比較｜LBMA指標を購入可能な商品実績と混ぜない",
  metaDescription: "金地金、現物裏付けETF、金積立の商品ごとに費用と保有条件は違います。金の国際指標と円建て投資の残高を同一視しないための手順。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "商品比較",
  relatedGuides: ["gold-physical-etf-vs-futures", "gold-benchmark-usd-yen-fund-nav"],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="金の指標価格は、そのまま買付できた価格ではない" />
      <p className="text-sm leading-7 text-slate-700">LBMA Gold Priceはロンドンの金指標価格で、金地金を個人が売買した値段でも、国内の金投信や金ETFの基準価額でもありません。金現物裏付けETFでは信託や保管に関係する費用、取引市場での売買価格と基準価額の差があります。地金なら売買差や保管・保険費用を別に見ます。「金価格が上がった割合」をそのまま購入商品の利益率と呼ばないでください。</p>
      <SpecCard rows={[
        ["対象", "LBMA：金の国際ベンチマーク／現物裏付けETF：金地金の価格へ連動を目指す上場商品／金地金：現物保有"],
        ["費用", "ETFの継続費用と売買差、地金のプレミアム・保管・保険等は商品ごとに異なる。商品名を固定して資料で照合"],
        ["通貨", "国際指標の米ドル価格と国内で支払う円は別。換算日・為替と商品の為替ヘッジ有無を確認"],
        ["分配・期間", "金自体は株式の配当のような定期収入を生まない。各商品の設定日以降の実在期間で比較"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">出典：<a className="underline" href="https://www.lbma.org.uk/prices-and-data/lbma-precious-metal-prices">LBMA価格指標とデータ権利</a>、<a className="underline" href="https://www.gold.org/goldhub/how-to-invest">World Gold Councilの保有方法</a>。2026年12月確認。個別金ETFの経費率・分配は発行会社の最新商品資料で確認します。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="円の教育費を金の値上がりで確定させない" />
      <p className="text-sm leading-7 text-slate-700">たとえば米ドル建て金価格が変わらず、円／ドルが150円から135円になるなら、費用を無視した同量の金の円評価は90％になります。これは為替のみの架空の算数例です。逆に金価格が上がっていても、円換算や売却時の費用で必要額に届くとは限りません。数年以内に使う教育費・住宅資金を金の上昇だけで満たす計画にはしないでください。</p>
      <p className="text-sm leading-7 text-slate-700">同じ架空の為替条件で、金のドル価格が10％上がっても、円換算の倍率は1.10×（135÷150）＝0.99です。10％の値上がりと10％の円高を足し引きして「変化なし」とせず、費用前の円評価は当初の99％、つまり1％下がります。ETFや地金の売買差と税はさらに別です。特定商品の値動きや為替見通しを示す数値ではありません。</p>
      <p className="text-sm leading-7 text-slate-700">株式と金を併用しても、金が株式下落時に必ず値上がりする逆相関の保証はありません。生活費の支払月に必要な円現金と、価格変動を受ける投資残高は別欄に置きます。金商品の分配がない場合は、支出のために売却する口数と時点を確認します。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="過去系列の権利と商品の期間を確認" />
      <p className="text-sm leading-7 text-slate-700">LBMAは歴史的な価格表の取得・利用・再配布にライセンスが必要と説明しています。無料で画面に見える情報を取得できても、このサイトへ歴史的な月次データをコピーして公開してよいとは限りません。権利が確認できない金価格系列をサイトの公開計算へ載せず、許可された自身のデータだけ端末内で扱います。共有URLへ価格系列を埋め込まないでください。</p>
      <p className="text-sm leading-7 text-slate-700">金ETF、現物、金投信のいずれかを決めた後も、商品設定前に指標価格で買えたことにはなりません。同じ開始月と終了月の、同じ円建て、費用を反映した商品系列で比較します。過去に値下がりしなかった開始月の割合を将来成功確率として読み替えません。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="商品を決めてから支出計画に戻す" />
      <p className="text-sm leading-7 text-slate-700">金の保有量を増やす目的、株式以外の資産を加える目的、支出予定月の換金目的では必要な商品条件が変わります。現物地金と金ETFでは費用も保有方法も違うため、まず具体的な商品の目論見書と売買・換金条件を確かめます。その後に家計の目標月と必要な円額を決め、複数目標へ同じ残高を二重配分しないでください。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/tools/product-check">商品の費用・通貨・分配を確認</Link><span className="mx-2 text-slate-400">／</span><Link className="inline-block font-semibold text-[#236B8E] underline" href="/tools/own-data">利用権のある手元データを分析</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
