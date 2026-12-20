import Link from "@/components/layout/HeldScopeLink";
import {
  CheckCircle2,
  AlertTriangle,
  Globe,
  Flag,
  ArrowRight,
} from "lucide-react";
import { FUNDS, formatExpenseRatio } from "@/lib/funds";
import { NISA_LIMITS, formatManEn, NISA_SYSTEM_DISCLAIMER } from "@/lib/nisa";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import ArticleToc from "@/components/articles/ArticleToc";
import PrincipalDecision from "@/components/articles/PrincipalDecision";
import type { ArticleMeta } from "@/lib/article-pages";

// ─── メタデータ（フロントマター相当） ────────────────────────────────────────

export const meta: ArticleMeta = {
  slug: "orukan-vs-sp500",
  h1: "オルカンとS&P500どっち？地域・費用・家計の期限を比較",
  metaTitle: "オルカンとS&P500どっち？地域・費用・判断材料を比較",
  metaDescription:
    "オルカン（全世界株）とS&P500の投資地域・費用・重複を比較し、同じ月額の拠出元本と使う時期を確認します。",
  lastUpdated: "2026年12月",
  publishedAt: "2025-06-01",
  category: "比較コラム",
  ogFundA: "orcan",
  ogFundB: "sp500",
  ogYear: 2020,
  ogMonth: 1,
  ogAmount: 30000,
  relatedFunds: ["orcan", "sp500"],
  relatedGuides: [
    "orukan-ippon-de-ii",
    "three-stock-indexes-company-overlap-ledger",
    "nisa-beginner",
    "sp500-booraku-taisho",
    "nisa-wariate-osusume",
    "orukan-yameta-houga-ii",
  ],
};

// ─── シミュレーションデータ（ビルド時に計算・SSGで静的化） ────────────────────


// ─── 目次 ────────────────────────────────────────────────────────────────────

