import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SiteFooter from "@/components/layout/SiteFooter";
import RightsSafePairClient from "./RightsSafePairClient";

export type RightsSafeComparisonSlug = "orukan-vs-sp500" | "vti-vs-orukan";
const pairs = {
  "orukan-vs-sp500": {
    first: "オルカン", second: "S&P500",
    title: "オルカンとS&P500、投資地域と家計の期限で比較する",
    answer: "オルカンは日本を含む世界の株式を対象にし、S&P500連動商品は米国の大型株を対象にします。オルカンにも米国株が含まれるため、併用すれば米国部分は重なります。",
    decision: "どちらの値動きが将来有利かは過去の期末額だけで決められません。教育費や住宅購入資金を使う年が決まっているなら、必要額と現金の準備を先に確認します。",
    sourceA: { label: "三菱UFJアセットマネジメント：オルカン", url: "https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tp%2Fdetail_open&KEY1=0331418A" },
    sourceB: { label: "三菱UFJアセットマネジメント：S&P500", url: "https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tpsp%2Fdetail_open&KEY1=03311187" },
    checkA: "全世界の国・地域の構成比と投資対象",
    checkB: "米国大型株の対象と米国以外を含まない範囲",
    extra: "商品を二つ持った時は、地域別の保有額を合算して米国への集中を確認します。使う時期が近い資金の損失許容額は、この仮定計算の結果とは別に置きます。",
  },
  "vti-vs-orukan": {
    first: "VTI", second: "オルカン",
    title: "VTIとオルカン、米国ETFと全世界投信の使い分けを考える",
    answer: "VTIは米国の大型株から小型株までを対象とする米国上場ETF。オルカンは日本を含む世界の株式を対象とする国内投信です。VTIと楽天VTIのような国内投信は購入通貨・費用・分配の取扱いが異なります。",
    decision: "円での支払期限がある場合、VTIの売却価格だけでなく外貨から円への換金と使える時期を確認します。オルカンとの併用時は米国企業への保有額が重なります。",
    sourceA: { label: "Vanguard Advisors：VTI", url: "https://advisors.vanguard.com/investments/products/vti/vanguard-total-stock-market-etf" },
    sourceB: { label: "三菱UFJアセットマネジメント：オルカン", url: "https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tp%2Fdetail_open&KEY1=0331418A" },
    checkA: "米国市場内の株式規模、ETF売買、分配、外貨",
    checkB: "全世界の国・地域の範囲、国内投信の積立方法",
    extra: "費用の数字を比較する時は、ETF経費率と国内投信の信託報酬に加え、購入時の取引・換金費用が別に生じ得ることを確認します。ここでは過去の円換算リターンを表示しません。",
  },
} as const;

export default function RightsSafeComparison({ slug }: { slug: RightsSafeComparisonSlug }) {
  const pair = pairs[slug];
  return <div className="min-h-dvh bg-[#FAFAF7] text-[#263A53]"><main className="mx-auto max-w-2xl space-y-8 px-4 pb-16 pt-5">
    <Breadcrumbs items={[{ label: "比較", href: "/compare" }, { label: `${pair.first} vs ${pair.second}` }]} />
    <header className="border-b border-slate-300 pb-7"><h1 className="text-2xl font-bold leading-snug sm:text-3xl">{pair.title}</h1><p className="mt-4 text-sm leading-7">{pair.answer}</p><p className="mt-3 text-sm leading-7">{pair.decision}</p></header>
    <section className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm leading-7" aria-labelledby="rights-boundary"><h2 id="rights-boundary" className="text-lg font-bold">過去実績と仮定の区別</h2><p className="mt-2">この比較では外部提供元の過去月次系列を転載・加工した積立評価額を表示しません。従来の過去積立結果は利用できなくなります。下の計算は入力した年率・費用だけを適用し、商品の実績や将来の優劣を示しません。</p></section>
    <section aria-labelledby="pair-facts" className="space-y-4 text-sm leading-7"><h2 id="pair-facts" className="text-lg font-bold">同じ条件で比較する前に</h2><dl className="grid gap-3 sm:grid-cols-2"><div className="rounded-xl border border-slate-300 bg-white p-4"><dt className="font-bold">{pair.first}</dt><dd>{pair.checkA}</dd></div><div className="rounded-xl border border-slate-300 bg-white p-4"><dt className="font-bold">{pair.second}</dt><dd>{pair.checkB}</dd></div></dl><p>{pair.extra}</p></section>
    <RightsSafePairClient labelA={pair.first} labelB={pair.second} />
    <section className="rounded-xl border border-[#D2DEE4] bg-white p-5 text-sm leading-7" aria-labelledby="official-sources"><h2 id="official-sources" className="text-lg font-bold">商品条件の一次資料</h2><ul className="mt-2 list-disc space-y-2 pl-5"><li><a className="font-bold text-[#236B8E] underline underline-offset-4" href={pair.sourceA.url} target="_blank" rel="noopener noreferrer">{pair.sourceA.label}</a></li><li><a className="font-bold text-[#236B8E] underline underline-offset-4" href={pair.sourceB.url} target="_blank" rel="noopener noreferrer">{pair.sourceB.label}</a></li></ul><p className="mt-3">投資対象や費用は更新されます。確認日：2026-12-08。購入前には各社の最新の目論見書と取扱金融機関の条件を確認してください。</p></section>
  </main><SiteFooter /></div>;
}
