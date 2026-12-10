import Link from "next/link";
import {
  CheckCircle2,
  AlertTriangle,
  Coins,
  Flag,
  ArrowRight,
} from "lucide-react";
import { FUNDS, formatExpenseRatio } from "@/lib/funds";
import { NISA_SYSTEM_DISCLAIMER } from "@/lib/nisa";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import ArticleToc from "@/components/articles/ArticleToc";
import PrincipalDecision from "@/components/articles/PrincipalDecision";
import type { ArticleMeta } from "@/lib/article-pages";

// ─── メタデータ ────────────────────────────────────────────────────────────

export const meta: ArticleMeta = {
  slug: "schd-vs-sp500",
  h1: "SCHDとS&P500の仕組み｜ETF・投信とデータ品質を分ける",
  metaTitle: "SCHDとS&P500の仕組み｜ETFと投信の違い",
  metaDescription:
    "米国ETF SCHDと国内S&P500投信の構造、費用の定義、未検証系列を数値比較へ使えない理由を公式資料から整理します。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-07-06",
  category: "比較コラム",
  ogFundA: "schd",
  ogFundB: "sp500",
  ogYear: 2020,
  ogMonth: 1,
  ogAmount: 30000,
  relatedFunds: ["schd", "sp500"],
  relatedGuides: [
    "nisa-beginner",
    "sp500-booraku-taisho",
    "nisa-wariate-osusume",
    "tsumitate-nansnen-keizoku",
  ],
};

// ─── 目次 ────────────────────────────────────────────────────────────────────

