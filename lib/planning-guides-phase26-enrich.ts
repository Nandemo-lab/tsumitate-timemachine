import type { GuidePage, GuideSection } from "./guide-pages";

// Illustrations only. No real issuer weights, historical monthly series,
// tuition quotes, bond yields or contractual loan rates are embedded here.
const examples: Record<string, GuideSection> = {
  "russell3000-vs-sp-total-market": {
    h2: "同じ企業を二つの全市場商品で持つ額",
    body: "架空の組入表で、ある米国企業のRussell3000商品内比率を2％、S&P TMI商品内比率を1％とします。前者80万円と後者20万円なら同社の保有額は1万6,000円＋2,000円＝1万8,000円で、合計100万円の1.8％です。二本の対象銘柄数を足して独立した企業数とは呼びません。2％と1％は実際の指数比率ではなく、連動商品が全構成銘柄を持つとも限りません。同一日付の実商品の組入資料で確認し、小型株の追加目的と同社への重複を分けます。",
    sourceLinks: [{ label: "LSEG：Russell 3000", href: "https://www.lseg.com/en/ftse-russell/indices/russell-3000-index" }, { label: "S&P DJI：S&P Total Market Index", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-total-market-index-tmi/" }],
  },
  "sp500-covered-call-vs-sp500": {
    h2: "上昇局面と下落局面で受取額を分ける",
    body: "説明用に株式部分の期首価値を100、コールの行使水準を110、最初に受け取るプレミアムを3とします。期末の株式価値が120なら通常保有は20の値上がり、単純化したコール売却案は株式の上昇が10までに限られプレミアム込み13です。株式が80なら前者は−20、後者もプレミアム込み−17で損失は残ります。オプション契約の詳細・分配・費用・税を省いた仕組みの仮例で、BXMや実投信の利回りではありません。家計の分配受取だけで総収益を判定しないでください。",
    sourceLinks: [{ label: "Cboe：S&P500 BuyWrite Index", href: "https://www.cboe.com/us/indices/dashboard/BXM/" }],
  },
  "sp500-low-volatility-vs-minimum-volatility": {
    h2: "個別の小さな値動きと組合せの値動きは異なる",
    body: "二つの仮の月に、銘柄Aが＋4％・−4％、銘柄Bが−4％・＋4％と動けば、A・Bを半分ずつ持つ単純な組合せの月変化はどちらも0％です。別の銘柄Cが＋2％・−2％ならC単体の変動幅は小さくても、この二月の組合せより一定ではありません。これは相関を考える意味だけを示す架空系列で、S&Pの指数実績や最適化の計算ではありません。両指数とも将来の損失回避を保証しないので、[月末下落の測り方](/guide/monthly-close-drawdown-limit)と支払月の円額を別に確認します。",
    sourceLinks: [{ label: "S&P DJI：S&P500 Low Volatility", href: "https://www.spglobal.com/spdji/en/indices/dividends-factors/sp-500-low-volatility-index/" }, { label: "S&P DJI：S&P500 Minimum Volatility", href: "https://www.spglobal.com/spdji/en/indices/dividends-factors/sp-500-minimum-volatility-index/" }],
  },
  "nasdaq-next100-vs-nasdaq100": {
    h2: "銘柄が指数を移った前後を別の基準日で数える",
    body: "架空の同一企業について、組替え前のNext Generation 100商品30万円に4％含まれ、NASDAQ100商品70万円には含まれないなら、その企業への額は1万2,000円です。組替え後に前者から外れ、後者へ2％入ったと仮定すると、同じ評価額を固定した説明用の持分は1万4,000円です。組替え前の1万2,000円と後の1万4,000円を同時保有として合計しません。実際の入替日・指数構成・商品追跡差で額は変わるため、各時点の組入資料を照合します。",
    sourceLinks: [{ label: "Nasdaq：Next Generation 100方法書", href: "https://indexes.nasdaq.com/docs/methodology_NGX.pdf" }],
  },
  "gold-backed-etf-vs-gold-miners": {
    h2: "金価格だけで二商品の損益を置き換えない",
    body: "同じ円換算条件を仮に固定して、金現物裏付けETF50万円が5％上がり、金鉱株商品50万円が10％下がる架空の月なら、期末の合計は52.5万円＋45万円＝97.5万円、元本100万円より2.5万円少なくなります。金鉱株が金現物と逆に動くと決める例ではなく、企業経営や株式市場も金鉱株を動かすことを示す仮定です。実際の円建て商品では為替、費用、分配を揃え、学費の必要月に現金化できる額を[二目標の計画](/tools/two-goals)で別に確認します。",
    sourceLinks: [{ label: "World Gold Council：現物裏付け金ETF", href: "https://www.gold.org/goldhub/how-to-invest" }, { label: "MSCI：金鉱株指数", href: "https://www.msci.com/indexes/index/701928/msci-acwi-select-gold-miners-imi-index" }],
  },
  "bond-fund-vs-individual-bond-maturity": {
    h2: "支払月に売る場合と満期まで待つ場合",
    body: "架空に4月の学費100万円、保有債券の満期が5月、額面100万円とします。4月の売却可能額が95万円なら、請求日までに別の現金5万円が必要です。満期まで待つなら、4月の学費全額100万円を別資金で立て替え、5月の償還金をその返済へ回す案です。5月の額面100万円を4月の現金として加算しません。同じ4月に債券ファンド100万円の評価額が94万円なら、売却案の不足は6万円で、ファンド保有債券の満期償還を自分の確定受取額へ置き換えません。売却価格、受渡日、発行体の信用、通貨、税・費用は実際の契約で確認します。数値は金利変化の予測や特定商品の実績ではありません。[学費の納付月](/guide/school-fees-staggered-payments)を先に固定し、[三計画比較](/tools/compare-plans)の一時支出へ現金で払う学費を再び運用資産から引かないようにします。",
    sourceLinks: [{ label: "米国SEC：債券の満期前売却", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/bonds-selling-maturity" }, { label: "米国SEC：債券ファンドの金利リスク", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/bond-funds-and-income-funds" }],
  },
  "high-yield-corporate-vs-government-bond-funds": {
    h2: "分配の受取と価格下落を合算する",
    body: "架空の高利回り社債ファンドを100万円で保有し、一年間に現金分配8万円を受け取り、期末の売却可能評価額が90万円なら、税・費用を省いた現金＋残高は98万円で、元の100万円より2万円少ない状態です。『分配8万円だから確実に8％の収益』とは読めません。国債ファンドでも市場価格の変化は残り、どちらも格付けや通貨、分配原資が商品で異なります。生活費として8万円をすでに使ったなら、同額を投資残高へ戻して[取り崩し計算](/tools/withdrawal)へ渡しません。",
    sourceLinks: [{ label: "米国SEC：債券ファンドの信用・金利リスク", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/bond-funds-and-income-funds" }],
  },
  "fund-distribution-return-of-capital-vs-income": {
    h2: "受取現金と分配後の残高を一度ずつ足す",
    body: "分配前の投信評価額100万円が、分配後に94万円となり、別口座で現金6万円を受け取る架空例では、税・費用・他の値動きを無視した合計は100万円です。同じ月に生活費4万円をその現金から払えば、月末は投信94万円＋現金2万円＝96万円です。翌月に使う現金2万円を投信の評価額へ戻して98万円と数えたり、支払済み4万円を[取り崩し試算](/tools/withdrawal)の初期資産へ再び含めたりしません。計算機へ投信94万円だけを運用開始額として渡す案では、現金2万円の支払月を別表に置きます。受取6万円だけを利益と呼び、評価額を100万円のまま残すと106万円を持つ誤算になります。実際の分配原資と日本の税務上の区分はこの計算から決められません。商品の交付書面と口座通知を照合し、受取現金を生活費へ充てる案と再投資する案は[分配の比較](/guide/distribution-cash-vs-reinvested)で分けます。",
    sourceLinks: [{ label: "米国SEC：ファンドの分配", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/fund-distributions-investor-bulletin" }],
  },
  "jasso-first-vs-second-loan-budget": {
    h2: "同じ貸与額でも納付月と返還は別の時点",
    body: "第一種または第二種の貸与額を仮に月5万円・12か月と置けば、貸与元本は各60万円です。4月に入学費50万円を払い、貸与始期4月で実際の初回入金が6月に3か月分15万円まとめて入る架空例では、4月と5月の受取は0円です。4月の請求へ別の現金50万円を充て、6月の入金15万円をその立替元へ全額戻すなら未補填額は35万円です。同じ15万円を教育用の別資産としてもう一度加えません。在学採用の初回振込月やまとめ払いは採用・手続で変わるため、6月を本人の確定日とは扱いません。[二目標の計画](/tools/two-goals)で将来の学費と老後の現在資産を配分するときも、未入金の貸与を現在資産へ前倒ししません。後からの貸与60万円を給付金や運用益と呼ばず、本人の返還予定へ元本として記録します。第二種の利率、実際の初回振込月、保証料は本人の採用資料・JASSOの最新案内で確かめ、ここから返還総額を推測しません。",
    sourceLinks: [{ label: "JASSO：貸与奨学金", href: "https://www.jasso.go.jp/shogakukin/about/taiyo/" }, { label: "JASSO：採用通知と振込開始", href: "https://www.jasso.go.jp/shogakukin/saiyochu/taiyo/saiyo_tsuchi.html" }],
  },
  "sp500-growth-vs-sp500-parent": {
    h2: "親指数に内包された成長株の円額を先に見る",
    body: "説明用にS&P500連動商品100万円のうち、Growth指数にも共通する企業への配分を仮に40％、別のGrowth連動商品を20万円とします。同じ企業群への概算円額は40万円＋20万円＝60万円で、株式合計120万円の50％です。Growth商品20万円だけが成長株への配分ではありません。40％は実際の組入比率ではなく、指数の分類変更や商品費用でも数字が変わります。両商品の同じ基準日の構成表で対象企業の円額を確認し、過去のGrowth指数優位を将来年率へ転用しません。",
    sourceLinks: [{ label: "S&P DJI：S&P500 Growth Index", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500-growth/" }],
  },
};

export const PHASE26_CONTENT_IMPROVED_SLUGS = Object.keys(examples);

export function enrichPhase26Content(page: GuidePage): GuidePage {
  const example = examples[page.slug];
  return example ? { ...page, sections: [...(page.sections ?? []), example] } : page;
}
