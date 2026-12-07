import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SiteFooter from "@/components/layout/SiteFooter";
import RightsSafePairClient from "./RightsSafePairClient";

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
  "orukan-vs-schd": {
    first: "オルカン", second: "SCHD",
    title: "オルカンとSCHD、全世界投信と米国配当ETFの役割を比較",
    answer: "オルカンは世界の株式を対象とする国内投信、SCHDは米国の配当株式を対象にしたETFです。SCHDの当サイト内月次系列は原典未検証であり、過去成績の順位や下落耐性を判定できません。",
    decision: "分配金を生活費に充てる場合、その受取月と支払月が一致するかを確認します。地域分散を増やしたい場合、オルカンに含まれる米国株とSCHDの保有額を合算します。",
    sourceA: { label: "三菱UFJアセットマネジメント：オルカン", url: "https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tp%2Fdetail_open&KEY1=0331418A" },
    sourceB: { label: "Schwab Asset Management：SCHD", url: "https://www.schwabassetmanagement.com/products/schd" },
    checkA: "世界株式への投資範囲と国内投信内の分配方針",
    checkB: "米国配当株の選定方法、ETFの取引通貨と分配時期",
    extra: "入力年率をSCHDの未検証系列から埋めません。比較の数字は同じ積立予算と期間で自分が置いた仮定の差だけで、実際の分配金や税引後額を含みません。",
  },
  "vt-vs-orukan": {
    first: "VT", second: "オルカン",
    title: "VTとオルカン、全世界ETFと国内投信の違いを家計で確認",
    answer: "どちらも世界株式を対象にしますが、VTは米国上場ETFで、オルカンは国内投信です。投資対象を二倍に広げる二商品ではなく、注文通貨・分配・税務・費用の扱いが異なります。",
    decision: "円で教育費を支払う予定なら、VTの市場売却から外貨を円に替えて使えるまでの時間を確かめます。仮定年率が同じでも、ETFの取引費用と投信内費用を一つの数字へ混ぜません。",
    sourceA: { label: "Vanguard Advisors：VT", url: "https://advisors.vanguard.com/investments/products/vt/vanguard-total-world-stock-etf" },
    sourceB: { label: "三菱UFJアセットマネジメント：オルカン", url: "https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tp%2Fdetail_open&KEY1=0331418A" },
    checkA: "ETFの注文単位、市場価格、分配と外貨の扱い",
    checkB: "国内投信の基準価額、積立方法、分配の取扱い",
    extra: "世界株式を二本にした額を地域分散の追加分と数えません。実際に支払う円額には売却価格と為替・課税が関わるため、下の一定年率計算から取引後の受取額を決められません。",
  },
  "vti-vs-nasdaq100": {
    first: "VTI", second: "NASDAQ100",
    title: "VTIとNASDAQ100、米国市場全体と大型非金融株の重なり",
    answer: "VTIは米国の大型株から小型株まで対象とするETFです。iFreeNEXT NASDAQ100はNasdaq上場の大型非金融企業を対象とする国内投信で、VTIの対象と大きく重なる企業があります。",
    decision: "NASDAQ100を追加した時に増えるのは独立した地域ではなく、特定の大型企業への比重です。使う年が近い資金と高い集中度を取る余裕を分けて考えます。",
    sourceA: { label: "Vanguard Advisors：VTI", url: "https://advisors.vanguard.com/investments/products/vti/vanguard-total-stock-market-etf" },
    sourceB: { label: "大和アセットマネジメント：NASDAQ100", url: "https://www.daiwa-am.co.jp/funds/detail/3373/detail_top.html" },
    checkA: "米国市場全体の株式規模とETFの外貨売買",
    checkB: "大型非金融企業の対象範囲、国内投信の費用と基準価額",
    extra: "同じ米国企業を持つ比率を最新組入表で確認します。ETFと国内投信を比べる時、年率費用のほか為替交換や注文単位も家計の円の支払条件に含めます。",
  },
  "schd-vs-sp500": {
    first: "SCHD", second: "S&P500",
    title: "SCHDとS&P500、米国配当株と大型株指数の目的を分ける",
    answer: "SCHDは米国の配当株式を選ぶETF、eMAXIS Slim米国株式（S&P500）は米国大型株指数への連動を目指す国内投信です。両者の保有企業は重なり得ますが、銘柄選定と分配の扱いが違います。",
    decision: "生活費への分配を考える際は、税引後の受取と支出の時期を確認します。SCHDの当サイト内月次系列は原典未検証のため、実績の優劣や下落耐性を数値判定しません。",
    sourceA: { label: "Schwab Asset Management：SCHD", url: "https://www.schwabassetmanagement.com/products/schd" },
    sourceB: { label: "三菱UFJアセットマネジメント：S&P500", url: "https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tpsp%2Fdetail_open&KEY1=03311187" },
    checkA: "配当株の選定ルール、米国ETFの分配・外貨・課税",
    checkB: "米国大型株の指数範囲、国内投信の分配方針",
    extra: "分配金の有無を利回りの上乗せと二重計上しません。将来の分配額や基準価額の変化は、同じ家計条件の仮定計算だけでは再現できません。",
  },
  "orukan-vs-nasdaq100": {
    first: "オルカン", second: "NASDAQ100",
    title: "オルカンとNASDAQ100、世界分散に米国大型株を足す意味",
    answer: "オルカンは先進国・新興国の株式を対象とし、iFreeNEXT NASDAQ100はNasdaq上場の大型非金融企業を対象とします。後者を追加しても保有地域が増えるわけではなく、共通の米国企業への配分が高まります。",
    decision: "教育費を払う年が近い資金と、値動きの大きい株式へ回せる資金を分けます。二本の投資割合を決める前に、各商品の同日付の組入資料で共通企業に何円配分するか確かめます。",
    sourceA: { label: "三菱UFJアセットマネジメント：オルカン", url: "https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tp%2Fdetail_open&KEY1=0331418A" },
    sourceB: { label: "大和アセットマネジメント：NASDAQ100", url: "https://www.daiwa-am.co.jp/funds/detail/3373/detail_top.html" },
    checkA: "世界株式の地域・企業比率と国内投信内の費用",
    checkB: "Nasdaq上場大型非金融株の範囲と国内投信の費用",
    extra: "両商品の同じ企業を別々の分散先として数えません。下の年率は本人が置く仮定であり、地域配分や指数の組入変更、将来の成績差を計算したものではありません。",
  },
  "sp500-vs-nasdaq100": {
    first: "S&P500", second: "NASDAQ100",
    title: "S&P500とNASDAQ100、米国大型株の重複と集中を確認",
    answer: "eMAXIS Slim米国株式（S&P500）は米国大型株指数、iFreeNEXT NASDAQ100はNasdaq上場の大型非金融企業の指数への連動を目指します。銘柄は一部重なり、NASDAQ100を追加すると同じ企業への配分が増えます。",
    decision: "新しい投資先の国を増やす目的なら二本化だけでは足りません。家計の支払期限から株式に置ける期間を決め、投資先が重複する円額を組入資料で確認してから配分を検討します。",
    sourceA: { label: "三菱UFJアセットマネジメント：S&P500", url: "https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tpsp%2Fdetail_open&KEY1=03311187" },
    sourceB: { label: "大和アセットマネジメント：NASDAQ100", url: "https://www.daiwa-am.co.jp/funds/detail/3373/detail_top.html" },
    checkA: "米国大型株の対象範囲と国内投信の費用",
    checkB: "Nasdaq上場企業の選定範囲と同日付の組入企業",
    extra: "二つの指数の過去順位で将来の優劣を決めません。両商品を合計した予算を維持したまま仮定を入力し、支払予定額への不足がどう変わるかを確認します。",
  },
  "nasdaq100-vs-fangplus": {
    first: "NASDAQ100", second: "FANG+",
    title: "NASDAQ100とFANG+、大型株と少数銘柄への集中を比べる",
    answer: "iFreeNEXT NASDAQ100はNasdaq上場の大型非金融企業、iFreeNEXT FANG+はNYSE FANG+指数の少数の大型企業への連動を目指します。保有企業の重複があり、FANG+の追加を銘柄分散と取り違えないことが大切です。",
    decision: "家計の株式予算内で、特定企業の業績が悪化した時に支払期限まで保有できる金額を先に決めます。指数の定期見直しがあるため、同日付の組入一覧で重複を確認します。",
    sourceA: { label: "大和アセットマネジメント：NASDAQ100", url: "https://www.daiwa-am.co.jp/funds/detail/3373/detail_top.html" },
    sourceB: { label: "大和アセットマネジメント：FANG+", url: "https://www.daiwa-am.co.jp/funds/detail/3346/detail_top.html" },
    checkA: "Nasdaq上場大型非金融株の指数範囲と費用",
    checkB: "NYSE FANG+指数の銘柄数、見直し、費用",
    extra: "指数の当初等ウェイトを現在の投信の保有比率として固定しません。下の計算に入力した年率は独自の家計仮定で、少数銘柄特有の値動きを再現しません。",
  },
  "schd-vs-vym": {
    first: "SCHD", second: "VYM",
    title: "SCHDとVYM、米国配当ETFの指数ルールと現金収入",
    answer: "SCHDはDow Jones U.S. Dividend 100 Index、VYMはFTSE High Dividend Yield Indexへの連動を目指す米国ETFです。どちらも米国配当株が中心で、二本に分けても保有地域は増えません。",
    decision: "生活費を分配で賄う場合、受取月と支払月のずれを生活防衛資金で埋められるか確認します。重複企業の保有額と、売却して現金にする選択肢を分けて検討します。",
    sourceA: { label: "Schwab Asset Management：SCHD", url: "https://www.schwabassetmanagement.com/products/schd" },
    sourceB: { label: "Vanguard Advisors：VYM", url: "https://advisors.vanguard.com/investments/products/vym/vanguard-high-dividend-yield-etf" },
    checkA: "配当株の選定ルール、分配時期、取引通貨",
    checkB: "配当利回りを使う指数範囲、分配時期、費用",
    extra: "SCHDの当サイト内月次系列は原典未検証のため、VYMとの過去成績や元本割れ期間を順位付けしません。分配を受け取る案と再投資する案で同じお金を二重に足さないでください。",
  },
} as const;

