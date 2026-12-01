import type { GuidePage } from "./guide-pages";
import { formatAnnualReturn } from "./funds";
import { compareFeeHorizons } from "./goal-fee-simulation";
import { getCommonEndMonth } from "./return-series";
import { formatCurrencyFull, simulate } from "./simulation";

// These are the site's already verified A-series results, calculated for
// exactly the same months and contribution schedule. No monthly observations
// are copied into article text or a shareable URL.
const pairedEndMonth = getCommonEndMonth(["orcan", "sp500"]);
const [pairedEndYear, pairedEndNumber] = pairedEndMonth.split("-").map(Number);
const orcanPaired = simulate({ fundId: "orcan", startYear: 2020, startMonth: 1, monthlyAmount: 30_000, endYear: pairedEndYear, endMonth: pairedEndNumber });
const sp500Paired = simulate({ fundId: "sp500", startYear: 2020, startMonth: 1, monthlyAmount: 30_000, endYear: pairedEndYear, endMonth: pairedEndNumber });
const orcan2022 = simulate({ fundId: "orcan", startYear: 2022, startMonth: 1, monthlyAmount: 30_000, endYear: 2022, endMonth: 12 });
const feeExamples = compareFeeHorizons({
  targetToday: 1_000_000, years: 20, grossAnnualPercent: 4,
  inflationAnnualPercent: 0, annualFeeLowPercent: 0.1,
  annualFeeHighPercent: 0.5,
}, 30_000, [10, 20]);
const fee10Years = feeExamples.find(row => row.years === 10)!;
const fee20Years = feeExamples.find(row => row.years === 20)!;

