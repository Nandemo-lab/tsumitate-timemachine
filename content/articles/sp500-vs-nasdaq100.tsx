import Link from "@/components/layout/HeldScopeLink";
import {
  CheckCircle2,
  AlertTriangle,
  Flag,
  Cpu,
  ArrowRight,
} from "lucide-react";
import { formatExpenseRatio } from "@/lib/funds";
import { NISA_LIMITS, formatManEn, NISA_SYSTEM_DISCLAIMER } from "@/lib/nisa";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import ArticleToc from "@/components/articles/ArticleToc";
import PrincipalDecision from "@/components/articles/PrincipalDecision";
import type { ArticleMeta } from "@/lib/article-pages";

// ─── メタデータ ────────────────────────────────────────────────────────────

export const meta: ArticleMeta = {
  slug: "sp500-vs-nasdaq100",
  h1: "S&P500とNASDAQ100どっち？集中・費用・家計の期限を比較",
  metaTitle: "S&P500とNASDAQ100どっち？集中・費用・確認点を比較",
  metaDescription:
    "S&P500とNASDAQ100の対象業種・銘柄集中・費用・新NISAでの取扱いを整理。同じ月額の元本と重複企業への持分を確認します。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-07-03",
  category: "比較コラム",
  ogFundA: "sp500",
  ogFundB: "nasdaq100",
  ogYear: 2020,
  ogMonth: 1,
  ogAmount: 30000,
  relatedFunds: ["sp500", "nasdaq100"],
  relatedGuides: [
    "sp500-booraku-taisho",
    "nisa-beginner",
    "orukan-ippon-de-ii",
    "index-shippai-pattern",
    "nisa-wariate-osusume",
  ],
};

// ─── シミュレーションデータ ─────────────────────────────────────────────────


// ─── 目次 ────────────────────────────────────────────────────────────────────

const TOC = [
  "先に確認する3つの違い",
  "S&P500とは？特徴と仕組み",
  "NASDAQ100とは？特徴と仕組み",
  "S&P500とNASDAQ100の違いを比較",
  "拠出元本と商品選択の判断条件",
  "暴落時の動き方の違い",
  "新NISAで確認する条件",
  "購入前に2商品を並べて確認",
  "NASDAQ100側の条件",
  "商品と家計の条件を自分で確認",
];

// ─── 記事コンテンツコンポーネント ────────────────────────────────────────────

