import Link from "@/components/layout/HeldScopeLink";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SiteFooter from "@/components/layout/SiteFooter";
import { NISA_SYSTEM_DISCLAIMER } from "@/lib/nisa";

const linkStyle = "font-bold text-[#236B8E] underline underline-offset-4";

export function NisaProductDecision() {
  return <div className="min-h-dvh bg-[#FAFAF7] text-[#263A53]"><main className="mx-auto max-w-2xl space-y-7 px-4 pb-16 pt-5 text-sm leading-7">
    <Breadcrumbs items={[{ label: "商品比較", href: "/compare" }, { label: "新NISAの商品確認" }]} />
    <header className="border-b border-slate-300 pb-7"><h1 className="text-2xl font-bold leading-snug sm:text-3xl">新NISAの商品を対象枠と家計の期限から比べる</h1><p className="mt-4">指数名だけでは購入する正式商品の対象枠を確定できません。ここでは実績額や利回りの順位を作らず、制度対象、商品構造、家計の支払いを別々に確認します。</p></header>
    <section className="rounded-xl border border-amber-300 bg-amber-50 p-5" aria-labelledby="nisa-history"><h2 id="nisa-history" className="text-lg font-bold">過去順位の表示について</h2><p className="mt-2">外部提供元の月次系列を使った積立評価額の順位は、このページに表示しません。従来の過去積立結果は利用できなくなります。将来の収益や商品の適性を順位付けするものでもありません。</p></section>
    <section aria-labelledby="nisa-check"><h2 id="nisa-check" className="text-lg font-bold">正式商品から順に確認する</h2><ol className="mt-3 list-decimal space-y-3 pl-6"><li>金融機関の購入画面で、指数ではなく商品名と運用会社を特定します。</li><li><a className={linkStyle} href="https://www.fsa.go.jp/policy/nisa2/products/index.html" target="_blank" rel="noopener noreferrer">金融庁のつみたて投資枠対象商品一覧</a>、国内籍の投信・ETF等は<a className={linkStyle} href="https://www.imaj.or.jp/find/nisa_growth_productslist/" target="_blank" rel="noopener noreferrer">資産運用業協会の成長投資枠対象商品一覧</a>、東証上場の外国ETF等は<a className={linkStyle} href="https://www.jpx.co.jp/equities/products/etfs/issues/01.html" target="_blank" rel="noopener noreferrer">日本取引所グループの成長投資枠対象銘柄一覧</a>を確認し、金融機関の取扱い・買付可能日も照合します。</li><li>非課税枠に合わせて積立額を増やす前に、生活防衛資金と使う時期が近い現金を分けます。</li></ol><p className="mt-4 text-slate-700">{NISA_SYSTEM_DISCLAIMER}</p></section>
    <section aria-labelledby="nisa-eligibility-faq"><h2 id="nisa-eligibility-faq" className="text-lg font-bold">よくある質問：つみたて投資枠の対象商品なら、成長投資枠でも買えますか？</h2><p className="mt-3">金融庁の対象商品一覧は、つみたて投資枠の届出商品を示すものです。この一覧だけで成長投資枠の購入可否は確定できません。国内籍の投信・ETF等は資産運用業協会、東証上場の外国ETF等は日本取引所グループの対象銘柄一覧を確認します。ETFという分類や指数名だけで対象と判断せず、正式商品名、金融機関の最新の取扱いと買付可能日を照合してください。</p></section>
    <section className="space-y-4 rounded-xl border border-slate-300 bg-white p-5" aria-labelledby="nisa-product"><h2 id="nisa-product" className="text-lg font-bold">候補を分ける二つの問い</h2><p><Link className={linkStyle} href="/fund/orukan">オルカン</Link>と<Link className={linkStyle} href="/fund/sp500">S&P500連動投信</Link>は国や企業の範囲が異なります。二本を持つ場合、オルカンに含まれる米国大型株とS&P500の保有額を合算します。</p><p>同じ商品でも、NISAの対象と家計で使う日が合うかは別です。例えば進学費用を使う年が決まっているなら、非課税枠を埋める金額とは別に円現金の支払予定を置きます。</p><p><Link className={linkStyle} href="/tools/nisa-budget">NISA予算の計算</Link>と<Link className={linkStyle} href="/tools/two-goals">二つの資金目標</Link>へ自分の条件を入力し、商品実績を自動転用しない仮定として不足を確認できます。</p></section>
    <p className="text-xs text-slate-600">ページ更新日：2026-12-14。制度と商品取扱いは変更され得ます。実際の購入前に上記の一次資料と金融機関の最新条件を再確認してください。</p>
  </main><SiteFooter /></div>;
}

