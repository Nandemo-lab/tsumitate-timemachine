import type { GuidePage } from "./guide-pages";

// Values and price paths in examples are hypothetical, not observed returns or product terms.
type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "実商品で確認", recommendFor: draft.conclusion });

export const PHASE45_PRODUCT_GUIDES: GuidePage[] = [
  guide({
    slug: "single-stock-leveraged-etf-vs-direct-stock",
    metaTitle: "単一株レバレッジETFと現物株｜日々の倍率と集中リスク",
    metaDescription: "単一株ETFの日々の倍率はその株を長期に保有した累積倍率ではない。集中と二日の価格経路を比較。",
    h1: "好きな一社の株なら、単一株ETFで二倍にして長く積み立てる？",
    intro: "米国の単一株レバレッジETFは、一社の株価の日々の変化に対し倍率または逆方向の運用を目指す商品です。現物株と同じ株主の持分でも、二日以上の累積騰落の単純な倍率でもありません。分散された指数ETFとも区別します。",
    systemCheck: [{ topic: "米国単一株レバレッジ・インバースETFの目的と集中リスク", lastConfirmed: "2026-12-02", source: "米国SEC Investor.gov：Single-stock ETFs", sourceUrl: "https://www.investor.gov/introduction-investing/investing-basics/glossary/single-stock-etfs" }],
    conclusion: ["参照する単一株と日次倍率を目論見書で確認します。", "二日以上の実際の価格経路を計算します。", "他の保有商品の同銘柄集中を確認します。"],
    sections: [
      { h2: "日次目標と保有期間は別", body: "SECは単一株ETFが単一銘柄の日々の値動きの倍数や逆方向を目指し、元の株より大きな変動と集中を持つと案内します。レバレッジ型の毎日のリセットがある商品を、同じ株を二倍の口数持つ長期投資とみなしません。", sourceLinks: [{ label: "米国SEC：Single-stock ETFs", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/single-stock-etfs" }] },
      { h2: "上下二日の架空計算", body: "架空に株価100が一日目10％上昇、二日目に約9.09％下落すると元の株は約100へ戻ります。日次二倍を費用・追跡差なしで仮定するETFは100→120→約98.18となり、100には戻りません。この仮定は商品実績でなく日次倍率の算数です。実商品は費用や値動きも異なります。" },
      { h2: "積立先の重複を見る", body: "[指数レバレッジETFの二日経路](/guide/leveraged-etf-daily-two-day-path)と[保有銘柄の重複計算](/guide/fund-shareholder-report-asset-weight-denominator)を参照します。[自分のデータ比較](/tools/own-data)には日次価格を月次に集約した実系列を使い、倍率を任意の月次利回りに乗じません。" },
    ],
    faqs: [{ q: "一社の株が二日で元に戻れば二倍ETFも元に戻りますか？", a: "日次の倍率を複利で重ねるため同じとは限りません。商品の実際の価格・費用も確認してください。" }],
    relatedGuides: ["leveraged-etf-daily-two-day-path", "fund-shareholder-report-asset-weight-denominator", "etf-market-price-vs-nav"],
  }),
  guide({
    slug: "principal-protected-structured-note-before-maturity",
    metaTitle: "元本確保型仕組債｜満期前売却と発行体信用",
    metaDescription: "米国の元本保護をうたう仕組債は満期保有と発行体の履行が前提。途中売却や連動資産の計算式を学費期限と照合。",
    h1: "元本保護をうたう仕組債なら、学費月に購入額のまま売れる？",
    intro: "元本保護をうたう米国の仕組債には、保有満期と発行体の履行を前提とした条件があります。満期前の市場売却価格まで購入額に保たれるとは限らず、連動資産の上昇も全額受け取れるわけではありません。日本の仕組債は個別の契約と重要情報を確認します。",
    systemCheck: [{ topic: "米国元本保護型仕組債の満期条件と発行体信用", lastConfirmed: "2026-12-02", source: "米国SEC・FINRA：Structured Notes with Principal Protection", sourceUrl: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/structured" }],
    conclusion: ["保護の対象・満期日・発行体を確認します。", "満期前の売却可能性と価格を確認します。", "学費期限と満期が違えば別の現金を用意します。"],
    sections: [
      { h2: "満期条件と信用は外せない", body: "SEC・FINRAは元本保護型仕組債について、保護が一般に満期保有と発行体の支払能力に依存し、市場連動部分には参加率など個別の計算条件があると案内します。『保護』を銀行預金の保証やいつでも売却できる額と読み替えません。", sourceLinks: [{ label: "米国SEC・FINRA：元本保護型仕組債", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/structured" }] },
      { h2: "満期前の架空の不足", body: "架空に購入額100万円の債券を学費支払の一年前に売る見積りが92万円なら、購入額をそのまま使う計画より8万円不足します。発行体が満期に支払えるか、参照指数に連動する部分がいくらかはこの例から判定できません。92万円は実商品の流通価格ではありません。" },
      { h2: "個別債と投信の比較", body: "[繰上償還条項付き社債](/guide/corporate-bond-call-date-reinvestment-gap)と[債券ファンドの満期の違い](/guide/bond-fund-vs-individual-bond-maturity)を参照します。[教育計画](/tools/education)には学費の支払月に実際に使える現金だけを置きます。" },
    ],
    faqs: [{ q: "元本保護型ならいつ売っても元本以上を受け取れますか？", a: "満期前売却の価格は保護条件と別です。発行体の信用と商品条項を確認してください。" }],
    relatedGuides: ["corporate-bond-call-date-reinvestment-gap", "bond-fund-vs-individual-bond-maturity", "two-deadlines-cash-boundary"],
  }),
  guide({
    slug: "fund-turnover-rate-vs-expense-ratio-cost",
    metaTitle: "投信の売買回転率と年率費用｜目論見書だけで見えない費用",
    metaDescription: "運用報告書の売買回転率と年率経費率は別の指標。高い回転率による取引費用の可能性を同期間の実績で確認。",
    h1: "年率費用が同じ二つの投信なら、売買費用も同じ？",
    intro: "ファンドの年率経費率には日々の運営費が反映されますが、組入れ銘柄の売買に伴う取引費用の全てと同義ではありません。運用報告書の売買回転率を確認し、費用率が同じでも売買行動と運用結果が違い得ると考えます。",
    systemCheck: [{ topic: "米国投信運用報告書のportfolio turnover rateと取引費用", lastConfirmed: "2026-12-02", source: "米国SEC Investor.gov：How to Read a Shareholder Report", sourceUrl: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated-investor-bulletin-how-read-mutual-fund-or-etf-shareholder-report" }],
    conclusion: ["両商品の同期間の費用率と回転率を確認します。", "売買費用の具体額を回転率だけから推定しません。", "過去実績は同じ期間の費用控除後で比べます。"],
    sections: [
      { h2: "回転率は売買の多さの手がかり", body: "SECは運用報告書の売買回転率が高い場合、取引費用が高くなる可能性があると説明します。回転率自体は保有者が払う手数料率でも将来の確定費用でもありません。投資先・取引市場・運用期間も揃えて比較します。", sourceLinks: [{ label: "米国SEC：運用報告書の読み方", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated-investor-bulletin-how-read-mutual-fund-or-etf-shareholder-report" }, { label: "米国SEC：ゼロ経費率とその他の費用", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/no-expense-or-zero-expense-funds" }] },
      { h2: "回転率を費用率へ足さない", body: "架空にAとBの経費率が各0.3％、回転率がAは20％、Bは80％でも、Bの総費用が0.3＋80＝80.3％とはなりません。売買代金に対する実費と価格影響が別に必要です。同じ100万円を一年保有した経費率の単純目安3,000円だけで両者の純収益も同額と決めません。" },
      { h2: "実績値との照合", body: "[年率費用以外のコスト](/guide/expense-ratio-not-all-costs)と[費用差の同額積立](/guide/fee-gap-with-same-contributions)を参照します。[自分のデータ比較](/tools/own-data)で実商品の同一月次系列を使う場合は取引費用を反映した基準価額に同じ費用を再加算しません。" },
    ],
    faqs: [{ q: "売買回転率80％なら毎年80％の費用ですか？", a: "回転率は売買の規模を示す指標で費用率ではありません。報告書と同期間の実績を確認してください。" }],
    relatedGuides: ["expense-ratio-not-all-costs", "fee-gap-with-same-contributions", "fund-total-expense-ratio-reporting-period"],
  }),
  guide({
    slug: "mortgage-backed-bond-fund-prepayment-vs-coupon-plan",
    metaTitle: "住宅ローン担保証券ファンド｜繰上返済と利息予定",
    metaDescription: "MBSを持つ債券ファンドの繰上返済リスクを確認。表示利回りを教育・老後の確定利息として延長しない。",
    h1: "住宅ローン担保証券の利息は、返済期限まで同じ額が続く？",
    intro: "住宅ローンを裏付けとする証券は、借り手の繰上返済によって想定より早く資金が戻る場合があります。MBSを組み入れる債券ファンドでも将来の組入れ・分配は変わります。住宅ローンの契約者本人が行う繰上返済と、ファンド保有者の受取を混同せずに比較します。",
    systemCheck: [{ topic: "米国MBS・債券ファンドの繰上返済リスク", lastConfirmed: "2026-12-02", source: "米国SEC Investor.gov：Mortgage-Backed Securities", sourceUrl: "https://www.investor.gov/introduction-investing/investing-basics/glossary/mortgage-backed-securities-and-collateralized" }],
    conclusion: ["組入れMBSの種類と繰上返済リスクを確認します。", "分配見込と必要日の売却価格を分けます。", "再投資後の利回りを初期表示のまま延ばしません。"],
    sections: [
      { h2: "元金が早く返ると利息の道筋も変わる", body: "SECはMBSについて住宅ローンの繰上返済による元金回収時期の不確実性と、その後の再投資に関わるリスクを説明します。債券ファンドはさらに組入れを入れ替えるため、いまのクーポンを将来の確定分配としません。", sourceLinks: [{ label: "米国SEC：Mortgage-Backed Securities", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/mortgage-backed-securities-and-collateralized" }, { label: "米国SEC：Bond Funds and Income Funds", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/bond-funds-and-income-funds" }] },
      { h2: "同じ元本でも後半の利息が変わる架空例", body: "架空にファンド内の一部の債権から今後二年に計4万円の利息を見込んだものが、一年目に繰上返済され、その時点で同額を別の資産へ移すとします。二年目の利息は元の4万円の予定からそのまま導けません。繰上返済額・新たな組入れ条件・ファンド費用を確認します。4万円は商品実績ではありません。" },
      { h2: "学費の期日と再投資", body: "[個別債券と債券ファンドの満期](/guide/bond-fund-vs-individual-bond-maturity)と[社債の繰上償還](/guide/corporate-bond-call-date-reinvestment-gap)を参照し、[教育計画](/tools/education)には分配予定ではなく必要日の売却手取を試算します。" },
    ],
    faqs: [{ q: "ファンドの現在利回りを二年後の受取額にそのまま使えますか？", a: "繰上返済・再投資・組入れ変更で変わります。運用報告書と目論見書を確認してください。" }],
    relatedGuides: ["bond-fund-vs-individual-bond-maturity", "corporate-bond-call-date-reinvestment-gap", "bond-fund-standardized-yield-vs-distribution-rate"],
  }),
  guide({
    slug: "unit-investment-trust-termination-vs-open-end-fund",
    metaTitle: "米国UITと通常の投信｜信託終了日と再投資の空白",
    metaDescription: "米国ユニット投資信託には固定的な組入れと終了日がある。通常投信と違い終了時の受取と次の運用先を確認。",
    h1: "組入れが固定の米国UITなら、同じ運用先へずっと積み立てられる？",
    intro: "米国のUnit Investment Trust（UIT）は一定の投資資産を保有し、予定された終了日を持つことがあります。日々組入れを変え得る通常のオープンエンド投信と構造が異なります。日本の単位型投信にも商品ごとの条件があるため、米国制度を一律に移さず募集資料を確認します。",
    systemCheck: [{ topic: "米国UITの固定的な保有資産と終了日・換金", lastConfirmed: "2026-12-02", source: "米国SEC Investor.gov：Unit Investment Trusts", sourceUrl: "https://www.investor.gov/introduction-investing/investing-basics/glossary/unit-investment-trusts-uits" }],
    conclusion: ["終了日・途中換金条件を確認します。", "終了時の受取額と学費期限を別に確認します。", "次の商品へ移すまでの現金期間を計画します。"],
    sections: [
      { h2: "終了時に同じ商品が続くとは限らない", body: "SECはUITが一般に固定的なポートフォリオを持ち、終了日を設ける形を説明します。終了日があるというだけで元本・利回りを保証するものではありません。終了後に同じ商品へ自動的に同条件で再投資できると仮定せず、本人の契約資料を確認します。", sourceLinks: [{ label: "米国SEC：Unit Investment Trusts", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/unit-investment-trusts-uits" }] },
      { h2: "次の購入までの架空期間", body: "架空にUIT終了金80万円が6月に入り、別商品の購入が8月なら、6～7月は投資に回していない期間です。八月の学費70万円に使う案と、再投資する案は同じ80万円を二度使えません。終了金80万円は実商品の受取額や元本保証ではありません。" },
      { h2: "清算と積立先変更", body: "[ファンド清算と再投資](/guide/fund-liquidation-notice-vs-goal-cash-reinvestment)と[積立先変更](/guide/fund-change-existing-holdings)を参照し、[積立変更](/tools/contribution-changes)では商品の終了月と新規購入月を別の時点に置きます。" },
    ],
    faqs: [{ q: "UITは満了日に購入額が必ず戻りますか？", a: "商品ごとに保有資産の価格と費用があり、終了日だけで元本は保証されません。" }],
    relatedGuides: ["fund-liquidation-notice-vs-goal-cash-reinvestment", "fund-change-existing-holdings", "bond-fund-vs-individual-bond-maturity"],
  }),
  guide({
    slug: "zero-expense-fund-vs-all-in-cost",
    metaTitle: "経費率0％の投信｜投資家の総費用もゼロ？",
    metaDescription: "ゼロ経費率は売買時の手数料・投資助言料・組入れ取引費用を全てゼロとする意味ではない。家計支払額と実績を比較。",
    h1: "『経費率0％』の投信なら、積立から売却まで全く費用がない？",
    intro: "ゼロ経費率を強調するファンドでも、投資家の証券会社や助言者へ払う費用、ファンドの組入れ売買に伴う費用などを別に確認します。商品名だけで総費用がゼロと決めず、本人が実際に使う口座・商品・保有期間を揃えて比較します。",
    systemCheck: [{ topic: "米国ゼロ経費率ファンドで別途発生し得る直接・間接費用", lastConfirmed: "2026-12-02", source: "米国SEC Investor.gov：No-Expense or Zero-Expense Funds", sourceUrl: "https://www.investor.gov/introduction-investing/investing-basics/glossary/no-expense-or-zero-expense-funds" }],
    conclusion: ["経費率と口座・売買費用を別に確認します。", "ファンド内の取引費用は実績と運用報告書で確認します。", "同じ拠出額・保有期間の手取で比較します。"],
    sections: [
      { h2: "ゼロという表示の範囲", body: "SECはゼロ経費率をうたうファンドでも、投資家が直接払う売買手数料・助言料、組入れ取引や貸株活動に関わる間接費用があり得ると案内します。どの費用が実際に発生するかは本人の契約と目論見書を確認します。経費率0％を全ての現金支出0円と読み替えません。", sourceLinks: [{ label: "米国SEC：Zero-Expense Funds", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/no-expense-or-zero-expense-funds" }] },
      { h2: "家計の支払額を固定した架空比較", body: "架空に投資資金10万円で口座売買費用500円を払うA商品は開始元本9万9,500円、費用を別に払わないB商品は10万円が初期元本です。Aの経費率が0％でも、Bとの比較で500円を消しません。Bの継続費用があれば同じ保有期間を通じて別に計算します。数字は実商品や販売会社の料金ではありません。" },
      { h2: "経費率と売買回転の別表", body: "[回転率と経費率](/guide/fund-turnover-rate-vs-expense-ratio-cost)および[年率費用以外のコスト](/guide/expense-ratio-not-all-costs)を参照します。[自分のデータ比較](/tools/own-data)には基準価額に含まれた費用を再び毎年控除せず、本人が別途払った口座費用を区別します。" },
    ],
    faqs: [{ q: "経費率0％なら口座や売買にも費用はありませんか？", a: "商品内の経費率と、投資家が直接・間接に負担する他の費用は別です。本人の契約と運用報告書を確認してください。" }],
    relatedGuides: ["fund-turnover-rate-vs-expense-ratio-cost", "expense-ratio-not-all-costs", "fee-gap-with-same-contributions"],
  }),
];