// Worked examples below are deliberately hypothetical. No index constituent
// weight, fund return series or third-party historical data is reproduced.
const workedExamples: Record<string, { title: string; body: string }> = {
  "acwi-us-plus-sp500-company-doublecount": {
    title: "仮の国別比率で合算する例",
    body: "全世界株式の商品100万円のうち、ある基準日の米国企業への配分が仮に60％なら、米国企業への保有額は60万円です。米国大型株の商品50万円を追加すると米国企業への額は110万円、株式合計150万円に対する割合は約73.3％です。全世界株式を100万円持っているから米国以外が100万円ある、とは計算できません。60％は説明用の仮定であり実際の構成比ではありません。同じ基準日の運用会社資料で更新してください。",
  },
  "sp500-nasdaq100-common-company-yen": {
    title: "共通する一社の保有額を足す例",
    body: "S&P500連動商品60万円とNASDAQ100連動商品40万円を保有し、一社の組入比率が両商品で仮にそれぞれ5％なら、その企業への円建て額は3万円＋2万円＝5万円です。株式100万円の5％をその企業が占めます。二本の銘柄数を足して分散を評価する代わりに、同一基準日の実商品の組入比率を会社ごとに掛けて合算します。5％は仮定で、実際の組入比率ではありません。",
  },
  "fangplus-quarterly-reset-concentration": {
    title: "指数の均等比率と家計全体の比率",
    body: "全世界株式100万円とFANG+連動商品20万円の家計を仮定します。ある銘柄が再構成時にFANG+内で仮に10％なら、FANG+側の持分は2万円です。全世界株式側にも同じ銘柄を3万円保有していれば、家計の持分は5万円／株式計120万円、約4.2％です。10％は指数内の再構成時の仮定であり、現在の投信の実保有比率でも家計全体の10％でもありません。",
  },
  "gold-benchmark-usd-yen-fund-nav": {
    title: "ドル建て金価格と円換算を分ける例",
    body: "仮にドル建て金価格が5％上昇し、同じ期間の円／ドルが150円から135円になった場合、単純な円換算は1.05×135÷150＝0.945で、約5.5％の下落です。これは金投信の基準価額や実際の売却損益ではなく、説明用の二要素だけを掛けた値です。ヘッジの有無、費用、現物との連動差、購入・換金時点を追加で照合します。",
  },
  "paired-median-gap-vs-two-medians": {
    title: "中央値の差が一致しない小さな計算例",
    body: "開始月が三つ、各窓の入金元本が同じ100万円という架空例です。同じ開始月順にAの期末額が120・200・300万円、Bが180・140・250万円なら、月ごとのA−Bは−60・60・50万円。差額を並べ替えた中央値は50万円です。一方、Aの中央値200万円からBの中央値180万円を引くと20万円。20万円を『典型的な同じ開始月の差』とは表示できません。実績の観測値ではなく計算方法の説明です。",
  },
  "two-series-missing-month-symmetric-exclusion": {
    title: "欠損月を含む開始窓の数え方",
    body: "6か月の共通系列から、連続3か月の窓を作る架空例では、開始月は1・2・3・4月の4通りです。片方の系列だけ3月の値が欠けていれば、1〜3月・2〜4月・3〜5月の三窓を双方から除き、4〜6月の一窓だけを比較します。欠損を0％として四窓すべてを残した場合、存在しない『3月は値動きなし』を作ってしまいます。残り一窓なら分布の中央値や四分位点を比較判断に使えません。",
  },
  "paired-historical-win-tie-count": {
    title: "同額を分母に残す例",
    body: "同じ開始月の十窓でAが高い月が4、Bが高い月が3、同額が3なら、採用した共通窓数は10です。Aが高い割合を示すなら4／10、同額を除いた勝敗だけを併記するなら4／7と分母を明記します。表示の円単位の丸めで同額になったものと、計算前から同額のものも分けて扱います。いずれも過去の重なり合う窓の件数であり、将来の勝率ではありません。",
  },
  "initial-assets-three-goals-ledger": {
    title: "一つの口座を四つの用途へ分ける例",
    body: "評価日時点の預金と投信の合計が300万円という架空の家計で、教育120万円、住宅100万円、老後50万円、緊急用の未配分30万円とすると、用途別の合計は300万円です。教育と住宅にそれぞれ『現在資産300万円』と入力すると600万円を持つ計算になり、老後を含めればさらに増えます。現金と価格変動のある投信は同じ評価日で集計し、期日が近い用途では換金後の現金額も別に確認します。",
  },
  "bonus-earmark-two-goals-once": {
    title: "一回のボーナスで二目標を管理する例",
    body: "手取りボーナス60万円のうち生活費などに20万円を使う想定なら、教育と住宅へ割り当てられるのは40万円です。教育25万円＋住宅15万円は40万円に一致しますが、両方へ40万円と入力すると40万円の二重計上です。毎月の積立予算を決める際にこの40万円を月割りで既に算入した場合、受取月にさらに40万円を加えないよう同じ資金の出所を記録します。未確定のボーナスは受取なし案も確認します。",
  },
  "one-time-expense-goal-ledger-choice": {
    title: "頭金と諸費用を一度だけ引く例",
    body: "住宅頭金200万円と別途諸費用20万円の架空例では、支払月の家計支出は合計220万円です。頭金200万円を住宅目標から取り崩すなら、その同じ200万円を共有現金の一時支出にも入れません。別の諸費用20万円だけを共有現金から一時支出にすれば、台帳全体の支出は220万円になります。頭金を別資産で払う案へ変えるなら住宅目標側の支出も同時に外し、同じ支払が二箇所へ残らないようにします。",
  },
  "pause-overlaps-tuition-deadline": {
    title: "停止期間と学費請求月を別々に置く例",
    body: "毎月4万円の積立を3か月止める架空例では、入金元本は継続案より12万円少なくなります。停止の2か月目に学費20万円を支払い、その直前の現金が25万円なら、支払直後の現金は5万円です。この5万円と未投資の12万円を、いつでも同時に使える別々の現金として足しません。停止月の家計資金がどこに残ったかを先に記録し、運用益の差はその後の価格次第と分けます。[三目標の予算配分](/tools/two-goals)で支払月と積立停止月を照合します。",
  },
  "housing-repayment-start-vs-retirement-budget": {
    title: "返済開始後に余る額だけを移す例",
    body: "購入前に月10万円を三目標へ割り当て、住宅5万円・教育3万円・老後2万円としていた架空例です。返済開始後の住居費増を家計へ反映すると、三目標に使える額が月6万円になった場合、住宅分5万円を丸ごと老後へ移すことはできません。住宅目標を終えても教育3万円を続ければ、老後へ残るのは月3万円です。返済の開始月以前を月6万円で再計算せず、前後の月額と不足額を[複数計画比較](/tools/compare-plans)で分けます。",
  },
  "education-two-children-payment-calendar": {
    title: "年額では見えない同月の現金不足",
    body: "子Aの4月の学費80万円、子Bの4月の支払60万円という架空例では、4月だけで140万円が必要です。直前の教育用現金が100万円なら、その月の不足は40万円です。年間140万円を12で割った約11.7万円を毎月の支出として表示しても、4月の請求は均されません。どちらかの支払を教育目標へ既に含めた場合は、同じ額を家計の一時支出へ重ねないよう台帳を照合します。",
  },
  "nominal-target-real-plan-single-conversion": {
    title: "現在価値から将来名目額へ一回だけ換算",
    body: "今日の購買力で100万円の支出を3年後に想定し、物価上昇を仮に毎年2％と置くと、3年後の名目目標は100万円×1.02の3乗＝約106.1万円です。これは将来物価の仮定であり、CPIの過去実績でも教育費固有の予測でもありません。将来名目額106.1万円を計画へ入力したなら、出力の名目評価額へ物価係数をもう一度掛けません。期末の名目資産が105万円なら、同じ基準の不足は約1.1万円です。",
  },
  "monthly-budget-cut-vs-one-off-expense": {
    title: "一回の出費と継続的な月額差を分離",
    body: "月8万円を積み立てていた家計が、収入減の月から月5万円に変更し、同月に一時支出12万円もある架空例です。変更後の6か月の入金元本は以前の案より3万円×6＝18万円少なくなり、一時支出は指定月に一回だけ12万円です。資産残高の差を30万円の確定損失とは呼びません。前者は毎月の拠出元本、後者は現金か運用資産の支出で、残高の評価には運用期間と支払原資が関わります。[計画比較](/tools/compare-plans)で変更月を揃えます。",
  },
  "bonus-after-pause-restart-budget": {
    title: "積立停止分を後から入れても時期は戻らない",
    body: "月3万円を4か月止め、その後の賞与から12万円を入れる架空例では、停止しない案と入金元本は12万円でそろいます。ただし継続案は毎月の購入価格で4回に分けて買い、補填案は再開月の価格で一度に買います。期末の資産額や元本割れの有無が同じとは限りません。賞与から生活費と緊急用資金を引いて投資可能額が8万円なら、12万円を確定入金へ置かず、8万円案と補填なし案を別に計算します。",
  },
  "three-plan-comparison-same-initial-assets": {
    title: "三案は同じ200万円を三回使う代替案",
    body: "初期資産200万円を共通にし、一年の積立をA案月5万円、B案月3万円、C案は最初の半年だけ月5万円とする架空例です。新規入金元本はA60万円・B36万円・C30万円で、三案それぞれの期末残高を比べます。初期資産を足して家計に600万円あるとは扱いません。もしC案に一時支出20万円を含めるなら、別のA・B案との違いを『積立停止と支出』の二要素と明示し、同じ目標月・利回り仮定で[三計画比較](/tools/compare-plans)します。",
  },
  "retirement-start-and-last-tuition-overlap": {
    title: "給与終了と年金開始の間に請求が来る例",
    body: "3月に給与を最後に受け取り、年金が6月に始まる架空例を考えます。4月と5月の生活費が各20万円、5月の学費が80万円なら、6月の年金入金前に合計120万円の支払が発生します。3月末時点でこれらに使える現金が100万円なら、支払前の不足は20万円です。未確定の退職金や6月の年金を5月の現金へ先に足しません。学費を教育資金から払う案では、同額を老後資産の一時支出へ重ねず、[取崩し計算](/tools/withdrawal)の生活費とは分けます。",
  },
  "rolling-quartile-25-75-meaning": {
    title: "五つの開始月で四分位点を読む例",
    body: "同じ期間・同じ入金元本100万円の五窓で、期末額が昇順に80・100・120・140・160万円だった架空例です。端末内分析の『(窓数−1)×順位割合』で線形補間する方法では、第1四分位点は100万円、中央値は120万円、第3四分位点は140万円です。第1四分位点が元本と同額でも、80万円で元本割れした開始窓は一つあります。中央範囲100〜140万円を将来の収益保証区間や成功確率と呼ばず、元本割れ件数と開始月を別に示します。[端末内の開始月分析](/tools/own-data)では実際に利用可能な系列だけを入力します。",
  },
  "rolling-quartile-different-history-length": {
    title: "二商品の対象開始月を揃えてから比較",
    body: "Aの商品系列が1〜12月、Bが7〜12月まであり、どちらも連続3か月の窓で積み立てる架空例では、A単独には10開始月、B単独には4開始月あります。同じ開始月同士で比べられるのは7・8・9・10月開始の四対だけです。Aの10窓とBの4窓からそれぞれ求めた中央値や四分位点を差し引いても、商品差だけにはなりません。Aもこの四窓に絞り、同じ入金額・通貨・費用・期末月で再集計します。商品の設定前の月を指数値で補いません。",
  },
  "rolling-loss-count-denominator": {
    title: "欠損除外後の分母と二種類の元本割れ",
    body: "候補となる開始月が12あっても、商品設定前や月次欠損を含む二窓を除き、同じ月数を完走できるのが10窓という架空例を考えます。期末に元本を割った窓が3つなら、過去集合の期末元本割れ割合は3÷10＝30％です。候補12を分母にした3÷12＝25％と混ぜません。途中だけ元本を割って期末には回復した窓は期末割れの3窓とは別に数えます。除外した二窓の理由と元本を並べ、30％を将来の損失確率とは呼びません。",
  },
  "unit-drawdown-vs-paid-in-loss-at-end": {
    title: "価格下落と積立残高の動きを別々に計算",
    body: "説明用の月次値として、開始時の一口価格100が1か月目に110、2か月目に88になったとします。一口価格は高値110から88へ20％下落です。各月の初めに100円を入金し、その月の騰落率で月末を評価する条件では、積立残高は1か月目110円、2か月目(110＋100)×0.8＝168円。残高は前月より58円増えましたが、累計元本200円には32円不足しています。価格の高値からの20％、入金込み残高の前月比、元本との差額は別の指標です。実商品に適用した数値ではありません。",
  },
  "rolling-central-range-vs-extremes": {
    title: "中央値に届いても一部の開始月は不足",
    body: "同じ元本100万円の五窓で期末額が80・110・120・130・140万円という架空例では、線形補間した第1四分位点110万円・中央値120万円・第3四分位点130万円、最小80万円です。教育費を期末に120万円払う条件なら、中央値は必要額と同じでも、第1四分位点では10万円、最小の開始月では40万円足りません。最小窓を将来必ず起こると仮定せず、支払月までに現金で確保する額を決めるための別の不足シナリオとして示します。",
  },
  "historical-compare-funds-common-starts": {
    title: "サイトの検証済み二商品を同じ月額で比べる",
    body: `当サイトの検証済み商品実績で、オルカンとeMAXIS Slim米国株式（S&P500）を2020年1月から${pairedEndYear}年${pairedEndNumber}月まで各月3万円ずつ積み立てると、共通の入金元本は${formatCurrencyFull(orcanPaired.totalPrincipal)}です。同じ月末での評価額はオルカン${formatCurrencyFull(orcanPaired.finalValue)}、S&P500商品${formatCurrencyFull(sp500Paired.finalValue)}で、それぞれの元本との差は${formatCurrencyFull(orcanPaired.profit)}と${formatCurrencyFull(sp500Paired.profit)}です。これらは商品設定後の円建て・分配金再投資の検証済み系列に同じ購入時点を当てた過去結果です。共通月で比較できたという事実だけから、対象指数や将来の優劣が同一だとはいえません。[比較ページ](/compare/orukan-vs-sp500)で開始月と元本を変更できます。`,
  },
  "fund-annual-return-vs-monthly-savings-result": {
    title: "商品暦年リターンと毎月入金の損益を照合",
    body: `オルカンの2022年の円建て・分配金再投資込み暦年リターンは${formatAnnualReturn("orcan", 2022)}です。同年1〜12月に各月3万円を追加する当サイトの仮定では、入金元本${formatCurrencyFull(orcan2022.totalPrincipal)}、期末評価額${formatCurrencyFull(orcan2022.finalValue)}、差額${formatCurrencyFull(orcan2022.profit)}です。暦年リターンは一口を通年保有した系列の変化で、毎月追加した資金全額が1月から投資されていたわけではありません。期末評価額÷元本−1をそのまま実口座の年率・資金加重収益率と呼ばず、購入日や取引費用を分けて確認します。`,
  },
  "rolling-window-fee-timing": {
    title: "過去実績と費用差シナリオを分離",
    body: `投信の分配金再投資基準価額から計算したオルカン2022年の積立期末額は${formatCurrencyFull(orcan2022.finalValue)}、元本は${formatCurrencyFull(orcan2022.totalPrincipal)}です。この系列には実際の運用費用が反映されており、同じ信託報酬を再控除しません。別の問いとして、年4％の粗利回りを仮定し月3万円を10年間拠出、年費用0.1％と0.5％を各月へ一度だけ反映する将来モデルでは、期末残高差は${formatCurrencyFull(fee10Years.differenceYen)}です。これは実商品の過去差額でも商品推奨でもありません。[費用差の仮定計算](/tools/fee-impact)へ条件を変えて進めます。`,
  },
  "fee-impact-already-in-nav-windows": {
    title: "基準価額の費用と追加仮定を別勘定に",
    body: `同じ月額3万円・2020年1月〜${pairedEndYear}年${pairedEndNumber}月の検証済み商品実績では、オルカンの元本は${formatCurrencyFull(orcanPaired.totalPrincipal)}、期末評価額は${formatCurrencyFull(orcanPaired.finalValue)}です。分配金再投資基準価額で計算済みの結果へ、表示される年率信託報酬をもう一度掛けて差し引くと費用の二重控除になります。費用率だけを変えた仮想比較なら、元の商品実績から切り離した同一粗利回り・同一元本の[費用感度計算](/tools/fee-impact)を使います。過去実績との差を『費用のせい』だけと断定できません。`,
  },
  "rolling-window-same-principal-vs-payment": {
    title: "元本合わせと家計の上限は別の比較",
    body: "12か月の月3万円案は入金元本36万円です。同じ支払月まで残り6か月の案で元本36万円をそろえるなら月6万円が必要ですが、家計の積立上限が月5万円なら実行可能な案の元本は最大30万円です。期末評価額だけで『開始を遅らせても同じ』と判定せず、月6万円の理論比較と月5万円上限の現実的な比較を別々に表示します。運用の順序差は実際に利用できる同じ月次系列で確認し、元本の差を運用益と呼びません。[目標予算計算](/tools/two-goals)に支払月と上限を引き継ぎます。",
  },
  "gold-hedge-cost-vs-currency-benefit": {
    title: "為替と費用の違いを二段階で読む",
    body: "架空の同期間にドル建て金価格が5％上がり円／ドルが150円から135円へ動いたなら、単純なヘッジなし円換算は1.05×135÷150＝0.945、費用控除前で約5.5％下がります。ヘッジあり商品の損益をここから自動的に『10％上乗せ』しません。ヘッジの実効性とコスト、商品が参照する価格、信託報酬の反映方法が異なるからです。二商品の実際の評価額を比べる場合は、同じ購入可能月・円建て・分配条件に揃えて、基準価額に反映済みの費用を二重に引かずに比較します。[商品条件](/tools/product-check)で目論見書の項目を確認します。",
  },
};

