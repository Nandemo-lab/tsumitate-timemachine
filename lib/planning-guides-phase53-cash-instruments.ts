import type { GuidePage } from "./guide-pages";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "残高と商品条件を確認", recommendFor: draft.conclusion });

// Numerical examples are hypothetical. Product protection applies only under each official scheme's conditions.
export const PHASE53_CASH_INSTRUMENT_GUIDES: GuidePage[] = [
  guide({
    slug: "payment-deposit-vs-interest-bearing-savings-protection",
    metaTitle: "決済用預金と利息付き普通預金｜預金保険の保護範囲",
    metaDescription: "無利息の決済用預金は全額保護、利息付き普通預金は同一金融機関ごとの一般預金の限度がある。現金の置き場所を確認。",
    h1: "普通預金を無利息型へ変えれば、預金保険の保護範囲は同じ？",
    intro: "預金保険制度では、決済用預金と一般預金等で保護される範囲が違います。無利息と引落し・要求払いなどの条件を満たす決済用預金は全額保護されます。教育費や住宅頭金を置く場合、銀行の具体的な預金商品がどちらに該当するかを確認します。",
    systemCheck: [{ topic: "預金保険制度の決済用預金と一般預金の保護", lastConfirmed: "2026-12-02", source: "金融庁：預金保険制度", sourceUrl: "https://www.fsa.go.jp/policy/payoff/" }],
    conclusion: ["商品の決済用預金該当性を銀行に確認します。", "同じ銀行の一般預金を合算します。", "支払月の現金を保険範囲と換金性の両方で確認します。"],
    sections: [
      { h2: "保護と利息の違い", body: "金融庁は、当座預金や利息の付かない普通預金等の決済用預金は全額、定期・利息付き普通預金などの一般預金等は一金融機関一預金者あたり元本1,000万円までと破綻日までの利息等を保護すると案内します。個別商品が決済用かは金融機関へ確認します。", sourceLinks: [{ label: "金融庁：預金保険制度", href: "https://www.fsa.go.jp/policy/payoff/" }] },
      { h2: "同じ現金でも制度上の架空差", body: "架空に同一銀行へ1,200万円を預け、全額が条件を満たす決済用預金なら預金保険の全額保護対象です。全額が一般預金等なら元本1,000万円までとその利息等が保護対象で、超える200万円の回収は破綻後の状況によります。通常時に200万円が直ちに減る意味ではありません。別の架空の資金計画として4月に教育費800万円、6月に住宅費400万円をこの同じ1,200万円から払うなら、4月支払後の残りは400万円です。用途別に教育用1,200万円と住宅用1,200万円を置き、預金保険の枠も各1,000万円あるとは扱いません。保護区分と用途配分は別の表で確認します。" },
      { h2: "投資との置き分け", body: "[同じ銀行の複数口座の名寄せ](/guide/same-bank-multiple-deposits-insurance-aggregation)と[証券口座の分別管理](/guide/broker-segregated-assets-vs-investment-loss-protection)を確認します。[二目標の配分](/tools/two-goals)へ同じ現在資産を二重に置かず、4月と6月の請求日を別の現金表で管理します。[教育計画](/tools/education)は預金保険区分や支払月を入力する画面ではありません。" },
    ],
    faqs: [{ q: "銀行が無利息なら全ての口座が決済用預金ですか？", a: "無利息に加え要求払い・決済サービス等の条件があります。銀行へ商品の区分を確認してください。" }],
    relatedGuides: ["same-bank-multiple-deposits-insurance-aggregation", "broker-segregated-assets-vs-investment-loss-protection", "bank-deposit-vs-personal-jgb-cash-access"],
  }),
  guide({
    slug: "japan-mrf-vs-bank-deposit-idle-cash",
    metaTitle: "証券口座のMRFと銀行預金｜待機資金の元本と換金",
    metaDescription: "MRFは証券総合口座の公社債投資信託で預金ではない。銀行預金の預金保険と分別管理を混同しない。",
    h1: "証券総合口座のMRF残高は、銀行の普通預金と同じ保証？",
    intro: "証券会社の買付待機資金がMRFに自動買付される口座では、画面の残高が銀行預金と同じように見えても投資信託を保有しています。預金保険の対象ではなく、運用資産や販売会社での入出金条件を確認します。保有していない口座にMRFがあると決めつけません。",
    systemCheck: [{ topic: "MRFの投資信託としての性質と証券総合口座", lastConfirmed: "2026-12-02", source: "日本証券業協会の金融・証券用語集：証券総合口座", sourceUrl: "https://www.j-flec.go.jp/links/jikan/word/070.html" }],
    conclusion: ["証券口座の待機残高の実際の商品を確認します。", "MRFと銀行預金の保護制度を分けます。", "学費月の売却・出金日を確認します。"],
    sections: [
      { h2: "現金待機の中身を確かめる", body: "日本証券業協会の金融・証券用語集は、証券総合口座にMRFという投資信託を中核とする形があると説明します。投資信託協会はMRFが短期の公社債等を持つ投信であり、組入債券の価格・信用により基準価額が変動し得ると説明します。本人の口座で実際に買付される商品を確認します。", sourceLinks: [{ label: "金融・証券用語集：証券総合口座", href: "https://www.j-flec.go.jp/links/jikan/word/070.html" }, { label: "投資信託協会：公社債投信とMRF", href: "https://www.toushin.or.jp/mailmag/backnumber/pages/detail/221" }] },
      { h2: "学費口座への移動の架空例", body: "架空に4月の学費100万円に対し、MRFの画面評価額100万円でも、銀行へ入る日が5月なら4月の支払には別現金100万円が必要です。4月の請求前に換金・銀行入金まで済み、実受取が99万9,000円の場合は差額1,000円だけ別現金が必要になります。この二案の不足100万円と1,000円を同時に足しません。5月に受け取る案で100万円を立て替えたなら、届いた額は立替返済へ先に配分し、同じMRF評価額を学費と次の住宅費に二回使いません。評価・出金額は実商品の見積りではありません。" },
      { h2: "破綻保護と市場損失を区別", body: "[証券会社の分別管理](/guide/broker-segregated-assets-vs-investment-loss-protection)と[決済用預金の保護](/guide/payment-deposit-vs-interest-bearing-savings-protection)を確認します。[教育計画](/tools/education)はMRFの換金日や銀行への着金日を入力する画面ではありません。証券口座の出金可能額・手続日と学費の銀行引落日を月別表で照合します。" },
    ],
    faqs: [{ q: "MRFは預金保険により元本が保証されますか？", a: "MRFは投資信託です。預金保険と投信の分別管理を区別し、目論見書を確認してください。" }],
    relatedGuides: ["broker-segregated-assets-vs-investment-loss-protection", "payment-deposit-vs-interest-bearing-savings-protection", "us-money-market-fund-vs-bank-sweep"],
  }),
  guide({
    slug: "new-window-jgb-vs-retail-jgb-early-sale",
    metaTitle: "新窓販国債と個人向け国債｜途中売却の価格が違う",
    metaDescription: "新窓販国債は国の中途換金制度ではなく市場売却。個人向け国債と同じ途中換金額を想定しない。",
    h1: "窓口で買った国債なら、新窓販国債も個人向け国債と同じ額で中途換金できる？",
    intro: "財務省の新窓販国債は個人向け国債と異なり、途中で現金にするときは市場で売却します。額面で買い取る個人向け国債の中途換金制度をそのまま当てはめません。学費や住宅費の日付が満期より早い場合は市場売却価格を確認します。",
    systemCheck: [{ topic: "新窓販国債と個人向け国債の中途換金の違い", lastConfirmed: "2026-12-02", source: "財務省：新窓販国債FAQ", sourceUrl: "https://www.mof.go.jp/jgbs/individual/kojinmuke/shinmadohan/qa/index.html" }],
    conclusion: ["手持ちの国債の正式な商品名を確認します。", "満期まで保有する案と市場売却する案を分けます。", "学費月の金融機関による売却見積りを確認します。"],
    sections: [
      { h2: "国が買い取る制度の有無", body: "財務省は新窓販国債について、個人向け国債のような国による中途換金制度はなく、金融機関を通じ市場で売ると説明します。金利や売買状況で売却損益が発生し、買い手がつかない場合もあります。銘柄と満期を本人の購入明細で確認します。", sourceLinks: [{ label: "財務省：新窓販国債FAQ", href: "https://www.mof.go.jp/jgbs/individual/kojinmuke/shinmadohan/qa/index.html" }] },
      { h2: "額面と途中売却の架空例", body: "架空に額面100万円の新窓販国債を保有し、4月の学費100万円に向けた市場の買取提示が96万円なら、4月の支払前に売却代金が入る案の不足は4万円です。売却が成立しても着金が5月なら4月の支払には別現金100万円を用意し、5月の96万円を立替返済へ回す案です。額面100万円や市場提示96万円を、4月の銀行預金へ同時に加えません。税・経過利子や費用を省いた架空例で、現行の国債相場や証券会社の実提示ではありません。" },
      { h2: "同じ国債名の違い", body: "[個人向け国債の三種類](/guide/personal-jgb-floating-vs-fixed-goal-date)と[1年以内の中途換金](/guide/personal-jgb-cash-before-one-year)を確認します。[教育計画](/tools/education)は売却約定日と着金日を入力できる画面ではありません。本人の売却見積り・受渡日と学校の納付日を月別表で照合し、年単位の目標額は[目標額の逆算](/tools/goal-cost)で別条件として試します。" },
    ],
    faqs: [{ q: "新窓販国債も国が必ず額面で買い取りますか？", a: "国の中途換金制度はありません。途中では市場売却価格と買い手を確認してください。" }],
    relatedGuides: ["personal-jgb-floating-vs-fixed-goal-date", "personal-jgb-cash-before-one-year", "corporate-bond-reference-quote-vs-executable-sale-price"],
  }),
  guide({
    slug: "same-bank-multiple-deposits-insurance-aggregation",
    metaTitle: "同じ銀行の普通・定期預金｜口座を分けても預金保険は合算",
    metaDescription: "利息付き普通預金と定期預金は一預金者・一金融機関で合算。複数口座ごとに元本1,000万円の保護と考えない。",
    h1: "同じ銀行で普通と定期を分ければ、預金保険の元本枠も二倍？",
    intro: "預金保険の一般預金等の保護限度は口座ごとではなく、一預金者・一金融機関ごとに対象預金を合算します。教育費と住宅頭金を別口座に分けても、同じ銀行なら制度上の集計を確認します。決済用預金は別の保護区分です。",
    systemCheck: [{ topic: "預金保険制度の同一名義・同一金融機関の合算", lastConfirmed: "2026-12-02", source: "金融庁：預金保険制度", sourceUrl: "https://www.fsa.go.jp/policy/payoff/" }],
    conclusion: ["同一銀行にある同一名義の対象預金を合算します。", "決済用預金と一般預金の区分を確認します。", "用途別口座と保護範囲を別の表にします。"],
    sections: [
      { h2: "口座数では増えない限度", body: "金融庁は利息付き普通預金と定期預金等の一般預金を、一金融機関一預金者で合算し元本1,000万円までと破綻日までの利息等を保護すると説明します。家族の名義や複数銀行の扱いを本人の単一銀行の複数口座と混同しません。", sourceLinks: [{ label: "金融庁：預金保険制度", href: "https://www.fsa.go.jp/policy/payoff/" }] },
      { h2: "教育と住宅の二口座の架空例", body: "架空に同じ銀行の同一名義で普通預金600万円と定期預金600万円があるなら、一般預金等の元本合計は1,200万円です。元本1,000万円を超える200万円については破綻時の回収が銀行の残余財産によります。二つの口座に各1,000万円の枠が付く計算にはしません。" },
      { h2: "資金の目標は別に保つ", body: "[決済用預金との違い](/guide/payment-deposit-vs-interest-bearing-savings-protection)と[住宅頭金の期限](/guide/housing-down-payment-deadline)を確認し、[二つの期限と予算](/tools/two-goals)では用途別残高を維持しつつ保護範囲だけ銀行別に点検します。" },
    ],
    faqs: [{ q: "普通預金と定期預金に各1,000万円の保護枠がありますか？", a: "同じ金融機関・同じ預金者の一般預金等は合算されます。商品区分を銀行に確認してください。" }],
    relatedGuides: ["payment-deposit-vs-interest-bearing-savings-protection", "housing-down-payment-deadline", "foreign-currency-bank-deposit-vs-yen-savings-protection"],
  }),
  guide({
    slug: "swap-etf-counterparty-vs-cash-equity-basket",
    metaTitle: "OTCスワップ型ETFと現物株ETF｜指数追随と取引相手の信用",
    metaDescription: "スワップ型ETFは指数との連動を目指す一方で相手方の信用・担保のリスクがある。現物保有型と投資対象を確認。",
    h1: "同じ株価指数のETFなら、スワップ型も現物保有型も中身のリスクは同じ？",
    intro: "OTCスワップ型ETFは相手方との契約で指数のリターンを交換する仕組みを使います。現物株を主に保有するETFと同じ指数に連動しても、取引相手の信用と担保を追加で確認します。費用・追随差・市場売却価格を別に比べます。",
    systemCheck: [{ topic: "OTCスワップ型ETFの相手方信用リスク", lastConfirmed: "2026-12-02", source: "日本取引所グループ：OTCスワップ型ETFの信用リスク", sourceUrl: "https://www.jpx.co.jp/equities/products/etfs/risk/02.html" }],
    conclusion: ["ETFのスワップ契約と相手方を確認します。", "担保やリスク低減策を目論見書で確認します。", "指数の値だけで売却額を確定しません。"],
    sections: [
      { h2: "指数追随と別の契約リスク", body: "日本取引所グループはスワップ型ETFが指数との追随差の低減を期待できる一方、契約相手方が破綻するとリターン交換が停止し基準価額が下がる可能性を説明します。担保の授受等の低減策があっても、信用リスクがゼロになる保証ではありません。", sourceLinks: [{ label: "JPX：OTCスワップ型ETFの信用リスク", href: "https://www.jpx.co.jp/equities/products/etfs/risk/02.html" }] },
      { h2: "指数が同じでも異なる架空額", body: "架空に各10万円を投じた現物型とスワップ型で指数変動がゼロでも、取引相手の信用悪化等で後者の市場売却価格が8万円なら、教育費へ使える現金は2万円違います。これは仕組みを理解する架空例で、実商品における担保の効果や価格を予測しません。" },
      { h2: "リンク債との違い", body: "[リンク債型ETFの信用リスク](/guide/linked-bond-etf-vs-physical-holdings-credit-risk)では債券発行者、こちらはスワップ契約の相手方が主な確認先です。[教育計画](/tools/education)には市場で換金できる額を使います。" },
    ],
    faqs: [{ q: "担保があればスワップ型ETFに損失は生じませんか？", a: "担保や代替契約はリスク低減策ですが、商品価値の保証ではありません。契約資料を確認してください。" }],
    relatedGuides: ["linked-bond-etf-vs-physical-holdings-credit-risk", "etn-issuer-credit-vs-etf-backing-assets", "etf-market-price-vs-nav"],
  }),
  guide({
    slug: "volatility-futures-etf-roll-vs-spot-index",
    metaTitle: "VIX先物型ETFのロールコスト｜恐怖指数の値だけで長期積立しない",
    metaDescription: "VIX先物ETFは期近から期先への乗換えで損益が生じる。現物のVIX水準と長期保有成果が同じとは限らない。",
    h1: "VIXの水準が同じなら、VIX先物型ETFの価格も数年後に同じ？",
    intro: "先物型ETFは期限のある先物を乗り換えながら運用します。VIXなどのスポット指数と先物指数は別で、限月を乗り換える際の価格差が保有成果に影響します。長期の積立を現物指数の水準だけから予測しません。",
    systemCheck: [{ topic: "先物型ETFの限月乗換えと指数との乖離", lastConfirmed: "2026-12-02", source: "日本取引所グループ：先物型ETFのリスク", sourceUrl: "https://www.jpx.co.jp/equities/products/etfs/risk/03.html" }],
    conclusion: ["ETFが追うのは現物指数か先物指数か確認します。", "限月間価格差とロール方法を確認します。", "長期資金には別の損失シナリオを試します。"],
    sections: [
      { h2: "限月の価格差を持ち越す", body: "日本取引所グループは先物型ETFで次の限月へ乗り換える際に損益が生じ得ると説明し、VIX先物の期先が高い状態の例では乗換えの繰返しで先物指数が減価し得ると示します。現物VIXが横ばいでもETFの基準価額が一定とは限りません。", sourceLinks: [{ label: "JPX：先物型ETFとロールオーバー", href: "https://www.jpx.co.jp/equities/products/etfs/risk/03.html" }] },
      { h2: "指数水準と元本の架空差", body: "架空にVIXのスポット値が開始時も一年後も20でも、先物指数を参照するETFを10万円で買って一年後の市場売却額が8万円になったとします。差2万円はスポットの20だけでは説明できません。実商品の実績や将来のロール損益を示す数字ではありません。" },
      { h2: "長期目標での扱い", body: "[金の現物型と先物型ETF](/guide/gold-physical-etf-vs-futures)は別の現物価格と限月の比較、[過去積立データ](/tools/own-data)へは実商品が存在した期間の市場系列だけを入れます。[教育計画](/tools/education)では必要日に市場売却する案を試します。" },
    ],
    faqs: [{ q: "VIXが横ばいなら先物型ETFは元本を保ちますか？", a: "限月乗換えと先物価格、費用や市場価格により変わります。対象指標と目論見書を確認してください。" }],
    relatedGuides: ["gold-physical-etf-vs-futures", "etf-market-price-vs-nav", "negative-return-budget-stress"],
  }),
];
