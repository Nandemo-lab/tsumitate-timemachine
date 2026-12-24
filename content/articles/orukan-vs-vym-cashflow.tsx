import Link from "next/link";
import { formatExpenseRatio } from "@/lib/funds";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "orukan-vs-vym-cashflow",
  h1: "オルカンとVYM、分配金で生活費を作る前に比べる資産残高",
  metaTitle: "オルカンとVYMの比較｜高配当ETFの受取と取り崩しの家計条件",
  metaDescription: "世界株の国内投信と米国高配当ETFを、配当利回りの高さだけで比較しない。分配、為替、費用、生活費の支払月と残高を同時に見ます。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "商品比較",
  relatedFunds: ["orcan", "vym"],
  relatedGuides: [],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="資産総額と毎月の現金は別の比較" />
      <p className="text-sm leading-7 text-slate-700">オルカンはMSCI ACWIに連動を目指す国内投信で、先進国と新興国の株式を広く対象とします。VYMは米国の高配当株を対象とするETFです。分配金を受け取る方式と必要額を自ら売却する方式を比べるときは、手元現金だけでなく、売却・分配後に残る保有資産も同じ日付で見ます。四半期のVYM分配金を毎月固定の生活費と同じには扱えません。</p>
      <SpecCard rows={[
        ["対象と重複", "オルカン：世界の大型・中型株／VYM：米国の高配当株。世界株にも米国配当企業は含まれる"],
        ["費用", `オルカン信託報酬 ${formatExpenseRatio("orcan")}／VYM経費率 ${formatExpenseRatio("vym")}。ETFの売買・外貨交換・税は別`],
        ["取引通貨", "オルカンは円で購入する国内投信／VYMは米ドル建て米国ETF。どちらも円の家計には為替が関係"],
        ["分配", "VYMには四半期の現金分配実績。オルカンは原則として分配抑制の方針だが将来の無分配保証ではない"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">出典：<a className="underline" href="https://advisors.vanguard.com/investments/products/vym/vanguard-high-dividend-yield-etf">Vanguard VYM商品資料</a>、<a className="underline" href="https://www.msci.com/indexes/index/892400/msci-acwi-index">MSCI ACWI</a>、<a className="underline" href="https://faq1.am.mufg.jp/answer/6745317d04b4dd5d0ebdc64c/">三菱UFJアセットマネジメント分配方針</a>。2026年12月確認。費用・分配頻度は各社最新資料で再確認します。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="生活費を分配金に合わせず、支出月から逆算" />
      <p className="text-sm leading-7 text-slate-700">たとえば家計の不足額が毎月発生しても、VYMの分配金は四半期ごとで、金額も毎回同じとは限りません。支出月の現金不足を避けるには、分配月と実際の入金月、ドルを円へ替える時点、税引後の受取額を確認し、足りない月の現金を別に確保します。直近の分配利回りを一年中同じ額の定期収入として固定しないでください。</p>
      <p className="text-sm leading-7 text-slate-700">架空に毎月の不足が3万円、VYMの四半期の円での分配手取が9万円でも、受取前の2か月には計6万円の現金が必要です。3か月目の受取が家賃引落しより後なら、引落時にはさらに3万円を先に準備します。四半期の総額を3分しても、各月の入金日を動かせません。9万円は実際の分配額や予測ではなく、分配後のETF評価額を分配前の残高として二重に足しません。</p>
      <p className="text-sm leading-7 text-slate-700">オルカンの積立を停止して一定額を売却する方法でも、必要額を自ら指定できる一方、下落相場では同じ現金額を得るために多くの口数を売ることがあります。VYMも価格下落や減配で同じリスクから自由ではありません。分配の受取と売却を、どちらも保有資産からの資金移動として比較します。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="総収益の系列をそろえる" />
      <p className="text-sm leading-7 text-slate-700">VYMの価格だけの系列と、オルカンの配当を内部で反映した基準価額を比べると、VYM側の分配金が抜けます。VYMを再投資する比較なら分配込み総収益と税・外貨交換条件を明示し、分配を生活費へ使う比較なら受取現金と残ったETF評価額を足して追います。オルカンの基準価額に反映済みの信託報酬を別途再控除しません。</p>
      <p className="text-sm leading-7 text-slate-700">VYMの設定は2006年、オルカンは後に設定された商品です。共通する実在期間のみを使い、指数の過去値で商品設定前を継ぎ足しません。開始月と取り崩し開始月を動かすと結果は変わるため、単一開始日の優劣だけでは決められません。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="積立後の使い方まで一度に確認" />
      <p className="text-sm leading-7 text-slate-700">分配金の現金受取を必要とするか、まず世界株で積立残高を作り支出期に取り崩すかは、使う月と税・費用によって変わります。VYMをオルカンへ加えると米国配当企業の上乗せになるため、地域分散が新たに増えるとは限りません。保有額の重複と家計の必要現金を別々に試します。</p>
      <p className="text-sm leading-7 text-slate-700">共通企業への投資額は、オルカン保有額×同社の比率とVYM保有額×同社の比率を足して確かめます。例えば架空にオルカン80万円のうち1％、VYM20万円のうち2％が同じ企業なら、実質保有額は8,000円＋4,000円＝1万2,000円です。比率は説明用で、運用会社が公表する同じ基準日の実際の保有明細へ置き換えます。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/compare/orukan-vs-vym">過去の同条件の積立を比較</Link><span className="mx-2 text-slate-400">／</span><Link className="inline-block font-semibold text-[#236B8E] underline" href="/tools/withdrawal">支出から取り崩し額を試算</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
