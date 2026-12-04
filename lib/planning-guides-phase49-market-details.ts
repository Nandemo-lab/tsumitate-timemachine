import type { GuidePage } from "./guide-pages";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "資料と手取で確認", recommendFor: draft.conclusion });

// Figures below illustrate cash-flow logic only. They are not current market quotes, rates or forecasts.
export const PHASE49_MARKET_DETAIL_GUIDES: GuidePage[] = [
  guide({
    slug: "linked-bond-etf-vs-physical-holdings-credit-risk",
    metaTitle: "リンク債型ETFと現物組入れETF｜同じ指数でも信用リスクが違う",
    metaDescription: "リンク債で指数に連動するETFには債券発行者の信用リスクがある。現物組入れ型との違いを投資対象まで確認。",
    h1: "同じ指数に連動するETFなら、裏付け資産と信用リスクは同じ？",
    intro: "ETFの名称と対象指数が一致しても、現物株式を組み入れる商品と、指数連動リンク債を主に持つ商品では資産の形が違います。リンク債型では債券発行者の信用も確認します。目標日の売却額を指数の増減だけで見積もらないための比較です。",
    systemCheck: [{ topic: "リンク債型ETFの発行者信用リスク", lastConfirmed: "2026-12-02", source: "日本取引所グループ：リンク債型ETFの信用リスク", sourceUrl: "https://www.jpx.co.jp/equities/products/etfs/risk/01.html" }],
    conclusion: ["保有資産とリンク債の発行者を確認します。", "指数変動と発行体信用を別のリスクにします。", "教育費に使う月は市場売却手取で見積もります。"],
    sections: [
      { h2: "ETFの中身を目論見書で読む", body: "日本取引所グループは、リンク債型ETFではリンク債の発行体の財務状況が悪化すると、その債券の評価額やETF基準価額に影響する可能性を説明します。指数の種類だけで現物組入れ型と同じ信用構造だと決めず、銘柄ごとの運用報告と債券比率を確認します。", sourceLinks: [{ label: "JPX：リンク債型ETFの信用リスク", href: "https://www.jpx.co.jp/equities/products/etfs/risk/01.html" }] },
      { h2: "同じ指数でも現金化は別の架空例", body: "架空に10万円ずつ購入した二つのETFで、指数が変わらず、現物型の売却見積り10万円、リンク債型が信用悪化等で8万円になったなら、学費への円現金は2万円異なります。この数字は実績や予測ではなく、実際には手数料と受渡日も確認します。" },
      { h2: "学費の不足分を逆算する", body: "[ETNとETFの裏付資産](/guide/etn-issuer-credit-vs-etf-backing-assets)は商品形態の違い、[ETFの市場価格とNAV](/guide/etf-market-price-vs-nav)は売買価格の違いです。[教育計画](/tools/education)は入力画面ではなく考え方の案内で、リンク先の[目標額からの逆算](/tools/goal-cost)は将来の支出を今の購買力で入力します。上の架空例で学費が今の価値で20万円、同時点に使える売却現金が8万円なら不足は12万円です。ただし売却額の市場変動と支払時点の違いをこの計算機は自動反映しません。20万円を目標にしたまま8万円を別の学費目標にも足すと同じ支出を二度数えます。" },
    ],
    faqs: [{ q: "ETFなら発行体の信用リスクはありませんか？", a: "リンク債を組み入れるETFでは、その債券発行者の信用リスクも確認が必要です。" }],
    relatedGuides: ["etn-issuer-credit-vs-etf-backing-assets", "etf-market-price-vs-nav", "goal-deadline-before-return"],
  }),
  guide({
    slug: "etf-market-maker-quote-depth-vs-large-sale",
    metaTitle: "ETFのマーケットメイカーと板の厚み｜まとまった売却額を見積もる",
    metaDescription: "マーケットメイク制度があっても、自分の売却数量が最良買い気配で全量成立するとは限らない。板の価格と数量を確認。",
    h1: "マーケットメイカーがいるETFなら、必要な数量を表示価格で全て売れる？",
    intro: "東証のマーケットメイク制度はETFの気配提示を促します。ただし板にある最良買い気配とその数量は別です。住宅頭金などまとまった資金を作るなら、保有口数を複数の買い注文に当てはめた手取と受渡日を考えます。",
    systemCheck: [{ topic: "ETFマーケットメイク制度の気配とデプス", lastConfirmed: "2026-12-02", source: "日本取引所グループ：マーケットメイクQ&A", sourceUrl: "https://www.jpx.co.jp/equities/products/etfs/market-making/04.html" }],
    conclusion: ["最良買い気配の価格と数量を両方確認します。", "全量売却時の複数価格を試します。", "未約定案では頭金の別現金を用意します。"],
    sections: [
      { h2: "スプレッドとデプスは別", body: "日本取引所グループはスプレッドを最良売買価格の差、デプスを各値段の注文数量と説明します。マーケットメイカー制度は流動性向上を目的としますが、必要な口数が必ず希望価格で約定する保証ではありません。板は変わるため、計画時の表示を将来の確約としません。", sourceLinks: [{ label: "JPX：マーケットメイク制度Q&A", href: "https://www.jpx.co.jp/equities/products/etfs/market-making/04.html" }, { label: "JPX：ETFの流動性リスク", href: "https://www.jpx.co.jp/equities/products/etfs/risk/" }] },
      { h2: "板をまたぐ架空の売却", body: "架空に100口を売るとき、最良買い気配が1口1,000円で20口、その次が990円で80口なら、税・費用を省いた売却見積りは9万9,200円です。1,000円×100口の10万円より800円少なくなります。指値が未成立となる案も別に置きます。" },
      { h2: "支払までの余裕", body: "[ETFの指値が未約定の積立月](/guide/etf-limit-order-unfilled-monthly-savings)と[売買スプレッド](/guide/etf-spread-vs-expense-ratio)を確認し、[資産形成計画](/tools/plan)には頭金の目標額と期限を置き、売却見積りの不足は別途確認します。" },
    ],
    faqs: [{ q: "出来高が少ないETFは必ず売れませんか？", a: "出来高だけでは決まりません。板の気配価格・数量と設定交換の仕組みを確認し、約定を保証とは扱いません。" }],
    relatedGuides: ["etf-limit-order-unfilled-monthly-savings", "etf-spread-vs-expense-ratio", "etf-market-price-vs-nav"],
  }),
  guide({
    slug: "jreit-nav-appraisal-vs-traded-unit-price",
    metaTitle: "J-REITのNAV倍率と投資口価格｜鑑定評価と換金額",
    metaDescription: "不動産鑑定評価を使うNAV倍率が1倍未満でも、投資口をNAV額で売れるわけではない。住宅頭金の売却手取を確認。",
    h1: "J-REITのNAV倍率が0.8倍なら、不動産評価額の残り2割が必ず戻る？",
    intro: "J-REITのNAVは保有不動産の鑑定評価などを参考にした純資産価値です。投資口は証券取引所の需給で売買され、鑑定額で投資家が直接不動産を売る権利ではありません。住宅資金に充てるときは、NAV倍率と口数の市場売却価格を分けます。",
    systemCheck: [{ topic: "J-REITのNAV倍率と鑑定評価額", lastConfirmed: "2026-12-02", source: "日本取引所グループ：Jリートガイドブック", sourceUrl: "https://www.jpx.co.jp/learning/tour/books-brochures/tvdivq0000003toh-att/k-jreit_guidebook.pdf" }],
    conclusion: ["鑑定評価の基準日と負債を確認します。", "NAV倍率は評価の一材料として使います。", "目標月の市場売却価格で現金を見積もります。"],
    sections: [
      { h2: "不動産の鑑定と板の値段", body: "東証のJリートガイドブックは投資口価格を1口当たりNAVで割ったものをNAV倍率と説明し、保有不動産の時価把握には決算期末の鑑定評価額を代用するとしています。鑑定は毎日の売買約定値ではないので、倍率が1倍へ必ず戻る期日を置きません。", sourceLinks: [{ label: "JPX：Jリートガイドブック（NAV倍率）", href: "https://www.jpx.co.jp/learning/tour/books-brochures/tvdivq0000003toh-att/k-jreit_guidebook.pdf#page=28" }] },
      { h2: "割安表示と頭金の架空例", body: "架空に1口NAVが12万円、投資口の売買値が9万6,000円ならNAV倍率は0.8倍です。5口を同じ値段で売れれば48万円であり、鑑定ベースの60万円を頭金として予定しません。税・費用と売買の数量は省略した例です。" },
      { h2: "分配との合算", body: "[個別J-REITとREIT ETF](/guide/individual-jreit-vs-reit-etf-income)の構造と[権利落ち・入金日](/guide/jreit-ex-rights-date-vs-distribution-payment)を確認し、[資産形成計画](/tools/plan)で頭金の目標を置いたうえで実売却額との差を確認します。" },
    ],
    faqs: [{ q: "NAV倍率0.8倍なら20%の利益が確実ですか？", a: "市場価格がNAVへ収束する保証はなく、不動産評価や負債も変わります。実売買値を確認してください。" }],
    relatedGuides: ["individual-jreit-vs-reit-etf-income", "jreit-ex-rights-date-vs-distribution-payment", "listed-infrastructure-fund-vs-jreit-cashflow"],
  }),
  guide({
    slug: "jreit-debt-maturity-ladder-vs-current-distribution",
    metaTitle: "J-REITの借換え期限｜現在の分配金を老後へ延長しない",
    metaDescription: "J-REITの有利子負債は借換え時に条件が変わる。返済期限の集中と分配予想を別に読んで老後現金を試算。",
    h1: "J-REITの今の分配金が同じなら、借入金の期限は気にしなくていい？",
    intro: "J-REITは借入金や投資法人債で不動産を保有します。借換え時の金利や借入条件が変われば、賃貸収入が同じでも分配余力は変わり得ます。老後の分配を将来の固定給として扱う前に、借入の満期別一覧を確認します。",
    systemCheck: [{ topic: "J-REITの有利子負債と借換え期限分散", lastConfirmed: "2026-12-02", source: "日本取引所グループ：Jリートガイドブック", sourceUrl: "https://www.jpx.co.jp/learning/tour/books-brochures/tvdivq0000003toh-att/k-jreit_guidebook.pdf" }],
    conclusion: ["借入と投資法人債の返済期限を並べます。", "借換え金利が上がる案も試します。", "分配予想が崩れた月の取り崩しを計算します。"],
    sections: [
      { h2: "返済月の集中を読む", body: "東証のJリートガイドブックは借入条件が借換え時に再度見直され、支払利息が増えるリスクを説明します。LTVなど一時点の比率だけでなく、負債の返済期限が特定年に集中していないか確認します。将来の金利や分配額を断定しません。", sourceLinks: [{ label: "JPX：Jリートガイドブック（返済期限の分散）", href: "https://www.jpx.co.jp/learning/tour/books-brochures/tvdivq0000003toh-att/k-jreit_guidebook.pdf#page=29" }] },
      { h2: "利息増加の架空シナリオ", body: "架空にある投資法人の借換え対象残高が10億円で、金利が年1%上がれば年間の支払利息は単純計算で1,000万円増えます。投資家が直接同額を負担する意味ではなく、賃料・費用・借入条件によって分配への影響は変わります。家計側では年12万円の分配予定が9万円になった場合の3万円不足を別案として試します。" },
      { h2: "分配が減る月を家計へ移す", body: "[J-REITの権利落ちと入金日](/guide/jreit-ex-rights-date-vs-distribution-payment)で実際の支払月を確認します。架空の年12万円が年9万円になれば年3万円不足しますが、毎月均等に受け取るとは限りません。[取り崩し計算](/tools/withdrawal)の「最初の月の取崩額」は毎月初めの定額であり、分配の入金月や個別の売却日を入力する欄ではありません。年間差を均した月2,500円は感度確認にとどめ、実際の支払月の不足現金は別表に置きます。開始時資産に売却見積りを含めたなら、同じ持分の受取前分配を受領済み現金として足したり、権利落ち前価格のまま分配と合算したりしません。" },
    ],
    faqs: [{ q: "固定金利の借入なら将来の借換えリスクはありませんか？", a: "固定期間中の利率と満期後の再調達は別です。期限と契約条件を確認してください。" }],
    relatedGuides: ["jreit-ex-rights-date-vs-distribution-payment", "jreit-nasdaq100-income-sale-retirement", "withdrawal-cash-buffer"],
  }),
  guide({
    slug: "jreit-occupancy-vs-rent-per-unit-distribution",
    metaTitle: "J-REITの高稼働率と分配金｜賃料単価も確認",
    metaDescription: "稼働率が維持されても賃料水準や修繕費でJ-REITの分配は変わる。老後の受取計画に単純延長しない。",
    h1: "J-REITの物件稼働率が変わらなければ、分配金も同じ？",
    intro: "物件の空室割合は賃料収入を見る一つの材料ですが、入居テナントが支払う賃料の水準、賃料未収や修繕費も分配額に影響します。稼働率だけを将来の老後現金の保証として読まない比較です。",
    systemCheck: [{ topic: "J-REITの賃料・稼働率・分配リスク", lastConfirmed: "2026-12-02", source: "日本取引所グループ：Jリートガイドブック", sourceUrl: "https://www.jpx.co.jp/learning/tour/books-brochures/tvdivq0000003toh-att/k-jreit_guidebook.pdf" }],
    conclusion: ["稼働率と賃料水準を別に確認します。", "修繕・金利など費用の変化も見ます。", "分配が減った月の家計不足を計算します。"],
    sections: [
      { h2: "同じ入居率でも手取は違う", body: "東証のJリートガイドブックは、稼働率が維持されても賃料水準が低下すれば賃貸収入が減る可能性や、賃料未払い・災害による損失が分配に影響することを説明します。公表の稼働率、既存物件の賃料改定、費用を同じ期間で読みます。", sourceLinks: [{ label: "JPX：Jリートガイドブック（分配変動）", href: "https://www.jpx.co.jp/learning/tour/books-brochures/tvdivq0000003toh-att/k-jreit_guidebook.pdf#page=18" }] },
      { h2: "賃料を分けた架空例", body: "架空に100室で90室入居し、1室の月賃料が10万円なら月900万円です。同じ90室入居でも賃料が9万円に下がると月810万円で90万円減ります。これは投資法人の費用・借入・実分配を含まない説明例で、90万円をそのまま投資家の損失に換算しません。" },
      { h2: "老後資金の欠ける月", body: "[J-REITの借換え期限](/guide/jreit-debt-maturity-ladder-vs-current-distribution)と[個別REITとETF](/guide/individual-jreit-vs-reit-etf-income)も確認し、[取り崩し計算](/tools/withdrawal)で分配減額案を試します。" },
    ],
    faqs: [{ q: "稼働率が高ければ分配は保証されますか？", a: "賃料や費用も変わるため保証ではありません。報告書で複数の要因を確認してください。" }],
    relatedGuides: ["jreit-debt-maturity-ladder-vs-current-distribution", "individual-jreit-vs-reit-etf-income", "withdrawal-cash-buffer"],
  }),
  guide({
    slug: "foreign-currency-bond-coupon-vs-yen-tuition",
    metaTitle: "外貨建債券の利息と円の学費｜為替を受取日ごとに分ける",
    metaDescription: "外貨建債券はクーポンと元本の各受取日に為替が違う。円の学費へ使う資金は外貨の利回りではなく換算手取で見る。",
    h1: "外貨建債券の利率が高ければ、円の学費も額面どおり増える？",
    intro: "外貨建債券の利息と償還金は、外貨で受け取ると円への交換時に為替の影響を受けます。利息と元本が異なる日なら、それぞれの受取日と換金日を分けます。外貨の額面から円の学費を確定させず、発行体の信用と売却時価格も確認します。",
    systemCheck: [{ topic: "外貨建債券の円換算額と為替リスク", lastConfirmed: "2026-12-02", source: "日本証券業協会：公社債の売買取引", sourceUrl: "https://market.jsda.or.jp/shijyo/saiken/saiken/index9.html" }],
    conclusion: ["利息・元本の受取通貨と日付を並べます。", "各受取分の円転見積りを分けます。", "学費期限の為替変動と受渡日を試します。"],
    sections: [
      { h2: "外貨利率と円の手取は別", body: "日本証券業協会は外貨建外債等では利子や元本の受取時点の為替レートにより円換算額が変わり、投資元本を割る場合があると説明します。償還前の売却には金利・信用による市場価格も関わります。通貨と換算レート、為替手数料を確認します。", sourceLinks: [{ label: "日本証券業協会：公社債の売買取引", href: "https://market.jsda.or.jp/shijyo/saiken/saiken/index9.html" }] },
      { h2: "利息を足しても不足する架空例", body: "架空に1万ドルの債券を1ドル150円で購入し、利息200ドルを150円で円転すると3万円です。元金1万ドルの償還時に1ドル130円なら130万円となり、合計133万円は購入時の150万円より17万円少なくなります。税・費用、信用と市場価格を省いた架空数字です。" },
      { h2: "学費月の円現金と不足額", body: "[外貨建預金と円資金](/guide/foreign-currency-bank-deposit-vs-yen-savings-protection)と[海外学費の為替カレンダー](/guide/overseas-tuition-exchange-rate-payment-calendar)で受取・円転・納付の月を並べます。[教育計画](/tools/education)は説明ページで、そこから開く[目標額の逆算](/tools/goal-cost)には現金受取日や為替レートの入力欄はありません。上の架空例で学費を購入時の円150万円と仮置きし、利息3万円と元本130万円が納付前に円転済みなら、資金不足は17万円です。利息が学費納付後ならその月は20万円不足します。これは同じ元本からの入金を受取月だけ動かした例で、133万円と130万円を同時に別資産として足しません。逆算画面で17万円を目標にする場合、今の購買力に直してから入力し、将来額をそのまま入れて物価を再加算しません。" },
    ],
    faqs: [{ q: "外貨建債券の利率が高ければ円での元本割れを防げますか？", a: "為替と発行体信用、売却価格により円の手取は変わります。受取日ごとの円換算額を計算してください。" }],
    relatedGuides: ["foreign-currency-bank-deposit-vs-yen-savings-protection", "overseas-tuition-exchange-rate-payment-calendar", "bond-fund-vs-individual-bond-maturity"],
  }),
];