export function HighDividendDecision() {
  return <div className="min-h-dvh bg-[#FAFAF7] text-[#263A53]"><main className="mx-auto max-w-2xl space-y-7 px-4 pb-16 pt-5 text-sm leading-7">
    <Breadcrumbs items={[{ label: "商品比較", href: "/compare" }, { label: "高配当ETF" }]} />
    <header className="border-b border-slate-300 pb-7"><h1 className="text-2xl font-bold leading-snug sm:text-3xl">高配当ETFの分配と現金不足を比較する</h1><p className="mt-4">分配利回りは価格と分配額で変わります。SCHDとVYMを利回りの固定順位にせず、指数の選定方法と分配を生活費に使う月を分けて判断します。</p></header>
    <section className="rounded-xl border border-amber-300 bg-amber-50 p-5" aria-labelledby="dividend-history"><h2 id="dividend-history" className="text-lg font-bold">実績の比較を保留する理由</h2><p className="mt-2">SCHDの当サイト内月次系列は原典未検証です。VYMと同じ確度の過去積立順位を出せません。従来の過去積立結果は利用できなくなります。分配金の過去額も将来の入金額を保証しません。</p></section>
    <section className="grid gap-4 sm:grid-cols-2" aria-labelledby="dividend-structure"><h2 id="dividend-structure" className="sm:col-span-2 text-lg font-bold">指数と家計への受取を分ける</h2><div className="rounded-xl border border-slate-300 bg-white p-5"><h3 className="font-bold">SCHD</h3><p>Dow Jones U.S. Dividend 100 Indexへの連動を目指す米国ETFです。配当株を選ぶルール、費用、分配予定を<a className={linkStyle} href="https://www.schwabassetmanagement.com/products/schd" target="_blank" rel="noopener noreferrer">Schwabの一次資料</a>で確認します。</p></div><div className="rounded-xl border border-slate-300 bg-white p-5"><h3 className="font-bold">VYM</h3><p>FTSE High Dividend Yield Indexへの連動を目指す米国ETFです。対象範囲、費用、分配予定を<a className={linkStyle} href="https://advisors.vanguard.com/investments/products/vym/vanguard-high-dividend-yield-etf" target="_blank" rel="noopener noreferrer">Vanguardの一次資料</a>で確認します。</p></div></section>
    <section className="space-y-3" aria-labelledby="dividend-cash"><h2 id="dividend-cash" className="text-lg font-bold">生活費に充てる前の三つの検算</h2><ol className="list-decimal space-y-2 pl-6"><li>入金のない月にも固定費を支払える円現金があるか。</li><li>外貨の受取から円への換金、税、受渡にかかる条件を金融機関で確認したか。</li><li>分配を生活費に使う案と再投資する案に同じ金額を二重に足していないか。</li></ol><p>例えば四半期の分配を毎月の家賃へ充てる計画では、年額の平均が合っても中間月に現金が足りないことがあります。<Link className={linkStyle} href="/tools/receipt-delay-stress">入金遅延の家計試算</Link>と<Link className={linkStyle} href="/compare/schd-vs-vym">二商品の構造比較</Link>で別々に確かめます。</p></section>
    <p className="text-xs text-slate-600">ページ更新日：2026-12-08。税と分配条件は口座や時期で変わります。商品の最新資料と金融機関の説明を確認してください。</p>
  </main><SiteFooter /></div>;
}
