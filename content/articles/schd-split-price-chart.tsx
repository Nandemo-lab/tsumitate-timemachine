import Link from "next/link";
import { formatExpenseRatio } from "@/lib/funds";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "schd-split-price-chart",
  h1: "SCHDの株式分割前後をどう比較する？価格と配当の二重計上を防ぐ",
  metaTitle: "SCHDの3対1分割｜価格チャート・分配金・積立口数の読み方",
  metaDescription: "SCHDの2024年3対1分割は保有価値を3分の1にしたわけではありません。口数、基準価額、分配込みリターンを同じ単位で読む手順を整理します。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "データの読み方",
  relatedFunds: ["schd"],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="分割日の価格低下は資産の損失ではない" />
      <p className="text-sm leading-7 text-slate-700">Schwabの公式資料では、SCHDは2024年10月に3対1のETF株式分割を行いました。分割により保有口数は増え、一口当たりの基準価額は下がりましたが、分割そのものは保有総額を変えません。分割前の一口価格と分割後の一口価格をそのままつないで「急落した」と判定すると、購入判断も過去分析も誤ります。</p>
      <SpecCard rows={[
        ["商品と対象", "SCHD：米国配当株ETF。Dow Jones U.S. Dividend 100 Indexを参照し、配当実績と財務条件で企業を選ぶ"],
        ["分割", "2024年10月の3対1分割。一口当たり価格と口数を同じ係数で調整して残高を比較"],
        ["費用・通貨", `経費率 ${formatExpenseRatio("schd")}。米ドル建て取引、円評価額は為替変動を受ける`],
        ["分配", "現金分配の実績あり。分割調整と分配再投資調整は異なる操作"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">出典：<a className="underline" href="https://www.schwabassetmanagement.com/products/schd">Schwab SCHD商品資料・分割告知</a>、<a className="underline" href="https://www.spglobal.com/spdji/en/indices/dividends-factors/dow-jones-us-dividend-100-index/">S&P Dow Jones Indicesの参照指数</a>。2026年12月確認。最新の費用・保有銘柄は運用会社で確認します。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="口数と残高を同じ単位に直す" />
      <p className="text-sm leading-7 text-slate-700">仮に分割直前に10口を一口90ドルで保有していた場合、価値は900ドルです。3対1分割だけが起き、株価や為替が動かないなら、直後は30口・一口30ドルで同じ900ドルです。90ドルと30ドルを引いて60ドルの損失と呼びません。実際には市場価格が動くため、現実の前後日の差をすべて分割の影響と断定もしません。</p>
      <p className="text-sm leading-7 text-slate-700">積立記録を手入力でまとめるなら、分割前に買った口数だけを分割後単位へ換算するか、価格系列を遡及調整するか、どちらか一方に統一します。両方を3倍・3分の1に調整したうえで再び分割処理すると、実際の保有額から乖離します。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="分配込み収益と分割調整を混同しない" />
      <p className="text-sm leading-7 text-slate-700">価格の分割調整は一口の単位をそろえる作業です。分配込み総収益は受け取った分配金を再投資したと仮定するなど、収益の扱いを決める作業です。分割調整済みの価格系列でも、分配金がまだ含まれていない場合があります。分配込みの系列へ受取分配をもう一度足すと二重計上です。円建て結果を見るなら各月の換算日も揃えます。</p>
      <p className="text-sm leading-7 text-slate-700">このサイトのSCHD過去系列は参考品質で原典の月次検証が未完了です。分割前後を細かく遡る個人データは、出所、分割調整、分配、税・費用の定義を自分で確認してください。参考値を確定的な積立実績や将来の収益予想に用いません。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="手元データで検算する手順" />
      <p className="text-sm leading-7 text-slate-700">分割の前月・当月・翌月の各時点について、購入口数、分割後換算口数、一口の調整済み価格、受取分配金を別々に並べ、最後に残高を計算します。元本は実際に支払った円額の合計です。分割で口数だけが増えても元本を増やしません。分配再投資には別途の買付として元本の扱いを明示します。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/tools/own-data">権利条件を確認した手元系列を端末内で分析</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