export default function ArticleContent({ meta }: { meta: ArticleMeta }) {
  return (
    <div className="space-y-10">

      {/* E-E-A-T */}
      <GuideEeat lastUpdated={meta.lastUpdated} />

      <ArticleToc titles={TOC} />

      {/* 0. 結論 */}
      <section id="section-0" className="space-y-4">
        <SectionHeading index={0} title="先に確認する3つの違い" />
        <div className="rounded-xl bg-indigo-500/8 border border-indigo-500/20 p-5 space-y-3">
          <p className="text-sm font-bold text-[#236B8E]">先に結論をお伝えします。</p>
          <ul className="space-y-2">
            {[
              "対象範囲：S&P500は米国大型株の全業種、NASDAQ100は金融を除く大型株が中心",
              "重複：上位銘柄が重なるため、2本の本数だけで地域や業種の分散は判断できない",
              "家計：同じ元本でも重複する企業への投資額と使用時期を確認する",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-[#236B8E] flex-shrink-0 mt-0.5" />
                {t}
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 leading-relaxed pt-1">
            ※ S&amp;P500は米国企業、NASDAQ100はナスダック上場の国内外の非金融企業を対象とします。両商品とも米国大型株の重複を調べ、上場市場だけで地域分散を判断しません。
          </p>
        </div>
      </section>

      {/* 1. S&P500とは */}
      <section id="section-1" className="space-y-4">
        <SectionHeading index={1} title="S&P500とは？特徴と仕組み" />
        <p className="text-sm text-slate-700 leading-relaxed">
          S&P500は、米国の代表的企業500社で構成される株価指数です。アップル・マイクロソフト・エヌビディア・アマゾン・メタといった大型企業に加え、金融・ヘルスケア・生活必需品など全業種をカバーします。本記事では「eMAXIS Slim米国株式（S&P500）」を比較対象にしています。
        </p>
        <SpecCard rows={[
          ["対象", "米国大型株500社（全業種）"],
          ["銘柄数", "約500銘柄"],
          ["業種分散", "全業種に分散"],
          ["信託報酬", formatExpenseRatio("sp500")],
          ["新NISA対応", "つみたて投資枠・成長投資枠ともに対象"],
        ]} />
        <p className="text-sm text-slate-600 leading-relaxed">
          金融・ヘルスケアなど非テクノロジー業種も含み、NASDAQ100より対象業種と銘柄数が広い指数です。NASDAQ100には米国外の上場企業も入り得ます。国内の円建て投信を比較するときは、組入株式の値動きと為替換算の影響を分けて確認します。
        </p>
      </section>

      {/* 2. NASDAQ100とは */}
      <section id="section-2" className="space-y-4">
        <SectionHeading index={2} title="NASDAQ100とは？特徴と仕組み" />
        <p className="text-sm text-slate-700 leading-relaxed">
          NASDAQ100は、ナスダック市場に上場する国内外の非金融企業のうち大型の約100社を対象とする指数です。情報技術など一部業種と上位銘柄の比率が高く、日本では「iFreeNEXT NASDAQ100インデックス」などが連動を目指します。
        </p>
        <SpecCard rows={[
          ["対象", "ナスダック上場の国内外の非金融大型企業"],
          ["銘柄数", "約100銘柄"],
          ["業種分散", "情報技術など一部業種への比率が高い。構成比は基準日で変動"],
          ["信託報酬", formatExpenseRatio("nasdaq100")],
          ["新NISA対応", "つみたて投資枠・成長投資枠ともに対象"],
        ]} />
        <p className="text-sm text-slate-600 leading-relaxed">
          NASDAQ100はナスダック上場の非金融大型企業を対象とします。金融株を含むS&amp;P500よりも対象業種と上位企業への集中度が高い構造です。購入前に運用会社の最新の保有明細で共通企業とその比率を確認し、二本に分けた金額を合算してください。
        </p>
      </section>

      {/* 3. 比較表 */}
      <section id="section-3" className="space-y-4">
        <SectionHeading index={3} title="S&P500とNASDAQ100の違いを比較" />
        <div className="rounded-xl overflow-hidden border border-[#D9E3E8]">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F4F7F8]">
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-600 w-1/3">項目</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-orange-600">
                  <Flag className="h-3 w-3 inline mr-1" />S&P500
                </th>
                <th className="text-left px-4 py-3 text-xs font-bold text-violet-400">
                  <Cpu className="h-3 w-3 inline mr-1" />NASDAQ100
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {[
                ["投資対象",   "米国大型株500社",          "ナスダック上場の国内外の非金融大型企業"],
                ["銘柄数",     "500銘柄",                  "100銘柄"],
                ["業種分散",   "金融を含む複数業種",         "金融を除く。情報技術などの比率が高い"],
                ["リスク",     "株式・為替・集中度を確認",   "株式・為替・上位銘柄集中度を確認"],
                ["重複の確認", "上位銘柄を合算", "上位銘柄を合算"],
                ["信託報酬",   formatExpenseRatio("sp500"), formatExpenseRatio("nasdaq100")],
                ["NISA対応",   "○ つみたて・成長両対応",    "○ つみたて・成長両対応"],
              ].map(([k, a, b]) => (
                <tr key={k} className="hover:bg-white transition-colors">
                  <td className="px-4 py-3 text-xs text-slate-600 font-medium">{k}</td>
                  <td className="px-4 py-3 text-xs text-slate-700">{a}</td>
                  <td className="px-4 py-3 text-xs text-slate-700">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">
          ※拠出元本は商品間で同じ条件にそろえますが、運用後の評価額や年中の最大下落率は示しません。信託報酬はサイト共通の商品定義を参照し、最新値は各運用会社の交付目論見書でも確認してください。
        </p>
        <p className="text-xs text-slate-600 leading-relaxed">
          指数の対象範囲は<a href="https://indexes.nasdaq.com/Index/Overview/NDX" target="_blank" rel="noopener noreferrer" className="underline">Nasdaq公式の指数概要</a>、比較対象の国内投信は<a href="https://www.daiwa-am.co.jp/funds/detail/3373/detail_top.html" target="_blank" rel="noopener noreferrer" className="underline">大和アセットマネジメントの商品資料</a>で確認できます。上位銘柄の重複率や業種比率は基準日で変わるため、固定値を置いていません。
        </p>
        <p className="text-sm text-slate-700 leading-relaxed">
          二本の指数連動商品をそれぞれ50万円保有する架空例で、共通するある企業の比率がS&amp;P500側5％、NASDAQ100側8％なら、その企業への概算額は2万5,000円＋4万円＝6万5,000円で、合計100万円の6.5％です。5％と8％は実際の構成比率ではありません。商品を二本に分けても、この企業への投資額は合算して確認します。実際の比率と重複銘柄は同じ基準日の運用会社の保有明細で照合してください。
        </p>
      </section>

      {/* 4. 入金元本と判断条件（第三者の過去系列を使用しない） */}
      <section id="section-4" className="space-y-4">
        <SectionHeading index={4} title="拠出元本と商品選択の判断条件" />
        <PrincipalDecision
          products={["S&P500", "NASDAQ100"]}
          periods={[{ year: 2020, month: 1, monthlyYen: 30000 }, { year: 2018, month: 9, monthlyYen: 30000 }]}
          decisions={["NASDAQ100は金融を含まず大型企業の集中が強く、S&P500と共通する企業もある", "二本持つ場合は同じ企業への投資額を各商品の保有明細で合算する", "値下がり時も使う予定のない月額を家計から決める"]}
        />
      </section>

      {/* 5. 暴落時 */}
      <section id="section-5" className="space-y-4">
        <SectionHeading index={5} title="暴落時の動き方の違い" />
        <p className="text-sm text-slate-700 leading-relaxed">
          下落局面での値動きの差は、この2商品を比較するうえで重要なポイントです。
        </p>
        <div className="space-y-3">
          {[
            {
              event: "コロナショック（2020年2〜3月）",
              body: "コロナショック時の日次最大下落率や回復期間を、このページの入金元本から計算することはできません。資金を使う時期が近かった家庭では、値下がりしても待てる現金を別に確保する必要があります。",
              diff: "元本と日次下落は別指標",
              diffColor: "text-violet-400",
            },
            {
              event: "インフレ・利上げショック（2022年）",
              body: "金利の変化は株式の評価に影響し得ますが、集中度の違いだけで値下がり幅や回復速度を断定できません。必要額と期限を先に決め、両商品に共通する企業への持分を合算します。",
              diff: "集中度と必要時期を確認",
              diffColor: "text-orange-600",
            },
            {
              event: "2023年のテック株回復局面",
              body: "話題の企業を別の投信でも保有している場合は、商品の本数ではなく企業ごとの保有比率で集中を確認します。各運用会社の同じ基準日の保有明細を使い、古い比率で固定しません。",
              diff: "企業ごとの重複を合算",
              diffColor: "text-emerald-700",
            },
          ].map((item, i) => (
            <div key={i} className="rounded-xl bg-white border border-[#DDE6EA] p-4 space-y-2">
              <p className="text-xs font-bold text-[#263A53]">{item.event}</p>
              <p className="text-xs text-slate-600 leading-relaxed">{item.body}</p>
              <p className={`text-xs font-bold ${item.diffColor}`}>▶ {item.diff}</p>
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-amber-500/8 border border-amber-500/20 p-4 flex items-start gap-3">
          <AlertTriangle className="h-4 w-4 text-orange-600 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-slate-700 leading-relaxed">
            NASDAQ100はS&amp;P500より対象業種と銘柄が集中しています。過去の単年リターンだけで将来の振れ幅や成果を決めつけず、資金を使う時期と保有商品の重複を確認します。
          </p>
        </div>
      </section>

      {/* 6. 新NISA */}
      <section id="section-6" className="space-y-4">
        <SectionHeading index={6} title="新NISAで確認する条件" />
        <p className="text-sm text-slate-700 leading-relaxed">
          新NISA（2024年〜）のつみたて投資枠は年間{formatManEn(NISA_LIMITS.tsumitateAnnual)}、成長投資枠と合わせた年間投資枠は{formatManEn(NISA_LIMITS.tsumitateAnnual + NISA_LIMITS.growthAnnual)}、生涯の非課税保有限度額は{formatManEn(NISA_LIMITS.lifetimeTotal)}です。{NISA_SYSTEM_DISCLAIMER}
        </p>
        <p className="text-sm text-slate-700 leading-relaxed">
          どちらも米国大型株が中心で、2商品を併用すると上位銘柄が重複します。制度枠だけでなく、業種構成・重複・費用を同じ基準で確認します。
        </p>
        <div className="rounded-xl bg-white border border-[#DDE6EA] p-4 space-y-3">
          <p className="text-xs font-bold text-slate-700">新NISAで選ぶ際のポイント</p>
          <ul className="space-y-2">
            {[
              "どちらもつみたて投資枠・成長投資枠で購入可能",
              "毎月定額の積立ならどちらもドルコスト平均法の効果を受けられる",
              "2商品を併用する場合は上位銘柄の重複と配分を確認する",
              "一方だけを選ぶ場合も、対象業種と上位銘柄への集中度を確認する",
              "資金を使う時期と許容できる値動きを先に確認する",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#236B8E] flex-shrink-0 mt-0.5" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. こんな人はS&P500 */}
      <section id="section-7" className="space-y-4">
        <SectionHeading index={7} title="購入前に2商品を並べて確認" />
        <div className="rounded-xl bg-amber-500/6 border border-amber-500/15 p-5 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <Flag className="h-4 w-4 text-orange-600" />
            <p className="text-sm font-bold text-amber-200">S&amp;P500側の確認項目</p>
          </div>
          <ul className="space-y-2.5">
            {[
              "米国大型株を複数業種に分散する指数",
              "NASDAQ100にも含まれる上位銘柄を多く含む",
              "金融を含む業種構成と時価総額加重を採用",
              "現在の費用・設定日・対象指数はFund詳細で確認できる",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="text-orange-600 font-bold flex-shrink-0">→</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. こんな人はNASDAQ100 */}
      <section id="section-8" className="space-y-4">
        <div className="rounded-xl bg-violet-500/6 border border-violet-500/15 p-5 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <Cpu className="h-4 w-4 text-violet-400" />
            <p className="text-sm font-bold text-violet-200">NASDAQ100側の確認項目</p>
          </div>
          <ul className="space-y-2.5">
            {[
              "ナスダック上場の非金融大型株が対象",
              "S&P500より業種と上位銘柄への集中度が高い",
              "S&P500と併用すると保有銘柄が重複する",
              "現在の費用・設定日・対象指数はFund詳細で確認できる",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="text-violet-400 font-bold flex-shrink-0">→</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* まとめ */}
      <div className="rounded-xl bg-white border border-[#DDE6EA] p-4 space-y-2">
        <p className="text-xs font-bold text-slate-700">まとめ：業種分散と集中度の違い</p>
        <p className="text-xs text-slate-600 leading-relaxed">
          S&amp;P500は米国大型株、NASDAQ100はナスダック上場の国内外の非金融大型企業が対象で、共通の上位銘柄もあります。過去の結果は開始月と期間で変わるため、<strong className="text-slate-700">重複する上位銘柄、費用、許容できる値動き</strong>を分けて確認します。
        </p>
      </div>

      <DisclaimerBar />

      {/* 9. CTA */}
      <section id="section-9" className="space-y-4">
        <SectionHeading index={9} title="商品と家計の条件を自分で確認" />
        <p className="text-sm text-slate-700 leading-relaxed">
          <Link href="/tools/product-check" className="underline">指数と投信の対象・通貨・費用</Link>を公式資料と照合し、上位企業が二本に重なる割合を本人の保有額で計算してください。使用期限と家計の現金を先に分け、将来の収益を過去の順位から推測しません。
        </p>
        <Link
          href="/compare/sp500-vs-nasdaq100"
          className="block rounded-2xl p-5 space-y-2 transition-all hover:opacity-90 active:scale-[0.99]"
          style={{ background: "linear-gradient(135deg, #f59e0b 0%, #7c3aed 50%, #4f46e5 100%)" }}
        >
          <p className="text-xs font-bold text-[#263A53]/80">積立タイムマシン 比較モード</p>
          <p className="text-lg font-black text-[#263A53] leading-tight">
            S&P500とNASDAQ100を<br />実際に比較してみませんか？
          </p>
          <p className="text-xs text-[#263A53]/70">対象業種・上位企業の重複・費用・家計の使用期限を比較</p>
          <div className="flex items-center gap-1.5 mt-3">
            <span className="text-sm font-black text-white">商品と家計の条件を確認</span>
            <ArrowRight className="h-4 w-4 text-[#263A53]" />
          </div>
        </Link>
        <Link
          href="/"
          className="block rounded-2xl border border-[#D2DEE4] bg-[#F4F7F8] p-5 space-y-2 transition-all hover:bg-white/[0.08] active:scale-[0.99]"
        >
          <p className="text-xs font-bold text-slate-600">積立タイムマシン</p>
          <p className="text-base font-black text-[#263A53] leading-tight">
            あの時から積み立てていたら<br />いくらになっていた？
          </p>
          <div className="flex items-center gap-1.5 mt-2">
            <span
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-black text-white"
              style={{ background: "#236B8E" }}
            >
              無料でシミュレーションする
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </Link>
        <div className="rounded-xl bg-white border border-[#E1E8EC] p-4 space-y-2">
          <p className="text-xs font-bold text-slate-600">関連ページ</p>
          <ul className="space-y-2">
            {[
              { href: "/guide/sp500-booraku-taisho",  label: "S&P500の過去の下落局面を確認" },
              { href: "/guide/index-shippai-pattern",  label: "インデックス投資の失敗パターン" },
              { href: "/fund/sp500",                   label: "S&P500銘柄詳細ページ" },
              { href: "/fund/nasdaq100",                label: "NASDAQ100銘柄詳細ページ" },
              { href: "/articles/orukan-vs-nasdaq100",  label: "オルカン vs NASDAQ100 比較記事" },
            ].map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="flex items-center gap-2 text-xs text-slate-600 hover:text-slate-700 transition-colors"
                >
                  <ArrowRight className="h-3 w-3 text-[#236B8E] flex-shrink-0" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
