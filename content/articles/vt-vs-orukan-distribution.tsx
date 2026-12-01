import Link from "next/link";
import { formatExpenseRatio } from "@/lib/funds";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "vt-vs-orukan-distribution",
  h1: "VTとオルカン、全世界株の分配金をどう扱う？ETFと投信の積立比較",
  metaTitle: "VTとオルカンの違い｜分配金の再投資、費用、通貨を積立前に確認",
  metaDescription: "VTとオルカンはともに世界株を対象としますが、対象企業の規模、分配金の受取と再投資、取引通貨が異なります。同条件で積立結果を読む手順を整理します。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "商品比較",
  relatedFunds: ["vt", "orcan"],
  relatedGuides: ["ftse-all-world-vs-global-all-cap"],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="世界株を選んだ後に残る、現金の扱い" />
      <p className="text-sm leading-7 text-slate-700">VTは米国上場ETF、オルカンは国内の投資信託です。世界株という名前だけで同じ買い方にはなりません。毎月の買付を続けたい人は、分配金を現金で受け取った後にも同じ資金を株式へ戻すのか、生活費に使うのかを先に決めます。受取を使う計画と全額再投資の過去リターンを、そのまま同じ将来残高として読まないためです。</p>
      <SpecCard rows={[
        ["対象範囲", "VT：FTSE Global All Capの先進国・新興国の大型・中型・小型株／オルカン：MSCI ACWIの先進国・新興国の大型・中型株"],
        ["取引と通貨", "VT：米国市場のETFを米ドル建てで取引／オルカン：国内投信を円で購入・換金。いずれも円評価には海外通貨の変動が影響"],
        ["費用の種類", `VTの経費率 ${formatExpenseRatio("vt")}／オルカンの信託報酬 ${formatExpenseRatio("orcan")}。外貨売買、売買差額、税などは別に確認`],
        ["分配", "VTは四半期の分配実績あり。オルカンは原則として分配を抑制する方針で、将来の無分配を保証しない"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">対象範囲の根拠：<a className="underline" href="https://advisors.vanguard.com/investments/products/vt/vanguard-total-world-stock-etf">Vanguard VT商品資料</a>、<a className="underline" href="https://www.msci.com/indexes/index/892400/msci-acwi-index">MSCI ACWI公式説明</a>。費用と分配方針は2026年12月確認の各運用会社資料を参照。構成と費用は変更されます。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="分配の再投資を忘れると比較は歪む" />
      <p className="text-sm leading-7 text-slate-700">VTの分配金を受け取って現金のまま残すなら、ETFの基準価額だけを追う比較になります。一方、分配金を再び買い付けるなら、買付時点、外貨交換と注文の費用、受取時と再投資時の税扱いまで家計の資金移動として考えます。オルカンの分配抑制方針は、運用の利益がないことを意味しません。ファンド内部の収益と個人への現金分配を分けてください。</p>
      <p className="text-sm leading-7 text-slate-700">例えば毎月の積立予算が一定なら、VTに生じた分配金を翌月の予算へ加える場合と、手元の現金として確保する場合では投入元本と途中の現金残高が違います。過去比較では「分配込みか」「円換算をいつしたか」「税引前か」を両側でそろえます。経費率だけを一度合計資産から引く操作は、基準価額の費用を二重計上するおそれがあります。</p>
      <p className="text-xs leading-6 text-slate-600">分配資料：<a className="underline" href="https://advisors.vanguard.com/investments/products/vt/vanguard-total-world-stock-etf">Vanguard VT Distribution</a>、<a className="underline" href="https://faq1.am.mufg.jp/answer/6745317d04b4dd5d0ebdc64c/">三菱UFJアセットマネジメントの分配方針</a>。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="過去期間の長さをそろえて確認する" />
      <p className="text-sm leading-7 text-slate-700">VTの設定日は2008年、オルカンの設定はその後です。指数の過去値が長く存在しても、商品を買えなかった期間を実際の投信の積立履歴として継ぎ足せません。同じ開始月と終了月にそろえ、指数値・ETFの市場価格・ETF基準価額・国内投信基準価額のどれを使うか確認します。過去の勝敗は、異なる開始月で逆転し得ます。</p>
      <p className="text-sm leading-7 text-slate-700">このサイトの比較画面では検証済み月次系列の品質と対象期間を確認し、同じ円建て・同じ毎月額で比較してください。手元で取得した実績データがある場合は、<Link className="underline text-[#236B8E]" href="/tools/own-data">手元データ分析</Link>で端末内だけで確認します。手元系列を共有URLや将来利回りへ写す必要はありません。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="どちらが家計の運用方法に合うか" />
      <p className="text-sm leading-7 text-slate-700">自動積立と円での予算管理を優先するなら、国内投信の取扱条件が重要です。米国市場でのETF取引と分配金の現金受取を使いたいなら、VTの注文方法・外貨・受取税を確認します。世界株としての広さに加え、小型株の有無は異なりますが、企業数だけで将来の優劣は決まりません。双方を併用する際は同じ企業への重複投資が増えるため、投資額を足して地域・企業への配分を見ます。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/compare/vt-vs-orukan">VTとオルカンを同条件で比較する</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
