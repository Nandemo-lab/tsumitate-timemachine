import { FundId } from "@/types";
import { FUNDS } from "@/lib/funds";

export interface RankingFundEntry {
  fundId: FundId;
  fundSlug?: string;    // /fund/[slug] (undefined = no fund page exists)
  yearSlug?: string;    // /[yearSlug]/2020 (year page slug)
  rank?: number;
  badge?: string;        // legacy editorial ordering; rendered rankings are calculated
  highlight: string;    // このランキングでの推薦理由（1行）
  pros: string[];       // メリット（2〜3点）
  cons: string[];       // 注意点（1〜2点）
  metric?: string;       // legacy editorial field; not used for calculated order
  metricValue?: string;
}

export interface RankingCriteria {
  label: string;
  description: string;
}

export interface RankingFaq {
  q: string;
  a: string;
}

export interface RankingPageData {
  slug: string;         // "" | "nisa" | "high-return" | "high-dividend"
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  criteria: RankingCriteria[];
  funds: RankingFundEntry[];
  faqs: RankingFaq[];
  relatedCompareSlugs: string[];
  relatedRankingSlugs: string[]; // 関連ランキングページ
  relatedGuides: Array<{ label: string; href: string; reason: string }>;
  decisionHeading: string;
  decisionSteps: Array<{ label: string; detail: string }>;
  evidenceLimit: string;
  // シミュレーション基準（全カード共通）
  simYear: number;
  simMonth: number;
  simAmount: number;
}