const TOC = [
  "先に確認する3つの違い",
  "オルカンとは？特徴と仕組み",
  "S&P500とは？特徴と仕組み",
  "オルカンとS&P500の違いを比較",
  "拠出元本と商品選択の判断条件",
  "暴落時の動き方の違い",
  "新NISAで確認する条件",
  "購入前に2商品を並べて確認",
  "S&P500側の条件",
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
          <p className="text-sm font-bold text-[#236B8E]">購入判断の前に、次の条件を分けて確認します。</p>
          <ul className="space-y-2">
            {[
              "投資地域：オルカンは全世界、S&P500は米国大型株に集中",
              "重複：オルカンにも米国株が含まれるため、2本保有時は米国比率が上がる",
              "家計：使う時期から逆算し、値下がりしても待てる額を決める",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-[#236B8E] flex-shrink-0 mt-0.5" />
                {t}
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 leading-relaxed pt-1">
            ※ 元本の例は毎月の入金額を足したものです。運用後の評価額や成果を示さず、購入を推奨するものでもありません。
          </p>
        </div>
      </section>

      {/* 1. オルカンとは */}
      <section id="section-1" className="space-y-4">
        <SectionHeading index={1} title="オルカンとは？特徴と仕組み" />
        <p className="text-sm text-slate-700 leading-relaxed">
          「オルカン」は<strong className="text-[#263A53]">「eMAXIS Slim全世界株式（オール・カントリー）」</strong>の愛称で、MSCI ACWI（All Country World Index）に連動する投資信託です。先進国・新興国の大型・中型株を対象とするMSCI ACWIに連動を目指します。国や企業の構成は見直されるため、対象範囲と実際の投信組入を同じ基準日で確認します。
        </p>
        <SpecCard rows={[
          ["対象", "先進国・新興国の大型・中型株"],
          ["銘柄数", FUNDS.orcan.shareCount],
          ["米国比率", "構成国で最大（比率は月次で変動）"],
          ["信託報酬", formatExpenseRatio("orcan")],
          ["新NISA対応", "つみたて投資枠・成長投資枠ともに対象"],
        ]} />
        <p className="text-sm text-slate-600 leading-relaxed">
          国別比率や採用企業は変わります。<a href="https://www.msci.com/indexes/index/892400/msci-acwi-index" className="underline">MSCIの指数範囲</a>と運用会社の同じ基準日の組入明細を分けて確認してください。
        </p>
      </section>

      {/* 2. S&P500とは */}
      <section id="section-2" className="space-y-4">
        <SectionHeading index={2} title="S&P500とは？特徴と仕組み" />
        <p className="text-sm text-slate-700 leading-relaxed">
          S&P500は、米国の代表的な大型企業500社で構成される株価指数です。アップル・マイクロソフト・エヌビディア・アマゾン・メタといったテクノロジー大企業が上位を占め、米国大型株市場の値動きを表す代表的な指数です。本記事では「eMAXIS Slim米国株式（S&P500）」を比較対象にしています。
        </p>
        <SpecCard rows={[
          ["対象", "米国企業500社のみ"],
          ["銘柄数", "約500銘柄"],
          ["米国比率", "100%"],
          ["信託報酬", formatExpenseRatio("sp500")],
          ["新NISA対応", "つみたて投資枠・成長投資枠ともに対象"],
        ]} />
        <p className="text-sm text-slate-600 leading-relaxed">
          S&amp;P500は米国大型株へ投資するため、オルカンより投資地域が集中しています。記事内の拠出元本には運用結果を含めません。
          <a href="https://www.spglobal.com/spdji/en/indices/equity/sp-500/" className="ml-1 underline">S&amp;P Dow Jones Indicesの対象範囲</a>と<a href="https://www.am.mufg.jp/pdf/seimokuromi/253266/253266_20250725.pdf" className="ml-1 underline">運用会社の投信目論見書</a>を別々に確認できます。
        </p>
      </section>

      {/* 3. 比較表 */}
      <section id="section-3" className="space-y-4">
        <SectionHeading index={3} title="オルカンとS&P500の違いを比較" />
        <div className="rounded-xl overflow-hidden border border-[#D9E3E8]">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F4F7F8]">
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-600 w-1/3">項目</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-[#236B8E]">
                  <Globe className="h-3 w-3 inline mr-1" />オルカン
                </th>
                <th className="text-left px-4 py-3 text-xs font-bold text-orange-600">
                  <Flag className="h-3 w-3 inline mr-1" />S&P500
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {[
                ["対象国",     "先進国・新興国",     "米国のみ"],
                ["銘柄数",     FUNDS.orcan.shareCount,  FUNDS.sp500.shareCount],
                ["分散範囲",   "米国を含む複数国・業種", "米国の複数業種"],
                ["家計の確認", "使う期限と元本を確認", "使う期限と元本を確認"],
                ["信託報酬",   formatExpenseRatio("orcan"), formatExpenseRatio("sp500")],
                ["地域集中",   "米国以外も含む",          "米国大型株に集中"],
                ["対象外",     "MSCI ACWIの対象外の小型株など", "米国小型株・米国外の株式"],
              ].map(([k, o, s]) => (
                <tr key={k} className="hover:bg-white transition-colors">
                  <td className="px-4 py-3 text-xs text-slate-600 font-medium">{k}</td>
                  <td className="px-4 py-3 text-xs text-slate-700">{o}</td>
                  <td className="px-4 py-3 text-xs text-slate-700">{s}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">
          ※両方とも円建て国内投信ですが、組入外国株式と為替換算の影響を受けます。信託報酬はサイト共通の商品データを参照し、売買等に伴う費用を含む総費用とは区別します。購入前に運用会社の最新の交付目論見書も確認してください。2本を併用する場合、共通する米国株の組入比率を同じ基準日で照合します。
        </p>
      </section>

      {/* 4. 入金元本と判断条件（第三者の過去系列を使用しない） */}
      <section id="section-4" className="space-y-4">
        <SectionHeading index={4} title="拠出元本と商品選択の判断条件" />
        <PrincipalDecision
          products={["オルカン", "S&P500"]}
          periods={[{ year: 2020, month: 1, monthlyYen: 30000 }, { year: 2018, month: 11, monthlyYen: 30000 }]}
          decisions={["オルカンにも米国株が含まれるため、二本保有時は同じ企業への投資を合算する", "米国以外の株式も必要か、米国大型株への集中を選ぶかを決める", "使う時期が近い資金は、値下がり時の売却を待てるか確認する"]}
        />
      </section>

      {/* 5. 暴落時 */}
      <section id="section-5" className="space-y-4">
        <SectionHeading index={5} title="暴落時の動き方の違い" />
        <p className="text-sm text-slate-700 leading-relaxed">
          下落局面では両者ともに大きく動きますが、状況によって差が生まれることもあります。
        </p>
        <div className="space-y-3">
          {[
            {
              event: "コロナショック（2020年2〜3月）",
              body: "現在の検証済み台帳は月末の月次データです。日中・日次の高値から安値までの最大下落率や、下落前の水準へ戻るまでの正確な期間は、このデータからは判定していません。",
              diff: "最大下落率・回復期間は未算出",
              diffColor: "text-slate-600",
            },
            {
              event: "インフレ・利上げショック（2022年）",
              body: "金利や為替の変化は、全世界株式と米国大型株の円建て投信の値動きにそれぞれ影響します。保有額と使う予定日を先に確認し、値下がり時に売却せずに待てる金額を分けてください。",
              diff: "価格変動と家計の使用時期を分ける",
              diffColor: "text-slate-600",
            },
            {
              event: "数値を読む際の注意",
              body: "地域分散の有無だけから将来の下落耐性を断定できません。商品ごとの公式資料で対象地域、費用、組入を同じ基準日で確認し、家計の予備資金を別に確保します。",
              diff: "指標ごとに分けて確認",
              diffColor: "text-orange-600",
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
            オルカンとS&amp;P500はいずれも株式商品で、価格が大きく下がる可能性があります。拠出元本だけでは最大下落率や回復速度を比較できず、将来のリスクが同等であることも示しません。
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
          金融庁は長期・積立・分散投資の考え方を案内しています。オルカンの対象は先進国・新興国の大型・中型株で、S&P500は米国大型株を対象とします。どちらか一方を制度が推奨しているわけではないため、投資範囲・費用・値動き・資金を使う時期を分けて確認します。
        </p>
        <div className="rounded-xl bg-white border border-[#DDE6EA] p-4 space-y-3">
          <p className="text-xs font-bold text-slate-700">新NISAで選ぶ際のポイント</p>
          <ul className="space-y-2">
            {[
              "どちらもつみたて投資枠・成長投資枠で購入可能",
              "毎月定額の積立ならどちらもドルコスト平均法の効果を受けられる",
              "保有中の商品と投資地域が重複していないか確認する",
              "資金を使う時期と、許容できる値動きの範囲を確認する",
              "比較ページで開始月と積立額を変え、期間依存の差を確認する",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#236B8E] flex-shrink-0 mt-0.5" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. こんな人はオルカン */}
      <section id="section-7" className="space-y-4">
        <SectionHeading index={7} title="購入前に2商品を並べて確認" />
        <div className="rounded-xl bg-indigo-500/6 border border-indigo-500/15 p-5 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <Globe className="h-4 w-4 text-[#236B8E]" />
            <p className="text-sm font-bold text-[#236B8E]">オルカン側の確認項目</p>
          </div>
          <ul className="space-y-2.5">
            {[
              "投資対象に米国以外の先進国・新興国も含まれる",
              "時価総額の変化に応じて国・地域の構成比が変わる",
              "円建て国内投信として自動積立できる",
              "現在の費用・対象指数・設定日はFund詳細で確認できる",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="text-[#236B8E] font-bold flex-shrink-0">→</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. こんな人はS&P500 */}
      <section id="section-8" className="space-y-4">
        <div className="rounded-xl bg-amber-500/6 border border-amber-500/15 p-5 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <Flag className="h-4 w-4 text-orange-600" />
            <p className="text-sm font-bold text-amber-200">S&amp;P500側の確認項目</p>
          </div>
          <ul className="space-y-2.5">
            {[
              "投資対象が米国大型株に限定される",
              "オルカンより投資地域が集中する",
              "円建て国内投信として自動積立できる",
              "現在の費用・対象指数・設定日はFund詳細で確認できる",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="text-orange-600 font-bold flex-shrink-0">→</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* まとめ */}
      <div className="rounded-xl bg-white border border-[#DDE6EA] p-4 space-y-2">
        <p className="text-xs font-bold text-slate-700">まとめ：唯一の正解はない</p>
        <p className="text-xs text-slate-600 leading-relaxed">
          オルカンもS&P500も低コストのインデックスファンドですが、対象地域と値動きが異なります。どちらが絶対に優れているという答えはなく、投資期間やリスク許容度に合わせて判断する必要があります。金融庁は長期・積立・分散投資の意義を案内していますが、個別商品を推奨しているわけではありません。
        </p>
      </div>

      <DisclaimerBar />

      {/* 9. CTA */}
      <section id="section-9" className="space-y-4">
        <SectionHeading index={9} title="商品と家計の条件を自分で確認" />
        <p className="text-sm text-slate-700 leading-relaxed">
          <Link href="/tools/product-check" className="underline">指数と投信の対象範囲</Link>を公式資料と照合し、<Link href="/tools/fee-impact" className="underline">費用差を本人の仮定で試算</Link>できます。入金元本と使う時期を先に決め、過去評価額を将来の収益見込みに転用しません。
        </p>
        <Link
          href="/compare/orukan-vs-sp500"
          className="block rounded-2xl p-5 space-y-2 transition-all hover:opacity-90 active:scale-[0.99]"
          style={{ background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #f59e0b 100%)" }}
        >
          <p className="text-xs font-bold text-[#263A53]/80">積立タイムマシン 比較モード</p>
          <p className="text-lg font-black text-[#263A53] leading-tight">
            オルカンとS&P500を<br />実際に比較してみませんか？
          </p>
          <p className="text-xs text-[#263A53]/70">投資地域・組入の重複・費用・家計の使用期限を比較</p>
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
              { href: "/guide/orukan-ippon-de-ii",   label: "オルカン一本でいい？詳しく解説" },
              { href: "/guide/nisa-beginner",         label: "新NISAの商品選択で確認すること" },
              { href: "/fund/orukan",                 label: "オルカン銘柄詳細ページ" },
              { href: "/fund/sp500",                  label: "S&P500銘柄詳細ページ" },
              { href: "/compare/sp500-vs-nasdaq100",  label: "S&P500 vs NASDAQ100 比較" },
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
