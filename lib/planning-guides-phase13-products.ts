import type { GuidePage } from "./guide-pages";
import { enrichPhase73ProductExample } from "./planning-guides-phase73-product-examples";

type ProductQuestion = {
  slug: string; title: string; description: string; question: string; intro: string;
  constituents: string; comparison: string; household: string;
  sources: { label: string; href: string }[]; related: string[];
  faq: { q: string; a: string };
};

const MSCI = { label: "MSCI ACWI Index（対象市場・方法）", href: "https://www.msci.com/indexes/index/892400/msci-acwi-index" };
const SP = { label: "S&P Dow Jones Indices：S&P 500", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/" };
const NASDAQ = { label: "Nasdaq：NASDAQ-100 Index", href: "https://indexes.nasdaq.com/index/Overview/NDX" };
const FANG = { label: "ICE：NYSE FANG+ Index Methodology", href: "https://www.nyse.com/publicdocs/data/NYSE_FANGplus_Index_Methodology.pdf" };
const TOPIX = { label: "JPX：TOPIX", href: "https://www.jpx.co.jp/english/markets/indices/topix/" };
const GOLD = { label: "LBMA：Gold Price benchmark", href: "https://www.lbma.org.uk/prices-and-data/lbma-gold-price" };

// Index definitions verified on 2026-12-01. Constituent weights, product
// expenses and exchange rates are deliberately not frozen into these pages.
const questions: ProductQuestion[] = [
  {
    slug: "fangplus-before-launch-backtest-boundary", title: "FANG+指数の公表前成績と実投信｜比較できる期間", description: "ICE方法書の指数ローンチと過去遡及の境界を確認。商品設定前の仮想値を購入可能な投信実績に混ぜない。",
    question: "FANG+の古い指数値は、その日に投信を買えた実績？", intro: "指数の計算開始・公表開始と、連動する実商品を購入できた日は違います。",
    constituents: "ICEのNYSE FANG+方法書は指数の基準日とローンチ日を区別し、公表前に遡る値の扱いも記載します。指数は米国上場の技術・関連企業から選ぶ10銘柄の均等ウェイト型で、採用・構成比は見直されます。古い指数値を現在の商品へ貼り付けた連続実績にはできません。",
    comparison: "過去積立を比較するなら連動投信それぞれの設定・販売開始以降の共通月だけを使い、円建て基準価額、信託報酬、分配の扱いを一致させます。公表前に遡る指数値を使う場合は『仮想指数』と別表示し、実際に購入できた商品の利益・元本割れ割合へ混ぜません。",
    household: "利用開始が遅い商品では観測窓が少なくなります。窓数を増やすために設定前月を補完せず、対象期間が短いこと自体を購入判断の情報として示します。[端末内の共通月比較](/tools/own-data)には利用許諾済みデータのみ入力します。",
    sources: [FANG], related: ["index-backtest-vs-live-return", "historical-compare-funds-common-starts"], faq: { q: "指数の開始年月は投資信託の設定日ですか？", a: "異なります。指数値と各商品の購入可能期間を別に確認します。" },
  },
  {
    slug: "fangplus-quarterly-reset-concentration", title: "FANG+の均等比率と四半期入替え｜保有額の読み方", description: "FANG+の均等配分を購入後も固定された10％と誤認せず、他商品の同一企業重複を確認する。",
    question: "FANG+を買うと、各企業の比率は毎日10％のまま？", intro: "均等ウェイトは再構成時の基準で、日々の値動きのあとも固定比率が続くという意味ではありません。",
    constituents: "ICE方法書は10銘柄の等ウェイトと四半期の再構成を示します。価格変化で構成比は再構成の間にも変わり、採用銘柄も変更され得ます。NASDAQ100やS&P500との企業重複を数える際は、同じ基準日の各指数・投信の保有明細を使用します。",
    comparison: "S&P500商品100万円とFANG+商品20万円を併用する場合、120万円が株式です。FANG+内の各企業20万円×当日の比率に、S&P500商品の同じ企業への金額を足します。二本保有で企業数が単純に増えるとは表現しません。",
    household: "集中度が高まる影響は、費用率の差だけでは説明できません。追加後の企業別・業種別の円額を先に確認し、信託報酬、通貨、分配・税の扱いを同じ商品資料基準日で比較します。過去の上昇順位から将来の適性を決めません。",
    sources: [FANG, SP], related: ["nasdaq-fang-concentration", "fangplus-before-launch-backtest-boundary"], faq: { q: "均等比率ならS&P500との企業重複はありませんか？", a: "重複する企業の持分は双方から合算します。重み付けの違いは重複を消しません。" },
  },
  {
    slug: "nasdaq100-financial-exclusion-bank-balance", title: "NASDAQ100に銀行株を足すと何が変わる？", description: "Nasdaq公式の非金融企業という指数範囲を確認し、銀行株追加を地域分散ではなく業種配分で評価。",
    question: "NASDAQ100一本で金融業も含む米国株式を持てる？", intro: "NASDAQ100はNasdaq上場の大型非金融企業を選ぶ指数で、金融業を含む米国市場全体ではありません。",
    constituents: "NasdaqのNDX公式資料は上場市場と非金融企業の選定条件を示します。一方、S&P500にはGICS分類による金融企業も含まれます。銀行株や金融セクターを追加するときは、まず現在の投信がどの企業・業種を何円持つかを確認します。",
    comparison: "NASDAQ100商品100万円と米国銀行株20万円なら、120万円は依然として米国株です。業種は変わりますが、新興国や債券への分散と数えません。上場市場の要件と業種分類は見直し時に変わり得るため、同一基準日の組入明細を比較します。",
    household: "銀行株の値動きとNASDAQ100の値動きは相殺を保証しません。教育・住宅資金の期日が近いなら、追加後の株式総額と使う月の現金不足を先に確認し、過去の配当を将来の固定収入として扱いません。",
    sources: [NASDAQ, SP], related: ["nasdaq100-vs-composite-scope", "sp500-vs-us-total-market-scope"], faq: { q: "非金融企業だけなら景気の影響を受けない？", a: "いいえ。金融業を除く採用条件であって、他企業の経済リスクを除く条件ではありません。" },
  },
  {
    slug: "nasdaq100-us-listing-vs-country-exposure", title: "NASDAQ100の上場市場と企業の国籍｜米国外も含む？", description: "Nasdaq上場という条件と企業の国内外、売上地域を区別し、国別配分の単純化を防ぐ。",
    question: "Nasdaq上場なら、NASDAQ100は米国企業だけ？", intro: "Nasdaq公式の指数対象は国内外の上場非金融企業です。上場市場だけで企業の本拠や売上地域を決めません。",
    constituents: "NDXの公式説明はNasdaq市場に上場する国内外の大型非金融企業を対象とします。企業の本拠、指数プロバイダーの国分類、売上を得る地域はそれぞれ異なる属性です。『Nasdaq上場』だけで保有額の全てを米国企業に配分したと断定しません。",
    comparison: "全世界株式商品と併用するとき、NASDAQ100内の各企業が全世界指数にどれだけ既に入っているかを同一基準日の組入明細で照合します。指数の表示通貨が米ドルでも、円建て投信の基準価額には為替の影響があります。",
    household: "国別配分を集計するなら採用企業の国分類と保有額を用い、売上地域の広がりを国別投資額の代わりにしません。通貨リスクと企業の事業リスクを分けて判断します。",
    sources: [NASDAQ, MSCI], related: ["index-currency-vs-fund-currency", "global-us-japan-overlap"], faq: { q: "米ドル建て指数なら米国企業だけですか？", a: "いいえ。指数の通貨は対象企業の国籍や売上地域とは別です。" },
  },
  {
    slug: "acwi-us-plus-sp500-company-doublecount", title: "全世界株にS&P500を追加｜米国企業の実質持分", description: "MSCI ACWIとS&P500の企業重複を金額で集計し、全世界株を保有したまま米国比率を上げる意味を整理。",
    question: "全世界株とS&P500は、二本持つと二倍に分散する？", intro: "全世界株には米国の大型企業が含まれ、S&P500を足すと共通企業への金額も増えます。",
    constituents: "MSCI ACWIは先進国と新興国の大型・中型株、S&P500は米国大型株の指数です。両者の対象には企業の重なりがあります。ただし『米国○％』の比率は時点で変わるため、このページでは固定値を置きません。商品の組入明細を同じ基準日で確認します。",
    comparison: "ACWI連動商品100万円とS&P500商品50万円なら、150万円のうち50万円は米国大型株への追加です。ACWI内の米国企業の円額も併せて集計し、共通企業への合計持分を確認します。異なる通貨や配当込み・配当なしの指数実績をそのまま並べません。",
    household: "教育・住宅など期日がある資金では、分散しているという商品本数より、株式の合計額と国・企業集中額、必要月に現金化する額を先に見ます。実商品ごとの信託報酬や為替ヘッジ、分配方針も別に確認します。",
    sources: [MSCI, SP], related: ["global-us-japan-overlap", "msci-usa-vs-sp500-selection"], faq: { q: "S&P500の50万円は全世界株と重ならない部分ですか？", a: "いいえ。ACWIに含まれる米国大型企業と重なる持分があります。" },
  },
  {
    slug: "acwi-country-classification-changes", title: "全世界株の国別比率は固定？指数の市場分類変更", description: "MSCI ACWIの先進国・新興国区分を時点付きで読み、設定時の国別比率を永続化しない。",
    question: "全世界株の国別内訳を一度調べれば、将来も同じ？", intro: "ACWIの市場・企業構成と時価総額は変わります。古い構成比を家計全期間へ固定しません。",
    constituents: "MSCI ACWIは先進国と新興国の大型・中型株を対象とします。市場分類の見直し、企業の追加・除外、株価・為替変動によって国別比率は変化します。指数の基準日と実際の投信の運用報告書の基準日は同一とは限りません。",
    comparison: "ACWI商品と日本株商品を併用するなら、ACWI内の日本企業分も日本株への実質持分として集計します。古い指数ファクトシートの日本比率を現在残高へ無条件に掛けず、近い基準日の組入資料を用います。",
    household: "定期的な見直し時は国名の数だけでなく上位企業・業種・通貨・費用を確認します。目標の支払期日は指数の国分類とは独立なので、近い資金の現金準備は別に計画します。",
    sources: [MSCI], related: ["topix-vs-global-allocation", "acwi-us-plus-sp500-company-doublecount"], faq: { q: "国の数が多ければ毎年同じ分散ですか？", a: "いいえ。各国や企業の比率は時点ごとに変わります。" },
  },
  {
    slug: "topix-float-adjustment-personal-holdings", title: "TOPIXの浮動株調整｜市場全体を時価総額で買う意味", description: "JPX公式の浮動株調整時価総額と個人の単元株保有を区別し、同じ企業の重複を評価。",
    question: "TOPIXの企業比率は、発行株式数をそのまま掛けた比率？", intro: "TOPIXは浮動株調整後の時価総額を基に計算されます。発行株式すべてを同じ重みで数えません。",
    constituents: "JPXのTOPIX資料は浮動株調整時価総額加重の指数であることを示します。日本株投信の組入比率は指数への追随方法や費用でずれるため、指数比率と投信の保有明細を別に確認します。",
    comparison: "TOPIX投信100万円と同じ指数の上位企業の個別株10万円を持てば、個別株10万円分は既存のTOPIX内の同じ企業に上乗せされます。口数や銘柄数を足すより、共通企業への円建ての保有額を合計します。",
    household: "個別株の配当や株主優待は投信の基準価額・分配とは別です。現金化時の売買費用や保有企業への集中を確認し、積立資産の過去リターンを個別株へ転用しません。",
    sources: [TOPIX], related: ["topix-vs-nikkei225-weighting", "topix-vs-global-allocation"], faq: { q: "TOPIXを買えば個別株を足しても集中は増えませんか？", a: "同じ企業の持分が重なれば、その企業への集中額は増えます。" },
  },
  {
    slug: "topix-and-acwi-japan-overlay", title: "TOPIXと全世界株を併用｜日本株の上乗せ額", description: "ACWI内に含まれる日本株とTOPIX追加投資を合算し、地域配分と通貨影響を分離。",
    question: "全世界株にTOPIXを足せば、新しい国が一つ増える？", intro: "ACWIには日本の大型・中型企業が含まれます。TOPIX追加は日本株への金額を増やす選択です。",
    constituents: "MSCI ACWIは先進国・新興国の大型中型株、TOPIXは日本株の浮動株調整時価総額指数です。対象企業の範囲は同じではありませんが、日本企業の持分は重なり得ます。両商品の同じ基準日の保有明細で重複を確認します。",
    comparison: "全世界商品100万円、TOPIX商品30万円なら株式は130万円です。全世界商品内の日本企業への持分に追加30万円を足して日本株額を計算します。両商品が円建て表示でも、全世界商品内の外国資産には為替変動が関わります。",
    household: "円で支払う住宅購入費の準備と、日本株へ多く配分する判断は別です。期限までに必要な現金額を先に確保し、残る長期資産の地域配分としてTOPIX上乗せを評価します。",
    sources: [TOPIX, MSCI], related: ["global-us-japan-overlap", "acwi-country-classification-changes"], faq: { q: "TOPIXを足すと全世界商品内の日本株は消えますか？", a: "消えません。両商品に含まれる日本企業への保有額を合算します。" },
  },
  {
    slug: "gold-benchmark-usd-yen-fund-nav", title: "LBMA金価格と円建て金投信の基準価額の差", description: "金の国際指標価格、為替、商品費用、取引価格を分け、異なる過去系列を混ぜない。",
    question: "ドル建てLBMA金価格を円建て金投信の過去実績に代用できる？", intro: "金価格の指標と円建て商品の受取額には通貨換算や費用、商品固有の連動差が入ります。",
    constituents: "LBMA Gold PriceはIBAが管理する金の価格ベンチマークです。金そのものは企業配当を生みません。円建ての金投信やETFの基準価額・市場価格は為替、管理費用、売買時のスプレッドなどで指標からずれ得ます。",
    comparison: "ドル建て金指標の月次騰落率と円建て株式投信の基準価額を同じ二系列比較へ入れると、通貨条件が揃いません。両方円建ての商品実績で、共通月・分配・費用・購入日の扱いを一致させます。指数値の再配布権利も別に確認します。",
    household: "家計で円を使う月の金額を考える場合は、売却時に受け取る円額とその月の必要額を比べます。『金が株を相殺する』前提を固定せず、株・金・現金それぞれの総額を管理します。",
    sources: [GOLD], related: ["gold-price-and-household-yen", "etf-market-price-vs-nav"], faq: { q: "金価格が上がれば円建て商品も必ず同率で上がる？", a: "いいえ。為替、費用、商品構造と価格の時点で差が出ます。" },
  },
  {
    slug: "gold-hedge-cost-vs-currency-benefit", title: "金投信の為替ヘッジ有無｜費用と円の受取額", description: "同じ金価格を参照する二商品でも、為替ヘッジ、費用、分配条件を同月で揃えて比較。",
    question: "円高が心配なら、金投信のヘッジありが必ず有利？", intro: "為替ヘッジは為替変動への感応度を変えますが、ヘッジのコストと連動差があり、将来の優劣を固定できません。",
    constituents: "金価格の指標と、ヘッジあり・なし各商品の運用方法は別です。LBMAの価格は金市場のベンチマークであって、投信の円建て実績そのものではありません。商品の目論見書で為替ヘッジ方針、保有資産、費用と分配を確認します。",
    comparison: "同じ金連動商品の二案を比較するなら、円建て基準価額の共通月、信託報酬反映済みか、分配金再投資、同じ売買時点を揃えます。ヘッジコストを基準価額へ反映済みなら別の費用として二重控除しません。",
    household: "数年以内に円で使う教育・住宅費のためなら、どの月に円へ換えるかまで計画します。ヘッジの有無を資産全体の円建て支出との関係で評価し、金が安全資産と呼ばれる印象だけで必要資金を投じません。",
    sources: [GOLD], related: ["hedged-unhedged-same-index", "gold-benchmark-usd-yen-fund-nav"], faq: { q: "ヘッジありなら円建て評価額は下がらない？", a: "金価格や商品費用による変動があり、元本は保証されません。" },
  },
  {
    slug: "sp500-nasdaq100-common-company-yen", title: "S&P500とNASDAQ100の共通企業｜金額で二重計上", description: "両指数を保有する時に共通する企業への円額を合算し、指数名と商品数だけで分散を数えない。",
    question: "二本の米国株指数を半分ずつ買えば、保有企業も二倍？", intro: "S&P500とNASDAQ100は採用条件が違いますが、同じ企業を含み得ます。",
    constituents: "S&P500は米国大型株の選定指数、NASDAQ100はNasdaq上場の大型非金融企業の指数です。組入企業・比率は双方で変わるので、同じ基準日の投信保有明細を使います。指数の銘柄数を単純に足して重複を消しません。",
    comparison: "S&P500商品60万円とNASDAQ100商品40万円を持つなら、株式への合計額は100万円です。共通企業への金額は各商品の円建て保有額×当該企業の組入比率を両側で足します。各指数の表示通貨と商品基準価額の通貨、配当・費用の扱いも合わせます。",
    household: "上位企業への集中が増える判断と、投資商品を二本持つ管理上の利便性は別です。使う時期の決まった資金では、両方が同時に値下がりしても不足を補える現金をどう保つかを先に考えます。",
    sources: [SP, NASDAQ], related: ["nasdaq-fang-concentration", "sp500-tech-vs-nasdaq100"], faq: { q: "構成が違えば企業重複はゼロですか？", a: "いいえ。採用条件が異なっても同じ企業が両方へ入ることがあります。" },
  },
  {
    slug: "fangplus-and-gold-not-offset-guarantee", title: "FANG+と金を組み合わせる｜逆相関を前提にしない", description: "集中株式と金価格の併用を、保有額・通貨・費用・支払期日で評価する具体的手順。",
    question: "FANG+に金を足せば、株の下落を必ず相殺できる？", intro: "株式指数と金価格は異なる対象ですが、同じ月に逆方向へ動く保証はありません。",
    constituents: "ICEのFANG+は少数の成長株で構成され、LBMA Gold Priceは金の価格ベンチマークです。金そのものに企業配当はなく、連動商品によって費用・為替ヘッジ・分配が異なります。両指数の過去値を円建て商品残高へ無断転用しません。",
    comparison: "FANG+商品70万円と金商品30万円なら、株式70％と金30％の配分です。月次で再配分するのか、追加の積立だけで調整するのかを先に決め、売却手数料・税・商品内費用を二重計上しません。過去の同時期で二商品を比べる場合は権利確認済み円建て系列のみ使います。",
    household: "教育費の支払月に株と金の両方が下落し得るため、必要な現金額は別枠で確保します。金を加える目的が変動の違いなのか、円への換金準備なのかを区別し、過去の一局面を将来の相関と断定しません。",
    sources: [FANG, GOLD], related: ["gold-stock-role-comparison", "world-stock-gold-currency"], faq: { q: "金があれば株の元本割れは防げますか？", a: "防げません。二商品の同時期の動きと円建て総残高を別に確認します。" },
  },
];

export const PHASE13_PRODUCT_GUIDES: GuidePage[] = questions.map((item) => ({
  slug: item.slug, metaTitle: item.title, metaDescription: item.description,
  h1: item.question, intro: item.intro, lastUpdated: "2026年12月",
  conclusion: [item.constituents.split("。")[0] + "。", item.household.split("。")[0] + "。"], points: [],
  sections: [
    { h2: "指数と商品の対象", body: item.constituents, sourceLinks: item.sources },
    { h2: "重複・費用・通貨の比較", body: item.comparison },
    { h2: "支払期日と資産配分", body: item.household },
  ], fundCards: [], simRows: [], faqs: [item.faq], relatedGuides: item.related,
  recommendHeading: "比較する条件", recommendFor: ["同一基準日の構成と商品明細", "共通期間・費用・通貨・配当", "必要資金を使う月"],
})).map(enrichPhase73ProductExample);
