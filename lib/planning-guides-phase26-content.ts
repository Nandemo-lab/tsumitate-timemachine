import type { GuidePage } from "./guide-pages";

// Worked amounts are invented and do not contain index levels, product
// quotations, licensed monthly series or forecasts.
export const PHASE26_CONTENT_GUIDES: GuidePage[] = [
  {
    slug: "overseas-market-holiday-etf-premium-cash-date",
    metaTitle: "海外市場休場時のETF価格乖離｜学費を払う売却額は？",
    metaDescription: "海外市場休場などでETFの設定・交換が停止したときの市場価格と純資産価値の差をJPX資料で確認。学費に必要な円現金を売却可能価格と受渡日から検討する。",
    h1: "海外市場が休みの日、ETFの基準価額どおりに学費へ換金できる？",
    intro: "海外資産を対象とするETFでは、現地市場の休場などで設定・交換が停止し、市場価格と純資産価値の差が大きくなる場合があります。実際に売る日に使える円額は、指数や基準価額だけから確定できません。",
    lastUpdated: "2026年12月", conclusion: ["休場・設定交換の状況と管理会社の公表を確認します。", "市場価格と純資産価値の差を円額で把握します。", "支払日には受渡済みの現金が必要です。"], points: [],
    sections: [
      { h2: "指数・純資産価値・市場価格を三列にする", body: "JPXは海外市場の休場等でETFの設定・交換が停止すると、市場価格と基準価額の乖離が続くことがあると説明しています。市場価格は注文が約定する価格であり、直近の基準価額やインディカティブNAVで必ず売れるわけではありません。取引する商品について管理会社の設定・交換状況、現地市場の取引日、気配と売買単位を確認します。", sourceLinks: [{ label: "JPX：ETFの市場価格乖離と設定・交換の停止", href: "https://www.jpx.co.jp/equities/products/etfs/risk/index.html" }, { label: "JPX：基準価額とインディカティブNAV", href: "https://www.jpx.co.jp/equities/products/etfs/inav/index.html" }] },
      { h2: "乖離を売却額へ直す架空例", body: "架空のETFで一口当たりの参考純資産価値が1,000円、市場価格が1,080円なら、市場価格は参考値より8％高い状態です。50口を1,080円で売れると仮定した額は5万4,000円ですが、参考純資産価値の合計は5万円です。買う側なら4,000円高い取引額となり、売る側でもこの価格で必ず約定するとは限りません。実商品の現在値ではなく計算例です。売買手数料や受渡後の円額を別に見ます。" },
      { h2: "学費の締切で使える現金を数える", body: "学費が翌週6万円必要で、既に円現金が1万円なら、仮に5万4,000円で売れ受渡が間に合う案では合計6万4,000円です。売れなければ確定現金は1万円のままです。[ETF市場価格と基準価額](/guide/etf-market-price-vs-nav)で通常時の価格差を確認し、[複数の納付月](/guide/school-fees-staggered-payments)と[二目標の計画](/tools/two-goals)には受渡日より後の現金を前倒しで入れません。" },
    ], fundCards: [], simRows: [],
    faqs: [{ q: "市場価格が基準価額より高ければ学費の資金は確定しますか？", a: "約定価格・数量と受渡日が確定するまでは支払用の現金ではありません。休場時は管理会社の公表と売買気配も確認します。" }],
    relatedGuides: ["etf-market-price-vs-nav", "withdrawal-sale-settlement-before-rent", "school-fees-staggered-payments"], recommendHeading: "売却前の確認", recommendFor: ["現地市場の取引と設定交換", "市場価格と約定可能数量", "学費の支払日と受渡日"],
  },
  {
    slug: "fund-purchase-redemption-suspension-school-payment",
    metaTitle: "投信の購入・換金申込停止と教育費｜積立と支払日の境界",
    metaDescription: "市場の取引停止などで投信の購入・換金申込が中止される場合を投資信託協会の説明で確認。月次積立と学費の支払期限を分け、現金不足と再開後の扱いを計算する。",
    h1: "投信の換金申込が一時停止したら、支払日の資金はどう数える？",
    intro: "通常の売却受渡日を確認していても、市場の停止などの事情で投信の購入・換金申込自体が中止・取消しとなる場合があります。支払期限のある資金は、実際に使える現金と保有商品の評価額を分けて確認します。",
    lastUpdated: "2026年12月", conclusion: ["停止の対象商品と申込区分は販売会社・運用会社で確認します。", "評価額を換金済みの現金として先取りしません。", "積立が実行できなかった月の予算は口座の現金残高で追います。"], points: [],
    sections: [
      { h2: "取引停止の連絡と目論見書の条件を見る", body: "投資信託協会は、組入資産の市場で取引が止まるなどの事情で基準価額を算出できず、投信の購入・換金申込受付が中止または取消しとなる場合を説明しています。すべての投信が同じ日に止まるとは限らず、再開日もこのページから予測できません。運用会社の当日通知、販売会社での申込状態、保有商品の交付目論見書を確かめます。", sourceLinks: [{ label: "投資信託協会：取引停止時の申込受付と目論見書", href: "https://www.toushin.or.jp/mailmag/backnumber/pages/detail/266" }] },
      { h2: "必要日に投資残高を現金へ足さない", body: "架空の家計で今週の学費70万円に対し、預金40万円、投信評価額100万円とします。換金申込が止まり、支払日までに受渡済みの別資金もなければ、その日に使えるのは40万円で現金不足は30万円です。評価額100万円を足して『不足なし』とはしません。申込が再開した後の価格・約定日・受渡日も未確定なので、支払いを延期できるかなど実際の契約と資金源を別に確認します。" },
      { h2: "積立の未約定月を後から運用月にしない", body: "月2万円の買付が3か月実行できなかった架空例では、実際に口座へ残った現金が6万円なら追加購入元本は0円、待機現金は6万円です。後で6万円を一括購入する案と、当初の3か月に毎月2万円を買えた案は購入日が違い、同じ期末額にはなりません。[購入日と月次率](/guide/monthly-return-vs-buy-date)でモデルの限界を確認し、[三計画比較](/tools/compare-plans)へは実際の入金と現金を二重入力しません。" },
    ], fundCards: [], simRows: [],
    faqs: [{ q: "評価額が学費より大きければ申込停止中も支払えますか？", a: "評価額と支払日に受渡済みの円現金は別です。申込状態と資金の受渡予定を確認してください。" }],
    relatedGuides: ["withdrawal-sale-settlement-before-rent", "fund-early-redemption-before-goal-date", "monthly-return-vs-buy-date"], recommendHeading: "停止中に確認する順番", recommendFor: ["運用会社・販売会社の通知", "納付日までの受渡済み現金", "未約定の積立予算"],
  },
  {
    slug: "us-tips-vs-japan-inflation-linked-bonds-yen-goal",
    metaTitle: "米国TIPSと日本の物価連動国債｜円で使う資金との違い",
    metaDescription: "米財務省TIPSと日本財務省の物価連動国債は参照物価と通貨が異なる。円の教育資金に必要な額を仮の物価・為替計算で分け、途中売却価格と投信費用も点検する。",
    h1: "米国TIPSと日本の物価連動国債は、同じ円の物価高対策？",
    intro: "どちらも物価に連動する国債ですが、連動する物価指数と元本の通貨が異なります。円で教育費を支払う家計では、米ドル建ての元本調整があっても円換算額や途中で売る価格が確定するわけではありません。",
    lastUpdated: "2026年12月",
    systemCheck: [
      { topic: "米国TIPSの参照物価・償還条件", lastConfirmed: "2026-12-02", source: "米財務省 TreasuryDirect", sourceUrl: "https://www.treasurydirect.gov/marketable-securities/tips/" },
      { topic: "日本の物価連動国債の参照物価・償還条件", lastConfirmed: "2026-12-02", source: "日本財務省 物価連動国債の商品設計", sourceUrl: "https://www.mof.go.jp/jgbs/topics/bond/10year_inflation-indexed/syouhinsekkei.htm" },
    ],
    conclusion: ["連動する物価指数と通貨を個別に確認します。", "円換算では米ドルの動きが受取額に関わります。", "満期前に売る投信・債券の価格は償還条件と別です。"], points: [],
    sections: [
      { h2: "米国物価と日本物価を混ぜない", body: "米財務省のTIPSは米国のCPIを元本調整に使います。日本の財務省は国内の消費者物価指数に連動する物価連動国債の設計を示しています。どちらも『物価連動』という名称だけで、日本の学費や家計の個別支出と同率に増えるわけではありません。発行回、償還条件、個別商品の投資方針は各公式資料・目論見書で確認します。", sourceLinks: [{ label: "米財務省：TIPSの商品概要", href: "https://www.treasurydirect.gov/marketable-securities/tips/" }, { label: "日本財務省：物価連動国債の商品設計", href: "https://www.mof.go.jp/jgbs/topics/bond/10year_inflation-indexed/syouhinsekkei.htm" }] },
      { h2: "ドルの元本調整と円への換算を分ける", body: "説明用に米ドル建ての元本相当額を100とし、米国物価に応じた係数が仮に1.03、同期間の円換算係数が0.90なら、利子・費用を除いた円換算係数は1.03×0.90＝0.927で、円では約7.3％減です。一方、日本の物価係数を仮に1.02としても、米国の1.03と同じ購買力の増加とは言えません。各数値は実際の物価・為替・債券価格ではありません。外貨建て商品を円現金へ換える際の価格と取引日も別です。" },
      { h2: "納付日が満期前なら売却条件を先に", body: "個別債券の満期償還の説明を、途中売却する投信の基準価額やETFの市場価格へ当てはめません。[個人向け国債との違い](/guide/japan-inflation-linked-jgb-vs-personal-jgb)と[米国TIPSと通常米国債](/guide/us-tips-vs-nominal-treasury-notes)で対象を照合し、[二目標の予算](/tools/two-goals)には円での学費納付日とその日に使える現金を入力します。" },
    ], fundCards: [], simRows: [],
    faqs: [{ q: "TIPSの元本調整がプラスなら円の学費も必ず増えますか？", a: "米ドルの調整額と円への為替換算、売却価格は別です。円で使う月の金額は確定しません。" }],
    relatedGuides: ["us-tips-vs-nominal-treasury-notes", "japan-inflation-linked-jgb-vs-personal-jgb", "index-currency-vs-fund-currency"], recommendHeading: "円資金としての照合", recommendFor: ["参照する物価と通貨", "満期か途中売却か", "学費の納付日に使える円額"],
  },
  {
    slug: "etf-share-split-adjusted-monthly-series",
    metaTitle: "ETFの受益権分割と過去価格｜見かけの暴落を防ぐ",
    metaDescription: "ETFの受益権分割で口数と一口価格が変わるとき、資産総額と調整後の月次系列を分ける。JPXの実施例を参照し、手元データの積立・下落率比較に誤った価格差を入れない。",
    h1: "ETFが分割で半値になったら、保有資産も半分に減る？",
    intro: "ETFの受益権が分割された場合、一口価格だけを分割前と比べると、価格の変化を値下がりと誤認し得ます。保有口数と一口価格を同時に更新し、過去の月次データへ入れる系列の調整方法を確認します。",
    lastUpdated: "2026年12月", conclusion: ["分割比率に応じて口数と一口価格を一緒に確認します。", "未調整の価格差を過去の騰落率と呼びません。", "実商品系列の権利と分割調整方法を確認してから端末内分析へ入力します。"], points: [],
    sections: [
      { h2: "口数と一口価格を同じ時点で掛ける", body: "JPXはETF受益権分割の実施例を公表しています。説明用に一口2,000円を10口保有し、1口が2口になる分割が行われ、一口価格が理論上1,000円となるなら、分割前後は10×2,000＝2万円、20×1,000＝2万円です。分割だけで保有資産が半分になることはありません。市場価格はその後も変動するため、これは手数料と値動きのない理論例です。", sourceLinks: [{ label: "JPX：ETF受益権分割の実施例", href: "https://www.jpx.co.jp/news/1080/20150602.html" }] },
      { h2: "未調整の価格を月次騰落率へ直結させない", body: "分割前の一口2,000円と分割後の一口1,000円をそのまま割ると−50％に見えますが、保有口数が倍になった事実を落としています。価格系列の提供元が分割調整済みかを確認し、未調整なら比率に応じた調整を行ってから月次率へ変換します。分配金の再投資、通貨、商品費用の反映範囲も別に確認し、正しく調整された実商品の結果を指数の値動きだけへ帰属させません。" },
      { h2: "手元の実績と家計の取引を分ける", body: "[端末内比較](/tools/own-data)へは利用権利のある調整済み実商品月次系列だけを入力し、未調整の−50％を元本割れや最大下落として集計しません。原データは共有URLへ格納せず外部送信もしません。[ETFの売買単位と端数現金](/guide/etf-trading-unit-monthly-budget-leftover)では実際の購入口数と予算残を別に管理し、分割後の新しい売買単位は商品の公表で確認します。" },
    ], fundCards: [], simRows: [],
    faqs: [{ q: "分割前後の一口価格を比較できませんか？", a: "未調整価格だけでは保有口数の変化が抜けます。分割比率を反映した系列と同じ保有額の記録を確認してください。" }],
    relatedGuides: ["etf-trading-unit-monthly-budget-leftover", "missing-month-vs-zero-return", "unit-drawdown-vs-paid-in-loss-at-end"], recommendHeading: "月次率へ入れる前の確認", recommendFor: ["分割比率と実施日", "調整済み価格・分配の扱い", "利用権利と元データの端末内保管"],
  },
];
