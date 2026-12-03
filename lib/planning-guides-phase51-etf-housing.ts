import type { GuidePage } from "./guide-pages";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "本人の条件で確認", recommendFor: draft.conclusion });

// Cash amounts and dates in examples are hypothetical; no product quote or entitlement is implied.
export const PHASE51_ETF_HOUSING_GUIDES: GuidePage[] = [
  guide({
    slug: "etf-creation-halt-nav-premium-goal-sale",
    metaTitle: "ETFの設定・交換停止とNAV乖離｜売却月の現金",
    metaDescription: "ETFの設定・交換が停止すると裁定が弱まり基準価額と市場価格が乖離し得る。教育費に使う月の売却手取を別に確認。",
    h1: "ETFの基準価額が分かれば、設定・交換が停止してもその額で売れる？",
    intro: "ETFの設定・交換は市場価格と基準価額の差を縮める仕組みの一つです。運用対象の休場などで停止される場合、価格差が広がる可能性があります。個人が目標月に得る現金は基準価額ではなく市場で成立した売却代金です。",
    systemCheck: [{ topic: "ETF設定・交換停止時の基準価額と市場価格の乖離", lastConfirmed: "2026-12-02", source: "日本取引所グループ：ETFの投資リスク", sourceUrl: "https://www.jpx.co.jp/equities/products/etfs/risk/" }],
    conclusion: ["管理会社の設定・交換状況を確認します。", "NAVと板の買い価格を別に記録します。", "学費の不足と代替現金を試します。"],
    sections: [
      { h2: "裁定の仕組みが働きにくい場合", body: "日本取引所グループはETFの設定・交換が何らかの理由で停止すると、基準価額と市場価格の乖離が大きくなり継続する場合があると説明します。海外投資先の休場などが例です。停止の有無は個別の管理会社の告知で確かめます。", sourceLinks: [{ label: "JPX：ETF設定・交換停止のリスク", href: "https://www.jpx.co.jp/equities/products/etfs/risk/" }] },
      { h2: "売却希望日と架空の価格差", body: "架空に100口の基準価額が1口1,000円でも、必要日に市場の買い気配が950円なら、全口をその値段で売れるとして現金は9万5,000円です。基準価額の10万円との差5,000円を学費の不足として扱います。実商品の価格や約定保証ではありません。" },
      { h2: "通常の価格差との境界", body: "[ETFの市場価格とNAV](/guide/etf-market-price-vs-nav)は通常時にも起きる差、[海外市場休場とETF価格](/guide/overseas-market-holiday-etf-premium-cash-date)は休場日を扱います。[教育計画](/tools/education)では換金できる額を別案にします。" },
    ],
    faqs: [{ q: "設定・交換が停止したら取引所での全売買も必ず止まりますか？", a: "同じ意味ではありません。個別の停止内容と取引所の売買状況を確認してください。" }],
    relatedGuides: ["etf-market-price-vs-nav", "overseas-market-holiday-etf-premium-cash-date", "etf-market-maker-quote-depth-vs-large-sale"],
  }),
  guide({
    slug: "etn-early-redemption-vs-long-term-contribution",
    metaTitle: "ETNの早期償還と長期積立｜指数の下落後も同じ商品を買える？",
    metaDescription: "ETNには満期と条件付き早期償還がある。長期積立を途中で終了させる条件と受取額、再投資の空白を確認。",
    h1: "ETNは同じ指数への積立を目標年まで必ず続けられる？",
    intro: "ETNは特定指標への連動を目的とする上場債券で、償還期限があります。指標の急落などの発行条件によって早期償還となる商品もあります。積立計画に入れるなら、同じ銘柄を期限まで買い続けられるという前提と、途中で償還された場合の再投資先を分けます。",
    systemCheck: [{ topic: "ETNの満期・条件付き早期償還リスク", lastConfirmed: "2026-12-02", source: "日本取引所グループ：ETNの投資リスク", sourceUrl: "https://www.jpx.co.jp/equities/products/etns/risk/" }],
    conclusion: ["償還期限・早期償還の条項を確認します。", "早期償還時の現金と積立停止月を別案にします。", "別商品を購入するまでの期間を埋めません。"],
    sections: [
      { h2: "いつまで保有できるかは契約次第", body: "日本取引所グループはETNが償還期日を迎えるほか、指標の急落等の一定条件で早期償還される場合があると案内します。発行体信用の変化と指標の値動きも別のリスクです。全ETNが同じ条件で償還されるわけではなく個別の開示資料を確認します。", sourceLinks: [{ label: "JPX：ETNの早期償還", href: "https://www.jpx.co.jp/equities/products/etns/risk/" }] },
      { h2: "積立が途切れる架空例", body: "架空に毎月1万円を60か月積み立てる計画で、24か月目に銘柄が早期償還されれば、その時点までの拠出元本は24万円です。残り36万円を同じETNへ自動購入した結果にせず、償還時の実現額、購入できない月、新商品の条件を別にします。24万円は元本であり償還額ではありません。" },
      { h2: "出口と再投資", body: "[ETNとETFの信用構造](/guide/etn-issuer-credit-vs-etf-backing-assets)と[ファンドの清算通知](/guide/fund-liquidation-notice-vs-goal-cash-reinvestment)を確認し、[積立変更](/tools/contribution-changes)で中断月と再開月を試します。" },
    ],
    faqs: [{ q: "早期償還なら投資元本が必ず戻りますか？", a: "償還価額は発行条件や指標等によって変わります。目論見書・償還資料で確認してください。" }],
    relatedGuides: ["etn-issuer-credit-vs-etf-backing-assets", "fund-liquidation-notice-vs-goal-cash-reinvestment", "etf-creation-halt-nav-premium-goal-sale"],
  }),
  guide({
    slug: "etf-jdr-yen-trading-vs-overseas-underlying",
    metaTitle: "ETF-JDRの円建て売買と海外資産｜日本上場でも為替を見る",
    metaDescription: "海外ETFを裏付けとしたETF-JDRは東証で売買できても、海外の原資産と円換算の影響を確認する必要がある。",
    h1: "海外ETFのJDRを東証で円で買えば、為替リスクはなくなる？",
    intro: "ETF-JDRは海外のETF等を信託財産とする国内上場の受益証券です。東証での円建ての取引価格は、海外の投資対象や為替の影響から切り離されるわけではありません。日本の取引時間と本国市場の開場時間も比べて買付・売却価格を確認します。",
    systemCheck: [{ topic: "JDRの裏付けとなる外国証券と国内上場", lastConfirmed: "2026-12-02", source: "日本取引所グループ：JDRスキーム", sourceUrl: "https://www.jpx.co.jp/equities/listing-on-tse/cross-border/01.html" }],
    conclusion: ["JDRの裏付けETFとその投資先を確認します。", "円取引と実質的な為替影響を区別します。", "売却月の板の価格を円で確認します。"],
    sections: [
      { h2: "国内の券面と海外の中身", body: "日本取引所グループはJDRを外国有価証券を裏付けとする国内の受益証券と説明し、外国ETFの上場にも利用されると示します。JDRの受託者が海外の投資成果を保証するわけではありません。銘柄ごとの裏付けETF、ヘッジ有無と費用を目論見書で読みます。", sourceLinks: [{ label: "JPX：JDRスキーム", href: "https://www.jpx.co.jp/equities/listing-on-tse/cross-border/01.html" }, { label: "JPX：外国ETFの売買制度", href: "https://www.jpx.co.jp/equities/products/etfs/trading/" }] },
      { h2: "円換算の架空例", body: "架空に裏付けETFの外貨価格が100から100のままで、換算レートだけ1外貨150円から140円へ変わる単純条件なら、外貨1単位の円換算価値は1万5,000円から1万4,000円になります。実際のJDR価格は比率、費用、需給も関わり、この額で取引できるわけではありません。" },
      { h2: "買い方と保有資産を分ける", body: "[指数通貨と投信通貨](/guide/index-currency-vs-fund-currency)と[外国株の休場とETF価格](/guide/overseas-market-holiday-etf-premium-cash-date)を確認し、[教育計画](/tools/education)には円の売却見積りだけを置きます。" },
    ],
    faqs: [{ q: "国内上場のJDRなら海外資産の価格は関係ありませんか？", a: "裏付け証券とその投資対象を通じて海外の価格や為替の影響を受け得ます。銘柄資料を確認してください。" }],
    relatedGuides: ["index-currency-vs-fund-currency", "overseas-market-holiday-etf-premium-cash-date", "foreign-currency-bond-coupon-vs-yen-tuition"],
  }),
  guide({
    slug: "condo-special-repair-levy-vs-monthly-reserve",
    metaTitle: "マンション大規模修繕の一時金｜毎月の修繕積立金だけで足りる？",
    metaDescription: "長期修繕計画の不足で一時金の負担が必要になる場合がある。月払いの積立金と支払年の現金を分けて家計計画。",
    h1: "毎月の修繕積立金を払っていれば、大規模修繕の年に追加の現金は不要？",
    intro: "マンションの長期修繕計画で、工事費の累計が積立額を上回れば一時金や借入れなどの対応が必要になる場合があります。個々の負担は管理組合の決議と計画次第です。毎月の修繕積立金の増額と、一回の一時金を別の支出として備えます。",
    systemCheck: [{ topic: "マンション長期修繕計画の積立不足と一時金", lastConfirmed: "2026-12-02", source: "国土交通省：マンション管理Q&A", sourceUrl: "https://www.kkr.mlit.go.jp/kensei/sangyo/mansion_qa/q3-8.html" }],
    conclusion: ["管理組合の長期修繕計画と議事録を確認します。", "積立金の増額と一時金を別の支出月にします。", "教育・老後の積立を減らす案も試します。"],
    sections: [
      { h2: "不足が一時金になる場合", body: "国土交通省のマンション管理Q&Aは、毎月の修繕積立金が低い場合、大規模修繕時に一時金等の負担が生じ得ると説明します。長期修繕計画、工事予定年、残高と住戸の負担割合を確認し、未決議の額を確定支出として断定しません。", sourceLinks: [{ label: "国土交通省：マンション管理Q&A", href: "https://www.kkr.mlit.go.jp/kensei/sangyo/mansion_qa/q3-8.html" }, { label: "国土交通省：長期修繕計画", href: "https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk5_000052.html" }] },
      { h2: "工事年だけ不足する架空例", body: "架空に月2万円の修繕積立金に加えて、5年後の4月に30万円の一時金案が示され、同じ4月に学費50万円を払うとします。両方に使える手元現金が60万円なら、4月の請求合計80万円に20万円不足します。住宅用現金60万円と教育用現金60万円として同じ預金を二重に置きません。管理組合が一時金を決議しなければこの30万円の支出は仮定であり、将来の工事費や本人負担額は議事録・納付通知で確認します。" },
      { h2: "毎月額と一時支出", body: "[積立金の段階的増額](/guide/condo-repair-reserve-step-up-vs-investment-budget)は月額の変更、[住宅修繕と老後取り崩し](/guide/withdrawal-and-housing-repair-same-month)は同月負担です。[二つの期限](/tools/two-goals)の二目標は年単位の異なる期限へ資産を一度配分する計算で、同じ年の4月に二件の請求を入力する画面ではありません。今後の積立予算を比べる前に、支払前の現金60万円と請求80万円を月別表で照合します。" },
    ],
    faqs: [{ q: "一時金は必ず徴収されますか？", a: "管理組合の計画と決議によります。予定工事費と積立残高を確認してください。" }],
    relatedGuides: ["condo-repair-reserve-step-up-vs-investment-budget", "withdrawal-and-housing-repair-same-month", "condo-management-fee-vs-repair-reserve-budget"],
  }),
  guide({
    slug: "mortgage-tax-credit-refund-vs-monthly-payment",
    metaTitle: "住宅ローン控除の還付と毎月返済｜入金時期を分ける",
    metaDescription: "住宅ローン控除は適用要件と初年度の確定申告が必要。毎月の返済時に同額が自動で戻る現金として数えない。",
    h1: "住宅ローン控除の見込額を、購入初月から毎月の返済額から引ける？",
    intro: "住宅ローン控除は適用要件を満たす人が年分の税額と手続きに応じて受ける制度です。毎月のローン引落し額そのものが自動で減るわけではありません。初年度の申告や後年の年末調整と家計の入金時期を分けます。金額は本人の税・住宅・借入条件で確認します。",
    systemCheck: [{ topic: "住宅借入金等特別控除の初年度申告・二年目以後の年末調整", lastConfirmed: "2026-12-02", source: "国税庁：住宅ローン控除の手続き", sourceUrl: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1230.htm" }],
    conclusion: ["本人の住宅・借入・所得の適用要件を確認します。", "初年度申告と還付時期を返済月から分けます。", "入金が遅い案でも月額返済を確保します。"],
    sections: [
      { h2: "控除と引落しは別の時系列", body: "国税庁は適用を受ける最初の年分に確定申告が必要で、給与所得者は二年目以後の年分について年末調整で受けられると説明します。還付額や時期は申告内容によるため、住宅購入時点で毎月のローン返済口座に確定入金したものとして扱いません。", sourceLinks: [{ label: "国税庁：住宅借入金等特別控除の手続き", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1230.htm" }] },
      { h2: "先に返済する架空例", body: "架空に毎月の住宅返済が10万円、1月初めにこの三か月の返済へ使える現金が25万円で、ほかの入金が無いとします。1月末は15万円、2月末は5万円、3月の10万円には5万円不足します。年額12万円の税額軽減を仮に見込んでいても、入金や手取増が4月以降なら3月の不足を埋める現金ではありません。4月に実際に12万円が入れば先に立替5万円を返す案の残りは7万円で、同じ12万円を教育費と老後資産へ満額ずつ配分しません。12万円と入金月は架空であり、本人の控除額、所得税等の上限・適用要件は反映していません。" },
      { h2: "教育費と重なる年", body: "[返済開始後の投資予算](/guide/housing-repayment-start-vs-retirement-budget)と[二つの期限の現金](/guide/two-deadlines-cash-boundary)を確認します。[積立変更](/tools/contribution-changes)は確定申告や還付月を入力する画面ではありません。契約上の返済10万円を月別現金表に先に置き、実際の税額軽減は通知と銀行明細で確認してから別月に一度だけ配分します。" },
    ],
    faqs: [{ q: "住宅ローン控除で毎月の返済額が自動的に減りますか？", a: "控除の手続きと金融機関へのローン返済は別です。本人の適用条件と申告・年末調整を確認してください。" }],
    relatedGuides: ["housing-repayment-start-vs-retirement-budget", "two-deadlines-cash-boundary", "flat35-disbursement-rate-vs-application-budget"],
  }),
  guide({
    slug: "housing-fire-insurance-renewal-vs-monthly-investing",
    metaTitle: "住宅ローン中の火災保険更新｜年払い・一時払いと積立予算",
    metaDescription: "住宅金融支援機構の融資では返済中の火災保険継続が必要。満期年の保険料を月々のローン額と別に積み立てる。",
    h1: "住宅ローン返済額だけを固定費にすれば、火災保険の更新費用は考えなくてよい？",
    intro: "住宅金融支援機構の融資では返済終了まで建物の火災保険の継続が必要です。保険料の払込方法や更新月は契約ごとに違い、ローンの月額返済へ常に含まれているとは限りません。住宅費と教育・老後積立が重なる年に更新費を別の支出として置きます。",
    systemCheck: [{ topic: "住宅金融支援機構の融資中の火災保険継続条件", lastConfirmed: "2026-12-02", source: "住宅金融支援機構：火災保険・地震保険の案内", sourceUrl: "https://www.jhf.go.jp/hensai/hoken/index.html" }],
    conclusion: ["住宅ローンと保険の契約を個別に確認します。", "保険満期月と次回保険料を別の支出にします。", "その月の投資予算を減らす案を試します。"],
    sections: [
      { h2: "融資契約と保険契約を照合", body: "住宅金融支援機構は同機構の融資について返済終了まで建物の火災保険を継続するよう案内しています。保険期間や保険料払込方法は一律ではありません。他社ローンに条件を一般化せず、本人の融資条件・保険証券で更新日と保険料を確認します。", sourceLinks: [{ label: "住宅金融支援機構：火災保険", href: "https://www.jhf.go.jp/hensai/hoken/index.html" }, { label: "住宅金融支援機構：保険満期時の手続き", href: "https://www.jhf.go.jp/hensai/hoken/3.html" }] },
      { h2: "月額と更新月の架空例", body: "架空にローン返済月9万円、投資積立月3万円の合計12万円だけを毎月この二用途へ使える家計で、保険更新月に12万円を一括払いするとします。更新用現金が0ならその月の投資3万円を止めても、ローン9万円＋保険12万円の請求21万円に予算12万円では9万円足りません。別案として前年12か月の投資額を各月3万円から2万円に減らし、差の1万円を毎月現金で取り分ければ、更新前に12万円の現金がたまります。月々の支出・取り分けは9＋2＋1＝12万円、更新月に保険12万円を現金から払った後はその予備現金0円です。投資額を減らした元本12万円と予備現金12万円を別の資産として両方加算しません。保険料は実際の見積りではありません。" },
      { h2: "住宅費の予備月", body: "[住宅の年払い費用](/guide/annual-housing-cost-vs-monthly-plan)と[住宅返済開始月](/guide/housing-repayment-start-vs-retirement-budget)を確認します。[積立変更](/tools/contribution-changes)は更新月だけの停止と十二か月の予備現金取り分けを入力する画面ではありません。契約の更新月と、毎月現金に移した額を家計表で確認し、運用資産から払う案だけ[三計画比較](/tools/compare-plans)の一時支出を別条件に置きます。" },
    ],
    faqs: [{ q: "火災保険料は住宅ローン返済額に必ず含まれますか？", a: "払込方法は契約ごとに違います。融資契約と保険証券の引落し予定を確認してください。" }],
    relatedGuides: ["annual-housing-cost-vs-monthly-plan", "housing-repayment-start-vs-retirement-budget", "condo-special-repair-levy-vs-monthly-reserve"],
  }),
];
