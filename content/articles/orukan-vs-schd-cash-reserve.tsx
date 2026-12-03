import Link from "next/link";
import { formatExpenseRatio } from "@/lib/funds";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "orukan-vs-schd-cash-reserve",
  h1: "オルカンとSCHD、老後の現金準備に配当をどう使う？",
  metaTitle: "オルカンとSCHDの比較｜分配金と生活費の時期をそろえる",
  metaDescription: "世界株の国内投信と米国配当株ETFを、受取頻度だけで選ばない。必要月の現金、重複する米国株、費用と共通の過去期間を整理します。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "商品比較",
  relatedFunds: ["orcan", "schd"],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="配当株ETFでも支出月の現金を保証しない" />
      <p className="text-sm leading-7 text-slate-700">SCHDはDow Jones U.S. Dividend 100 Indexを参照し、配当実績と財務指標で選ばれた米国企業へ投資するETFです。オルカンは先進国・新興国株式を対象とする国内投信。SCHDの分配実績があっても、月々の家賃や介護費の支払日に必要額が必ず入るわけではありません。定期的な現金支出を支えるには、入金までの手元資金を別に確保しておきます。</p>
      <SpecCard rows={[
        ["対象", "オルカン：世界の大型・中型株／SCHD：米国の配当実績・財務条件で選ぶ株式。米国企業の重複あり"],
        ["費用", `オルカン信託報酬 ${formatExpenseRatio("orcan")}／SCHD経費率 ${formatExpenseRatio("schd")}。ETF売買と為替・税は別`],
        ["通貨", "オルカンは円購入だが外貨の影響を受ける／SCHDは米ドル建てETFで円の受取額は為替に左右される"],
        ["分配", "SCHDの現金分配と、オルカンの原則分配抑制方針は別。分配額は今後変わり得る"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">出典：<a className="underline" href="https://www.schwabassetmanagement.com/products/schd">Schwab SCHD</a>、<a className="underline" href="https://www.spglobal.com/spdji/en/indices/dividends-factors/dow-jones-us-dividend-100-index/">指数提供元の選定ルール</a>、<a className="underline" href="https://faq1.am.mufg.jp/answer/6745317d04b4dd5d0ebdc64c/">オルカンの分配方針</a>。2026年12月確認。最新費用と分配実績は発行会社へ。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="「配当を使う」と「売却して使う」を同じ表で" />
      <p className="text-sm leading-7 text-slate-700">家計に必要な現金がある月は、SCHDなら分配受取額と足りない分を補う売却額、オルカンなら売却して用意する額を、それぞれ同じ円で記録します。両方とも期首の保有資産から受け取った現金と期末の残高を並べることが大切です。SCHDの分配金を足しながら、分配前のETF価値も維持されたままにすると資産を二重に数えます。</p>
      <p className="text-sm leading-7 text-slate-700">架空に月末の介護費20万円、支払前に使える預金8万円があるとします。SCHDの分配手取3万円が支払前に円で着金済みなら、残り9万円を売却手取などで用意します。同じ3万円が翌月着金なら当月不足は12万円で、翌月の入金を当月の現金へ前借りしません。分配金や売却手取は例示で、ETFの実績や将来の分配額ではありません。オルカンを売却する案も同じ支払日と預金8万円から比べ、売却注文日と受渡日を確認します。</p>
      <p className="text-sm leading-7 text-slate-700">配当企業は値下がりしない、という保証もありません。企業側の減配や株価下落、円高による受取円額の減少が重なる月にも支出が続きます。現金の不足分を株式の強制売却に頼る計画なら、支出前に余裕資金と別のシナリオを見ます。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="過去比較の品質表示を確認" />
      <p className="text-sm leading-7 text-slate-700">当サイトのSCHD系列は原典検証を完了していない参考品質です。過去の積立残高や下落耐性の優劣を確定的に判定せず、一次資料で商品属性を確認するための比較として読んでください。オルカンとの商品設定日・基準日・分配再投資条件も違います。指数の遡及値をSCHDやオルカンの実購入履歴として継ぎ足しません。</p>
      <p className="text-sm leading-7 text-slate-700">仮に月末の残高だけを比較すると、分配を生活費へ使った側は資産が小さく見えます。累計の現金受取と途中支出も記録しないと、同じ家計条件での比較になりません。参考系列の差を将来の成功確率に換算しないでください。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="家計の支払い時点へ戻す" />
      <p className="text-sm leading-7 text-slate-700">積立を続けている期間は地域分散と米国配当株の上乗せ目的を、生活費を受け取り始める期間は円の支出月・現金確保額を確認します。SCHDを追加するだけではオルカン内の米国株との重複がなくなりません。商品の買付条件、課税口座とNISA口座の違いは利用先の正式資料も確認してください。</p>
      <p className="text-sm leading-7 text-slate-700">重複を確かめる場合は、両商品の最新の組入銘柄表で同一企業を照合し、保有金額×各商品内の企業比率で足します。例えば架空にオルカン60万円とSCHD40万円を持ち、ある企業の比率がそれぞれ1%と3%なら、その企業への概算投資額は6,000円＋1万2,000円＝1万8,000円です。割合と金額は計算の説明用であり、実際の構成比率を示しません。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/compare/orukan-vs-schd">二商品を品質表示付きで見る</Link><span className="mx-2 text-slate-400">／</span><Link className="inline-block font-semibold text-[#236B8E] underline" href="/tools/withdrawal">必要な円支出から取り崩しを試す</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