export type RightsSafeComparisonSlug = keyof typeof pairs;
export const rightsSafeComparisonInfo = pairs;

export default function RightsSafeComparison({ slug }: { slug: RightsSafeComparisonSlug }) {
  const pair = pairs[slug];
  return <div className="min-h-dvh bg-[#FAFAF7] text-[#263A53]"><main className="mx-auto max-w-2xl space-y-8 px-4 pb-16 pt-5">
    <Breadcrumbs items={[{ label: "比較", href: "/compare" }, { label: `${pair.first} vs ${pair.second}` }]} />
    <header className="border-b border-slate-300 pb-7"><h1 className="text-2xl font-bold leading-snug sm:text-3xl">{pair.title}</h1><p className="mt-4 text-sm leading-7">{pair.answer}</p><p className="mt-3 text-sm leading-7">{pair.decision}</p></header>
    <section className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm leading-7" aria-labelledby="rights-boundary"><h2 id="rights-boundary" className="text-lg font-bold">過去実績と仮定の区別</h2><p className="mt-2">この比較では外部提供元の過去月次系列を転載・加工した積立評価額を表示しません。従来の過去積立結果は利用できなくなります。下の計算は入力した年率・費用だけを適用し、商品の実績や将来の優劣を示しません。</p></section>
    <section aria-labelledby="pair-facts" className="space-y-4 text-sm leading-7"><h2 id="pair-facts" className="text-lg font-bold">同じ条件で比較する前に</h2><dl className="grid gap-3 sm:grid-cols-2"><div className="rounded-xl border border-slate-300 bg-white p-4"><dt className="font-bold">{pair.first}</dt><dd>{pair.checkA}</dd></div><div className="rounded-xl border border-slate-300 bg-white p-4"><dt className="font-bold">{pair.second}</dt><dd>{pair.checkB}</dd></div></dl><p>{pair.extra}</p></section>
    <RightsSafePairClient labelA={pair.first} labelB={pair.second} />
    <section className="rounded-xl border border-[#D2DEE4] bg-white p-5 text-sm leading-7" aria-labelledby="official-sources"><h2 id="official-sources" className="text-lg font-bold">商品条件の一次資料</h2><ul className="mt-2 list-disc space-y-2 pl-5"><li><a className="font-bold text-[#236B8E] underline underline-offset-4" href={pair.sourceA.url} target="_blank" rel="noopener noreferrer">{pair.sourceA.label}</a></li><li><a className="font-bold text-[#236B8E] underline underline-offset-4" href={pair.sourceB.url} target="_blank" rel="noopener noreferrer">{pair.sourceB.label}</a></li></ul><p className="mt-3">ページ更新日：2026-12-08。投資対象や費用は更新されます。購入前には各社の最新の目論見書と取扱金融機関の条件を確認してください。</p></section>
  </main><SiteFooter /></div>;
}
