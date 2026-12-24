import type { GuidePage, GuideSection } from "./guide-pages";

// The short sequences below are invented to explain calculations. No licensed
// monthly series or investment outcome is published or sent to a URL.
type Case = { slug: string; title: string; description: string; question: string; intro: string;
  sections: [GuideSection, GuideSection, GuideSection]; faq: { q: string; a: string }; related: string[]; checks: string[] };
const fsa = { label: "金融庁：資産形成の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" };
const sec = { label: "米国SEC：定額積立の説明", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging" };

const cases: Case[] = [
  {
    slug: "rolling-asset-median-vs-profit-median", title: "過去積立の期末資産中央値と損益中央値がずれる条件",
    description: "開始月ごとに元本が違う過去積立で、期末資産と運用損益の中央値を別々に求め、固定期限の家計判断へ使う限界を確認。",
    question: "過去の期末資産の中央値から元本中央値を引けば損益中央値？",
    intro: "積立回数が違う窓を混ぜると、期末資産・累計元本・損益はそれぞれ別の並び順になります。『中央値の差』は各開始月の損益を並べた中央値とは限りません。",
    sections: [
      { h2: "開始月ごとの元本と評価額を対にする", body: "架空の三窓で、元本100・200・300万円、対応する期末額90・210・280万円なら、各窓の損益は−10・＋10・−20万円です。期末額の中央値210万円から元本中央値200万円を引くと＋10万円ですが、損益を並べた中央値は−10万円です。別々に並べ替えた項目を同じ開始月の一組と呼びません。", sourceLinks: [fsa, sec] },
      { h2: "目的が同じなら積立回数を固定する", body: "商品差や開始月差を知りたいときは、同じ終了月だけに揃えて元本差を表示するか、積立期間を揃えて終了月差を表示します。[端末内の開始月分析](/tools/own-data)で採用した窓と元本を確認し、欠損月を0％として補いません。実商品のデータは利用権限のある系列だけを端末内で扱います。" },
      { h2: "教育費の不足を中央値だけで判断しない", body: "学費の期限が決まっているなら、最初に支払月と必要な現金を固定します。中央値は過去に採用できた窓の中央で、将来の保証額ではありません。[二目標の予算](/tools/two-goals)の利回りへこの損益を無断転用せず、元本とその月の現金不足も見てください。" },
    ], faq: { q: "三窓の期末額が高ければ損益中央値もプラス？", a: "元本が窓ごとに違えば一致しません。各窓の期末額から対応する元本を引いた損益を別に並べます。" },
    related: ["rolling-window-median-meaning", "same-end-vs-same-duration-start-months", "paired-median-gap-vs-two-medians"], checks: ["窓ごとの元本", "期末額と損益の対応", "使う月の現金"],
  },
  {
    slug: "eligible-historical-loss-share-denominator", title: "元本割れした開始月の割合｜欠損窓を分母へ入れない",
    description: "過去系列に欠損があるとき、元本割れ窓の割合を採用可能な連続期間で計算し、将来の元本割れ確率との違いを説明。",
    question: "元本割れ3回を全候補20回で割ってよい？",
    intro: "過去の開始月を何件採用できたかは、商品設定日と欠損月、比較する期間で変わります。結果の割合を出すなら、元本割れが確認できた窓だけでなく、採用された窓全体を分母にします。",
    sections: [
      { h2: "候補と有効窓を分ける", body: "20の開始月候補のうち、5窓に月次データの欠損があって除外し、残る15窓のうち3窓が期末元本割れという架空例なら、観測できた有効窓に占める割合は3÷15＝20％です。3÷20＝15％は欠損窓を元本割れなしとして扱う計算になり、結果を小さく見せます。二商品の比較なら欠損を含む窓を双方から同じように外します。", sourceLinks: [fsa] },
      { h2: "元本割れの定義を期末に固定する", body: "ここで数えるのは各開始月の決めた終了月で評価額が累計入金元本より少ない件数です。途中の月末で一度でも元本割れした窓の割合や、単位指数の最大下落率とは別です。[端末内比較](/tools/own-data)では月初拠出・月次率のモデルと開始月の採用条件を先に確かめます。" },
      { h2: "将来の確率へ読み替えない", body: "窓どうしは相場月を共有し、独立した15回の将来試行ではありません。学費の支払期限に現金が必要なら、20％を『80％の成功確率』として予算へ入れず、期限の現金不足を[二目標の計画](/tools/two-goals)で別に検討します。" },
    ], faq: { q: "欠損月を騰落率0％で埋めれば候補20件を残せますか？", a: "確認できない0％を実績として作ることになります。欠損を含む開始窓は除外し、残数を表示します。" },
    related: ["rolling-window-start-month-eligibility", "two-series-missing-month-symmetric-exclusion", "historical-underwater-threshold-month"], checks: ["欠損を含まない連続窓", "期末か途中かの判定", "将来確率と分ける"],
  },
  {
    slug: "paired-fund-win-but-goal-shortfall", title: "二商品の過去比較で勝った回数と目標不足は別",
    description: "共通開始月で一方の資産が多かった回数と、教育費の必要額に届いた回数を別に数え、勝敗を家計の支払可否と混同しない。",
    question: "過去に二商品比較で多く勝ったなら、学費にも届きやすい？",
    intro: "二商品の相対的な順位と、家計に必要な絶対額は別の判定です。一方が他方より高い期末額でも、両方が学費に不足する開始月はあります。",
    sections: [
      { h2: "勝敗と不足を二つの列で数える", body: "同じ元本・同じ終了月の10窓という架空例で、Aの期末額がBより高い窓が7つあっても、必要な教育費200万円にAもBも届かなかった窓が5つなら、7という勝ち数は教育費を払えた回数ではありません。AとBが同額だった窓も分母から黙って消さず、採用できた共通窓の件数を明示します。", sourceLinks: [fsa] },
      { h2: "対象商品の共通期間を先に固定", body: "[端末内二系列比較](/tools/own-data)へは権限を確認した実商品の月次系列を入れ、双方で購入できた連続期間の同じ開始月だけを比べます。Aだけ長く観測された期間を勝数へ足したり、異なる配当・費用・通貨の指数と商品を並べたりしません。" },
      { h2: "期限の家計判断は独立して試す", body: "実際の学費が2028年4月に必要なら、その月に使える確定現金と目標額を固定し、[二目標の予算](/tools/two-goals)で住宅・老後への配分も照合します。過去10窓中7窓という数は将来の勝率でも、教育費を払える確率でもありません。" },
    ], faq: { q: "AがBより高かった月の割合を成功確率と呼べますか？", a: "呼べません。過去の重複する開始窓での相対比較で、未来の発生頻度や必要額への到達を示しません。" },
    related: ["paired-historical-win-tie-count", "historical-compare-funds-common-starts", "two-deadlines-cash-boundary"], checks: ["同じ開始・終了月", "勝敗と必要額への到達", "同額を含む分母"],
  },
  {
    slug: "fixed-tuition-date-vs-rolling-end-dates", title: "積立終了月が動く分布を固定の学費期限へ使わない",
    description: "同じ12か月積立の複数終了月を混ぜた過去分布と、特定の学費支払月に残高が必要な家計の問いを区別。",
    question: "12か月積立の中央値なら、来年の入学金にも使える？",
    intro: "12か月の過去窓を複数並べると、窓ごとに売却月が変わります。支払月が一つに決まった家計では、過去窓の中央値をその月の確定売却額とみなせません。",
    sections: [
      { h2: "窓の数と売却月を並べる", body: "24か月の連続データから12か月窓を作る架空例では、開始月は24−12＋1＝13通りで、終了月も13通りです。最初の窓の終了と最後の窓の終了は12か月離れます。ある一か月の学費支払額を問うなら、13の異なる終了月の中央値をその支払日の実績と呼びません。", sourceLinks: [sec, fsa] },
      { h2: "終了月を固定した比較は別の問い", body: "支払月に対応する過去の一つの終了月だけを固定し、積立開始時期を変えるなら各案の入金回数と元本が異なります。逆に12回入金を固定すると終了月が変わります。[端末内の開始月分析](/tools/own-data)で、期間を固定した比較か、同一終了月の比較かを結果の横に残してください。" },
      { h2: "現在の支払計画は現金を確認", body: "教育費の支払日を先に置き、[二目標の計画](/tools/two-goals)には同日までの家計の確定入金と初期額を使います。過去13窓の中央値・四分位点は観測期間の説明であり、現在の投信の換金額、将来利回り、元本割れ確率へ転用しません。" },
    ], faq: { q: "同じ積立期間の四分位点なら支払日も同じ？", a: "期間を同じにして開始月をずらすと終了月もずれます。学費の固定期限とは別に確認します。" },
    related: ["same-end-vs-same-duration-start-months", "rolling-window-ending-month-bias", "rolling-window-stop-before-expense"], checks: ["期間と終了月のどちらを固定", "各窓の元本", "実際の支払期限"],
  },
];

export const PHASE19_NEW_HISTORY_A_GUIDES: GuidePage[] = cases.map((item) => ({
  slug: item.slug, metaTitle: item.title, metaDescription: item.description,
  h1: item.question, intro: item.intro, lastUpdated: "2026年12月",
  conclusion: item.sections.map((section) => section.h2), points: [], sections: item.sections,
  fundCards: [], simRows: [], faqs: [item.faq], relatedGuides: item.related,
  recommendHeading: "過去結果を読む条件", recommendFor: item.checks,
}));
