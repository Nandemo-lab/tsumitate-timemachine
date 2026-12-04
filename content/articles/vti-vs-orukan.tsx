import Link from "next/link";
import {
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Globe,
  Flag,
  ArrowRight,
} from "lucide-react";
import { simulate, formatCurrency, CURRENT_YEAR, CURRENT_MONTH } from "@/lib/simulation";
import { FUNDS, formatAnnualReturn, formatExpenseRatio } from "@/lib/funds";
import { NISA_LIMITS, formatManEn, NISA_SYSTEM_DISCLAIMER } from "@/lib/nisa";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard, SimCard } from "@/components/articles/ArticleBlocks";
import ArticleToc from "@/components/articles/ArticleToc";
import type { ArticleMeta } from "@/lib/article-pages";

// ─── メタデータ ────────────────────────────────────────────────────────────

export const meta: ArticleMeta = {
  slug: "vti-vs-orukan",
  h1: "VTIとオルカンどっち？ETFと投資信託・米国集中と全世界分散を比較",
  metaTitle: "VTIとオルカンどっち？ETFと投資信託、米国集中と全世界分散の違いを比較",
  metaDescription:
    "VTI（米国ETF）とオルカン（国内投信）の投資地域・銘柄数・費用・売買方法を整理。過去シミュレーションの条件と結果の読み方を確認できます。",
  lastUpdated: "2026年8月",
  publishedAt: "2026-08-04",
  category: "比較コラム",
  ogFundA: "vti",
  ogFundB: "orcan",
  ogYear: 2020,
  ogMonth: 1,
  ogAmount: 30000,
  relatedFunds: ["vti", "orcan"],
  relatedGuides: [
    "nisa-beginner",
    "orukan-ippon-de-ii",
    "nisa-tsumitate-vs-seicho",
    "index-shippai-pattern",
  ],
};

// ─── シミュレーションデータ（lib/funds.ts のみを参照。数値のハードコード禁止） ───

const simVti      = simulate({ fundId: "vti",   startYear: 2020, startMonth: 1, monthlyAmount: 30000 });
const simOrcan     = simulate({ fundId: "orcan", startYear: 2020, startMonth: 1, monthlyAmount: 30000 });
const simVtiLong   = simulate({ fundId: "vti",   startYear: 2018, startMonth: 11, monthlyAmount: 30000 });
const simOrcanLong = simulate({ fundId: "orcan", startYear: 2018, startMonth: 11, monthlyAmount: 30000 });

// ─── 目次 ────────────────────────────────────────────────────────────────────

