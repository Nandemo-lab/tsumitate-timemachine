import Link from "@/components/layout/HeldScopeLink";
import {
  CheckCircle2,
  AlertTriangle,
  Globe,
  Cpu,
  ArrowRight,
} from "lucide-react";
import { FUNDS, formatExpenseRatio } from "@/lib/funds";
import { NISA_LIMITS, formatManEn, NISA_SYSTEM_DISCLAIMER } from "@/lib/nisa";
import GuideEeat from "@/components/guide/GuideEeat";
import DisclaimerBar from "@/components/common/DisclaimerBar";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import ArticleToc from "@/components/articles/ArticleToc";
import type { ArticleMeta } from "@/lib/article-pages";

// ─── メタデータ ────────────────────────────────────────────────────────────

export const meta: ArticleMeta = {
  slug: "orukan-vs-nasdaq100",
  h1: "オルカンとNASDAQ100を併用する前に｜投資範囲と重複の読み方",
  metaTitle: "オルカンとNASDAQ100の構造・銘柄重複の読み方",
  metaDescription:
    "全世界株とNASDAQ100の対象範囲・上位企業の重なりを構造から確認。共通期間の過去積立計算は比較ページで再計算します。",
  lastUpdated: "2026年12月",
  publishedAt: "2026-07-03",
  category: "比較コラム",
  ogFundA: "orcan",
  ogFundB: "nasdaq100",
  ogYear: 2020,
  ogMonth: 1,
  ogAmount: 30000,
  relatedFunds: ["orcan", "nasdaq100"],
  relatedGuides: [
    "orukan-ippon-de-ii",
    "three-stock-indexes-company-overlap-ledger",
    "nisa-beginner",
    "sp500-booraku-taisho",
    "nisa-wariate-osusume",
    "index-shippai-pattern",
  ],
};

// ─── 目次 ────────────────────────────────────────────────────────────────────

