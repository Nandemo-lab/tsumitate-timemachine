import Link from "next/link";
import { formatExpenseRatio } from "@/lib/funds";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import type { ArticleMeta } from "@/lib/article-pages";

export const meta: ArticleMeta = {
  slug: "voo-vs-domestic-sp500-fund",
  h1: "VOOと国内S&P500投信、指数が同じでも積立残高が違う理由",
  metaTitle: "VOOとeMAXIS Slim米国株式｜同じS&P500でも費用と分配が違う",
  metaDescription: "米国ETFのVOOと国内S&P500投信で、対象指数をそろえて商品形態だけを比較。分配、円換算、費用と共通の過去期間を確認します。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-12-02",
  category: "商品比較",
  relatedFunds: ["sp500"],
};

export default function ArticleContent({ meta: article }: { meta: ArticleMeta }) {
  return <div className="space-y-10">
    <GuideEeat lastUpdated={article.lastUpdated} />
    <section className="space-y-4">
      <SectionHeading index={0} title="指数の対象をそろえて商品だけ比べる" />
      <p className="text-sm leading-7 text-slate-700">Vanguard S&P 500 ETF（VOO）とeMAXIS Slim米国株式（S&P500）は、いずれもS&P500指数への連動を目指す商品です。S&P500は米国の大型企業を対象にします。しかしVOOは米国市場で売買するETF、後者は日本で円から買い付ける投資信託です。同じ指数だから手元の円建て受取額まで同じとは考えません。</p>
      <SpecCard rows={[
        ["投資対象", "双方ともS&P500の米国大型企業を参照。商品ごとの組入・追随誤差は同一とは限らない"],
        ["費用", `VOOの経費率は2026年4月資料で0.03％、国内投信の信託報酬は${formatExpenseRatio("sp500")}。外貨交換・ETF売買差と税は別`],
        ["通貨", "VOOは米ドルで注文・受取／国内投信は円で注文。円評価にはどちらも米国株価と為替が影響"],
        ["分配", "VOOは四半期の分配実績。国内投信は分配方針と実績を目論見書・決算資料で確認"],
      ]} />
      <p className="text-xs leading-6 text-slate-600">出典：<a className="underline" href="https://advisors.vanguard.com/investments/products/voo/vanguard-sp-500-">Vanguard VOO商品資料</a>、<a className="underline" href="https://emaxis.am.mufg.jp/fund/253266.html">三菱UFJアセットマネジメントの商品資料</a>、<a className="underline" href="https://www.spglobal.com/spdji/en/indices/equity/sp-500/">S&P 500公式指数</a>。2026年12月確認。費用は各商品の最新目論見書を優先。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={1} title="分配金を再投資するか使うかで残高が変わる" />
      <p className="text-sm leading-7 text-slate-700">VOOの分配金を証券口座で受け取り、現金として使うなら、保有ETFの評価額と累計の現金受取を別々に記録します。分配を再投資した指数の総収益と比べるなら、その分配でVOOを追加購入した時期、税と外貨の端数も考慮します。国内投信の基準価額はファンド内部の運用費用や分配方針を反映します。片方の分配だけを現金として除いた表と、もう片方の再投資込みの表を比べないでください。</p>
      <p className="text-sm leading-7 text-slate-700">架空に分配前のVOO評価額が100万円、分配後の評価額が99万円、税や他の値動きを省いた円での分配受取が1万円なら、合計は100万円です。99万円だけで「1万円損した」、受取1万円だけで「1万円儲けた」とは判定できません。再投資する案では実際の税引後の現金で何口をいつ購入できたかを別に記録します。額はVOOの分配実績ではありません。</p>
      <p className="text-sm leading-7 text-slate-700">ETFの経費率と国内投信の信託報酬は年率表示ですが、価格系列の採用によってすでに費用を反映しています。費用控除後のVOOのNAVと投信基準価額を用いたうえで両率をさらに月々差し引けば二重計上です。外貨交換や売買差は基準価額とは別の個人取引条件です。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={2} title="過去積立の比較期間を合わせる" />
      <p className="text-sm leading-7 text-slate-700">指数の長い履歴があることと、VOOや国内投信を昔から購入できたことは別です。両商品が存在した共通開始月から、同じ円の拠出額・同じ終了月で比べます。VOOのETF基準価額、市場価格、分配再投資後の総収益のどれを選んだかを明記し、国内投信の円建て基準価額と通貨・税条件を合わせます。</p>
      <p className="text-sm leading-7 text-slate-700">このサイトのS&P500積立計算は国内投信の検証済み系列です。VOOの購入履歴ではありません。VOOの月次データの利用条件を確認できた場合だけ手元データ分析へ読み込み、公開用の比較値として無断流用しません。</p>
    </section>
    <section className="space-y-4">
      <SectionHeading index={3} title="実際に続けられる買付方法で選ぶ" />
      <p className="text-sm leading-7 text-slate-700">自動の定額積立や端数の管理を重視する場合と、ETFの市場注文と分配金の現金受取を使う場合では操作の負担が違います。費用率の差だけでなく、毎月の注文単位、受取分配、売却して円に戻す時点まで家計の条件に置いて比較してください。どちらも株価と為替の下落時に必要な支払額を保証しません。</p>
      <p className="text-sm leading-7 text-slate-700">例えば毎月の円予算3万円に対し、VOOの注文単位の都合でETF購入に使えない現金が残る月なら、口座の円・ドル現金も資産に含めて比較します。投信側へ3万円を全額拠出するモデルとVOO側のETF購入分だけを並べて成績差と呼びません。購入単位・為替・手数料は本人の証券会社の取引条件で確認します。</p>
      <Link className="inline-block font-semibold text-[#236B8E] underline" href="/fund/sp500">国内S&P500投信の条件を見る</Link><span className="mx-2 text-slate-400">／</span><Link className="inline-block font-semibold text-[#236B8E] underline" href="/tools/own-data">VOOの利用権を確認した系列を端末内で分析</Link>
    </section>
    <DisclaimerBar />
  </div>;
}