const TOC = [
  "先に確認する3つの違い",
  "VTIとは？特徴と仕組み",
  "オルカンとは？特徴と仕組み",
  "VTIとオルカンの違いを比較",
  "過去の積立シミュレーションで比較",
  "2022年など暴落時の違い",
  "ETFと投資信託、買い方の違い",
  "新NISAで確認する条件",
  "購入前にETFと国内投信を並べて確認",
  "オルカン側の条件",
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
        <SectionHeading index={0} title="先に確認する3つの違い" />
        <div className="rounded-xl bg-indigo-500/8 border border-indigo-500/20 p-5 space-y-3">
          <p className="text-sm font-bold text-[#236B8E]">先に結論をお伝えします。</p>
          <ul className="space-y-2">
            {[
              "「米国市場にまとめて投資したい」→ VTIが選択肢になる",
              "「世界全体に分散し、証券会社の自動積立で手間をかけたくない」→ オルカンが選択肢になる",
              "2本を併用すると米国株の重複が増えるため、追加前に地域配分と利用するNISA枠を確認する",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-[#236B8E] flex-shrink-0 mt-0.5" />
                {t}
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 leading-relaxed pt-1">
            ※ どちらも低コストで長期積立に使われる商品であり、優劣を断定できるものではありません。投資対象の範囲と買い方の違いで選択が分かれます。
          </p>
        </div>
      </section>

      {/* 1. VTIとは */}
      <section id="section-1" className="space-y-4">
        <SectionHeading index={1} title="VTIとは？特徴と仕組み" />
        <p className="text-sm text-slate-700 leading-relaxed">
          VTI（バンガード・トータル・ストック・マーケットETF）は、米国の上場株式ほぼ全銘柄を対象にするETFです。大型株中心のS&P500と異なり、中小型株も含めて{FUNDS.vti.shareCount}をカバーします。
        </p>
        <p className="text-sm text-slate-700 leading-relaxed">
          国内では「楽天・全米株式インデックス・ファンド（楽天VTI）」などを通じて、円建てで積立設定する方法もあります。ETF本体とは別商品です。
        </p>
        <SpecCard rows={[
          ["対象", "米国上場株式ほぼ全銘柄（1ヵ国）"],
          ["銘柄数", FUNDS.vti.shareCount],
          ["リターン", `2022年 ${formatAnnualReturn("vti", 2022)}`],
          ["経費率", formatExpenseRatio("vti")],
          ["新NISA対応", "成長投資枠（ETF）／楽天VTIはつみたて投資枠にも対応"],
        ]} />
        <p className="text-sm text-slate-600 leading-relaxed">
          米国の大型・中型・小型株へ幅広く投資し、指数への連動を目指すサンプリング運用です。指数の全銘柄を必ず保有するという意味ではなく、費用などにより指数との乖離も生じます。
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          ETF本体（VTI）は米国市場での売買が必要です。国内投資信託を経由する場合は、国内証券会社から円建てで積立設定できます。
          <a href="https://fund-docs.vanguard.com/F0970.pdf" target="_blank" rel="noopener noreferrer" className="ml-1">出典：Vanguard VTIファクトシート（2026年9月末基準、2026年10月28日確認）</a>
        </p>
      </section>

      {/* 2. オルカンとは */}
      <section id="section-2" className="space-y-4">
        <SectionHeading index={2} title="オルカンとは？特徴と仕組み" />
        <p className="text-sm text-slate-700 leading-relaxed">
          「オルカン」は<strong className="text-[#263A53]">「eMAXIS Slim全世界株式（オール・カントリー）」</strong>の愛称で、MSCI ACWI（All Country World Index）に連動する投資信託です。先進国・新興国を合わせた{FUNDS.orcan.shareCount}をカバーし、時価総額の比率に応じて世界全体に自動で分散投資します。
        </p>
        <SpecCard rows={[
          ["対象", "先進国・新興国（全世界）"],
          ["銘柄数", FUNDS.orcan.shareCount],
          ["リターン", `2022年 ${formatAnnualReturn("orcan", 2022)}`],
          ["信託報酬", formatExpenseRatio("orcan")],
          ["新NISA対応", "つみたて投資枠・成長投資枠ともに対象"],
        ]} />
        <p className="text-sm text-slate-600 leading-relaxed">
          米国だけでなく日本・欧州・新興国も含めて世界全体へ分散されるのが最大の特徴です。証券会社の100円からの自動積立に対応しており、投資信託として購入・売却の手間が少ない設計になっています。
          <a href="https://www.msci.com/indexes/index/892400/msci-acwi-index" target="_blank" rel="noopener noreferrer" className="ml-1 underline">MSCI公式のACWI対象範囲</a>と<a href="https://www.am.mufg.jp/pdf/koumokuromi/253425/253425_20250725.pdf" target="_blank" rel="noopener noreferrer" className="ml-1 underline">運用会社のオルカン目論見書</a>で対象指数・費用を確認できます。投資国・銘柄数・比率は基準日で変動します。
        </p>
      </section>

      {/* 3. 比較表 */}
      <section id="section-3" className="space-y-4">
        <SectionHeading index={3} title="VTIとオルカンの違いを比較" />
        <div className="rounded-xl overflow-hidden border border-[#D9E3E8]">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F4F7F8]">
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-600 w-1/3">項目</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-blue-400">
                  <Flag className="h-3 w-3 inline mr-1" />VTI
                </th>
                <th className="text-left px-4 py-3 text-xs font-bold text-[#236B8E]">
                  <Globe className="h-3 w-3 inline mr-1" />オルカン
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {[
                ["投資対象",       "米国上場株式ほぼ全銘柄（1ヵ国）",     "先進国・新興国（全世界）"],
                ["銘柄数",         FUNDS.vti.shareCount,                 FUNDS.orcan.shareCount],
                ["形式",           "ETF（楽天VTIは投資信託）",            "投資信託"],
                ["2022年リターン", formatAnnualReturn("vti", 2022),       formatAnnualReturn("orcan", 2022)],
                ["2023年リターン", formatAnnualReturn("vti", 2023),       formatAnnualReturn("orcan", 2023)],
                ["経費率",         formatExpenseRatio("vti"),             formatExpenseRatio("orcan")],
                ["NISA対応",       "○ 成長投資枠（楽天VTIはつみたても可）", "○ つみたて・成長両対応"],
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
          ※VTI本体の経費率とオルカンの信託報酬は異なる商品の費用で、為替交換・売買費用・税金を含む総額ではありません。楽天VTI（国内投信）はここで比較するVTI本体とは別の信託報酬です。いずれも購入前に運用会社の最新版で確認してください。
        </p>
        <p className="text-sm text-slate-700 leading-relaxed">
          二本を組み合わせるときは、オルカン内の米国株を無視して「米国と世界を半分ずつ」とは数えません。架空に運用資産の60%をオルカン、40%をVTIへ配分し、同じ基準日のオルカン内の米国比率を <em>w</em> とすれば、米国株への概算比率は <strong>0.6×w＋0.4</strong> です。<em>w</em> は運用会社の直近資料で確認する値で、ここでは特定の固定比率を置きません。両商品の実際の組入銘柄比率と為替影響も別に確認してください。
        </p>
      </section>

      {/* 4. 過去シミュレーション */}
      <section id="section-4" className="space-y-4">
        <SectionHeading index={4} title="過去の積立シミュレーションで比較" />
        <p className="text-sm text-slate-700 leading-relaxed">
          VTIは公式NAV Total Returnと日銀USD/JPY、オルカンは公式の分配金再投資基準価額から検証した、月次実績を使った計算結果です。
        </p>
        <div className="space-y-2">
          <p className="text-xs font-bold text-slate-600">
            【2020年1月〜{CURRENT_YEAR}年{CURRENT_MONTH}月】毎月{formatCurrency(30000)}積立
          </p>
          <div className="grid grid-cols-2 gap-3">
            <SimCard name="VTI" color={FUNDS.vti.color} sim={simVti} />
            <SimCard name="オルカン" color={FUNDS.orcan.color} sim={simOrcan} />
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-bold text-slate-600">
              【2018年11月〜{CURRENT_YEAR}年{CURRENT_MONTH}月】毎月{formatCurrency(30000)}積立（両商品の検証済み実績が揃う期間）
          </p>
          <div className="grid grid-cols-2 gap-3">
            <SimCard name="VTI" color={FUNDS.vti.color} sim={simVtiLong} />
            <SimCard name="オルカン" color={FUNDS.orcan.color} sim={simOrcanLong} />
          </div>
        </div>
        <div className="rounded-xl bg-white border border-[#E1E8EC] p-4 space-y-1.5">
          <p className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <TrendingUp className="h-3.5 w-3.5 text-emerald-700" />
            読み取れること
          </p>
          <ul className="space-y-1.5 pl-5">
            {[
              "同じ月額・開始月・終了月の評価額と拠出元本を分けて確認する",
              "オルカンにも米国株が含まれるため、VTIとの併用では米国部分の重複を保有額の比率で確認する",
              "開始年・期間によって差は変動する（特定の期間が未来を保証しない）",
            ].map((t, i) => (
              <li key={i} className="text-xs text-slate-600 list-disc">{t}</li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">
          ※両系列とも「A：公式月次データ」です。オルカンは商品設定後のみを使用し、将来の成果を示すものではありません。
        </p>
      </section>

      {/* 5. 暴落時 */}
      <section id="section-5" className="space-y-4">
        <SectionHeading index={5} title="2022年など暴落時の違い" />
        <p className="text-sm text-slate-700 leading-relaxed">
          下落局面での値動きの差は、この2商品を比較するうえで重要なポイントです。
        </p>
        <div className="space-y-3">
          {[
            {
              event: "インフレ・利上げショック（2022年）",
              body: `2022年のVTIは${formatAnnualReturn("vti", 2022)}、オルカンは${formatAnnualReturn("orcan", 2022)}でした。いずれも円ベース・分配金再投資込みの暦年リターンで、年中の最大下落率ではありません。`,
              diff: "両者とも暦年リターンはマイナス",
              diffColor: "text-orange-600",
            },
            {
              event: "コロナショック後の回復局面（2020年）",
              body: `2020年のVTIは${formatAnnualReturn("vti", 2020)}、オルカンは${formatAnnualReturn("orcan", 2020)}でした。いずれも円ベース・分配金再投資込みの暦年リターンで、指数水準の回復期間を示すものではありません。`,
              diff: "VTIの方が米国相場に直結",
              diffColor: "text-blue-400",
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
            VTIは米国株式市場の指数への連動を目指すため、米国の景気動向・金利政策の影響を直接受けます。オルカンは非米国資産も含むため、米国以外の地域の動きが下支え・下押しの両方に働くことがあります。
          </p>
        </div>
      </section>

      {/* 6. ETFと投資信託の違い */}
      <section id="section-6" className="space-y-4">
        <SectionHeading index={6} title="ETFと投資信託、買い方の違い" />
        <p className="text-sm text-slate-700 leading-relaxed">
          VTIとオルカンを比較するうえで、投資対象の違いと同じくらい重要なのが「買い方」の違いです。
        </p>
        <div className="rounded-xl bg-white border border-[#DDE6EA] p-4 space-y-3">
          <ul className="space-y-2">
            {[
              "VTI（ETF本体）は米国市場の取引時間中に、株式と同じように口数単位で売買する",
              "オルカンは投資信託のため、証券会社で金額指定・100円から自動積立の設定ができる",
              "楽天VTIのようにVTIを投資信託化した商品であれば、オルカンと同じ感覚で円貨積立ができる",
              "円資金からVTI本体を購入する場合は為替交換の条件を確認する。保有する外貨で買う場合は交換不要でも、円換算の評価額は為替の影響を受ける",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#236B8E] flex-shrink-0 mt-0.5" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">
          自動積立を使う場合は、オルカンや投資信託形態の楽天VTIで金額指定ができます。VTI本体は米国市場で口数を指定して売買するため、同じ指数への投資でも注文方法が異なります。
        </p>
      </section>

      {/* 7. 新NISA */}
      <section id="section-7" className="space-y-4">
        <SectionHeading index={7} title="新NISAで確認する条件" />
        <p className="text-sm text-slate-700 leading-relaxed">
          新NISA（2024年〜）のつみたて投資枠は、金融庁の基準を満たした投資信託・ETFのみが対象です。オルカンはつみたて投資枠・成長投資枠の両方で購入できますが、VTI（ETF本体）は成長投資枠での購入となります。
        </p>
        <div className="rounded-xl bg-white border border-[#DDE6EA] p-4 space-y-3">
          <p className="text-xs font-bold text-slate-700">新NISAで選ぶ際のポイント</p>
          <ul className="space-y-2">
            {[
              `オルカンはつみたて投資枠（年${formatManEn(NISA_LIMITS.tsumitateAnnual)}）・成長投資枠の両方で積立設定が可能`,
              `VTI（ETF本体）は成長投資枠（年${formatManEn(NISA_LIMITS.growthAnnual)}）内での購入となる。${NISA_SYSTEM_DISCLAIMER}`,
              "楽天VTI（投資信託）はつみたて投資枠での積立にも対応する商品として扱われている場合がある",
              "証券会社によって取扱商品が異なるため、購入前に対応状況の確認が必要",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#236B8E] flex-shrink-0 mt-0.5" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. こんな人はVTI */}
      <section id="section-8" className="space-y-4">
        <SectionHeading index={8} title="購入前にETFと国内投信を並べて確認" />
        <div className="rounded-xl bg-blue-500/6 border border-blue-500/15 p-5 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <Flag className="h-4 w-4 text-blue-400" />
            <p className="text-sm font-bold text-blue-200">VTI側の確認項目</p>
          </div>
          <ul className="space-y-2.5">
            {[
              "米国の大型・中小型株まで含むETF",
              "市場取引時間中に口数単位で売買する",
              "分配、為替、売買方法を国内投信と分けて確認する",
              "現在の経費率・設定日・データ品質はFund詳細で確認できる",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="text-blue-400 font-bold flex-shrink-0">→</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. こんな人はオルカン */}
      <section id="section-9" className="space-y-4">
        <div className="rounded-xl bg-indigo-500/6 border border-indigo-500/15 p-5 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <Globe className="h-4 w-4 text-[#236B8E]" />
            <p className="text-sm font-bold text-[#236B8E]">オルカン側の確認項目</p>
          </div>
          <ul className="space-y-2.5">
            {[
              "先進国・新興国を含む全世界株式が対象",
              "国内投信として金額指定の自動積立に対応する",
              "つみたて投資枠と成長投資枠の対象商品",
              "現在の信託報酬・設定日・データ品質はFund詳細で確認できる",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="text-[#236B8E] font-bold flex-shrink-0">→</span>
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
              q: "VTIとオルカンの違いは何ですか？",
              a: `VTI（バンガード・トータル・ストック・マーケットETF）は米国の上場株式ほぼ全銘柄（${FUNDS.vti.shareCount}）に投資するETFです。オルカン（eMAXIS Slim 全世界株式）は先進国・新興国合わせて${FUNDS.orcan.shareCount}に投資する投資信託です。VTIは米国100%、オルカンは全世界分散という点が最大の違いです。`,
            },
            {
              q: "分散性が高いのはVTIとオルカンのどちらですか？",
              a: "国際分散という意味ではオルカンが上です。オルカンは米国以外の先進国・新興国にも投資しています。一方VTIは米国のみですが、米国内では中小型株も含めた幅広い銘柄分散が行われています。「世界全体への分散」ならオルカン、「米国内での徹底分散」ならVTIという違いです。",
            },
            {
              q: "VTIとオルカンでは購入方法がどう違いますか？",
              a: "オルカンは証券会社で100円から金額指定・自動積立ができ、新NISAのつみたて投資枠でも購入できます。VTI（ETF本体）は米国市場での口数単位の売買が必要です。ただし楽天VTIのように投資信託化された商品を選べば、オルカンと同じ感覚で円貨積立ができます。",
            },
            {
              q: "新NISAで利用できる枠はどう違いますか？",
              a: "オルカンはつみたて投資枠と成長投資枠、VTI（ETF本体）は成長投資枠が対象です。証券会社によっては楽天VTIのようにつみたて投資枠に対応した投資信託形態もあるため、ETF本体と国内投信を分けて取扱商品を確認します。",
            },
            {
              q: "手数料はVTIとオルカンのどちらが安いですか？",
              a: `経費率ではETF本体のVTIが${formatExpenseRatio("vti")}、オルカンは${formatExpenseRatio("orcan")}です。VTI本体では外貨取引や売買に伴う費用、国内投信では販売会社と最新の交付目論見書も確認し、表示された経費率だけで総費用を断定しないようにします。`,
            },
            {
              q: "VTIとオルカンを両方持つのはありですか？",
              a: "併用するとオルカンに含まれる米国株とVTIが重複し、米国比率が上がります。購入順序や優劣ではなく、現在の保有商品を含めた地域配分、売買方法、利用するNISA枠を確認します。",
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
        <p className="text-xs font-bold text-slate-700">まとめ：投資対象の範囲と買い方の違い</p>
        <p className="text-xs text-slate-600 leading-relaxed">
          VTIは米国市場への集中投資、オルカンは全世界への分散投資という違いに加え、ETFと投資信託という買い方の違いもあります。どちらが絶対に優れているという答えはなく、<strong className="text-slate-700">投資対象の範囲をどこまで広げたいか、自動積立の手軽さを重視するか</strong>で選択が分かれます。
        </p>
      </div>

      <DisclaimerBar />

      {/* 11. CTA */}
      <section id="section-11" className="space-y-4">
        <SectionHeading index={11} title="積立タイムマシンで実際に確かめよう" />
        <p className="text-sm text-slate-700 leading-relaxed">
          実際にVTIとオルカンを同じ条件で積み立てた場合の結果は、シミュレーションでも確認できます。
          開始年と毎月の積立額を変え、同じ条件で期末評価額と元本を再計算できます。
          <Link href="/tools/product-check" className="ml-1 underline">指数・ETF・国内投信の違いを確認</Link>し、<Link href="/tools/fee-impact" className="underline">費用差は仮定を明示して計算</Link>できます。VTIとオルカンの過去実績を将来利回りとみなしません。
        </p>
        <Link
          href="/compare/vti-vs-orukan"
          className="block rounded-2xl p-5 space-y-2 transition-all hover:opacity-90 active:scale-[0.99]"
          style={{ background: "linear-gradient(135deg, #3b82f6 0%, #6366f1 50%, #4f46e5 100%)" }}
        >
          <p className="text-xs font-bold text-[#263A53]/80">積立タイムマシン 比較モード</p>
          <p className="text-lg font-black text-[#263A53] leading-tight">
            VTIとオルカンを<br />実際に比較してみませんか？
          </p>
          <p className="text-xs text-[#263A53]/70">開始年・積立額を自分で設定 ・ 差額をリアルタイム計算</p>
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
              { href: "/guide/orukan-ippon-de-ii",          label: "オルカン一本でいい？詳しく解説" },
              { href: "/guide/nisa-tsumitate-vs-seicho",    label: "つみたて投資枠 vs 成長投資枠" },
              { href: "/fund/vti",                          label: "VTI銘柄詳細ページ" },
              { href: "/fund/orukan",                       label: "オルカン銘柄詳細ページ" },
              { href: "/compare/vti-vs-sp500",              label: "VTI vs S&P500 比較" },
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
