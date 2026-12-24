import Link from "next/link";
import { formatExpenseRatio } from "@/lib/funds";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "nasdaq100-vs-fangplus-weighting",
  h1: "NASDAQ100とFANG+を併用すると分散する？重み付けと重複を検証",
  metaTitle: "NASDAQ100とFANG+の重複｜100社と10社を足しても分散とは限らない",
  metaDescription: "NASDAQ100とFANG+の指数ルール、同一企業への二重投資、四半期の比率調整、投信費用と積立期間を公式資料で比較します。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "商品比較",
  relatedFunds: ["nasdaq100", "fangplus"],
  relatedGuides: ["nasdaq-fang-concentration", "fangplus-quarterly-reset-concentration"],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="銘柄数と配分ルールを同時に見る" />
      <p className="text-sm leading-7 text-slate-700">NASDAQ100はNasdaq市場上場の大型非金融企業を対象とし、時価総額を基礎に調整した重み付けです。NYSE FANG+は条件に沿って選ばれる大型のテクノロジー・関連企業10銘柄を、四半期の見直し時に各銘柄おおむね均等にします。「100社と10社だから110社に分散」とは数えられません。重なる企業への保有額が増えます。</p>
      <SpecCard rows={[
        ["指数", "NASDAQ100：大型非金融企業、修正時価総額加重／NYSE FANG+：関連セクターの10銘柄、定期的な等ウェイト化"],
        ["商品", "iFreeNEXT NASDAQ100インデックス／iFreeNEXT FANG+インデックス。指数そのものは購入できない"],
        ["費用", `前者の信託報酬 ${formatExpenseRatio("nasdaq100")}／後者 ${formatExpenseRatio("fangplus")}。実質的な投資費用は目論見書と運用報告書で確認`],
        ["通貨と分配", "両商品とも円で買う国内投信だが外国株価・為替の影響を受ける。分配方針と実績は各商品資料で別に確認"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">出典：<a className="underline" href="https://indexes.nasdaqomx.com/docs/Methodology_NDX.pdf">Nasdaq指数方法書</a>、<a className="underline" href="https://www.ice.com/publicdocs/data/NYSE_FANGplus_Index_Methodology.pdf">ICE指数方法書</a>、<a className="underline" href="https://www.daiwa-am.co.jp/funds/detail/3373/detail_top.html">NASDAQ100商品資料</a>、<a className="underline" href="https://www.daiwa-am.co.jp/funds/detail/3346/detail_top.html">FANG+商品資料</a>。2026年12月に指数・商品を確認。構成・費用は変動します。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="併用時の重複額を計算する" />
      <p className="text-sm leading-7 text-slate-700">例えばNASDAQ100投信とFANG+投信をそれぞれ同額買うと、FANG+の各企業にはその投信側の見直し時点で約10％ずつ配分されます。同じ企業がNASDAQ100にも含まれる場合、そこにNASDAQ100側の構成比率に応じた金額を加えます。四半期中は株価の変化でFANG+側も10％からずれるため、現在の比率を毎日一定とみなさないでください。</p>
      <p className="text-sm leading-7 text-slate-700">比較したい企業について「NASDAQ100保有額×その企業の比率＋FANG+保有額×その企業の比率」を計算し、合計投資額で割ると家計に占める集中度が分かります。これは特定の銘柄への推奨ではなく、既に保有している商品の同一企業リスクを確かめる方法です。指数資料の構成日と投信の保有明細の基準日をそろえる必要があります。</p>
      <p className="text-sm leading-7 text-slate-700">架空に両投信を各50万円保有し、共通する企業Aの比率がNASDAQ100側5％、FANG+側10％なら、Aへの概算額は2万5,000円＋5万円＝7万5,000円、二商品計100万円の7.5％です。FANG+側を増やすと、商品本数はそのままでもAへの金額が変わります。5％と10％は実際の企業構成や将来の保有比率を示す値ではありません。企業Aが片方にしかなければもう片方の比率を0として計算します。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="過去積立の共通期間と費用を固定する" />
      <p className="text-sm leading-7 text-slate-700">FANG+指数の公表前に遡及計算された指数値を、実際に買えた投信の履歴と同じものとして扱いません。両投信の設定後で、検証済みデータが共通して存在する開始月・終了月を使って比較します。基準価額に日々反映された信託報酬を、シミュレーション結果からもう一度差し引くと二重計上です。指数の配当込み・税引前の数値と、投信の費用控除後・円建て基準価額も混ぜません。</p>
      <p className="text-sm leading-7 text-slate-700">開始月を一つだけ選んで伸び率を比べるより、期間を固定して開始月をずらした分布と元本割れ時期を見てください。商品の価格下落率と積立資産の残高減少率は、途中の入金があるため同じ値ではありません。過去の分布を将来の成功確率として表示しません。</p>
      <p className="text-sm leading-7 text-slate-700">仮に月初1万円を入れた初月が+10％、翌月初にもう1万円を入れて翌月が−10％なら、期末は（1万円×1.10＋1万円）×0.90＝1万8,900円、元本は2万円です。商品の二か月の価格変化は1.10×0.90−1＝−1％ですが、この例の積立損益は−1,100円です。率と金額は順序の影響を示す仮定で、NASDAQ100やFANG+の過去値ではありません。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="追加購入を判断する前の確認" />
      <p className="text-sm leading-7 text-slate-700">分散を目的にFANG+を足す場合は、企業と業種の重複を先に数えます。値動きの異なる投資先を加える目的なら、この二つだけで地域も資産種類も広がりません。個別企業への集中を意図する場合にも、家計の支出予定までに資金を使うか、下落時に積立を続けられるかを併せて検討します。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/compare/nasdaq100-vs-fangplus">同じ開始月でNASDAQ100とFANG+を比較</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