const TOC = [
  "結論：比較時の確認点",
  "SCHDとは？特徴と仕組み",
  "S&P500とは？特徴と仕組み",
  "商品を混同しない確認順序",
  "数値比較を保留する理由",
  "下落局面の数値を読む際の注意",
  "配当金の違い",
  "新NISAで確認する点",
  "数値比較できない理由と商品属性",
  "S&P500の商品属性",
  "よくある質問",
  "積立タイムマシンで実際に確かめよう",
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
        <SectionHeading index={0} title="結論：比較時の確認点" />
        <div className="rounded-xl bg-indigo-500/8 border border-indigo-500/20 p-5 space-y-3">
          <p className="text-sm font-bold text-[#236B8E]">先に結論をお伝えします。</p>
          <ul className="space-y-2">
            {[
              "四半期分配を行うUSD建て米国ETFを検討する場合はSCHDの商品性を確認",
              "分配金をファンド内で再投資する円建て国内投信を利用したい場合はS&P500の商品性を確認",
              "商品形態・通貨・分配方針が異なり、未検証の実績値から優劣や配分を決めない",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-[#236B8E] flex-shrink-0 mt-0.5" />
                {t}
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 leading-relaxed pt-1">
            ※ どちらも米国株へ投資しますが、商品形態・通貨・分配方針が異なります。SCHDの参考系列から将来成果の優劣は判定しません。
          </p>
        </div>
      </section>

      {/* 1. SCHDとは */}
      <section id="section-1" className="space-y-4">
        <SectionHeading index={1} title="SCHDとは？特徴と仕組み" />
        <p className="text-sm text-slate-700 leading-relaxed">
          SCHD（Schwab U.S. Dividend Equity ETF）は、Schwab Asset Managementが運用するUSD建ての米国高配当ETFです。Dow Jones U.S. Dividend 100 Indexへの連動を目指し、財務健全性や増配実績などを基準に銘柄を選定します。
        </p>
        <p className="text-sm text-slate-700 leading-relaxed">
          SCHDを主要投資対象とする国内投信は、米国ETF SCHDとは別商品です。
        </p>
        <SpecCard rows={[
          ["対象", "米国高配当株（財務優良約100社）"],
          ["銘柄数", FUNDS.schd.shareCount],
          ["分配利回り", "時点により変動（公式値を確認）"],
          ["経費率", formatExpenseRatio("schd")],
          ["商品形態", "USD建て米国ETF"],
          ["データ品質", "G：参考データ・原典未検証"],
        ]} />
        <p className="text-sm text-slate-600 leading-relaxed">
          財務比率や配当実績等を用いて構成銘柄を選定する指数への連動が特徴です。この商品設計だけから、S&amp;P500に対する値上がり幅や下落耐性の優劣は断定できません。
        </p>
      </section>

      {/* 2. S&P500とは */}
      <section id="section-2" className="space-y-4">
        <SectionHeading index={2} title="S&P500とは？特徴と仕組み" />
        <p className="text-sm text-slate-700 leading-relaxed">
          S&P500は、米国の代表的企業500社で構成される株価指数です。アップル・マイクロソフト・エヌビディア・アマゾンといった大型企業に加え、金融・ヘルスケア・生活必需品など全業種をカバーします。本記事では「eMAXIS Slim米国株式（S&P500）」を比較対象にしています。
        </p>
        <SpecCard rows={[
          ["対象", "米国大型株500社（全業種）"],
          ["銘柄数", FUNDS.sp500.shareCount],
          ["分配方針", "ファンド内で再投資"],
          ["信託報酬", formatExpenseRatio("sp500")],
          ["新NISA対応", "つみたて投資枠・成長投資枠ともに対象"],
        ]} />
        <p className="text-sm text-slate-600 leading-relaxed">
          このページで扱うeMAXIS Slim 米国株式（S&amp;P500）は、分配金再投資基準価額を用いて商品設定後の実績を検証しています。米国ETF SCHDとは商品形態・通貨・分配方針が異なります。
        </p>
      </section>

      {/* 3. 商品の実体と費用の定義 */}
      <section id="section-3" className="space-y-4">
        <SectionHeading index={3} title="商品を混同しない確認順序" />
        <ol className="list-decimal space-y-3 pl-5 text-sm leading-7 text-slate-700">
          <li>米国ETF SCHDと、SCHDを組み入れる国内投信を別商品として、購入する方の正式名称と目論見書を固定します。</li>
          <li>比較対象の「S&amp;P500」は指数そのものではなく、eMAXIS Slim 米国株式（S&amp;P500）の分配金再投資基準価額です。指数の米ドル建てリターンと混ぜません。</li>
          <li>米国ETFの経費率、円交換・売買費用、分配の税負担と、国内投信の信託報酬・その他費用を同じ範囲に整理します。表示された率だけを足し引きして手取差を推定しません。</li>
        </ol>
        <p className="text-xs text-slate-600 leading-relaxed">
          対象指数と商品条件：<a href="https://www.schwabassetmanagement.com/products/schd" target="_blank" rel="noopener noreferrer" className="underline">Schwab SCHD商品資料</a>／<a href="https://www.am.mufg.jp/pdf/seimokuromi/253266/253266_20250725.pdf" target="_blank" rel="noopener noreferrer" className="underline">三菱UFJアセットマネジメントのS&amp;P500投信目論見書</a>。費用は改定され得るため、購入前に最新版を確認してください。
        </p>
      </section>

      {/* 4. 実績比較の証拠の境界 */}
      <section id="section-4" className="space-y-4">
        <SectionHeading index={4} title="数値比較を保留する理由" />
        <p className="text-sm text-slate-700 leading-relaxed">
          eMAXIS Slim 米国株式（S&amp;P500）は商品設定後の公式月次実績を検証できます。一方、SCHDの手元の過去系列は原典と商用利用条件を確認できておらず、同じ期間・通貨・分配再投資条件で両商品の評価額を比べる根拠には使いません。
        </p>
        <p className="text-sm text-slate-700 leading-relaxed">比較ページの<Link href="/compare/schd-vs-sp500" className="underline">現金受取月の検算</Link>は、読者が入力する仮定の入金額と生活費だけを計算します。SCHDの実績値でも、S&amp;P500投信の売却手取でもありません。商品の月次優劣が必要なら、SCHD側の一次データと権利確認が終わるまで判定を保留します。</p>
        <PrincipalDecision
          products={["SCHD", "S&P500投信"]}
          periods={[{ year: 2020, month: 1, monthlyYen: 30000 }, { year: 2022, month: 1, monthlyYen: 30000 }]}
          decisions={["SCHDの分配予定日と家計の支払日を別に記録し、入金までの現金を確保する", "米ドル建てETFの為替交換・分配課税と、円建て投信の信託報酬を同じ費用範囲にそろえる", "未検証のSCHD系列から商品間の過去利益や優劣を算出しない"]}
        />
        <Link href="/about/data-sources" className="text-sm text-[#236B8E] underline underline-offset-2">検証済み系列と参考系列の区分を見る</Link>
      </section>

      {/* 5. 暴落時 */}
      <section id="section-5" className="space-y-4">
        <SectionHeading index={5} title="下落局面の数値を読む際の注意" />
        <p className="text-sm text-slate-700 leading-relaxed">
          SCHDの手元系列は原典と権利を確認できていません。S&amp;P500の過去値だけを片側に提示して優劣を判定せず、日中の最大下落率や正確な回復期間もこのページでは算出しません。
        </p>
        <div className="space-y-3">
          {[
            {
              event: "インフレ・利上げショック（2022年）",
              body: "SCHDはG品質（参考データ・原典未検証）で、S&P500投信とは同じ条件・確度の過去評価額を比較できません。値下がり時に使う資金は、ETFの分配予定と円での受取日を別に確認します。",
              diff: "SCHDは検証済み数値との直接比較対象外",
              diffColor: "text-emerald-700",
            },
            {
              event: "コロナショック（2020年2〜3月）",
              body: "コロナショック時の最大下落率や回復期間を、現在の検証済み月次台帳では同一条件で比較していません。SCHDはG品質のため、回復速度の優劣を実績として断定しません。",
              diff: "回復期間は同一条件で未検証",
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
            高配当株中心という商品特性だけで、将来の下落耐性や回復速度が保証されるわけではありません。SCHDの検証済み月次実績が揃うまでは、S&amp;P500との数値比較を参考情報としても優劣判断に使用しません。
          </p>
        </div>
      </section>

      {/* 6. 配当金の違い */}
      <section id="section-6" className="space-y-4">
        <SectionHeading index={6} title="配当金の違い" />
        <p className="text-sm text-slate-700 leading-relaxed">
          SCHDは四半期分配を行う米国ETF、eMAXIS Slim 米国株式（S&amp;P500）はファンド内で分配金を再投資する円建て国内投信です。
        </p>
        <div className="rounded-xl bg-white border border-[#DDE6EA] p-4 space-y-3">
          <ul className="space-y-2">
            {[
              "SCHDは四半期ごとに分配金を受け取る商品設計で、分配利回りは市場価格と分配実績により変動する",
              "eMAXIS Slim 米国株式（S&P500）は分配金再投資基準価額で実績を検証している",
              "配当は受け取った時点で課税対象となり、再投資しない場合は複利効果が限定的になる",
              "NISA口座では国内課税は非課税になるが、米国側の外国源泉税（10%）は控除される",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#236B8E] flex-shrink-0 mt-0.5" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">
          分配金を受け取るかファンド内で再投資するかにより、資金の受取方法と税務が異なります。将来の資産額は市場環境・税務・再投資の有無で変わるため、商品形態だけから優劣は断定できません。
        </p>
      </section>

      {/* 7. 新NISA */}
      <section id="section-7" className="space-y-4">
        <SectionHeading index={7} title="新NISAで確認する点" />
        <p className="text-sm text-slate-700 leading-relaxed">
          eMAXIS Slim 米国株式（S&amp;P500）は、つみたて投資枠と成長投資枠の対象です。米国ETF SCHDの取扱い・NISA区分は証券会社で確認が必要です。SCHDを主要投資対象とする国内投信は別商品で、商品ごとに取扱いと対象枠が異なります。
        </p>
        <div className="rounded-xl bg-white border border-[#DDE6EA] p-4 space-y-3">
          <p className="text-xs font-bold text-slate-700">新NISAで選ぶ際のポイント</p>
          <ul className="space-y-2">
            {[
              "S&P500はつみたて投資枠・成長投資枠の両方で積立設定が可能",
              `米国ETF SCHDとSCHD連動国内投信は別商品で、NISA区分・費用・税務も異なる。${NISA_SYSTEM_DISCLAIMER}`,
              "SCHDは分配金を受け取る米国ETF、S&P500投信はファンド内再投資という商品形態の違いがある",
              "保有目的・税務・外貨での売買を確認し、一律の配分を前提にしない",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#236B8E] flex-shrink-0 mt-0.5" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. こんな人はSCHD */}
      <section id="section-8" className="space-y-4">
        <SectionHeading index={8} title="数値比較できない理由と商品属性" />
        <div className="rounded-xl bg-emerald-500/6 border border-emerald-500/15 p-5 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <Coins className="h-4 w-4 text-emerald-700" />
            <p className="text-sm font-bold text-emerald-200">SCHDを確認する観点</p>
          </div>
          <ul className="space-y-2.5">
            {[
              "四半期分配を行う商品設計を確認した人",
              "USD建て米国ETFの売買・分配・税務を確認した人",
              "Dow Jones U.S. Dividend 100 Indexの銘柄選定方法を確認した人",
              "財務優良企業に絞った銘柄選定を重視する人",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="text-emerald-700 font-bold flex-shrink-0">→</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. こんな人はS&P500 */}
      <section id="section-9" className="space-y-4">
        <SectionHeading index={9} title="S&P500の商品属性" />
        <div className="rounded-xl bg-amber-500/6 border border-amber-500/15 p-5 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <Flag className="h-4 w-4 text-orange-600" />
            <p className="text-sm font-bold text-amber-200">S&amp;P500を確認する観点</p>
          </div>
          <ul className="space-y-2.5">
            {[
              "分配金をファンド内で再投資する国内投信を利用したい人",
              "つみたて投資枠を使って新NISAをフル活用したい人",
              "分配金再投資基準価額で検証された商品実績を確認した人",
              "円建て国内投信として積立設定する商品性を確認した人",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="text-orange-600 font-bold flex-shrink-0">→</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. よくある質問 */}
      <section id="section-10" className="space-y-4">
        <SectionHeading index={10} title="よくある質問" />
        <div className="space-y-3">
          {[
            {
              q: "SCHDとS&P500はトータルリターンでどちらが高いですか？",
              a: "当サイトでは、S&P500はA品質の検証済み月次実績、SCHDはG品質の原典未検証データです。このため、両者のトータルリターンの優劣を同じ確度で判定していません。配当を受け取るか再投資するかでも結果は変わります。",
            },
            {
              q: "配当投資とインデックス投資はどちらが得ですか？",
              a: "商品形態、分配金の扱い、税務、保有期間によって結果は変わります。SCHDは四半期分配を行う米国ETF、eMAXIS Slim 米国株式（S&P500）はファンド内で分配金を再投資する国内投信です。この違いだけから将来の資産額の優劣は断定できません。",
            },
            {
              q: "新NISAではSCHDとS&P500どちらが有利ですか？",
              a: "eMAXIS Slim 米国株式（S&P500）と米国ETF SCHDでは、商品形態・通貨・分配方針が異なります。NISAでの取扱いも同一ではないため、利用する証券会社の商品ページで確認してください。SCHD連動国内投信は米国ETF SCHDとは別商品です。",
            },
            {
              q: "SCHDとS&P500を両方持つのはありですか？",
              a: "両方を保有することはできますが、構成銘柄には重複があります。保有比率を決める際は、商品形態・分配方針・通貨と重複銘柄を確認してください。将来の資産成長や分配収入は保証されません。",
            },
          ].map((faq) => (
            <div
              key={faq.q}
              className="rounded-xl border border-[#D9E3E8] p-5"
              style={{ background: "#FFFFFF" }}
            >
              <p className="font-bold text-[#263A53] text-sm mb-2 leading-snug">Q. {faq.q}</p>
              <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* まとめ */}
      <div className="rounded-xl bg-white border border-[#DDE6EA] p-4 space-y-2">
        <p className="text-xs font-bold text-slate-700">まとめ：商品形態と分配方針の違い</p>
        <p className="text-xs text-slate-600 leading-relaxed">
          SCHDは四半期分配を行うUSD建て米国ETF、eMAXIS Slim 米国株式（S&amp;P500）はファンド内で分配金を再投資する円建て国内投信です。SCHDの系列はG品質のため、<strong className="text-slate-700">両者のトータルリターンや将来の資産額の優劣は判定していません</strong>。
        </p>
      </div>

      <DisclaimerBar />

      {/* 11. CTA */}
      <section id="section-11" className="space-y-4">
        <SectionHeading index={11} title="積立タイムマシンで実際に確かめよう" />
        <p className="text-sm text-slate-700 leading-relaxed">
          比較ページでは、投資対象や費用、データ品質の違いを確認できます。SCHDの検証済み実績が揃うまでは、積立結果の数値比較は表示しません。
          表示できる項目と、未検証のため表示しない項目を区別しています。
          <Link href="/tools/fee-impact" className="ml-1 underline">費用差の仮定計算</Link>を使う場合も、SCHDの未検証実績を将来利回りに転用しません。
        </p>
        <Link
          href="/compare/schd-vs-sp500"
          className="block rounded-2xl p-5 space-y-2 transition-all hover:opacity-90 active:scale-[0.99]"
          style={{ background: "linear-gradient(135deg, #10b981 0%, #f59e0b 50%, #4f46e5 100%)" }}
        >
          <p className="text-xs font-bold text-[#263A53]/80">積立タイムマシン 比較モード</p>
          <p className="text-lg font-black text-[#263A53] leading-tight">
            SCHDとS&P500を<br />実際に比較してみませんか？
          </p>
          <p className="text-xs text-[#263A53]/70">投資対象・費用・データ品質を確認</p>
          <div className="flex items-center gap-1.5 mt-3">
            <span className="text-sm font-black text-white">比較シミュレーションを開く</span>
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
              { href: "/fund/schd",                     label: "米国ETF SCHDの商品情報・データ品質" },
              { href: "/compare/schd-vs-vym",           label: "SCHD vs VYM 比較" },
              { href: "/fund/sp500",                    label: "S&P500銘柄詳細ページ" },
              { href: "/articles/schd-vs-vym",          label: "SCHD vs VYM 比較記事" },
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
