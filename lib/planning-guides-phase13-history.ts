import type { GuidePage } from "./guide-pages";
import { enrichPhase74HistoryExample } from "./planning-guides-phase74-history-examples";
import { enrichPhase75WindowExample } from "./planning-guides-phase75-window-examples";

type Case = {
  slug: string; title: string; description: string; question: string; intro: string;
  input: string; read: string; decision: string; related: string[];
  source: { label: string; href: string }; faq: { q: string; a: string };
};

// These are reading guides for the user's own monthly series, not published
// investment-return data or a forecast. Every example keeps its denominator.
const cases: Case[] = [
  {
    slug: "rolling-quartile-25-75-meaning", title: "過去積立結果の第1・第3四分位点｜中央値との違い", description: "開始月をずらした同期間の結果で第1・第3四分位点を読み、外れ値と将来確率を混同しない方法。",
    question: "第1・第3四分位点の間に将来の資産額が収まる？", intro: "四分位点は入力した過去系列と開始月集合を並べた位置です。将来の結果範囲や保証額ではありません。",
    input: "同一商品、同じ積立月数、月額、入金タイミングで各開始月の期末残高を求めます。欠損を含む窓を除き、対象の開始月数とデータの最初・最後の月を表示してから昇順に並べます。第1・第3四分位点の算出方法も固定し、他サイトの補間方法の違いで値だけを比較しません。",
    read: "中央値の上下にある四分位点は観測集合の中央部の広がりを示します。一方、最悪・最良の開始月はこの範囲の外にもあります。四分位点が狭いから元本割れがないとは読まず、期末元本割れの件数と途中の元本割れ月数を別に確認します。",
    decision: "資金を使う時期が固定される教育費では、中央値だけを必要額と比べず、第1四分位点と不足額も見ます。開始時期の過去分布を将来の成功確率へ転用せず、家計計画の将来利回りは別の仮定として置きます。[端末内の開始月分析](/tools/own-data)で自分の利用許諾を確認した系列だけを比較できます。",
    related: ["rolling-window-median-meaning", "rolling-windows-overlap-not-independent"], source: { label: "金融庁：資産形成の基本と元本割れ", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }, faq: { q: "第1四分位点は75％の確率で超える金額ですか？", a: "いいえ。入力された過去開始月集合の位置であり、将来の確率ではありません。" },
  },
  {
    slug: "rolling-quartile-different-history-length", title: "四分位点を二商品で比べる前に｜観測開始月を揃える", description: "設定日や欠損の違う二商品の過去積立四分位点を、同じ月の窓だけで比べる手順。",
    question: "二商品の四分位点は、そのまま成績差を表す？", intro: "一方にだけ古い月があると、四分位点の差に市場環境と商品の違いが同時に入ります。",
    input: "二系列で共通する連続月を切り出し、積立期間と入金額、配当・費用・通貨の条件を一致させます。片方の設定前や欠損月を0％として埋めず、共通窓の数と除外した月数を両商品に表示します。指数の公表前仮想値を商品実績へ追加しません。",
    read: "同じ開始・終了月の対だけを比較すれば、その観測窓の残高差は確認できます。ただし隣接窓は大半の月を共有します。件数を独立した試行回数や将来の優劣の確率と呼べません。四分位点と併せ、同月対ごとの元本・利益・差額も確認します。",
    decision: "期間が十分に重ならない場合は、比較不能と表示し、対象範囲・運用費用・為替リスクなどの商品属性を比較します。[端末内二系列比較](/tools/own-data)に系列を貼る際も共有URLへ月次値を入れません。",
    related: ["historical-compare-funds-common-starts", "rolling-quartile-25-75-meaning"], source: { label: "金融庁：資産形成の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }, faq: { q: "片方の欠損月だけ除けばいいですか？", a: "いいえ。比較する窓は双方から同時に除外して、同じ開始月集合を保ちます。" },
  },
  {
    slug: "rolling-central-range-vs-extremes", title: "開始月分布の中央範囲と最悪ケース｜使い分け", description: "過去積立の中央値・四分位点と最悪開始月を同じ表で読む際の限界を整理。",
    question: "最悪開始月だけで毎月の予算を決めるべき？", intro: "極端な一つの過去窓は、中央部の広がりとは別の情報です。目的の期日と不足時の対応を先に固定します。",
    input: "固定した積立期間の全開始月から、中央値・第1・第3四分位点・最小・最大を同じデータ期間で計算します。それぞれの開始月と終了月を示し、最小値だけ別の期間から選びません。実績値の利用条件が不明なら入力せず、数値欄は空にします。",
    read: "中央50％の幅が小さくても、観測した最悪窓では資金不足となる場合があります。逆に最悪窓を必ず繰り返すと決めて将来利回りへ入力するのも別の仮定です。元本と運用益を分け、元本割れの窓の割合は過去集合の記述に限定します。",
    decision: "教育費など支払月が決まる資金は、最悪窓の不足額を見て現金をどの程度用意するか検討します。余裕のある長期資金は中央範囲も参照しつつ、使う時期が近づいた時の移行計画を分けて作ります。",
    related: ["rolling-quartile-25-75-meaning", "two-deadlines-cash-boundary"], source: { label: "金融庁：長期・積立・分散投資とリスク", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }, faq: { q: "最悪ケースの頻度は次の下落確率ですか？", a: "いいえ。観測した開始月集合における件数で、次の相場を予測しません。" },
  },
  {
    slug: "rolling-loss-count-denominator", title: "開始月別元本割れ割合の分母｜除外窓を数える", description: "期末元本割れの開始月割合で、欠損・設定前を除く分母と途中元本割れを区別。",
    question: "元本割れが5回なら、全開始月の何％？", intro: "分子だけでなく、同じ期間を完走できた開始月の数を分母として示す必要があります。",
    input: "各開始月に同じ月数の積立を適用し、開始・終了まで毎月のデータが揃う窓だけを採用します。例えば入力期間が途中で欠けた窓を0％で補完すると、存在しない観測が分母へ入り、割合が変わります。除外した窓数と理由を残します。",
    read: "期末評価額が期末累計入金額を下回る窓数を採用窓数で割った割合です。途中で一度でも累計元本を割った窓の割合とは別です。積立を増額した窓を含む場合は各窓の元本が異なり、同条件の分布としてまとめません。",
    decision: "この割合を将来の『損する確率』として予算表に入れず、資金使用月を変えられないときの不足シナリオに使います。[開始月をずらす分析](/tools/own-data)では入力した月次系列を端末から送信しません。",
    related: ["historical-underwater-threshold-month", "rolling-window-start-month-eligibility"], source: { label: "金融庁：投資の元本割れリスク", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }, faq: { q: "10窓中2窓の元本割れは、将来20％で損する意味ですか？", a: "いいえ。過去に入力した10窓のうち2窓という記述です。" },
  },
  {
    slug: "rolling-window-overlap-effective-sample", title: "毎月ずらす過去窓は独立サンプルか", description: "12か月積立の開始月を1か月ずらした時の11か月共有を例に、件数の読み過ぎを避ける。",
    question: "開始月が60個なら独立した60回の検証？", intro: "隣接する固定長窓は多くの月を共用し、別々の市場環境を60回観測したことにはなりません。",
    input: "同じ12か月の積立で開始月を1か月ずつずらすと、隣接する二窓では11か月が重なります。期間が長いほど一つの下落局面が多数の窓へ影響します。開始月数だけで検証の確実性を判断しないよう、共通期間と窓幅を併記します。",
    read: "四分位点や元本割れ割合は、その系列から作った重なりのある窓を要約します。期間の一部に同じ急落月が入る窓は同方向に動きやすく、観測件数の多さだけで将来の推定精度が高いとはいえません。",
    decision: "商品AとBの比較では同じ開始月の対だけ使い、双方に欠けた月がある窓を同時に除外します。時間をずらした観測が重なっていることを踏まえ、期日が固定された支出には資金不足額も別に評価します。",
    related: ["rolling-windows-overlap-not-independent", "rolling-loss-count-denominator"], source: { label: "金融庁：長期投資の考え方", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }, faq: { q: "開始月を毎月ずらす方法が無意味ですか？", a: "いいえ。過去の開始時期差を記述できます。ただし独立試行の確率とは区別します。" },
  },
  {
    slug: "savings-recovery-after-second-dip", title: "積立資産の回復月｜二度目の元本割れ", description: "最初の元本回復と、後の再下落・積立終了時点の状態を分けて読む方法。",
    question: "一度元本に戻れば、その後も元本割れしない？", intro: "最初の回復月はその時点の通過です。再下落や後からの入金で、累計元本との関係は変わります。",
    input: "各月の入金後残高と、その月までの累計入金額を同じ時点で比較します。初めて元本割れした月、初めて元本を回復した月、再度割れた月、最終月の損益を別の列に記録します。残高の最高値を回復する時点とは対象が違います。",
    read: "途中で元本を上回った月があっても、その後にもう一度累計元本を下回る可能性があります。『初回回復まで5か月』と『元本割れが続いた最長5か月』は同じ統計ではありません。期末損益だけでは途中で必要資金を取り出せたか判断できません。",
    decision: "教育資金を使う月に評価額が必要額へ届くかを見ます。途中の初回回復だけを期限の安全性の根拠にせず、使う日が近づくほど現金化時期と不足時の支出調整を検討します。",
    related: ["index-recovery-vs-savings-breakeven", "underwater-months-total-vs-streak"], source: { label: "金融庁：投資信託の価格変動と元本割れ", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }, faq: { q: "価格指数の最高値回復は積立資産の元本回復ですか？", a: "いいえ。入金が続く資産残高と一口価格の回復は別に計算します。" },
  },
  {
    slug: "unit-drawdown-vs-paid-in-loss-at-end", title: "指数の最大下落率と積立期末損益｜二軸で読む", description: "一口価格のピークからの下落と、毎月入金した資産の期末元本割れを別々に評価。",
    question: "最大下落率が大きい窓は必ず積立期末も赤字？", intro: "一口価格の下落と積立残高の損益は、測る対象と入金時点が違います。",
    input: "一口価格の最大下落率は窓内の高値から後の安値への比率で求めます。積立損益は同じ窓の期末評価額から毎月の入金額の合計を引きます。指数が配当込みか価格だけか、投信の費用、円換算、月末評価条件も明記します。",
    read: "大きく下落した後の月に定額購入を続けると口数は増えますが、期末の元本割れを必ず防ぐわけではありません。一方、一口価格の下落率を入金が増える積立資産の最大ドローダウンとして表示しません。",
    decision: "期末に使う資金なら元本との差額、途中の資金計画なら使う月の残高を重視します。価格変動の許容を考える場合は一口価格の下落を別に確認します。両者を一つの『最大損失』に合算しません。",
    related: ["drawdown-index-vs-savings", "monthly-investment-price-vs-balance-drawdown"], source: { label: "金融庁：資産形成の基本と投資リスク", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }, faq: { q: "積立額を増やした月の残高上昇は運用益ですか？", a: "いいえ。追加入金と価格変動を分けて記録します。" },
  },
  {
    slug: "rolling-window-stop-before-expense", title: "使う月より先に積立を止める過去試算", description: "積立終了後も保有し、支出月まで運用した窓と、支出月まで入金を続けた窓の比較条件。",
    question: "積立を先に止めた案と続ける案は、期末残高だけで比較できる？", intro: "停止後の保有期間と入金元本が異なるため、残高差には家計から出した金額の差も含まれます。",
    input: "積立終了月、資金使用月、停止後に保有を続ける月数を固定します。継続案の追加元本と停止案の未投資現金を別に示し、現金をどの勘定で保有するか決めずに資産差額だけを利益差と呼びません。",
    read: "同額の元本にしたい場合、早期終了案は停止前の月額を増やす必要があり、家計負担も変わります。停止後に同じ月次騰落率を保有分へ適用する計算と、停止時点ですべて売却する計算も違います。",
    decision: "入学金や頭金のように期限がある場合は、必要額を現金に移す月、積立停止月、残った運用資産の扱いを分けて計画します。[端末内の積立停止比較](/tools/own-data)では入力した系列だけを使用します。",
    related: ["rolling-window-ending-month-bias", "tuition-due-before-market-recovery"], source: { label: "金融庁：資産形成の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }, faq: { q: "停止案の残高が小さければ投資効率が悪い？", a: "追加入金の額が違うので、残高だけで効率の差は判断できません。" },
  },
  {
    slug: "withdrawal-month-start-vs-end-order", title: "取崩しの月初・月末｜同じ利回りでも残高が変わる", description: "支出を月初に引く計算と月末に引く計算を分け、支払い期日と運用期間を合わせる。",
    question: "同じ毎月の利回りなら、取崩す日付は無視できる？", intro: "月初に引くならその月の運用対象額が減ります。月末引きとは同じ残高推移になりません。",
    input: "月初引きは期首残高から支出を引いて残りへ月次変化をかけ、月末引きは月次変化の後に支出を引きます。実際の支払日が月初なのに月末引きを選ぶと、一か月分の運用を余分に見積もることがあります。",
    read: "値下がり月ではどちらが残高に厳しいかも一律ではなく、支出額と順序に依存します。資金不足時は希望支出額と実際に引けた額を分け、残高を負数にして将来の回復を仮装しません。",
    decision: "月初残高100万円、10万円を引き、月の変化率を説明用に＋1％と置けば、月初引きは(100−10)×1.01＝90.9万円、月末引きは100×1.01−10＝91万円です。差1,000円は費用や確定利回りでなく順序の差です。[取崩し計算機](/tools/withdrawal)は月初に引いて残高へ年率から換算した月率を適用し、月末引きに切り替える欄はありません。年金入金日と家賃・生活費の支払日を別の月次表に並べ、売却受渡日前の現金を確認します。",
    related: ["withdrawal-return-order-risk", "pension-bimonthly-cashflow-vs-monthly-withdrawal"], source: { label: "金融庁：資産形成と取崩しの基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }, faq: { q: "月初引きと月末引きの差は手数料ですか？", a: "いいえ。運用にさらす期間の差で、費用は別に扱います。" },
  },
  {
    slug: "inflation-adjusted-window-which-month", title: "過去積立の実質額｜物価指数の基準月を固定", description: "異なる終了月の開始月窓を購買力で比較するとき、CPIの換算先を揃える手順。",
    question: "期末の名目残高が同じ二窓は、同じ購買力？", intro: "終了月が異なる過去窓では、同じ円額でも物価水準が違います。",
    input: "各窓の終了月の残高を、同じ比較基準月の消費者物価指数へ換算します。全国総合など系列と基準年を揃え、欠損月は捏造しません。将来の物価上昇率の仮定とは別に、過去CPIの実測を用いる計算です。",
    read: "名目残高の中央値を先に求めてから一つのCPI係数を掛ける方法は、終了月が窓ごとに違う場合、窓別換算の中央値と一致しません。各窓を同一月の購買力へ換算してから並べ直します。",
    decision: "教育・老後の現在価値の目標額と比べるなら、結果も同じ物価基準月へそろえます。過去の購買力比較を将来のインフレ予測に無断転用しません。",
    related: ["historical-result-real-purchasing-power", "inflation-target-and-withdrawal"], source: { label: "総務省統計局：消費者物価指数", href: "https://www.stat.go.jp/data/cpi/index.htm" }, faq: { q: "名目の中央値に最新CPIを一回掛ければ十分？", a: "終了月が異なる窓では、まず各窓を同じ基準月へ換算します。" },
  },
  {
    slug: "fee-impact-already-in-nav-windows", title: "基準価額の過去窓に信託報酬をもう一度引く？", description: "実投信の基準価額から作った開始月分布に、信託報酬を二重で引かない確認方法。",
    question: "過去の投信基準価額に年率費用を追加で引くと正確？", intro: "通常の基準価額には運用中の信託報酬が反映されます。過去窓へ同じ費用を再控除すると二重になります。",
    input: "入力系列の出所を『投信の基準価額』『費用控除前の指数』『自作の仮想系列』から特定します。実商品の基準価額であれば信託報酬が反映された時系列か商品資料で確認し、追加の費用差シナリオと同一の実績表示を混ぜません。",
    read: "指数値に仮想費用を当てた結果は、実際の商品基準価額の再現ではありません。為替、税、分配金、トラッキング差も残ります。費用率を月次へ換算しても、どの原系列へ適用したかを示さない数字は比較できません。",
    decision: "同じ実績期間の二商品の比較なら、まず費用反映後の基準価額同士を共通月で比較します。将来の計画上の費用仮定は別の入力欄で一度だけ扱います。",
    related: ["nav-fee-double-count", "rolling-window-fee-timing"], source: { label: "金融庁：つみたて投資対象商品の費用", href: "https://www.fsa.go.jp/policy/nisa2/about/tsumitate/index.html" }, faq: { q: "投信の過去基準価額に信託報酬率を減算すべき？", a: "基準価額に反映済みの同じ費用を重ねて引きません。商品資料で条件を確認します。" },
  },
  {
    slug: "two-series-missing-month-symmetric-exclusion", title: "二商品比較で片方だけ月次欠損｜同じ窓を除く", description: "過去積立の二系列で月次値が欠ける場合に、双方の開始月分布を対称に除外する理由。",
    question: "片方だけ欠けた月を、もう片方の成績に残してよい？", intro: "比較対象の開始月集合が変わるので、同じ市場期間の二商品差とは読めなくなります。",
    input: "双方の月次年月を照合し、片方に欠損があれば、その月を含む固定長窓を両系列から同時に除きます。欠損を0％とすることは『値動きがなかった』架空の観測です。除外前後の窓数と共通開始・終了月を示します。",
    read: "除外で残る窓が少なければ中央値や四分位点は特定時期に偏ります。二系列が同じ月を使ったことだけで十分な比較期間が確保できたとはいえません。指数の代替値で欠損を埋めた結果は別の仮想分析に分けます。",
    decision: "権利確認済みデータで共通期間が短い場合は、商品の指数構成・費用・通貨・分配方針を比較し、実績の勝敗は断定しません。生データは共有URLにも保存しません。",
    related: ["missing-month-vs-zero-return", "historical-compare-funds-common-starts"], source: { label: "金融庁：投資判断におけるリスクの確認", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }, faq: { q: "欠損月を0％と入力すれば窓数を保てますか？", a: "窓数は保てますが架空の値動きなしを加え、過去結果を歪めます。" },
  },
  {
    slug: "paired-median-gap-vs-two-medians", title: "二商品の差額中央値｜二つの中央値の差と違う", description: "同じ開始月で組にした残高差の中央値と、各商品を別々に並べた中央値の差を区別。",
    question: "二商品の中央値を引けば、典型的な同月の差額？", intro: "開始月ごとの対を保って差額を作るか、二商品を別々に並べるかで集計対象が変わります。",
    input: "商品AとBの共通開始月・同じ積立期間・同じ月額の結果を対にし、各対の『Aの期末残高−Bの期末残高』を計算します。差額を小さい順に並べた中央値は、Aの残高中央値からBの残高中央値を引いた値とは一般に一致しません。",
    read: "別々の中央値では、AとBの中央にある結果が異なる開始月かもしれません。同月比較を説明するなら対ごとの差額を残し、両商品の元本が同じであること、対象期間、対数を表示します。差額の中央値でも将来の勝ち幅を予測しません。",
    decision: "二商品のどちらも使う計画なら、勝敗の件数だけでなく、目的の支払月に近い観測窓の差や最悪の不足額も確認します。片方の設定前を指数で補い、対を増やすことはしません。[二系列の端末内比較](/tools/own-data)で同じ月だけ入力します。",
    related: ["historical-compare-funds-common-starts", "rolling-quartile-different-history-length"], source: { label: "金融庁：過去実績と投資のリスク", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }, faq: { q: "Aの中央値−Bの中央値と差額の中央値は常に同じ？", a: "いいえ。各商品で中央に来る開始月が違い得ます。" },
  },
  {
    slug: "paired-historical-win-tie-count", title: "過去の二商品比較で同額の開始月をどう数える", description: "共通開始月の結果が同額の場合を勝敗の分母から消さず、勝ち・負け・同額を明示。",
    question: "差額0円の窓を除くと、勝率は上がる？", intro: "同額の観測を分母から外すと、対象開始月の集合が変わったことを読者へ隠す結果になります。",
    input: "同じ月に開始し同じ期間・入金元本で終わる二系列の各対を、A高い・B高い・同額に分けます。丸め後の表示額が同じでも内部の差がある場合は、何円へ丸めたか明記し、計算段階の同額と表示上の同額を混同しません。",
    read: "A高い窓数、B高い窓数、同額窓数の和が採用した共通窓数と一致するようにします。欠損や設定前で除いた窓も別に数えます。この件数は重なりのある過去観測であり、将来の勝率や独立試行の成功確率ではありません。",
    decision: "家計の目標へ二商品を組み合わせる判断では、過去の勝敗だけでなく投資対象の重複・費用・通貨と、資金使用月の不足を確認します。[端末内比較](/tools/own-data)の生系列はURLに格納しません。",
    related: ["paired-median-gap-vs-two-medians", "rolling-windows-overlap-not-independent"], source: { label: "金融庁：資産形成の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }, faq: { q: "同額の窓は比較に不要？", a: "同条件で観測した窓なら件数を記録し、除外する場合は理由と分母を示します。" },
  },
  {
    slug: "quartile-ties-in-rolling-results", title: "開始月分布に同額の結果が多い時の四分位点", description: "円単位の丸め・同額結果を含む過去積立分布で、順位と観測窓数を保持する。",
    question: "同じ期末額の窓を一つにまとめて四分位点を求める？", intro: "別の開始月がたまたま同額でも、観測した開始窓は複数です。重複値を削除すると分布が変わります。",
    input: "各開始月と期末額を一対一で残し、同額の金額も窓数分の要素として昇順に並べます。小数の評価額を表示で円に丸める場合は、丸め前に順位を決めるか丸め後に決めるかを固定し、二商品で同じ方法を用います。",
    read: "値が同じ窓が並ぶと第1四分位点と中央値が同額になる場合があります。それは対象集合の形であり、同額の窓を削って異なる値を作る理由にはなりません。最悪・最良窓の開始月と全窓数、元本額を併記します。",
    decision: "目標額との比較では、表示上の1円差を購入判断の決定的な差と扱いません。費用・物価・売却時の価格が異なることを考慮し、家計の不足に対応できる現金や支払時期を別に検討します。",
    related: ["rolling-quartile-25-75-meaning", "paired-historical-win-tie-count"], source: { label: "金融庁：元本割れを含む投資のリスク", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }, faq: { q: "同額結果は一回として扱いますか？", a: "いいえ。開始月が異なる窓を計算したならそれぞれ残します。" },
  },
  {
    slug: "unrecovered-unit-peak-window-end", title: "価格下落が期末まで回復しない窓｜回復月の表示", description: "積立期間内に一口価格の高値が回復しなかった場合、回復0か月とせず未観測と表示。",
    question: "過去窓の終了まで高値へ戻らなければ『回復0か月』？", intro: "回復月が観測されなかった場合の経過時間は0ではなく、その窓では未確定です。",
    input: "一口価格のピークから後の下落を特定し、そのピークと同じ水準へ後の月次価格が戻った月だけを回復月にします。終了月まで戻らなかった窓では回復月を空欄または『観測期間内に回復なし』と示します。窓外の将来価格を補完しません。",
    read: "未回復窓を0か月として中央値に加えると、回復が速いように見せる誤りです。一口価格の高値回復と、入金を続けた積立資産が累計元本を上回る月は別に計算します。下落率も月末観測値に限り、日中最安値とは呼びません。",
    decision: "住宅頭金など支払月が窓の終了月なら、回復の有無よりその月の円建て評価額と必要額の不足を先に確認します。未回復の事実を将来も永遠に戻らないという予測にしません。",
    related: ["index-recovery-vs-savings-breakeven", "monthly-close-drawdown-limit"], source: { label: "金融庁：投資に伴う価格変動リスク", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }, faq: { q: "観測期間内に戻らない場合、回復日数は0？", a: "いいえ。回復月は観測されていないため、0とは表示しません。" },
  },
  {
    slug: "equal-principal-delayed-start-monthly-cap", title: "遅い積立開始を同じ元本にする月額上限", description: "開始を遅らせた案で元本を揃えるための月額増加と、家計が実行できる上限を区別。",
    question: "積立開始を遅らせても、同じ元本なら公平に比較できる？", intro: "元本を揃えるには遅く始める案の毎月入金を増やす必要があり、家計負担は同一ではありません。",
    input: "早い案の累計入金額を遅い案の残り月数で割り、割り切れない円はどの月へ配分したか明記します。遅い案の必要月額が家計上限を超える場合は、比較は計算できても実行可能な予算案ではありません。",
    read: "同じ終了月・同じ元本なら期末額差を入金時期の影響として見られます。ただし月次の家計支出は遅い案へ集中します。予算制約を外した理論比較と、同じ家計上限での実行案を別々に示します。",
    decision: "教育費の支払までの月数が短いと必要な増額が難しい場合があります。後から無理に追い付く前提ではなく、支払時期・目標額・現金準備の選択肢を[目標予算計算](/tools/two-goals)で確認します。",
    related: ["rolling-window-same-principal-vs-payment", "start-delay-vs-budget-increase"], source: { label: "金融庁：長期・積立投資の考え方", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }, faq: { q: "元本が同じなら月々の負担も同じ？", a: "いいえ。積立月数が短い案は必要月額が大きくなります。" },
  },
  {
    slug: "withdrawal-start-delay-count-difference", title: "取り崩し開始を遅らせる比較｜支出回数の差", description: "遅い取崩し案の期末残高が高くても、実際に受け取った額が少ない場合を区別。",
    question: "取り崩しを遅らせた案の残高が多ければ必ず有利？", intro: "開始を遅らせると引き出した月数も変わるため、期末残高だけを比較できません。",
    input: "同じ積立終了月・評価終了月から、Aは翌月、Bは数か月後に同じ月額の取崩しを始めます。Bで省いた取崩し回数と、各案の希望支出額、実際の引出額、不足額を併記します。未支出分を自動的に別の現金資産として足しません。",
    read: "遅い案の期末残高が高い理由には、取り崩した額の差と残った資産の値動きの差が含まれます。両案の『期末残高＋受取額』も運用益だけを表さず、家計が実際に必要だった生活費を払えたかが別の問題です。",
    decision: "生活費の支払を待てない場合、遅い案に別の収入・現金が必要です。[端末内の取崩し開始比較](/tools/own-data)では受け取れなかった額を隠さず、将来利回りを過去系列から自動転用しません。",
    related: ["withdrawal-return-order-risk", "retirement-income-gap-bridge-vs-lifetime"], source: { label: "金融庁：資産形成の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }, faq: { q: "遅く引き出す案の残高だけで優劣を決めてよい？", a: "いいえ。受け取った総額と生活費の不足も比較します。" },
  },
  {
    slug: "same-annual-return-monthly-order-savings", title: "年率が同じ二系列でも積立結果が違う理由", description: "同じ年末騰落率でも月次の順番が異なる場合、毎月の購入口数と期末資産差を確認。",
    question: "年末のリターンが同じなら、毎月積立の結果も同じ？", intro: "途中の価格経路が違えば、各月の同じ入金額で購入できる口数が変わります。",
    input: "二系列の開始月と終了月を揃え、毎月同額を同じタイミングで入金します。年末から年末までの率が同じでも、月次の上昇と下落の順が違う系列は購入口数と期末評価額が異なり得ます。指数の年率だけから月次価格を復元しません。",
    read: "一括投資は初回に全元本を入れ、積立投資は後の月に入れるので、同じ最終価格でも投資した各円の期間が異なります。二商品の月次実績が許諾済みでない場合、仮の経路を実績として公開せず、計算例と明示します。",
    decision: "教育費の支払までの結果を比較するなら、期末資産だけでなく累計元本と支払月の不足を示します。将来の年率仮定から過去の月次騰落率を作ったものを『実際の積立結果』と呼びません。",
    related: ["monthly-return-order-and-savings", "fund-annual-return-vs-monthly-savings-result"], source: { label: "金融庁：長期・積立投資の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }, faq: { q: "年率が一致すれば途中の値動きは無視できる？", a: "毎月入金する場合は、購入月の価格が結果に影響します。" },
  },
  {
    slug: "inflation-adjusted-paired-end-months", title: "二商品の過去積立差を実質円で読む順序", description: "同じ終了月の対を物価換算してから差を求め、終了月の違う窓との混同を防ぐ。",
    question: "二商品の名目差額に一つのCPI係数を掛ければ十分？", intro: "同じ終了月の一対なら同じ物価係数を使えますが、開始月分布をまたぐと終了月ごとに係数が異なります。",
    input: "商品AとBの同じ開始・終了月の一対を作り、当該終了月の名目残高を双方同じ購買力基準月へ換算します。対の実質差額を計算した後、別の終了月の対も個別に換算してから分布を作ります。片側だけCPIを掛けません。",
    read: "すべての窓の名目差額中央値に、最後の窓のCPI係数を一度だけ掛けると、窓ごとの終了月差が消えます。実質額でも二商品の元本・費用・通貨を一致させなければ商品の差とはいえません。",
    decision: "支払期日が一つに固定された家計なら、その月の円で必要な名目額との比較を先にします。過去窓の購買力比較と将来の物価仮定を別表示し、CPIの権利確認済み系列だけを使用します。",
    related: ["inflation-adjusted-window-which-month", "historical-balance-nominal-vs-real"], source: { label: "総務省統計局：消費者物価指数", href: "https://www.stat.go.jp/data/cpi/index.htm" }, faq: { q: "二商品の同月の差だけでも物価換算は必要？", a: "名目額で判断するなら必須ではありません。購買力比較を行う時は換算基準月を揃えます。" },
  },
];

export const PHASE13_HISTORY_GUIDES: GuidePage[] = cases.map((item) => ({
  slug: item.slug, metaTitle: item.title, metaDescription: item.description,
  h1: item.question, intro: item.intro, lastUpdated: "2026年12月",
  conclusion: [item.input.split("。")[0] + "。", item.decision.split("。")[0] + "。"], points: [],
  sections: [
    { h2: "入力条件と計算対象", body: item.input, sourceLinks: [item.source] },
    { h2: "結果から読み取れる範囲", body: item.read },
    { h2: "家計の判断への接続", body: item.decision },
  ],
  fundCards: [], simRows: [], faqs: [item.faq], relatedGuides: item.related,
  recommendHeading: "先に揃える条件", recommendFor: ["入力系列の利用条件と共通期間", "入金元本・通貨・費用", "過去の観測と将来計画の区別"],
})).map(enrichPhase74HistoryExample).map(enrichPhase75WindowExample);
