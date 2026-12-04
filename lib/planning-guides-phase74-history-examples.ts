import type { GuidePage, GuideSection } from "./guide-pages";

// Hypothetical arithmetic only. No third-party return series is embedded, and
// none of the examples is a forecast or a recommended future assumption.
const FSA_INVEST = {
  label: "金融庁：資産形成の基本",
  href: "https://www.fsa.go.jp/policy/nisa2/invest/",
};
const STAT_CPI = {
  label: "総務省統計局：消費者物価指数",
  href: "https://www.stat.go.jp/data/cpi/index.htm",
};

const examples: Record<string, GuideSection> = {
  "fee-impact-already-in-nav-windows": {
    h2: "費用反映済みの100万円から同じ費用を引かない",
    body: "実投信の基準価額から計算した架空の期末評価額が100万円で、その基準価額に信託報酬が既に反映されているとします。ここから説明用に1％の費用相当額1万円を引いて99万円とすると、同じ費用を二度反映した可能性があります。一方、費用前指数から100万円を作った場合も、単純な1万円控除だけで実投信の為替・分配・追跡差を再現したとは言えません。系列の名称と費用反映範囲を先に固定します。",
    sourceLinks: [FSA_INVEST],
  },
  "two-series-missing-month-symmetric-exclusion": {
    h2: "一つの欠損月が何本の窓を除くか数える",
    body: "24か月の系列から連続12か月窓を作ると開始候補は24−12＋1＝13本です。12番目の月が商品Bだけ欠損する架空例では、その月を含む開始1〜12番の12窓をA・B双方から除き、残る共通窓は開始13番の1本だけです。A側にデータがあるからと12窓を残したり、Bの欠損を0％で埋めたりしません。比較可能な1窓が少なすぎる場合は、順位や四分位点を示さず商品属性の比較へ戻ります。",
    sourceLinks: [FSA_INVEST],
  },
  "paired-median-gap-vs-two-medians": {
    h2: "三つの同月対で二種類の中央値を比べる",
    body: "同じ三開始月について、架空の期末残高をA＝100万円・120万円・130万円、B＝90万円・125万円・100万円とします。対ごとの差は10万円・−5万円・30万円で、昇順の差額中央値は10万円です。一方、Aの中央値120万円からBの中央値100万円を引くと20万円になります。中央に来る開始月が両商品で違うためです。同月差を説明するときは前者を使い、どちらも将来の勝ち幅とは扱いません。",
    sourceLinks: [FSA_INVEST],
  },
  "paired-historical-win-tie-count": {
    h2: "同額窓を分母に残した割合を併記する",
    body: "共通10窓でAが5窓、Bが3窓、同額が2窓という架空例では、全窓を分母にしたA上回りは5／10＝50％です。同額を除いた勝敗だけなら5／8＝62.5％ですが、分母が変わったことを明記します。丸め前に同額でない窓を表示上の同額へ混ぜず、5＋3＋2＝10が採用窓数と一致するか検算します。いずれも重なる過去窓の記述で、将来62.5％で勝つという意味ではありません。",
    sourceLinks: [FSA_INVEST],
  },
  "quartile-ties-in-rolling-results": {
    h2: "同額を削ると中央値まで変わる例",
    body: "五つの開始窓の架空残高が90万円・90万円・90万円・100万円・120万円なら、全窓を残した中央値は90万円です。同額の90万円を一件へまとめて90万円・100万円・120万円の三値にすると中央値は100万円へ変わります。開始月が違う三窓を値が同じという理由で削除しません。四分位点は補間方法も併記し、表示用の円丸め前後で順位規則を変えないよう固定します。",
    sourceLinks: [FSA_INVEST],
  },
  "unrecovered-unit-peak-window-end": {
    h2: "終了時点で高値未回復なら経過月を確定しない",
    body: "架空の一口価格が窓内高値100から70へ下がり、終了月に90まで戻った場合、最大下落は(70−100)÷100＝−30％、終了時点も高値より10％低い状態です。90へ戻ったことを回復とせず、回復月数を0か月とも置きません。窓終了までの経過月は『少なくともここまで未回復』と表示できますが、その後いつ100へ戻るかは観測外です。積立残高の元本回復も別の入金系列で判定します。",
    sourceLinks: [FSA_INVEST],
  },
  "equal-principal-delayed-start-monthly-cap": {
    h2: "同じ元本に必要な月額と家計上限の不足を分ける",
    body: "月3万円を60か月積み立てる早期開始案の元本は180万円です。開始を24か月遅らせ、残る36か月で元本を揃えるには180万円÷36＝月5万円が必要です。家計上限が月4万円なら実行可能元本は144万円で、元本だけでも36万円不足します。月5万円の理論比較を実行可能案として表示せず、月4万円案では不足36万円と運用期間差を別に示します。金額は計算例で、目標利回りの推奨ではありません。",
    sourceLinks: [FSA_INVEST],
  },
  "withdrawal-start-delay-count-difference": {
    h2: "開始を四か月遅らせた受取総額を残高へ戻さない",
    body: "評価期間12か月、毎月10万円を希望する架空例で、Aが初月から12回引けば希望総額は120万円、Bが5か月目から8回なら80万円です。運用前でもBは40万円少なく取り崩すため、期末残高が40万円多くても運用効率の差とは言えません。その40万円を生活費として別口座から払ったなら、別口座の減少も家計総資産へ反映します。未支出なら生活費を満たした案とせず、希望額・実引出額・不足額を並べます。",
    sourceLinks: [FSA_INVEST],
  },
  "same-annual-return-monthly-order-savings": {
    h2: "始値と終値が同じでも途中価格で口数が変わる",
    body: "架空の価格が両系列とも100で始まり100で終わる二か月を考えます。途中価格だけA＝80、B＝125とし、開始時と途中に各10万円を買うと、Aの口数は10÷100＋10÷80＝0.225相当、期末22.5万円です。Bは10÷100＋10÷125＝0.18相当、期末18万円です。両系列の始値・終値リターンが0％でも積立結果は4.5万円違います。これは費用・税・約定を省いた経路例で、実商品の過去値ではありません。",
    sourceLinks: [FSA_INVEST],
  },
  "inflation-adjusted-paired-end-months": {
    h2: "同じ終了月の差額にも同じ物価係数を掛ける",
    body: "同じ終了月の架空残高がA＝110万円、B＝100万円、その月のCPIが100、比較基準月が125なら、実質換算はA＝137.5万円、B＝125万円、差は12.5万円です。名目差10万円だけを未換算のまま実質差と呼びません。別の終了月でCPIが異なる対には別の係数を使い、全窓の名目差中央値へ最後の係数を一度だけ掛けません。CPI値は説明用で、実測系列は総務省の同一定義・同じ基準改定を確認します。",
    sourceLinks: [STAT_CPI],
  },
};

export const PHASE74_HISTORY_IMPROVED_SLUGS = Object.keys(examples);

export function enrichPhase74HistoryExample(page: GuidePage): GuidePage {
  const example = examples[page.slug];
  return example ? { ...page, sections: [...(page.sections ?? []), example] } : page;
}
