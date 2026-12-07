import { FundId } from "@/types";
import { FUNDS, formatAnnualReturn, formatExpenseRatio } from "@/lib/funds";

export interface FundFeature {
  icon: string;
  title: string;
  description: string;
}

export interface FundFaq {
  q: string;
  a: string;
}

export interface FundSeoPage {
  slug: string;
  fundId: FundId;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  features: FundFeature[];
  forWhom: string[];
  simYear: number;
  simMonth: number;
  simAmount: number;
  relatedSlugs: string[];
  faqs: FundFaq[];
  /** この商品固有の結果解釈。共通テンプレートの一般論で埋めない。 */
  evidenceReading: {
    focus: string;
    risk: string;
    limitation: string;
  };
  /** 主要ページで、指数・実商品・家計条件を混同しないための固有の確認手順。 */
  decisionCheck?: {
    heading: string;
    body: string;
    sourceLabel: string;
    sourceUrl: string;
    compareHref: string;
    compareLabel: string;
  };
  /** 商品の過去データと混ぜず、仮定だけで目標額を考える入口。 */
  planningPrompt?: string;
}

export const FUND_SEO_PAGES: FundSeoPage[] = [
  // ── オルカン ───────────────────────────────────────────────────────
  {
    slug: "orukan",
    planningPrompt: "教育費など使う年が決まった資金は、過去の最終評価額を目標にせず、必要時期と今の金額から月額を逆算できます。全世界株でも必要年の下落はあり得ます。",
    fundId: "orcan",
    metaTitle: "オルカンとは？特徴・実績・積立シミュレーション",
    metaDescription: "オルカン（eMAXIS Slim 全世界株式）の特徴や過去実績をわかりやすく解説。2020年から毎月3万円積み立てた場合のシミュレーション結果も確認できます。",
    heroTitle: "オルカンとは？",
    heroSubtitle: "全世界株式を対象とする国内インデックスファンド",
    heroDescription: "世界中の株式を対象とする国内投資信託です。国別構成は均等ではなく、時価総額に応じて変動します。",
    features: [
      { icon: "🌍", title: "複数地域の株式を対象", description: `${FUNDS.orcan.shareCount}を対象とします。構成比は均等ではなく、指数の見直しで変わります。` },
      { icon: "💰", title: "信託報酬", description: `信託報酬は${formatExpenseRatio("orcan")}。保有中はファンド内で差し引かれます。` },
      { icon: "✓", title: "新NISAの対象商品", description: "つみたて投資枠・成長投資枠のどちらでも購入対象です。" },
      { icon: "⏳", title: "指数に沿って構成を調整", description: "ファンド内で指数構成に追随します。元本保証はなく、株式市場と為替の影響を受けます。" },
    ],
    forWhom: [
      "全世界株式という投資範囲を確認する",
      "国別構成と米国比率を確認する",
      "費用・設定日・NISA対象区分を確認する",
      "資金を使う時期と許容できる値動きを確認する",
    ],
    simYear: 2020, simMonth: 1, simAmount: 30000,
    relatedSlugs: ["sp500", "vt", "nasdaq100"],
    evidenceReading: {
      focus: "全世界株式でも、時価総額に応じて米国の比率が大きくなります。期間末評価額だけでなく、世界同時株安や円高の局面で元本を下回った月も確認します。",
      risk: "国・地域を分散しても株式という資産への集中は残ります。教育費など使用時期が決まった資金では、必要な時点の価格下落を別に考える必要があります。",
      limitation: "この結果はeMAXIS Slim 全世界株式の設定後データです。MSCI ACWI指数の設定前実績をつないだ長期結果ではありません。",
    },
    decisionCheck: {
      heading: "全世界株と米国株を重ねる前に",
      body: `参照するMSCI ACWIは先進国・新興国の大型・中型株で、米国株も含みます。S&P500商品を追加するなら、その全額を新しい地域への投資と数えず、運用会社の同日付の国別比率で米国への合計配分を計算します。この商品の信託報酬は${formatExpenseRatio("orcan")}。円建ての分配金再投資基準価額には商品費用と為替の影響が反映されるため、MSCIの米ドル建て指数値を同じ実績として足しません。`,
      sourceLabel: "MSCI ACWIの公式対象範囲", sourceUrl: "https://www.msci.com/indexes/index/892400/msci-acwi-index",
      compareHref: "/compare/orukan-vs-sp500", compareLabel: "同じ期間と月額でS&P500商品と比較",
    },
    faqs: [
      { q: "オルカンとS&P500はどう違いますか？", a: "オルカンは全世界、eMAXIS Slim 米国株式（S&P500）は米国大型株へ投資します。当サイトの実績比較は、両商品の公式月次データがそろう共通期間に限定しています。" },
      { q: "オルカンは新NISAで買えますか？", a: "はい、eMAXIS Slim 全世界株式（オール・カントリー）は新NISAのつみたて投資枠・成長投資枠の両方で購入できます。実際に使う金額は、家計と資金を使う時期に合わせて確認します。" },
      { q: "オルカンを選ぶ前に何を確認しますか？", a: "投資対象地域、国別構成、費用、設定日、NISA対象区分を確認します。全世界株式でも元本保証はなく、為替と株式市場の影響を受けます。" },
      { q: "オルカンは毎月いくら積み立てればいいですか？", a: "一律の正解はありません。生活費や近く使う資金と分け、価格が下がっても続けられる金額を確認します。制度上限は目標額ではありません。" },
      { q: "オルカンにリスクはありますか？", a: "はい。全世界へ分散しても株式市場全体の下落や円高の影響を受け、必要な時点で元本を下回る可能性があります。長期保有でも利益や回復時期は保証されません。" },
      { q: "オルカンは米国株が多いって本当ですか？", a: "はい、オルカンの構成比は米国株が約60〜65%を占めています。世界全体に投資しているように見えますが、時価総額加重平均のため米国企業の割合が高くなります。米国依存を避けたい場合は地域別ETFの組み合わせも選択肢です。" },
    ],
  },

  // ── S&P500 ────────────────────────────────────────────────────────
  {
    slug: "sp500",
    planningPrompt: "米国株の過去成績を将来の年率に置き換えず、目標額・期間・物価上昇率を自分で入力して必要月額を確認できます。米国への集中は別に判断します。",
    fundId: "sp500",
    metaTitle: "S&P500とは？特徴・実績・積立シミュレーション",
    metaDescription: "S&P500（eMAXIS Slim 米国株式）の特徴や過去実績をわかりやすく解説。2020年から毎月3万円積み立てた場合のシミュレーション結果も確認できます。",
    heroTitle: "S&P500とは？",
    heroSubtitle: "米国大型株約500社を対象とする国内投資信託",
    heroDescription: "米国大型株指数S&P 500への連動を目指す国内投資信託です。当サイトの実績は商品設定後の円ベース・分配金再投資基準価額に限定しています。",
    features: [
      { icon: "🇺🇸", title: "米国大型株を対象", description: "米国の主要取引所に上場する大型株を対象とし、構成銘柄と比率は指数の見直しで変わります。" },
      { icon: "📈", title: "商品設定後の実績を検証", description: "当サイトでは国内投信の設定後に確認できる円建て・分配金再投資込みの月次実績だけを使用します。" },
      { icon: "💰", title: "低コスト", description: `eMAXIS Slim米国株式（S&P500）の信託報酬は${formatExpenseRatio("sp500")}。保有中に継続して差し引かれる。` },
      { icon: "🔎", title: "指数と商品を区別", description: "S&P 500指数の長期資料と、国内投信の商品設定後実績は同じものとして扱いません。" },
    ],
    forWhom: [
      "米国大型株への地域集中を確認する",
      "全世界株式との投資対象の違いを確認する",
      "費用・商品設定日・NISA対象区分を確認する",
      "資金を使う時期と許容できる値動きを確認する",
    ],
    simYear: 2020, simMonth: 1, simAmount: 30000,
    relatedSlugs: ["orukan", "nasdaq100", "vti"],
    evidenceReading: {
      focus: "米国大型株へ地域を絞るため、全世界株式とは国別分散が異なります。円建て評価額には米国株価だけでなく為替も影響します。",
      risk: "約500社へ分散していても投資地域は米国です。上位企業の構成比、円高、米国株式市場全体の下落を分けて確認します。",
      limitation: "国内投信の商品設定後の円建て基準価額を使用します。S&P 500指数の長期ドル建て実績とは期間・通貨・費用が異なります。",
    },
    decisionCheck: {
      heading: "指数の比率と投信の損益を分ける",
      body: `S&P500は浮動株調整時価総額で加重されるため、500社へ均等に投資する指数ではありません。全世界株と二本持つ場合は共通する米国大型株を商品別の保有額で合算します。この国内投信の信託報酬は${formatExpenseRatio("sp500")}。当サイトの円建て・分配金再投資込みの月次結果を、費用や通貨条件の異なる米ドル建て価格指数の長期実績へ置き換えません。`,
      sourceLabel: "S&P DJIの公式指数資料", sourceUrl: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/",
      compareHref: "/compare/orukan-vs-sp500", compareLabel: "オルカンとの共通期間比較",
    },
    faqs: [
      { q: "S&P500とオルカンはどう違いますか？", a: "eMAXIS Slim 米国株式（S&P500）は米国大型株、オルカンは全世界の株式へ投資します。当サイトの実績比較は、両商品の公式月次データがそろう共通期間に限定しています。" },
      { q: "S&P500は新NISAで買えますか？", a: "eMAXIS Slim 米国株式（S&P500）は新NISAのつみたて投資枠・成長投資枠の対象として確認できます。対象区分は変更される可能性があるため、金融庁と利用する金融機関の最新一覧も確認してください。" },
      { q: "S&P500の過去リターンはどのくらいですか？", a: `円ベース・分配金再投資込みの暦年リターンは、2022年が${formatAnnualReturn("sp500", 2022)}、2023年が${formatAnnualReturn("sp500", 2023)}でした。暦年リターンは最大下落率や将来の平均収益率ではありません。` },
      { q: "S&P500商品を選ぶ前に何を確認しますか？", a: "米国への地域集中、費用、設定日、指数との連動方法、NISA対象区分を確認します。購入順序や将来の適性は過去実績だけでは決められません。" },
      { q: "S&P500で今後も下落はありますか？", a: "株式商品は将来も値下がりし、元本を下回る可能性があります。2022年と2023年の暦年リターンは別々の年の結果であり、高値からの回復期間や今後の買い時を示しません。" },
      { q: "S&P500とNASDAQ100は何が違いますか？", a: "対象銘柄数、取引所要件、金融業の扱い、業種構成が異なります。同じ期間・月額の過去結果と商品属性を分けて確認してください。" },
    ],
  },

  // ── NASDAQ100 ─────────────────────────────────────────────────────
  {
    slug: "nasdaq100",
    planningPrompt: "銘柄と業種の集中が強い商品では、過去の好調年だけから生活費を組み立てないことが重要です。一定年率の仮定を複数試して必要月額の差を見ます。",
    fundId: "nasdaq100",
    metaTitle: "NASDAQ100とは？特徴・実績・積立シミュレーション",
    metaDescription: "NASDAQ100（iFreeNEXT NASDAQ100）の特徴や過去実績をわかりやすく解説。2020年から毎月3万円積み立てた場合のシミュレーション結果も確認できます。",
    heroTitle: "NASDAQ100とは？",
    heroSubtitle: "Nasdaq上場の大型非金融企業を対象とする国内投信",
    heroDescription: "Nasdaq市場に上場する国内外の大型非金融企業100社を対象とします。情報技術だけの指数ではなく、業種・上位銘柄への集中度を確認する必要があります。",
    features: [
      { icon: "💻", title: "非金融上位100銘柄", description: "ナスダック市場の非金融上位銘柄を対象とし、情報技術など特定業種の比率が高くなることがあります。" },
      { icon: "📈", title: "年ごとに大きく異なる実績", description: "上昇した年と下落した年があり、暦年リターンは将来の優位を示しません。" },
      { icon: "⚡", title: "集中度を確認", description: "銘柄数、業種構成、上位銘柄比率をS&P500などの広い指数と分けて確認します。" },
      { icon: "🔎", title: "NISA区分を商品ごとに確認", description: "利用できるNISA枠は、購入する正式商品と金融機関の最新案内で確認します。" },
    ],
    forWhom: [
      "非金融上位100銘柄という投資対象を確認する",
      "業種・上位銘柄への集中度を確認する",
      "費用・設定日・NISA対象区分を確認する",
      "資金を使う時期と許容できる値動きを確認する",
    ],
    simYear: 2020, simMonth: 1, simAmount: 30000,
    relatedSlugs: ["sp500", "orukan"],
    evidenceReading: {
      focus: "非金融の大型100銘柄を対象とし、S&P500より銘柄数と業種の範囲が狭い商品です。期間末の伸びと、途中の値動きの大きさを分けて見ます。",
      risk: "情報技術など上位業種・上位銘柄の影響を受けやすく、少数の大きな値動きが商品全体へ反映されます。",
      limitation: "iFreeNEXT NASDAQ100インデックスの設定後実績です。NASDAQ100指数の設定前データや別の連動商品は補完していません。",
    },
    decisionCheck: {
      heading: "100社の採用条件と商品費用を確認",
      body: `Nasdaq-100はNasdaq上場の国内外の大型非金融企業を対象とし、情報技術以外の業種も含みます。S&P500や全世界株と二本持つなら上位企業の共通保有額を合算します。iFreeNEXT NASDAQ100インデックスの信託報酬は${formatExpenseRatio("nasdaq100")}。このページの円建て・分配金再投資込みの実績は商品設定後に限定し、ドル建て指数値や別のNASDAQ100投信の費用条件と混ぜません。`,
      sourceLabel: "Nasdaq-100の公式指数説明", sourceUrl: "https://indexes.nasdaq.com/Index/Overview/NDX",
      compareHref: "/compare/sp500-vs-nasdaq100", compareLabel: "S&P500との共通期間比較",
    },
    faqs: [
      { q: "NASDAQ100とS&P500の違いは何ですか？", a: "NASDAQ100はナスダック上場の非金融上位100銘柄、S&P500は米国大型株約500銘柄を対象とします。対象取引所、金融業の扱い、銘柄数、業種構成が異なり、過去の順位から将来の優劣は決められません。" },
      { q: "NASDAQ100を選ぶ前に何を確認しますか？", a: "業種・銘柄の集中度、費用、設定日、許容できる値動きを確認します。過去の高いリターンから購入順序や配分は決められません。" },
      { q: "NASDAQ100の2022年の暦年リターンは？", a: `円ベース・分配金再投資込みの2022年暦年リターンは${formatAnnualReturn("nasdaq100", 2022)}でした。これは日次・日中の最大下落率や回復期間ではありません。` },
      { q: "NISAでNASDAQ100を買うには？", a: "eMAXIS Slim NASDAQ100やiFreeNEXT NASDAQ100などの投資信託として、各証券会社のNISA口座から購入できます。新NISAのつみたて投資枠・成長投資枠両方に対応しています。" },
      { q: "NASDAQ100とFANG+はどう比較しますか？", a: "NASDAQ100はナスダック上場の非金融大型株、FANG+は10銘柄を均等加重する指数への連動を目指します。銘柄数、採用基準、加重方法、費用、他の保有商品との重複を同じ時点で確認します。" },
      { q: "NASDAQ100の買い時は過去実績から分かりますか？", a: "分かりません。定額積立は購入時期を分散しますが、利益や損失回避を保証しません。" },
    ],
  },

  // ── VTI ──────────────────────────────────────────────────────────
  {
    slug: "vti",
    planningPrompt: "米国市場全体を対象にしても、円で使う時期の為替と価格は決まりません。目標の購買力と期間を先に置き、費用と物価を変えた月額を試せます。",
    fundId: "vti",
    metaTitle: "VTIとは？特徴・実績・積立シミュレーション",
    metaDescription: "VTI（バンガード・トータル・ストック・マーケットETF）の特徴や過去実績をわかりやすく解説。2020年から毎月3万円積み立てた場合のシミュレーション結果も確認できます。",
    heroTitle: "VTIとは？",
    heroSubtitle: "米国市場全体に広く投資するバンガードETF",
    heroDescription: `米国株式市場全体（${FUNDS.vti.shareCount}）に投資するバンガード社のETFです。大型株のみのS&P500と異なり、中小型株も含みます。`,
    features: [
      { icon: "🇺🇸", title: `米国全体・${FUNDS.vti.shareCount}`, description: "大型株から中小型株まで米国市場を対象とします。米国以外への地域分散ではありません。" },
      { icon: "💰", title: "経費率を確認", description: `経費率は${formatExpenseRatio("vti")}。売買手数料・為替・税務は利用する金融機関で確認します。` },
      { icon: "📊", title: "大型株から小型株まで", description: "S&P500より米国内の対象範囲が広い一方、米国以外への地域分散ではありません。" },
      { icon: "💼", title: "米国上場ETF", description: "バンガードが運用する米国上場ETFで、国内投信とは通貨・注文方法・分配・税務が異なります。" },
    ],
    forWhom: [
      "米国株式市場全体という対象範囲を確認する",
      "S&P500との銘柄範囲の違いを確認する",
      "米国上場ETFの注文・分配・税務を確認する",
      "為替と米国への地域集中を確認する",
    ],
    simYear: 2020, simMonth: 1, simAmount: 30000,
    relatedSlugs: ["sp500", "orukan", "vt"],
    evidenceReading: {
      focus: "米国の大型株から小型株までを含むETFです。S&P500との差は、米国以外への分散ではなく、米国内の対象範囲にあります。",
      risk: "米国市場全体へ広げても地域集中と為替変動は残ります。ETFの分配・外貨売買・税務は国内投信と同じではありません。",
      limitation: "VTIの公式NAV Total Returnを月末為替で円換算した系列です。実際の約定価格、為替手数料、税金は個別計算していません。",
    },
    decisionCheck: {
      heading: "米国全市場でも売買と分配は別",
      body: `VTIはMorningstar US Total Market Indexへの連動を目指し、大型株から小型株までを対象にします。米国上場ETFとして市場価格で売買し、四半期分配の受取・再投資と為替換算が必要です。経費率は${formatExpenseRatio("vti")}ですが、売買時の価格とNAVの差、為替手数料、税は別です。当サイトの公式NAV Total Returnを円換算した積立結果は、実際に注文した円支払額や受取分配金の税引後残高ではありません。`,
      sourceLabel: "VanguardのVTI公式商品資料", sourceUrl: "https://advisors.vanguard.com/investments/products/vti/vanguard-total-stock-market-etf",
      compareHref: "/compare/vti-vs-sp500", compareLabel: "S&P500商品との共通期間比較",
    },
    faqs: [
      { q: "VTIとS&P500の違いは何ですか？", a: `S&P500は米国の大型株500社、VTIは大型株から中小型株まで${FUNDS.vti.shareCount}をカバーします。VTIは米国内での投資対象がより広いETFです。` },
      { q: "VTIとオルカンはどう違いますか？", a: `VTIは米国株${FUNDS.vti.shareCount}、オルカンは全世界株へ投資します。米国だけを対象にするか、世界へ地域分散するかが主な違いです。` },
      { q: "VTIは日本から購入できますか？", a: "はい、楽天証券・SBI証券などでNISA口座からVTIのETFを購入できます。また「楽天・全米株式インデックス・ファンド」のような円建て投資信託（VTI連動）もつみたて投資枠で買えます。" },
      { q: "VTIの経費率はどこで確認できますか？", a: `VTIの経費率は${formatExpenseRatio("vti")}です。ファンド内で差し引かれる経費率と、売買手数料、為替手数料、税金は分けて確認します。` },
      { q: "VTIはNISAで買えますか？", a: "ETFとしての直接購入はNISAの成長投資枠で可能です。また「楽天・全米株式インデックス・ファンド」など連動する投資信託であれば、つみたて投資枠でも積立できます。" },
      { q: "VTIとVT（全世界ETF）の違いは？", a: `VTIは米国株${FUNDS.vti.shareCount}、VTは全世界（米国＋先進国＋新興国、${FUNDS.vt.shareCount}）へ投資します。投資対象を米国に絞るか、世界へ地域分散するかが主な違いです。` },
    ],
  },

  // ── SCHD ─────────────────────────────────────────────────────────
  {
    slug: "schd",
    fundId: "schd",
    metaTitle: "米国ETF SCHDとは？仕組み・配当・楽天SCHDとの違い",
    metaDescription: "Schwab U.S. Dividend Equity ETF（SCHD）の仕組み・経費率・銘柄選定を解説。楽天SCHDとは別商品として整理します。",
    heroTitle: "米国ETF SCHDとは？",
    heroSubtitle: "配当実績と財務指標で約100銘柄を選定する米国ETF",
    heroDescription: "Schwab U.S. Dividend Equity ETF（SCHD）は、Dow Jones U.S. Dividend 100 Indexへの連動を目指す米国ETFです。楽天SCHDとは別商品で、当サイトのSCHD系列は米国ETFを指します。",
    features: [
      { icon: "📊", title: "指数ルールで銘柄を選定", description: "配当実績や財務指標等を用いるDow Jones U.S. Dividend 100 Indexへの連動を目指します。" },
      { icon: "🇺🇸", title: "米国株約100銘柄", description: "米国の配当株約100銘柄で構成される米国上場ETFです。" },
      { icon: "📊", title: "四半期分配", description: "米国ETF SCHDは四半期ごとに分配を行います。利回りは市場価格により変動します。" },
      { icon: "🔎", title: "楽天SCHDとは別商品", description: "国内投信の楽天SCHDとは費用・通貨・取扱い・税務が異なります。" },
    ],
    forWhom: [
      "米国上場ETFの売買方法・取扱証券会社を確認する",
      "四半期分配と、分配後の資金の扱いを確認する",
      "外貨での売買・為替・税務を確認する",
      "楽天SCHDなどの国内投信とは別商品として比較する",
    ],
    simYear: 2020, simMonth: 1, simAmount: 30000,
    relatedSlugs: ["sp500", "orukan", "nasdaq100"],
    evidenceReading: {
      focus: "配当実績や財務指標等で銘柄を選ぶ米国ETFです。ただし当サイトの月次系列は原典検証が未完了のため、商品構造だけを確認します。",
      risk: "高配当という名称は価格下落の小ささや将来の分配額を保証しません。外貨売買、分配課税、銘柄選定ルールも確認が必要です。",
      limitation: "G品質のため評価額・利益・元本割れ月数を公開計算に使用しません。VYMなどA品質系列との数値順位も作りません。",
    },
    faqs: [
      { q: "SCHDとはどんなETFですか？", a: "SCHD（Schwab U.S. Dividend Equity ETF）はSchwab Asset Managementが運用する米国ETFです。Dow Jones U.S. Dividend 100 Indexへの連動を目指し、配当実績や財務指標等に基づいて約100銘柄を選定します。" },
      { q: "米国ETF SCHDと楽天SCHDは同じ商品ですか？", a: "別商品です。楽天SCHDは米国ETF SCHDを主要投資対象とする国内投信で、費用・通貨・取扱い・分配方針・税務が異なります。" },
      { q: "SCHDとVYMはどちらがいいですか？", a: `SCHDは財務指標等で選定した約100銘柄、VYMは配当利回りが市場平均を上回る${FUNDS.vym.shareCount}へ投資します。商品選択は、銘柄選定方法・分散範囲・分配方針・コストの違いを確認して判断します。` },
      { q: "楽天SCHDは新NISAで買えますか？", a: "楽天・高配当株式・米国ファンド（四半期決算型）は米国ETF SCHDとは別商品です。NISAの対象枠や取扱いは変更される場合があるため、金融庁の対象商品一覧と購入先金融機関の商品ページを確認してください。" },
      { q: "SCHDはS&P500と比べてどうですか？", a: "SCHDは配当実績や財務指標等で銘柄を選ぶ一方、S&P500は米国大型株を広く対象にします。リターンは比較期間で変わるため、当サイトではSCHDの月次原典検証が完了するまで数値実績を同格比較しません。" },
      { q: "SCHDは初心者向けですか？", a: "米国上場ETFのため、外貨での売買、四半期分配、税務、取扱証券会社を確認する必要があります。当サイトのSCHDリターン系列はG品質（参考データ・原典未検証）のため、値動きの安定性や初心者・中級者といった適性は判定していません。" },
    ],
  },

  // ── VT ───────────────────────────────────────────────────────────
  {
    slug: "vt",
    fundId: "vt",
    metaTitle: "VTとは？特徴・実績・積立シミュレーション",
    metaDescription: "VT（バンガード・トータル・ワールド・ストックETF）の特徴や過去実績をわかりやすく解説。2020年から毎月3万円積み立てた場合のシミュレーション結果も確認できます。",
    heroTitle: "VTとは？",
    heroSubtitle: "全世界株式を対象とするバンガードETF",
    heroDescription: "米国・先進国・新興国を含む全世界株式を対象とするETFです。オルカンとは指数、商品形式、通貨、分配、税務が異なる別商品です。",
    features: [
      { icon: "🌍", title: `全世界の${FUNDS.vt.shareCount}`, description: "米国・欧州・日本・新興国を含む全世界株式を対象とします。" },
      { icon: "💼", title: "米国上場ETF", description: "バンガードが運用するETFで、国内投信とは通貨・注文方法・分配・税務が異なります。" },
      { icon: "📊", title: "市場価格で取引", description: "取引時間中の市場価格で売買します。約定価格はNAVと完全には一致せず、外貨での注文条件も確認が必要です。" },
      { icon: "🔎", title: "国内投信との違い", description: "全世界株式を対象とする点は共通しても、指数、銘柄範囲、費用、取引通貨が異なります。" },
    ],
    forWhom: [
      "全世界株式を対象とするETFの構造を確認する",
      "国内投信との通貨・注文方法・分配の違いを確認する",
      "銘柄範囲と費用をオルカンと比較する",
      "利用する金融機関の取扱いと税務を確認する",
    ],
    simYear: 2020, simMonth: 1, simAmount: 30000,
    relatedSlugs: ["orukan", "vti", "sp500"],
    evidenceReading: {
      focus: "全世界株式を対象とする米国ETFです。オルカンとは投資地域が近くても、指数、商品形式、通貨、分配、税務が異なります。",
      risk: "全世界へ分散しても株式市場全体の下落と為替の影響を受けます。ETFの取引価格はNAVと完全には一致しません。",
      limitation: "VTの公式NAV Total Returnを月末為替で円換算した系列です。国内投信の楽天VTやオルカンの実績ではありません。",
    },
    decisionCheck: {
      heading: "同じ全世界株でも小型株と商品形式が違う",
      body: `VTが追うFTSE Global All Capは先進国・新興国の大型・中型・小型株を含みます。オルカンの参照するMSCI ACWIは大型・中型株が対象です。VTの経費率は${formatExpenseRatio("vt")}。米国上場ETFの分配、外貨注文と売買価格は国内投信の円建て基準価額と同じ条件ではありません。当サイトの円換算NAV Total Returnは実際の約定価格・為替手数料・税引後受取額を示しません。`,
      sourceLabel: "VanguardのVT公式商品資料", sourceUrl: "https://advisors.vanguard.com/investments/products/vt/vanguard-total-world-stock-etf",
      compareHref: "/compare/vt-vs-orukan", compareLabel: "オルカンとの商品構造と家計条件の比較",
    },
    faqs: [
      { q: "VTとオルカンの違いは何ですか？", a: `どちらも全世界株式を対象としますが、VTは米国上場ETF、オルカンは国内投信です。構成銘柄数はVTが${FUNDS.vt.shareCount}、オルカンが${FUNDS.orcan.shareCount}で、指数、通貨、注文方法、分配、費用、税務も異なります。銘柄数だけで優劣は決まりません。` },
      { q: "VTは日本から購入できますか？", a: "はい、楽天証券・SBI証券・マネックス証券などでNISA成長投資枠からVTのETFを購入できます。また「楽天・全世界株式インデックス・ファンド（楽天VT）」という連動投資信託であれば、つみたて投資枠で積立も可能です。" },
      { q: "VTの経費率はいくらですか？", a: `VTの経費率は${formatExpenseRatio("vt")}です。オルカンの信託報酬は${formatExpenseRatio("orcan")}ですが、ETFと国内投信では売買手数料、為替、分配、税務が異なるため、経費率だけで総費用を比較できません。` },
      { q: "VTとVTIはどう違いますか？", a: `VTIは米国の${FUNDS.vti.shareCount}、VTは全世界の${FUNDS.vt.shareCount}を対象とするETFです。投資対象を米国に絞るか、世界へ地域分散するかが主な違いです。` },
      { q: "VTはNISAで買えますか？", a: "ETFとしてのVTはNISAの成長投資枠で購入できます。つみたて投資枠では、楽天VT（楽天・全世界株式インデックス・ファンド）のような連動する投資信託を積立できます。" },
      { q: "VTにリスクはありますか？", a: "全世界株式を対象としていても、株式市場全体の下落、為替、米国上場ETFの税務や取引通貨の影響を受けます。定額積立は購入時期を分散しますが、損失回避や将来の利益を保証しません。" },
    ],
  },
];

export const FUND_SEO_MAP = new Map(FUND_SEO_PAGES.map((p) => [p.slug, p]));

export function getFundSeoPage(slug: string): FundSeoPage | undefined {
  return FUND_SEO_MAP.get(slug);
}