export function deepenPhase14Guide(page: GuidePage): GuidePage {
  const example = workedExamples[page.slug];
  return example ? {
    ...page,
    sections: [...(page.sections ?? []), { h2: example.title, body: example.body }],
  } : page;
}

export const PHASE14_CONTENT_IMPROVED_SLUGS = Object.keys(workedExamples);

export const PHASE14_CONTENT_GUIDES: GuidePage[] = [
  {
    slug: "three-stock-indexes-company-overlap-ledger",
    metaTitle: "全世界株・S&P500・FANG+を併用｜企業の重複を円で数える",
    metaDescription: "三つの株式指数を併用した際、同じ企業への保有額を家計の円額から合算する方法。費用・通貨・比較期間と教育費の期限も別に整理。",
    h1: "全世界株・S&P500・FANG+の3本を持つと、企業はどれだけ重なる？",
    intro: "商品を三本持っても、三つの異なる市場へ同額を配分したことにはなりません。指数の採用範囲と実商品の組入比率を基準日をそろえて確認し、共通企業の保有額を一回の家計台帳へ合算します。",
    lastUpdated: "2026年12月",
    conclusion: [
      "株式資産の合計を一度だけ数え、共通企業への円額は三商品から足します。",
      "商品ごとの構成比と費用は同じ基準日の正式な資料で更新します。",
      "資金を使う期限がある場合、企業の分散より先に必要な現金を確認します。",
    ],
    points: [],
    sections: [
      {
        h2: "三指数は対象と重み付けが異なる",
        body: "MSCI ACWIは先進国・新興国の大型・中型株、S&P500は米国の大型株、ICEのNYSE FANG+は技術関連などの成長株10銘柄の均等ウェイト型指数です。全世界株に米国企業が含まれるため、S&P500を足すと既存の保有企業への配分も増え得ます。FANG+でも三商品の共通企業を増やし得ます。ただし指数の採用企業と運用する投信の保有明細は同一とは限りません。",
        sourceLinks: [
          { label: "MSCI ACWI 公式概要", href: "https://www.msci.com/indexes/index/892400/msci-acwi-index" },
          { label: "S&P Dow Jones Indices：S&P500", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/" },
          { label: "ICE：NYSE FANG+ 方法書", href: "https://www.nyse.com/publicdocs/data/NYSE_FANGplus_Index_Methodology.pdf" },
        ],
      },
      {
        h2: "企業別に円額を掛けて重複を確認する",
        body: "架空の保有額として全世界株式100万円、S&P500連動商品50万円、FANG+連動商品20万円を置くと、株式への投資額は合計170万円です。同一企業Xが各商品の保有明細で仮に3％、5％、10％なら、Xの持分は3万円＋2.5万円＋2万円＝7.5万円、家計の株式170万円の約4.4％です。3％・5％・10％は説明用の仮定であり現在の構成比ではありません。FANG+の均等ウェイトは指数の再構成時の配分であり、保有する投信の現在の比率を10％と固定しません。",
      },
      {
        h2: "同じ時点の商品資料を集める",
        body: "各運用会社の同じ基準日に近い月次組入明細と目論見書で、企業・国・業種の比率、信託報酬、為替ヘッジ、分配方針を記録します。会社名の表記違いと同じ会社の複数株式を整理し、同一企業への家計持分を合算します。明細が公開されていない部分は不明として扱い、指数の最新比率で過去の投信残高を補完しません。過去の成績比較には実商品の購入可能な共通月と権利確認済み系列だけを使います。",
      },
      {
        h2: "教育費など支払月の現金は別の台帳へ",
        body: "三商品を持つことで価格が別々に動く可能性はありますが、同じ企業や米国株式の下落を完全に相殺する保証はありません。教育費・住宅頭金が必要な月と額を先に定め、その月までに現金へ移す予定額と残る長期投資額を分けます。すでに確保した教育費を三商品の購入予算へ重ねて数えません。[三目標の配分計画](/tools/two-goals)では各資金を一回だけ入力します。",
      },
    ],
    fundCards: [], simRows: [],
    faqs: [
      { q: "三本の投信の銘柄数を足せば分散度が分かる？", a: "いいえ。共通企業があるため、同じ基準日の保有明細から企業別の円額を合算して確認します。" },
      { q: "過去に一番伸びた商品を将来の目標利回りに使える？", a: "過去の期間や費用、通貨が異なる結果から将来利回りを確定できません。計画の利回りは明示した仮定として別に扱います。" },
    ],
    relatedGuides: ["acwi-us-plus-sp500-company-doublecount", "fangplus-quarterly-reset-concentration", "initial-assets-three-goals-ledger"],
    recommendHeading: "資料と家計で揃える条件",
    recommendFor: ["商品ごとの同一基準日の組入明細", "費用・通貨・分配・過去比較の共通月", "使う月の必要現金と投資予算"],
  },
];
