import type { GuidePage } from "./guide-pages";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "条件を分けて確認", recommendFor: draft.conclusion });

// All example figures are hypothetical. They are neither current rates nor expected returns.
export const PHASE50_COST_TIMING_GUIDES: GuidePage[] = [
  guide({
    slug: "active-etf-vs-index-etf-benchmark-decision",
    metaTitle: "アクティブETFと指数連動ETF｜成績の比較軸を決める",
    metaDescription: "アクティブETFには連動対象指数がない。市場平均への連動と運用者の判断を分け、同期間・同通貨の結果で比較。",
    h1: "アクティブETFは指数ETFより必ず高い利益を狙える？",
    intro: "東証のアクティブ運用型ETFは特定指標への連動を目的としません。運用者の判断で資産配分が変わり、選んだ比較指数を上回る保証はありません。比較するなら投資対象、費用、同じ期間の円建て実績と、必要月の売却額を分けて考えます。",
    systemCheck: [{ topic: "アクティブ運用型ETFと指標連動型ETFの違い", lastConfirmed: "2026-12-02", source: "日本取引所グループ：アクティブ運用型ETFの説明", sourceUrl: "https://www.jpx.co.jp/equities/products/etfs/actively-managed-etfs/" }],
    conclusion: ["連動対象指数の有無と組入れ方針を確認します。", "同じ期間・通貨の総収益と費用を揃えます。", "学費月の市場売却額は別に見積もります。"],
    sections: [
      { h2: "狙う成果の違い", body: "日本取引所グループはアクティブ運用型ETFには連動対象指標がなく、運用の結果が比較のベンチマークを下回る可能性があると説明します。比較指数を後から良く見えるものへ替えず、購入前に対象と期間を決めます。", sourceLinks: [{ label: "JPX：アクティブ運用型ETF", href: "https://www.jpx.co.jp/equities/products/etfs/actively-managed-etfs/" }] },
      { h2: "目標月の架空比較", body: "架空に同じ10万円を投じ、ある年の費用控除後・分配を含む期末価値がアクティブ型10万8,000円、指数型11万円なら差は2,000円です。逆の年もあり得ます。商品実績ではなく、購入・売却スプレッドや税を省いた数値です。" },
      { h2: "指数を比べるときの注意", body: "[指数と投信の追随差](/guide/benchmark-and-fund-tracking)は指数型の検討に使い、[ETFの市場価格とNAV](/guide/etf-market-price-vs-nav)で現金化額を確認します。[過去積立比較](/tools/own-data)へは実商品・同期間の系列だけを入れます。" },
    ],
    faqs: [{ q: "アクティブETFにも必ず追随すべき指数がありますか？", a: "東証のアクティブ運用型ETFには連動対象指標がありません。比較指標と運用目的を分けて確認します。" }],
    relatedGuides: ["benchmark-and-fund-tracking", "etf-market-price-vs-nav", "fund-benchmark-change-historical-comparison"],
  }),
  guide({
    slug: "active-etf-indicative-nav-vs-current-portfolio",
    metaTitle: "アクティブETFの推定NAV｜前日組入れとの時間差",
    metaDescription: "当日の推定純資産額は前日の組入れ情報を基にする場合がある。アクティブETFの組入れ変更と市場価格を別に読む。",
    h1: "アクティブETFの推定NAVは、いま持つ銘柄の正確な合計額？",
    intro: "日中に表示される推定純資産額（インディカティブNAV）は売買の目安です。アクティブETFでは公表される組入れ情報が前日の基準価額算出時の内容で、その後の売買を反映しない場合があります。推定値を自分の売却価格として確約しません。",
    systemCheck: [{ topic: "アクティブETFのポートフォリオ開示と日中推定NAV", lastConfirmed: "2026-12-02", source: "日本取引所グループ：アクティブ運用型ETFの説明", sourceUrl: "https://www.jpx.co.jp/equities/products/etfs/actively-managed-etfs/" }],
    conclusion: ["組入れ情報の基準時点を確認します。", "推定NAVと市場の買い気配を分けます。", "全口数の売却見積りで目標額を確認します。"],
    sections: [
      { h2: "三つの価格の時刻が違う", body: "東証は前日終値から計算した基準価額、日中の推定NAV、市場価格を区別します。アクティブ型の組入れは日々変わり、前日のポートフォリオに基づく日中推定NAVが常に現在の原資産を反映するとは限らないと説明します。", sourceLinks: [{ label: "JPX：アクティブETFと推定NAV", href: "https://www.jpx.co.jp/equities/products/etfs/actively-managed-etfs/" }, { label: "JPX：インディカティブNAV", href: "https://www.jpx.co.jp/equities/products/etfs/inav/" }] },
      { h2: "表示と売却の架空差", body: "架空に推定NAVが1口1,020円、市場の買い気配が1,000円なら、100口をすべて同じ価格で売れるとしても10万円であり、推定NAVの10万2,000円とは2,000円違います。板の数量や手数料を省いた例で、実際の価格は変動します。" },
      { h2: "不足額を別案に", body: "[アクティブ型と指数型ETF](/guide/active-etf-vs-index-etf-benchmark-decision)と[ETFの板の厚み](/guide/etf-market-maker-quote-depth-vs-large-sale)を確認し、[教育計画](/tools/education)には買い気配で全量成立した場合と未成立の場合を分けます。" },
    ],
    faqs: [{ q: "推定NAVの値段で必ず換金できますか？", a: "推定値は取引価格ではありません。買い気配、数量、約定と受渡日を確認してください。" }],
    relatedGuides: ["active-etf-vs-index-etf-benchmark-decision", "etf-market-maker-quote-depth-vs-large-sale", "etf-market-price-vs-nav"],
  }),
  guide({
    slug: "personal-jgb-floating-vs-fixed-goal-date",
    metaTitle: "個人向け国債の変動10年と固定5年・3年｜使う日と利率",
    metaDescription: "変動10と固定5・3は金利の変わり方と満期が異なる。教育費の日付が満期前か後かで現金化条件を比較。",
    h1: "個人向け国債なら変動10年も固定3年も学費の日付に同じように使える？",
    intro: "財務省の個人向け国債は変動10年、固定5年、固定3年で満期と利率の動きが異なります。いずれも購入後すぐに自由換金できる商品ではなく、学費の支払月が満期と重なるか、満期前の中途換金になるかを分けます。現在の募集利率を例の数字から推測しません。",
    systemCheck: [{ topic: "個人向け国債の三種類と満期・中途換金条件", lastConfirmed: "2026-12-02", source: "財務省：個人向け国債の商品性比較", sourceUrl: "https://www.mof.go.jp/jgbs/individual/kojinmuke/recruitment/comparison/" }],
    conclusion: ["購入日、満期、学費日を並べます。", "変動金利と固定金利を別シナリオにします。", "中途換金の控除額は財務省の条件と本人明細で確認します。"],
    sections: [
      { h2: "満期年数と利率の動き", body: "財務省は変動10年が利率を定期的に見直し、固定5年・固定3年は購入時に定まった利率を原則満期まで適用する商品として比較しています。発行後一定期間の中途換金制限と、換金時の調整額も確認します。実際の募集条件は購入回ごとに異なります。", sourceLinks: [{ label: "財務省：三種類の商品性", href: "https://www.mof.go.jp/jgbs/individual/kojinmuke/recruitment/comparison/" }, { label: "財務省：中途換金FAQ", href: "https://www.mof.go.jp/jgbs/individual/kojinmuke/main/qa/answer_qd.html" }] },
      { h2: "2029年の学費の架空例", body: "架空に2027年発行の変動10年と固定3年へ各100万円を入れ、2029年春に学費が100万円必要とします。いずれも2029年春は満期前であり、原則中途換金可能な時点か、換金時にどの利息相当額が差し引かれるかを確認します。2027・2029年と100万円は実募集額や利率ではありません。" },
      { h2: "必要日前に現金へ戻す", body: "[個人向け国債の1年以内の換金](/guide/personal-jgb-cash-before-one-year)と[預金との換金性](/guide/bank-deposit-vs-personal-jgb-cash-access)を読み、[教育計画](/tools/education)には換金後の学費月現金を使います。" },
    ],
    faqs: [{ q: "変動10年は学費まで金利が固定されますか？", a: "変動10年は利率が見直されます。固定3年・5年は満期年数も異なるため、使う日と購入回の条件を確認します。" }],
    relatedGuides: ["personal-jgb-cash-before-one-year", "bank-deposit-vs-personal-jgb-cash-access", "japan-inflation-linked-jgb-vs-personal-jgb"],
  }),
  guide({
    slug: "jasso-second-loan-fixed-vs-reset-rate",
    metaTitle: "第二種奨学金の利率固定・見直し方式｜返還中の家計差",
    metaDescription: "第二種奨学金の利率は貸与終了時に決まり、固定方式とおおむね5年ごと見直す方式がある。申込時の表示利率で断定しない。",
    h1: "第二種奨学金の利率見直し方式なら、申込時の低い利率が卒業後も続く？",
    intro: "JASSO第二種奨学金には利率固定方式と利率見直し方式があります。申込時点の表示値で将来の返還月額を確定せず、貸与終了時に届く通知の適用利率と返還予定を確認します。住宅ローンや毎月の投資予算と重なる期間にも注意します。",
    systemCheck: [{ topic: "JASSO第二種奨学金の利率固定・見直し方式", lastConfirmed: "2026-12-02", source: "JASSO：第二種奨学金の利率の算定方法", sourceUrl: "https://www.jasso.go.jp/shogakukin/about/taiyo/taiyo_2shu/riritsu_santei.html" }],
    conclusion: ["本人の選択方式と貸与終了時の適用利率を確認します。", "見直し時点の返還額を別案で置きます。", "家計の返還と投資予算を同じ月に置きます。"],
    sections: [
      { h2: "選ぶ時点と決まる時点", body: "JASSOは申込時に固定方式と見直し方式を選び、貸与終了時の利率を通知すると説明します。固定方式は原則返還完了まで、見直し方式はおおむね5年ごとに再設定されます。貸与終了後は方式変更できません。本人の通知と最新の説明を確認します。", sourceLinks: [{ label: "JASSO：第二種利率の算定", href: "https://www.jasso.go.jp/shogakukin/about/taiyo/taiyo_2shu/riritsu_santei.html" }] },
      { h2: "家計ストレスの架空例", body: "架空に月の投資余力3万円から奨学金返還月額1万2,000円を払う計画なら、残る投資予算は1万8,000円です。見直し後の返還が仮に1万4,000円なら1万6,000円になります。額は制度上の実返還額や見通しではなく、本人の通知と返還予定表で置き換えます。" },
      { h2: "返還と住宅費を重ねる", body: "[奨学金返還と住宅ローン](/guide/scholarship-repayment-and-mortgage-budget)と[第二種の初回返還](/guide/jasso-second-loan-interest-before-first-repayment)を確認し、[積立変更](/tools/contribution-changes)で返還額が変わる月の予算を試します。" },
    ],
    faqs: [{ q: "申込時の参考利率が返還まで確定しますか？", a: "適用利率は貸与終了時に決まります。方式ごとの扱いと本人通知を確認してください。" }],
    relatedGuides: ["scholarship-repayment-and-mortgage-budget", "jasso-second-loan-interest-before-first-repayment", "jasso-first-vs-second-loan-budget"],
  }),
  guide({
    slug: "jasso-second-loan-interest-before-first-repayment",
    metaTitle: "第二種奨学金の据置期間利息｜初回引落し前の資金計画",
    metaDescription: "貸与終了から初回返還までに引落しがない期間も第二種には据置期間利息がある。卒業後の家計予算と資産残高を区別。",
    h1: "第二種奨学金は卒業後の初回引落しまで、利息も発生しない？",
    intro: "JASSO第二種の貸与終了から初回返還までには、引落しのない期間があっても据置期間利息が生じます。通帳の引落しがまだ無い月を、負債が増えない月と同一視しません。本人の貸与終了日、初回返還日、利率通知を基に予算を置きます。",
    systemCheck: [{ topic: "第二種奨学金の据置期間利息と初回返還", lastConfirmed: "2026-12-02", source: "JASSO：返還のてびき（2026年度）", sourceUrl: "https://www.jasso.go.jp/shogakukin/henkan/houhou/flow/__icsFiles/afieldfile/2026/11/20/r8_henkannotebiki_shosai.pdf" }],
    conclusion: ["貸与終了翌月と初回返還月を確認します。", "据置期間利息を0円として家計資産を過大に見ません。", "初回引落し月以降の積立予算を改めて置きます。"],
    sections: [
      { h2: "引落し前と利息発生は別", body: "JASSOの返還資料は第二種の貸与終了翌月1日から利子が発生し、初回返還までの期間に据置期間利息がかかると説明します。返還期限猶予や在学猶予など例外の扱いは本人の適用状況によります。引落し開始月だけで計算を始めないでください。", sourceLinks: [{ label: "JASSO：2026年度返還のてびき", href: "https://www.jasso.go.jp/shogakukin/henkan/houhou/flow/__icsFiles/afieldfile/2026/11/20/r8_henkannotebiki_shosai.pdf#page=6" }, { label: "JASSO：据置期間中の繰上返還", href: "https://www.jasso.go.jp/shogakukin/henkan/todokede/kuriage.html" }] },
      { h2: "現金と負債を分ける架空例", body: "架空に卒業後の4～9月は返還口座から毎月1万円が引かれず、10月に初回返還が始まるとします。6か月分6万円を将来の自由な積立増額へ固定せず、据置期間利息と10月以降の正式月額を別の欄に置きます。1万円・6万円はJASSOの返還予定額ではありません。" },
      { h2: "口座の変化月", body: "[奨学金の引落し失敗と翌月](/guide/jasso-debit-failure-next-month-double-cash)は返還開始後の不足、[固定と見直し利率](/guide/jasso-second-loan-fixed-vs-reset-rate)は利率の選択です。[積立変更](/tools/contribution-changes)へは本人の初回返還月から支出を反映します。" },
    ],
    faqs: [{ q: "初回返還前は第二種の利子も0円ですか？", a: "貸与終了の翌月から据置期間利息が発生する取扱いです。本人の猶予等の適用状況を確認してください。" }],
    relatedGuides: ["jasso-second-loan-fixed-vs-reset-rate", "jasso-debit-failure-next-month-double-cash", "jasso-first-vs-second-loan-budget"],
  }),
  guide({
    slug: "fund-redemption-order-vs-applied-nav-date",
    metaTitle: "投信の解約申込と適用基準価額｜画面の評価額との差",
    metaDescription: "投信の解約価額は申込時点の画面評価額で確定しない。国内・海外の運用対象と適用基準価額、受渡日を確認。",
    h1: "投資信託を解約するボタンを押した瞬間、画面の評価額で売れる？",
    intro: "投信の解約は株式の成行売りと異なり、申込時点では適用基準価額がまだ確定していない商品があります。海外資産を持つ商品では翌営業日以降の基準価額が適用される場合もあります。学費の支払日に使える金額は、申込時の表示評価額と決済・銀行入金の現金を区別します。",
    systemCheck: [{ topic: "投信の解約申込と適用基準価額", lastConfirmed: "2026-12-02", source: "投資信託協会：購入・換金申込時の基準価額", sourceUrl: "https://www.toushin.or.jp/static/faq/index.html" }],
    conclusion: ["商品ごとの適用基準価額と注文締切を確認します。", "画面評価額と成立後の受取を別に計算します。", "販売会社の受渡・出金日を支払前に確認します。"],
    sections: [
      { h2: "申込時には値段が未確定の場合", body: "投資信託協会は投信の購入・換金を既知の基準価額では行わないブラインド方式を説明し、外国証券に主に投資する投信では時差により申込日の翌日以降の基準価額が適用され得ると案内します。締切、適用日、受渡日はファンドと販売会社で確認します。古い定刻表示を全商品の共通締切として使いません。", sourceLinks: [{ label: "投資信託協会：投信の申込時刻と基準価額", href: "https://www.toushin.or.jp/static/faq/index.html" }] },
      { h2: "画面表示と受取の架空差", body: "架空に申込時の画面評価が100万円でも、適用日の基準価額で98万円相当となれば、税や換金費用を省いた解約代金は98万円です。学費100万円には2万円足りません。98万円は実商品の予想や市場データではありません。" },
      { h2: "支払日の先に入金されないか", body: "[投信の換金停止](/guide/fund-purchase-redemption-suspension-school-payment)と[売却の受渡日と家賃](/guide/withdrawal-sale-settlement-before-rent)を確認し、[教育計画](/tools/education)には現金化後の資金だけを用意した案を置きます。" },
    ],
    faqs: [{ q: "解約時の表示残高が確定した受取額ですか？", a: "適用される基準価額が後で決まる商品があります。約定結果と受渡日を確認してください。" }],
    relatedGuides: ["fund-purchase-redemption-suspension-school-payment", "withdrawal-sale-settlement-before-rent", "fund-redemption-reserve-vs-annual-fee"],
  }),
];