export const RANKING_PAGES: RankingPageData[] = [
  // ─── 総合ランキング (/ranking) ──────────────────────────────────────
  {
    slug: "",
    metaTitle: "インデックスファンド積立実績比較｜同じ期間・月額で検証",
    metaDescription:
      "オルカン・S&P500・NASDAQ100などを、同じ開始月・月額・終了月の期間末評価額で比較。順位の対象・除外理由と商品属性も確認できます。",
    h1: "インデックスファンドを同じ積立条件で比較",
    intro:
      "オルカン・S&P500・NASDAQ100などを、同じ開始月・月額・終了月で積み立てた期間末評価額の順に確認します。順位とは別に、投資対象・商品形式・費用を整理し、条件を変えて再検証できるようにしています。",
    criteria: [
      { label: "数値順位", description: "同じ条件で計算した期間末評価額（円単位・丸め前）の高い順" },
      { label: "データ品質", description: "期間全体を計算できるA品質系列だけを数値順位に使用" },
      { label: "投資対象", description: "地域・銘柄範囲・商品形式は順位とは分けて確認" },
      { label: "費用", description: "信託報酬・経費率は商品詳細のSSOTから表示" },
    ],
    simYear: 2020,
    simMonth: 1,
    simAmount: 30000,
    funds: [
      {
        fundId: "sp500", fundSlug: "sp500", yearSlug: "sp500", rank: 1, badge: "🥇",
        highlight: "米国大型株を対象とする低コスト投資信託。下の実績順位は同一条件の評価額で計算",
        pros: ["米国大型株500社へ分散", "低コスト", "新NISAのつみたて投資枠に対応"],
        cons: ["米国集中リスク（円高時は評価額が下がる）"],
        metric: "総合スコア", metricValue: "★★★★★",
      },
      {
        fundId: "orcan", fundSlug: "orukan", yearSlug: "orukan", rank: 2, badge: "🥈",
        highlight: "全世界株式へ分散する低コスト投資信託。米国集中商品との投資範囲の差を確認",
        pros: ["全世界株式を対象", "低コスト", "1本で複数地域へ分散"],
        cons: ["国別構成は均等ではない"],
        metric: "総合スコア", metricValue: "★★★★☆",
      },
      {
        fundId: "nasdaq100", fundSlug: "nasdaq100", yearSlug: "nasdaq100", rank: 3, badge: "🥉",
        highlight: "米国の大型非金融企業を対象とする商品。集中度と値動きを確認",
        pros: ["米国の非金融大型株100社が対象", "Apple・Microsoft・NVIDIAなどテック大手の比率が高い"],
        cons: ["特定セクターの構成比が高くなり得る", "暦年リターンと最大下落率は別指標"],
        metric: "総合スコア", metricValue: "★★★★☆",
      },
      {
        fundId: "schd", fundSlug: "schd", yearSlug: undefined, rank: 4, badge: "4位",
        highlight: "米国の配当株を選別するETF。参考系列のため数値順位の対象外",
        pros: ["Dow Jones U.S. Dividend 100 Indexへの連動を目指す", "四半期分配を行うETF"],
        cons: ["G品質・原典未検証の参考系列", "A品質商品との実績優劣には使用しない"],
        metric: "総合スコア", metricValue: "★★★☆☆",
      },
      {
        fundId: "vym", fundSlug: "vym", yearSlug: undefined, rank: 5, badge: "5位",
        highlight: "米国の高配当株を対象とするETF。分配方針と値動きは別々に確認",
        pros: ["広い米国高配当株を対象", "四半期分配を行うETF"],
        cons: ["成長株より値上がり益が小さい"],
        metric: "総合スコア", metricValue: "★★★☆☆",
      },
      {
        fundId: "vti", fundSlug: "vti", yearSlug: undefined, rank: 6, badge: "6位",
        highlight: "米国株式市場を大型株から小型株まで対象とするETF",
        pros: [`米国${FUNDS.vti.shareCount}に分散`, "経費率が低い"],
        cons: ["NISA成長投資枠のみ対応（つみたて投資枠非対応）"],
        metric: "総合スコア", metricValue: "★★★☆☆",
      },
    ],
    faqs: [
      { q: "この順位はどのような基準ですか？", a: "同じ開始月・月額で積み立てた過去実績の期間末評価額を基準にしています。商品をおすすめする順位や、将来の成果を示すものではありません。" },
      { q: "オルカンとS&P500は何を比べますか？", a: "投資対象地域、国別構成、費用、設定日を確認します。このページの数値順位は一つの過去期間の積立結果で、将来の優劣や適性を示すものではありません。" },
      { q: "このランキングの数値順位はどのように計算しますか？", a: "2020年1月から2026年9月まで月初に3万円を積み立てた期間末評価額の高い順です。期間全体を計算できるA品質系列だけを対象とし、商品設定前や欠損月を補完しません。" },
      { q: "NASDAQ100の順位は何を意味しますか？", a: "同じ条件で計算した期間末評価額の位置を示します。値動きの大きさ、最大下落率、将来のリターンを含む総合評価ではありません。" },
      { q: "高配当ETFは順位に含まれますか？", a: "期間全体を計算できるA品質系列は同じ基準で順位付けします。SCHDはG品質・原典未検証のため順位外の参考情報とし、商品属性だけを確認できます。" },
    ],
    relatedCompareSlugs: ["orukan-vs-sp500", "sp500-vs-nasdaq100", "schd-vs-vym"],
    relatedRankingSlugs: ["nisa", "high-return", "high-dividend"],
    relatedGuides: [
      { label: "インデックス投資とは？", href: "/guide/index-investing", reason: "順位を見る前に、指数へ分散する仕組みを確認" },
      { label: "貯金と投資の違い", href: "/guide/saving-vs-investing", reason: "過去結果より先に、使う時期で資金を分ける" },
      { label: "積立投資の始め方", href: "/guide/how-to-start", reason: "商品を決める前の確認順序を整理" },
    ],
    decisionHeading: "順位を購入判断へ使う前の3段階",
    decisionSteps: [
      { label: "同条件の結果", detail: "開始月・月額・終了月を固定した期間末評価額と、元本割れ月数を確認" },
      { label: "投資対象", detail: "全世界・米国大型株・米国市場全体など、重なる範囲と外れる範囲を確認" },
      { label: "家計条件", detail: "使う時期までの期間、途中支出、継続できる月額を計算機で別に確認" },
    ],
    evidenceLimit: "このページは一つの開始期間を比較します。別の開始月で同じ順位になること、将来の利益、本人に適した商品は示しません。",
  },

  // ─── 新NISAランキング (/ranking/nisa) ─────────────────────────────
  {
    slug: "nisa",
    metaTitle: "新NISA候補の積立実績比較｜対象枠・費用・期間を確認",
    metaDescription:
      "新NISAで検討される代表商品について、制度上の取扱いと同一条件の過去積立結果を分けて確認できます。",
    h1: "新NISA候補の積立実績を同じ条件で比較",
    intro:
      "新NISAで検討される代表商品を、制度上の取扱いと同一条件の過去積立結果に分けて確認します。対象枠は商品ごとに異なるため、金融庁・運用会社・証券会社の最新情報も確認してください。",
    criteria: [
      { label: "対象枠", description: "つみたて投資枠・成長投資枠の対象可否を商品単位で確認" },
      { label: "制度上限", description: "年間投資枠と非課税保有限度額を金融庁の制度情報で確認" },
      { label: "同条件実績", description: "制度対象かつA品質の系列だけを同じ期間・月額で比較" },
      { label: "商品属性", description: "投資対象、費用、商品設定日を実績順位とは分けて確認" },
    ],
    simYear: 2020,
    simMonth: 1,
    simAmount: 30000,
    funds: [
      {
        fundId: "orcan", fundSlug: "orukan", yearSlug: "orukan", rank: 1, badge: "🥇",
        highlight: "全世界株式へ分散する投資信託。対象枠は金融庁・運用会社の最新情報で確認",
        pros: ["つみたて投資枠・成長投資枠の対象商品", "全世界株式を対象", "1本で複数地域へ分散"],
        cons: ["国別構成は均等ではない"],
        metric: "NISA適性", metricValue: "★★★★★",
      },
      {
        fundId: "sp500", fundSlug: "sp500", yearSlug: "sp500", rank: 2, badge: "🥈",
        highlight: "米国大型株へ集中する投資信託。全世界型との対象地域の差を確認",
        pros: ["つみたて投資枠・成長投資枠の両方に対応", "米国大型株500社へ投資", "低コスト"],
        cons: ["米国集中リスク・為替リスク"],
        metric: "NISA適性", metricValue: "★★★★☆",
      },
      {
        fundId: "nasdaq100", fundSlug: "nasdaq100", yearSlug: "nasdaq100", rank: 3, badge: "🥉",
        highlight: "米国大型非金融株を対象とする商品。商品ごとのNISA対象区分を確認",
        pros: ["米国大型非金融企業を対象", "NISA対象区分は商品ごとに確認"],
        cons: ["特定セクターの構成比が高くなり得る"],
        metric: "NISA適性", metricValue: "★★★☆☆",
      },
      {
        fundId: "schd", fundSlug: "schd", yearSlug: undefined, rank: 4, badge: "4位",
        highlight: "米国ETFとして増配株へ投資する選択肢。取扱条件は証券会社で確認",
        pros: ["増配株に絞った配当成長戦略", "米国ETF SCHDとして約100銘柄へ分散"],
        cons: ["G：参考データ・原典未検証", "SCHD連動国内投信とは別商品"],
        metric: "NISA適性", metricValue: "★★★☆☆",
      },
    ],
    faqs: [
      { q: "新NISAでオルカンとS&P500を比べる観点は？", a: "NISA対象区分に加え、投資対象地域、国別構成、費用、設定日を比べます。過去の期間末評価額だけで商品選択を決めることはできません。" },
      { q: "NASDAQ100は新NISAで買えますか？", a: "NISAの対象可否は、NASDAQ100という指数名ではなく購入する正式商品ごとに確認します。金融庁の対象商品一覧と、利用する金融機関の取扱商品・対象枠を照合してください。" },
      { q: "新NISAは損失が出た場合に損益通算できますか？", a: "NISA口座内の損失は課税口座の利益と損益通算できません。非課税という利点と、損失を税務上利用できない点を分けて確認します。" },
      { q: "SCHDが数値順位の対象外なのはなぜですか？", a: "当サイトのSCHD月次系列はG品質・原典未検証の参考系列だからです。商品属性は表示しますが、A品質商品の検証済み実績と同じ数値順位には含めません。" },
    ],
    relatedCompareSlugs: ["orukan-vs-sp500", "sp500-vs-nasdaq100", "schd-vs-sp500"],
    relatedRankingSlugs: ["", "high-return"],
    relatedGuides: [
      { label: "NISAを初めて確認する", href: "/guide/nisa-beginner", reason: "非課税制度と投資商品のリスクを分けて理解" },
      { label: "つみたて投資枠と成長投資枠", href: "/guide/nisa-tsumitate-vs-seicho", reason: "2つの枠の対象商品と年間枠を確認" },
      { label: "NISAと課税口座の違い", href: "/guide/nisa-vs-tokutei-tax", reason: "損失時の税務を含めて口座の役割を比較" },
    ],
    decisionHeading: "制度と商品を混ぜない確認順序",
    decisionSteps: [
      { label: "正式商品を特定", detail: "指数名だけで判断せず、購入する投信・ETFの正式名称と取扱金融機関を確認" },
      { label: "対象枠を確認", detail: "金融庁の対象商品情報と金融機関の画面で、つみたて投資枠・成長投資枠を確認" },
      { label: "損失時も確認", detail: "非課税だけでなく、NISA口座内の損失を課税口座と損益通算できない点も確認" },
    ],
    evidenceLimit: "NISA対象であることは、元本保証、低リスク、将来の高収益を意味しません。制度の対象可否と過去の積立結果を別々に表示しています。",
  },

  // ─── リターン重視ランキング (/ranking/high-return) ─────────────────
  {
    slug: "high-return",
    metaTitle: "NASDAQ100・FANG+・S&P500の積立実績比較｜同条件で検証",
    metaDescription:
      "NASDAQ100・FANG+・S&P500を同じ開始月・月額・終了月で比較。期間末評価額と商品ごとの集中範囲を分けて確認できます。",
    h1: "NASDAQ100・FANG+・S&P500の同条件積立比較",
    intro:
      "NASDAQ100・FANG+・S&P500を、同じ開始月・月額・終了月の期間末評価額で比較します。過去の一期間の順位と、構成銘柄数・集中範囲・費用は別の判断材料として表示します。",
    criteria: [
      { label: "過去の期間末評価額", description: "同じ開始月・月額・終了月で計算した過去の積立評価額" },
      { label: "成長セクター集中", description: "AI・テック・成長企業への集中度" },
      { label: "共通期間", description: "全商品を正式商品の設定後に同じ開始月・終了月で比較" },
      { label: "NISA対応",      description: "NISAでの非課税メリットを活かせるか" },
    ],
    simYear: 2020,
    simMonth: 1,
    simAmount: 30000,
    funds: [
      {
        fundId: "fangplus", fundSlug: "fangplus", yearSlug: undefined, rank: 1, badge: "🥇",
        highlight: "少数の大型企業へ集中する商品。構成銘柄数と入替ルールを確認",
        pros: ["大型企業10銘柄へ集中", "四半期ごとに等金額へリバランスする指数設計"],
        cons: ["10銘柄への集中度が高い", "構成銘柄の値動きが結果へ強く影響する"],
        metric: "過去のリターン水準", metricValue: "★★★★★",
      },
      {
        fundId: "nasdaq100", fundSlug: "nasdaq100", yearSlug: "nasdaq100", rank: 2, badge: "🥈",
        highlight: "米国の大型非金融企業100銘柄を対象。FANG+との集中度の差を確認",
        pros: ["米国NASDAQ市場の大型非金融企業100銘柄で構成", "FANG+より構成銘柄数が多い"],
        cons: ["特定セクターの構成比が高くなり得る", "暦年リターンと最大下落率は別指標"],
        metric: "過去のリターン水準", metricValue: "★★★★☆",
      },
      {
        fundId: "sp500", fundSlug: "sp500", yearSlug: "sp500", rank: 3, badge: "🥉",
        highlight: "米国大型株を対象。NASDAQ100・FANG+との構成範囲の差を確認",
        pros: ["米国大型株500社を対象", "国内投信として積立設定が可能"],
        cons: ["米国株式へ投資対象が集中する"],
        metric: "過去のリターン水準", metricValue: "★★★★☆",
      },
    ],
    faqs: [
      { q: "NASDAQ100とFANG+の過去結果はどう比べますか？", a: "同じ開始月・月額・終了月にそろえた期間末評価額で比較します。NASDAQ100とFANG+は構成銘柄数と指数設計が異なり、特定期間の順位を将来の優劣には使えません。" },
      { q: "高リターンファンドはいつ始めればいいですか？", a: "定額積立（ドルコスト平均法）は購入時期を分散する方法の一つです。高リターン・高リスクの商品は値動きが大きいため、リスク許容度と余裕資金を確認した上で、購入時期や金額を判断する必要があります。" },
      { q: "NASDAQ100は新NISAで買えますか？", a: "NISA対象区分は指数名ではなく正式商品ごとに異なり、変更される場合があります。金融庁の対象商品一覧と、利用する金融機関の商品ページで最新の対象枠を確認してください。" },
      { q: "集中度はどこで確認しますか？", a: "構成銘柄数、上位銘柄比率、対象セクター、指数の入替方法を確認します。具体的な配分は一期間の順位では決めず、資金を使う時期と許容できる値動きに照らして判断します。" },
      { q: "下落時は数値順位をどう読みますか？", a: "順位は2020年開始から2026年9月までの一つの経路です。積立停止・保有継続・売却は、生活資金と資金を使う時期を確認して別々に判断します。過去の順位から回復時期は予測できません。" },
    ],
    relatedCompareSlugs: ["sp500-vs-nasdaq100", "nasdaq100-vs-fangplus"],
    relatedRankingSlugs: ["", "nisa"],
    relatedGuides: [
      { label: "インデックス投資の失敗パターン", href: "/guide/index-shippai-pattern", reason: "過去リターンだけで集中商品を選ぶリスクを確認" },
      { label: "S&P500の暴落リスク", href: "/guide/sp500-booraku-taisho", reason: "下落中の評価額と積立継続を分けて考える" },
      { label: "ドルコスト平均法", href: "/guide/dollar-cost-averaging", reason: "定額積立でも損失を防げない理由を確認" },
    ],
    decisionHeading: "期間末順位より先に確認する集中リスク",
    decisionSteps: [
      { label: "構成数", detail: "10銘柄、100銘柄、約500銘柄という対象数の差を確認" },
      { label: "重複", detail: "複数商品を持つ場合、上位の同じ米国大型株を重ねていないか確認" },
      { label: "途中経路", detail: "期間末評価額だけでなく、元本割れ月数と最大月末評価損率を確認" },
    ],
    evidenceLimit: "月末値による途中経路であり、日中の最大下落、売却価格、将来の回復期間を示しません。高い過去順位を将来利回りへ置き換えません。",
  },

  // ─── 高配当ランキング (/ranking/high-dividend) ─────────────────────
  {
    slug: "high-dividend",
    metaTitle: "高配当ETFの積立実績・商品属性比較｜VYMとSCHD",
    metaDescription:
      "米国ETF SCHDとVYMを配当方針・銘柄分散・コストで比較。データ品質の違いも明示して、高配当ETFを選ぶ判断材料を整理します。",
    h1: "VYMの検証済み実績とSCHDの商品属性を分けて確認",
    intro:
      "米国高配当ETFを、公式に確認できる指数設計・分配方針・費用と、検証できる実績に分けて確認します。SCHDの月次系列はG品質のため評価額を表示せず、VYMの検証済み結果とも順位付けしません。",
    criteria: [
      { label: "検証済み実績", description: "A品質のVYMだけ同条件の期間末評価額を表示" },
      { label: "商品設計", description: "連動対象指数、選定方法、構成範囲を公式情報で確認" },
      { label: "分配と税務", description: "分配方針、外国税・国内課税、NISAでの取扱いを確認" },
      { label: "費用と通貨", description: "経費率と米ドル建てETFである点を実績とは分けて確認" },
    ],
    simYear: 2020,
    simMonth: 1,
    simAmount: 30000,
    funds: [
      {
        fundId: "schd", fundSlug: "schd", yearSlug: undefined,
        highlight: "米国の配当株を選別するETF。指数設計と分配方針を確認",
        pros: ["Dow Jones U.S. Dividend 100 Indexへの連動を目指す", "四半期分配を行う米国ETF", "米国ETFの経費率は0.060%"],
        cons: ["VYMより銘柄数が少ない（約100銘柄）", "G：参考データ・原典未検証"],
      },
      {
        fundId: "vym", fundSlug: "vym", yearSlug: undefined,
        highlight: "米国高配当株を広く対象とするETF。分配実績と価格変動を分けて確認",
        pros: ["米国高配当株を幅広く対象", "四半期分配を行うETF", "経費率が低い"],
        cons: ["つみたて投資枠非対応", "分配利回りは時点により変動"],
      },
    ],
    faqs: [
      { q: "SCHDとVYMの分配をどう比較しますか？", a: "基準日をそろえた分配利回り、分配履歴、指数の選定方法、経費率を公式資料で確認します。当サイトのSCHDリターン系列はG品質のため、検証済みVYM実績との優劣判定には使用しません。" },
      { q: "高配当ETFは新NISAで買えますか？", a: "米国ETFは成長投資枠で扱われる場合がありますが、商品・証券会社ごとの対象可否と外国税の取扱いを最新の公式情報で確認してください。つみたて投資枠の商品とは別に扱います。" },
      { q: "高配当ETFと広範な株価指数をどう比べますか？", a: "指数の選定方法、投資対象、分配方針、費用を分けて確認します。組み合わせ比率や投資順序は、このページの過去順位からは決められません。" },
      { q: "高配当ETFを取り崩し期に使うときの確認点は？", a: "分配だけでなく価格変動、税金、為替、分配額の変動、必要な生活費を確認します。資産を売却しないことや将来の分配額は保証されません。" },
      { q: "米国ETF SCHDと楽天SCHDは同じ商品ですか？", a: "別商品です。当ページのSCHDはSchwab U.S. Dividend Equity ETFを指します。楽天SCHDは米国ETF SCHDを主要投資対象とする国内投信で、通貨・費用・取扱い・税務が異なります。" },
    ],
    relatedCompareSlugs: ["schd-vs-vym", "schd-vs-sp500"],
    relatedRankingSlugs: ["", "nisa"],
    relatedGuides: [
      { label: "分配金と税金", href: "/guide/bunpaikin-to-zeikin", reason: "分配額だけでなく普通分配金と税務を確認" },
      { label: "配当金の受取方法", href: "/guide/haitoukin-uketori-houhou", reason: "口座区分と受取方式による違いを整理" },
      { label: "外国税額控除", href: "/guide/gaikoku-zeigaku-koujo", reason: "米国ETFの外国税と国内税を分けて確認" },
    ],
    decisionHeading: "分配額だけで決めない確認順序",
    decisionSteps: [
      { label: "総収益", detail: "価格変動と受取分配を合わせ、再投資する場合と現金で使う場合を分けて確認" },
      { label: "税・通貨", detail: "外国税、国内課税、円への交換、NISAでの取扱いを口座ごとに確認" },
      { label: "データ品質", detail: "VYMのA品質実績と、SCHDのG品質・商品属性を同じ数値順位へ混ぜない" },
    ],
    evidenceLimit: "分配利回りは価格と分配額で変動します。過去の分配や増配方針から、将来の受取額や資産寿命は確定できません。",
  },
];

export function getRankingPage(slug: string): RankingPageData | undefined {
  return RANKING_PAGES.find((p) => p.slug === slug);
}

// カテゴリスラッグ一覧（/ranking/[category] 用）
export const RANKING_CATEGORY_SLUGS = ["nisa", "high-return", "high-dividend"] as const;

export const RANKING_LABELS: Record<string, string> = {
  "":               "総合ランキング",
  "nisa":           "新NISA対象商品の比較",
  "high-return":    "リターン重視",
  "high-dividend":  "高配当",
};
