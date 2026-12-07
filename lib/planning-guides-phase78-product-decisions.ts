import type { GuidePage, GuideSection } from "./guide-pages";

// The arithmetic below is hypothetical and explains comparison boundaries.
// It is not a return forecast and does not use or publish third-party series.
const JITA_NAV = { label: "投資信託協会：投資信託の基準価額", href: "https://www.toushin.or.jp/investmenttrust/about/what/" };
const JITA_COST = { label: "投資信託協会：投資信託にかかる費用", href: "https://www.toushin.or.jp/investmenttrust/costtax/cost/" };
const FSA_BASIC = { label: "金融庁：資産形成の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" };
const BOJ_FX = { label: "日本銀行：外国為替市況", href: "https://www.boj.or.jp/statistics/market/forex/fxdaily/index.htm" };
const INVESTOR_GOV_ALLOCATION = { label: "Investor.gov：Asset Allocation and Diversification", href: "https://www.investor.gov/introduction-investing/getting-started/asset-allocation" };
const INVESTOR_GOV_FUNDS = { label: "Investor.gov：Mutual Funds", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/mutual-funds" };

export const PHASE78_PRODUCT_DECISION_GUIDES: GuidePage[] = [
  {
    slug: "mutual-fund-order-date-vs-foreign-nav-fx-date",
    metaTitle: "海外投信の注文日と基準価額・為替日｜円の買付額を分ける",
    metaDescription: "海外資産型の投資信託で、申込日、適用基準価額、外貨資産の評価時点を分離。注文時に見た指数値を約定価格にしない検算例。",
    h1: "海外資産の投信は、注文日に見た価格で買える？",
    intro: "投資信託の注文時点では、適用される基準価額がまだ確定していない場合があります。海外資産型では現地資産の評価時刻と為替換算も関係するため、注文画面の指数値から購入口数を確定しません。",
    lastUpdated: "2026年12月",
    conclusion: ["申込日と約定に使う基準価額の日を分けます。", "外貨資産の評価時点と為替換算時点を商品資料で確認します。", "家計から出る円額と取得口数を別々に記録します。"],
    points: [], fundCards: [], simRows: [],
    sections: [
      { h2: "基準価額は純資産を口数で割る", body: "投資信託協会は基準価額を、投資信託の純資産総額を受益権総口数で割って算出する一口当たりの価値として説明しています。実際の申込締切、適用日、海外休日の扱いは商品の交付目論見書と販売会社の注文画面で確認します。", sourceLinks: [JITA_NAV] },
      { h2: "10万円注文の架空例", body: "注文時に一万口当たり基準価額が2万円でも、適用基準価額が2万500円なら、手数料等を省いた取得口数は10万円÷2万500円×一万口で約48,780口です。2万円で固定して5万口としません。この数値は商品実績ではありません。" },
      { h2: "為替だけを差額の原因にしない", body: "基準価額の変化には外貨建て資産価格、為替、分配、費用などが含まれ得ます。注文日と適用日の差をすべて為替差と呼ばず、同じ評価時点の資料を照合します。[円換算収益の分解](/guide/currency-return-local-asset-vs-yen-portfolio)も参照できます。" },
      { h2: "端末内計算との境界", body: "[手元データの計算](/tools/own-data)は入力した月次率を月初拠出へ適用する共通モデルです。個別商品の注文時刻、締切、日次為替、実取得口数は再現しないため、計算結果を注文確認画面の約定値として使いません。" },
    ],
    faqs: [{ q: "注文時に指数が上がっていれば取得口数も分かりますか？", a: "分かりません。適用基準価額、為替換算、費用、申込条件を商品資料と約定明細で確認します。" }],
    relatedGuides: ["index-currency-vs-fund-currency", "monthly-return-vs-buy-date", "fund-redemption-order-vs-applied-nav-date"],
    recommendHeading: "注文から約定までの確認", recommendFor: ["申込日時", "適用基準価額", "円の引落額と取得口数"],
  },
  {
    slug: "portfolio-overlap-by-yen-exposure-not-fund-count",
    metaTitle: "投信の本数ではなく円の投資先で重複確認｜分散の検算",
    metaDescription: "複数投信を保有するとき、商品数や採用銘柄数を足さず、共通企業・地域への円換算保有額を合算する。架空配分で重複を検算。",
    h1: "投信が3本なら、投資先も3倍に分散する？",
    intro: "商品名と本数が増えても、同じ企業・地域を重ねて保有している場合があります。分散の確認では、同じ基準日の組入比率へ各商品の評価額を掛け、投資先ごとの円額を合算します。",
    lastUpdated: "2026年12月",
    conclusion: ["商品本数と独立した投資先の数を分けます。", "共通企業・地域への円額を同じ日付で合算します。", "過去の構成比を将来へ固定しません。"],
    points: [], fundCards: [], simRows: [],
    sections: [
      { h2: "分散は損失をなくす仕組みではない", body: "金融庁は長期・積立・分散投資を資産形成の基本として案内しています。一方で、複数の商品を持つだけで投資対象が分かれるとは限りません。各商品の対象資産、地域、業種、上位構成を同じ基準日で確認します。", sourceLinks: [FSA_BASIC] },
      { h2: "共通企業への円額を足す架空例", body: "商品Aを80万円、商品Bを20万円保有し、共通企業Xの比率を同日資料でそれぞれ5％と10％と仮定すると、Xへの円額は4万円＋2万円＝6万円、合計100万円の6％です。5％と10％は説明用で、実在指数の比率ではありません。" },
      { h2: "銘柄数の単純合計をしない", body: "Aが500銘柄、Bが100銘柄でも、共通企業があれば600の独立銘柄とは数えません。企業の種類だけでなく、上位企業への円額、同じ通貨・地域・業種へ向く額も別表にします。[商品確認](/tools/product-check)は対象範囲の整理に使えます。" },
      { h2: "比率が動いたら更新する", body: "市場価格や指数見直しで構成比は変わります。買付時の比率を保有期間全体へ固定せず、配分を見直す時点の公式指数資料と商品の月報で再計算します。過去の重複率から将来の値動きを予測しません。" },
    ],
    faqs: [{ q: "全世界株と米国株を半分ずつなら、米国比率は50％ですか？", a: "全世界株側にも米国株が含まれ得るため、同日の地域比率に保有円額を掛けて合算します。" }],
    relatedGuides: ["global-us-japan-overlap", "growth-index-overlap-with-core", "three-stock-indexes-company-overlap-ledger"],
    recommendHeading: "円額ベースの重複表", recommendFor: ["商品別評価額", "同日付の組入比率", "共通投資先の合計額"],
  },
  {
    slug: "fund-fee-accrual-vs-year-end-lump-deduction",
    metaTitle: "信託報酬は年末に一括請求？基準価額への費用反映を検算",
    metaDescription: "年率表示の信託報酬を年末の口座引落しと誤解せず、信託財産からの控除と基準価額の関係を確認。将来試算の費用計算と分離。",
    h1: "年率の信託報酬は、年末に現金で引かれる？",
    intro: "年率で表示される信託報酬を、年末に普通預金から一括で払う費用とは扱いません。投資信託の信託財産から差し引かれ、基準価額へ反映される費用と、購入・換金時に別途確認する費用を分けます。",
    lastUpdated: "2026年12月",
    conclusion: ["年率表示と実際の費用控除方法を分けます。", "費用反映済み基準価額から同じ費用を再控除しません。", "将来試算の仮定費用と過去実績を混ぜません。"],
    points: [], fundCards: [], simRows: [],
    sections: [
      { h2: "費用の種類を目論見書で確認", body: "投資信託協会は、購入時手数料、運用管理費用（信託報酬）、信託財産留保額などを区別して説明しています。すべての商品に同じ費用があるとは限らないため、保有商品の交付目論見書で負担方法を確認します。", sourceLinks: [JITA_COST] },
      { h2: "年率を12で割るだけではない", body: "説明用に残高100万円、年率0.24％なら100万円×0.24％＝年2,400円相当ですが、実際の残高は日々動きます。毎月200円を預金から引く商品と断定せず、費用率と信託財産からの控除方法を確認します。これは実商品の費用額ではありません。" },
      { h2: "基準価額の実績へ二重控除しない", body: "費用が反映された実投信の基準価額から月次率を作った場合、同じ信託報酬をもう一度引くと二重控除です。[手元データ](/tools/own-data)には入力系列の費用反映範囲を記録し、過去実績へ任意費用を自動で重ねません。" },
      { h2: "将来の感度計算は別", body: "[費用影響の試算](/tools/fee-impact)は、費用前の仮定年率と仮定費用率を置く将来シナリオです。過去の基準価額を費用前年率として転記せず、税・売買費用・追跡差も同じ数値へまとめません。" },
    ],
    faqs: [{ q: "信託報酬分だけ口数が毎日減りますか？", a: "一般に費用は信託財産から差し引かれて基準価額へ反映されます。商品の具体的な控除方法は目論見書で確認します。" }],
    relatedGuides: ["nav-fee-double-count", "fee-impact-already-in-nav-windows", "fund-total-expense-ratio-reporting-period"],
    recommendHeading: "費用の反映場所", recommendFor: ["年率表示", "基準価額への反映", "別途支払う費用"],
  },
  {
    slug: "rebalancing-drift-band-vs-calendar-check",
    metaTitle: "リバランスは毎年必須？日付確認と配分ずれの比較",
    metaDescription: "毎年同日に売買する案と、目標配分からのずれを確認して積立先を変える案を分離。新規拠出で戻る範囲を架空計算。",
    h1: "リバランスは毎年同じ日に必ず売買する？",
    intro: "配分の確認日を決めることと、確認日に必ず売買することは別です。現在評価額、目標配分、新規拠出で縮められる差を並べ、売却を伴う案と積立先だけを変える案を分けます。",
    lastUpdated: "2026年12月",
    conclusion: ["確認日と売買実行日を分けます。", "目標との差を円額で計算します。", "新規拠出と保有資産の売却を別案にします。"],
    points: [], fundCards: [], simRows: [],
    sections: [
      { h2: "資産配分と見直し", body: "Investor.govは、時間の経過や値動きで当初の資産配分からずれるため、定期的な確認とリバランスという考え方を説明しています。具体的な頻度や許容幅は一律の正解として示さず、本人の目的、費用、税、商品条件を確認します。", sourceLinks: [INVESTOR_GOV_ALLOCATION] },
      { h2: "目標50対50の架空例", body: "資産Aが70万円、Bが30万円なら合計100万円で70対30です。目標を50対50とした説明例では、現時点の差はAが20万円多くBが20万円少ない状態です。翌月の新規拠出が5万円なら、一度の拠出だけで50対50へ戻るとは限りません。" },
      { h2: "新規拠出案と売却案を分ける", body: "Bへ5万円を拠出すると、値動きを無視した直後はA70万円、B35万円で約66.7対33.3です。Aを売ってBへ移す案では税・費用・受渡日が加わります。[積立先での調整](/guide/rebalancing-new-deposits)と別の操作として比較します。" },
      { h2: "将来の配分を固定しない", body: "上の比率は計算時点だけの値です。[複数計画比較](/tools/compare-plans)は一定年率の家計シナリオで、商品別の相対値動きや自動リバランスを再現しません。過去に早く目標へ戻った期間を将来の保証にしません。" },
    ],
    faqs: [{ q: "確認日に目標比率から外れていれば必ず売買しますか？", a: "必須とは限りません。新規拠出、税、費用、商品条件と本人の運用方針を分けて確認します。" }],
    relatedGuides: ["rebalancing-new-deposits", "income-drop-contribution-reset", "fund-switch-sale-proceeds-vs-new-purchase-cash"],
    recommendHeading: "見直し時の三つの額", recommendFor: ["現在の評価額", "目標配分との差額", "次回までの新規拠出"],
  },
  {
    slug: "currency-return-local-asset-vs-yen-portfolio",
    metaTitle: "外貨資産の騰落率と円換算リターン｜足し算しない計算",
    metaDescription: "現地通貨の資産騰落と円換算に使う為替変化を掛け合わせる。ドル建て上昇率と円安率の単純加算を避ける架空例。",
    h1: "ドル建て資産の上昇率と円安率は足せばよい？",
    intro: "外貨建て資産の現地通貨ベース変化と、円換算時の為替変化は掛け合わせます。二つの率を単純に足すと複利の交差項が抜け、円で保有する商品の費用やヘッジも残ります。",
    lastUpdated: "2026年12月",
    conclusion: ["現地資産倍率と為替倍率を掛けます。", "単純加算との差を明示します。", "実商品の円建て基準価額は別に確認します。"],
    points: [], fundCards: [], simRows: [],
    sections: [
      { h2: "為替の観測時点を揃える", body: "日本銀行は外国為替市況として時点別の為替相場を公表しています。投信の基準価額に使う為替は商品ごとの算定方法に従うため、日銀公表値を個別商品の約定レートとみなさず、開始と終了で同じ種類・時刻のレートを使います。", sourceLinks: [BOJ_FX] },
      { h2: "10％上昇と10％円安の架空例", body: "外貨資産が100から110へ10％上昇し、円換算レートも外貨一単位10円から11円へ10％上がる架空例では、円価値は1,000円から1,210円で21％上昇です。10％＋10％＝20％ではなく、1.10×1.10−1＝21％です。" },
      { h2: "資産下落と円安が同時の場合", body: "外貨資産が10％下落し為替倍率が1.10なら、円換算倍率は0.90×1.10＝0.99で1％下落です。下落10％と円安10％が必ず相殺して0％になるとは限りません。数値は式の説明で、実績や予測ではありません。" },
      { h2: "実商品との差", body: "円建て投信の基準価額には費用、分配、ヘッジ、評価時点なども関係します。[商品確認](/tools/product-check)で通貨と投資対象を整理し、権利を確認した本人の月次系列だけを[端末内比較](/tools/own-data)へ入力します。" },
    ],
    faqs: [{ q: "ドル建て指数とドル円の変化だけで投信リターンを再現できますか？", a: "完全には再現できません。費用、配当、ヘッジ、評価時点、追跡差を商品の正式資料で確認します。" }],
    relatedGuides: ["index-currency-vs-fund-currency", "gold-benchmark-usd-yen-fund-nav", "hedged-unhedged-same-index"],
    recommendHeading: "二つの倍率を分離", recommendFor: ["現地資産の変化", "同時点の為替変化", "実商品の円建て結果"],
  },
  {
    slug: "partial-withdrawal-recovery-vs-prior-account-high",
    metaTitle: "一部売却後の資産回復｜以前の口座残高と比べない",
    metaDescription: "教育費や生活費を一部売却した後、口座残高が以前の最高額へ戻る月と、残存資産の価格回復を分離。支出済み現金を再加算しない。",
    h1: "一部売却した後、以前の最高残高に戻らないと未回復？",
    intro: "支出のために一部売却すると、口座から現金が出ます。その後の口座残高を売却前の最高残高と直接比べると、価格下落と計画済み支出を混同します。残存口数の値動き、累計売却額、追加拠出を別々に記録します。",
    lastUpdated: "2026年12月",
    conclusion: ["売却による減少と価格下落を分けます。", "支出済み現金を運用残高へ戻しません。", "価格回復と家計全体の資金回復を別指標にします。"],
    points: [], fundCards: [], simRows: [],
    sections: [
      { h2: "投資には元本割れがある", body: "金融庁は投資商品に元本割れのおそれがあることを説明しています。過去の回復時期は将来の回復を保証しません。支払期限がある資金は、後日の価格回復ではなく支払日に使える現金で確認します。", sourceLinks: [FSA_BASIC] },
      { h2: "40万円売却した架空例", body: "口座残高が過去最高120万円の時点から、教育費のため40万円を売却し、残る評価額が80万円なら、値下がりがなくても残高は最高額より40万円少なくなります。後に残存資産が10％上がれば88万円ですが、120万円との差32万円をすべて未回復損失とは呼びません。" },
      { h2: "三つの台帳を置く", body: "運用口座は残存口数と評価額、家計表は売却手取と支出額、積立表は売却後の追加拠出を記録します。40万円を学費へ使った後、同じ40万円を現在資産へ残すと二重計上です。" },
      { h2: "取り崩し計算との接続", body: "[取り崩し計算](/tools/withdrawal)では開始資産、一時支出、定期支出を分け、資金不足月と年末残高を確認します。一定年率の結果を実商品の回復予測とせず、[高値回復と元本回復](/guide/index-recovery-vs-savings-breakeven)も別に読みます。" },
    ],
    faqs: [{ q: "売却前の最高残高へ戻るまで支出は失敗ですか？", a: "最高残高との差には計画済み売却が含まれます。価格変化、売却、追加拠出、支出目的を分けて評価します。" }],
    relatedGuides: ["withdrawal-return-order-risk", "index-recovery-vs-savings-breakeven", "tuition-due-before-market-recovery"],
    recommendHeading: "回復の基準を三分割", recommendFor: ["残存資産の価格", "累計売却額", "追加拠出と支出済み現金"],
  },
  {
    slug: "fund-cash-position-vs-household-emergency-cash",
    metaTitle: "投信内の現金と生活防衛資金｜同じ現金として数えない",
    metaDescription: "投信が保有する現金等と、家計が直ちに使える預金を分離。商品内の現金比率を緊急支出用の現金へ重ねない資産配分表。",
    h1: "投信の中に現金があれば、生活防衛資金として使える？",
    intro: "投資信託が運用上保有する現金等は、投資家が普通預金のように直接引き出せる残高ではありません。家計が支払日に使える預金と、商品内の資産構成を別の層で管理します。",
    lastUpdated: "2026年12月",
    conclusion: ["商品内現金と家計預金を分けます。", "換金注文から受渡しまでの時間を確認します。", "同じ金額を分散資産と緊急資金へ二重計上しません。"],
    points: [], fundCards: [], simRows: [],
    sections: [
      { h2: "投信は資産をまとめて保有する", body: "Investor.govは投資信託を、多くの投資家から集めた資金で証券等のポートフォリオを保有する仕組みとして説明しています。商品内の現金等も信託財産の一部であり、個人の要求払い預金とは役割が違います。", sourceLinks: [INVESTOR_GOV_FUNDS] },
      { h2: "5％を二重に数えない架空例", body: "投信評価額100万円のうち現金等が5％とする架空例でも、家計が別に持つ預金20万円へ5万円を足して25万円の即時支払資金とはしません。投信を換金して受渡しが完了するまで、5万円部分だけを直接引き出すことはできません。" },
      { h2: "二層の資産表", body: "家計層には預金、支払予定、緊急資金を置き、商品層には株式・債券・現金等の構成を置きます。[商品確認](/tools/product-check)で投資対象を整理しても、商品内現金を家計預金へ移す機能ではありません。" },
      { h2: "目標計画への入力", body: "[複数目標の計算](/tools/two-goals)へ現在資産を入れる際、近い支払用預金を投資開始資産と生活防衛資金の両方へ置きません。投信の換金日数・費用・税は商品と口座の資料で確認します。" },
    ],
    faqs: [{ q: "現金比率の高い投信なら価格変動はありませんか？", a: "そうとは限りません。現金以外の保有資産、費用、運用方針があり、商品内現金も家計預金とは異なります。" }],
    relatedGuides: ["emergency-reserve-before-plan", "withdrawal-cash-buffer", "fund-purchase-redemption-suspension-school-payment"],
    recommendHeading: "現金の所在を分ける", recommendFor: ["普通預金", "投信内の現金等", "換金後に使える受取額"],
  },
];

const existingAdditions: Record<string, GuideSection> = {
  "index-currency-vs-fund-currency": {
    h2: "現地資産と為替は倍率で合成する",
    body: "現地通貨で10％上昇し、円換算レートも10％上がる架空例は、1.10×1.10−1＝21％で、単純な20％ではありません。[円換算リターンの検算](/guide/currency-return-local-asset-vs-yen-portfolio)で、資産・為替・商品費用を別列にします。",
  },
  "nav-fee-double-count": {
    h2: "年率費用を年末の口座引落しにしない",
    body: "信託報酬は年率表示でも、年末に預金から一括で払う費用とは限りません。費用反映済み基準価額を使う過去計算と、費用前の仮定年率へ費用を置く将来計算を分けます。[費用の反映場所](/guide/fund-fee-accrual-vs-year-end-lump-deduction)で確認できます。",
  },
  "rebalancing-new-deposits": {
    h2: "確認日と売買日を分ける",
    body: "A70万円・B30万円を目標50対50とする架空例では、Bへ5万円拠出した直後も約66.7対33.3です。確認日に必ず売買したとは扱わず、[配分ずれと確認日](/guide/rebalancing-drift-band-vs-calendar-check)で新規拠出案と売却案を分けます。",
  },
  "global-us-japan-overlap": {
    h2: "重複を商品数ではなく円額で集計する",
    body: "商品A80万円とB20万円で共通企業の同日比率を5％と10％と仮定すると、その企業への額は4万円＋2万円＝6万円です。[円の投資先での重複確認](/guide/portfolio-overlap-by-yen-exposure-not-fund-count)で、企業・地域・業種を別々に集計します。",
  },
  "withdrawal-return-order-risk": {
    h2: "計画売却後は以前の最高残高を回復基準にしない",
    body: "最高残高120万円から支出のため40万円を売却して80万円が残る場合、40万円の差は価格下落ではありません。[一部売却後の回復](/guide/partial-withdrawal-recovery-vs-prior-account-high)で残存資産、売却手取、追加拠出を三つの台帳へ分けます。",
  },
};

export function enrichPhase78ProductDecision(page: GuidePage): GuidePage {
  const section = existingAdditions[page.slug];
  if (!section) return page;
  return { ...page, sections: [...(page.sections ?? []), section] };
}