const TOC = [
  "先に確認する3つの違い",
  "オルカンとは？特徴と仕組み",
  "NASDAQ100とは？特徴と仕組み",
  "オルカンとNASDAQ100の違いを比較",
  "数値結果を読むときの条件",
  "集中と年次結果の違い",
  "新NISAで確認する条件",
  "購入前に2商品を並べて確認",
  "NASDAQ100側の条件",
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
              "投資範囲：オルカンは先進国・新興国、NASDAQ100はナスダック上場の国内外の非金融大型企業",
              "集中度：NASDAQ100は業種・上位銘柄への集中が相対的に高い",
              "2本を併用すると米国大型テクノロジー株の重複が増えるため、配分前に重複を確認する",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-[#236B8E] flex-shrink-0 mt-0.5" />
                {t}
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 leading-relaxed pt-1">
            ※ 上場市場だけで企業の所在国は決まりません。過去の一部期間での差を、将来の値動きや優劣の予測として扱いません。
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
          対象地域・業種はNASDAQ100より広い一方、株式市場や為替の影響は受けます。<a href="https://www.msci.com/indexes/index/892400/msci-acwi-index" className="underline">MSCIの指数範囲</a>と運用会社の同じ基準日の組入明細を分けて確認してください。
        </p>
      </section>

      {/* 2. NASDAQ100とは */}
      <section id="section-2" className="space-y-4">
        <SectionHeading index={2} title="NASDAQ100とは？特徴と仕組み" />
        <p className="text-sm text-slate-700 leading-relaxed">
          NASDAQ100は、ナスダック市場に上場する国内外の非金融大型企業およそ100社を対象とする指数です。情報技術など一部業種と上位銘柄の比率が高く、日本では「iFreeNEXT NASDAQ100インデックス」などが連動を目指します。
        </p>
        <SpecCard rows={[
          ["対象", "ナスダック上場の国内外の非金融大型企業"],
          ["銘柄数", FUNDS.nasdaq100.shareCount],
          ["セクター比率", "テクノロジー中心（金融除く）"],
          ["信託報酬", formatExpenseRatio("nasdaq100")],
          ["新NISA対応", "つみたて投資枠・成長投資枠ともに対象"],
        ]} />
        <p className="text-sm text-slate-600 leading-relaxed">
          指数の採用企業、業種、上位銘柄の比率は見直されます。過去の一時期の評価額から投資範囲の違いを逆算せず、両投信の同じ基準日の運用資料を見てください。
          <a href="https://indexes.nasdaq.com/Index/Overview/NDX" className="ml-1 underline">Nasdaq公式の指数対象</a>と<a href="https://www.daiwa-am.co.jp/funds/detail/3373/detail_top.html" className="ml-1 underline">大和アセットマネジメントの商品資料</a>で、指数と投信の条件を分けて確認できます。
        </p>
      </section>

      {/* 3. 比較表 */}
      <section id="section-3" className="space-y-4">
        <SectionHeading index={3} title="オルカンとNASDAQ100の違いを比較" />
        <div className="rounded-xl overflow-hidden border border-[#D9E3E8]">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F4F7F8]">
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-600 w-1/3">項目</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-[#236B8E]">
                  <Globe className="h-3 w-3 inline mr-1" />オルカン
                </th>
                <th className="text-left px-4 py-3 text-xs font-bold text-violet-400">
                  <Cpu className="h-3 w-3 inline mr-1" />NASDAQ100
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {[
                ["対象範囲",   "先進国・新興国の大型・中型株", "ナスダック上場の国内外の非金融大型企業"],
                ["銘柄数",     FUNDS.orcan.shareCount,    FUNDS.nasdaq100.shareCount],
                ["分散範囲",   "複数国・業種にまたがる", "金融を除き、上位銘柄の比率が高い"],
                ["信託報酬",   formatExpenseRatio("orcan"), formatExpenseRatio("nasdaq100")],
                ["保有時の確認", "米国を含む全世界分散",  "非金融大型株への集中"],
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
          信託報酬はサイト共通の商品定義を参照し、最新値は各運用会社の交付目論見書でも確認してください。
          両方とも円建て国内投信として表示していますが、外国株式と為替換算の影響を受けます。信託報酬は両投信の費用で、組入株式の売買等に伴うすべての費用を含むものではありません。
        </p>
      </section>

      {/* 4. 計算結果の読み方 */}
      <section id="section-4" className="space-y-4">
        <SectionHeading index={4} title="数値結果を読むときの条件" />
        <p className="text-sm text-slate-700 leading-relaxed">
          両投信の過去積立結果を比べるには、同じ開始月・終了月・毎月額、同じ円ベース・分配金再投資の定義が必要です。商品設定前へ月次実績を延ばさず、元本、評価額、途中の元本割れを分けて読みます。
        </p>
        <p className="text-sm text-slate-700 leading-relaxed">固定した2期間の結果をここへ再掲せず、<Link href="/compare/orukan-vs-nasdaq100" className="underline">比較ページの共通期間・同額の計算と推移</Link>で確認します。併用の50:50・70:30は二つの異なる商品を持つだけで、同じ米国大型企業への持分が二重に存在し得ます。過去の評価額差を業種・地域差だけに帰属させないでください。</p>
      </section>

      <p className="text-sm text-slate-700 leading-relaxed">
        二商品を併用するなら、同じ企業をどちらにも持つことがあります。たとえば各商品を50万円ずつ保有し、同一企業の比率をそれぞれ仮に4％・6％とすると、その企業への投資は2万円＋3万円＝5万円です。比率は説明用の仮定であり、実際の組入ではありません。
        <Link href="/guide/three-stock-indexes-company-overlap-ledger" className="underline">三商品まで広げた企業別持分の数え方</Link>では、資料の基準日と家計の支払月も一緒に確認できます。
      </p>

      {/* 5. 暴落時 */}
      <section id="section-5" className="space-y-4">
        <SectionHeading index={5} title="集中と年次結果の違い" />
        <p className="text-sm text-slate-700 leading-relaxed">
          投資先の構造が異なることと、ある年のリターン差は別の情報です。年ごとの数値を読むときも、米国大型企業の重複、円換算、商品ごとの運用開始日を確認します。
        </p>
        <div className="space-y-3">
          {[
            {
              event: "コロナショック（2020年2〜3月）",
              body: "年の途中で買い続けた人の元本と、年初に一度買った人の元本は同じ経路ではありません。暦年リターンを積立の損益や日中の最大下落率へそのまま置き換えないでください。",
              diff: "買付時点と指標を分ける",
              diffColor: "text-violet-400",
            },
            {
              event: "インフレ・利上げショック（2022年）",
              body: "比較ページでは両投信の円建て・分配金再投資の条件をそろえて年次結果を表示します。米ドル建て指数の結果や、異なる通貨換算日を混ぜれば差の理由が変わります。",
              diff: "同じ商品・通貨・期間で確認",
              diffColor: "text-orange-600",
            },
            {
              event: "2023年のテック株回復局面",
              body: "上昇した年だけを選んで併用比率を決めると、選ばなかった下落期間や集中リスクが見えなくなります。同じ企業を二投信で保有する比率を同じ基準日で合算してください。",
              diff: "事後の上昇年だけで配分しない",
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
            NASDAQ100は対象業種と上位銘柄への集中度が高い商品です。暦年リターンだけでは年中の最大下落率や回復期間を判断できないため、商品構造、資金を使う時期、許容できる値動きを分けて確認します。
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
          金融庁は資産形成の基本として長期・積立・分散を説明しています。2商品を併用すると米国大型株の重複が増えるため、商品名だけでなく投資地域・業種・上位銘柄の重なりを確認します。
        </p>
        <div className="rounded-xl bg-white border border-[#DDE6EA] p-4 space-y-3">
          <p className="text-xs font-bold text-slate-700">新NISAで選ぶ際のポイント</p>
          <ul className="space-y-2">
            {[
              "どちらもつみたて投資枠・成長投資枠で購入可能",
              "毎月定額の積立ならどちらもドルコスト平均法の効果を受けられる",
              "2商品を併用する場合は米国大型株の重複と配分を確認する",
              "一方だけを選ぶ場合も、集中度と資金を使う時期を確認する",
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
              "先進国・新興国を含む全世界株式が対象",
              "時価総額の変化に応じて国・地域の比率が変わる",
              "NASDAQ100にも含まれる米国大型株を多く含む",
              "現在の費用・設定日・対象指数はFund詳細で確認できる",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="text-[#236B8E] font-bold flex-shrink-0">→</span>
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
              "業種と上位銘柄への集中度が高い",
              "オルカンと併用すると保有銘柄が重複する",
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
        <p className="text-xs font-bold text-slate-700">まとめ：投資範囲と集中度を確認する</p>
        <p className="text-xs text-slate-600 leading-relaxed">
          オルカンは先進国・新興国の大型・中型株、NASDAQ100はナスダック上場の国内外の非金融大型企業を対象とし、分散範囲と集中度が異なります。過去の結果は開始月と期間で変わるため、<strong className="text-slate-700">保有商品の重複、資金を使う時期、許容できる値動き</strong>を分けて確認します。
        </p>
      </div>

      <DisclaimerBar />

      {/* 9. CTA */}
      <section id="section-9" className="space-y-4">
        <SectionHeading index={9} title="積立タイムマシンで実際に確かめよう" />
        <p className="text-sm text-slate-700 leading-relaxed">
          「もし○○年から積み立てていたら？」を、オルカン・NASDAQ100それぞれで実際に確かめてみましょう。
          開始年と毎月の積立額を変え、同じ条件で期末評価額と元本を再計算できます。
          <Link href="/tools/product-check" className="ml-1 underline">指数と投信の対象・通貨・費用</Link>を確認し、<Link href="/tools/fee-impact" className="underline">費用差は仮定を明示して計算</Link>できます。
        </p>
        <Link
          href="/compare/orukan-vs-nasdaq100"
          className="block rounded-2xl p-5 space-y-2 transition-all hover:opacity-90 active:scale-[0.99]"
          style={{ background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #f59e0b 100%)" }}
        >
          <p className="text-xs font-bold text-[#263A53]/80">積立タイムマシン 比較モード</p>
          <p className="text-lg font-black text-[#263A53] leading-tight">
            オルカンとNASDAQ100を<br />実際に比較してみませんか？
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
              { href: "/guide/orukan-ippon-de-ii",   label: "オルカン一本でいい？詳しく解説" },
              { href: "/guide/index-shippai-pattern", label: "インデックス投資の失敗パターン" },
              { href: "/fund/orukan",                 label: "オルカン銘柄詳細ページ" },
              { href: "/fund/nasdaq100",               label: "NASDAQ100銘柄詳細ページ" },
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
