import type { GuidePage, GuideSection } from "./guide-pages";

// These are transparent hypothetical calculations, never historical index
// returns or actual issuer weights. Product facts must be checked on date.
const examples: Record<string, GuideSection> = {
  "sp500-dividend-aristocrats-vs-sp500": {
    h2: "増配企業の配当と投信の受取額を別の台帳にする",
    body: "説明用に、指数に含まれるある企業の配当利回りを年2％、その企業への持分を50万円と仮定すると、税・費用を除く企業段階の年間配当相当額は1万円です。しかし、投信が分配を行わず内部で再投資する商品なら、投資家の口座にその年1万円の現金が振り込まれる計算にはなりません。さらに25年連続増配は過去の採用条件であり、翌年の利回り2％や企業配当の増加を予測しません。生活費を現金で賄う案は商品の分配方針と入金日を確認し、企業配当相当額を[取り崩し計画](/tools/withdrawal)の確定収入に足さないでください。",
    sourceLinks: [{ label: "S&P DJI：S&P 500 Dividend Aristocrats", href: "https://www.spglobal.com/spdji/en/indices/dividends-factors/sp-500-dividend-aristocrats/" }],
  },
  "msci-world-momentum-vs-world": {
    h2: "親指数とモメンタムの同一企業を円額で合算",
    body: "架空の同日組入表で企業AがWorld商品80万円の5％、Momentum商品20万円の10％なら、企業Aへの持分は4万円＋2万円＝6万円です。総額100万円の6％であり、Momentumに20万円を足した分が新しい国・企業への投資20万円とは限りません。株価動向を基にした選定は見直し時に変わるため、昨年の構成を今日の持分へ固定しません。両商品の同じ基準日の銘柄表と実際の組入差、商品費用を確認します。",
    sourceLinks: [{ label: "MSCI：World Momentum", href: "https://www.msci.com/indexes/index/703755/msci-world-momentum-index" }, { label: "MSCI：Momentum指数方法書", href: "https://www.msci.com/indexes/documents/methodology/2_MSCI_Momentum_Indexes_Methodology_20250417.pdf" }],
  },
  "topix-high-dividend40-vs-topix": {
    h2: "高配当40を足した後の業種集中を測る",
    body: "架空の保有内訳で、TOPIX商品60万円の金融業比率が10％、高配当40商品40万円の金融業比率が30％なら、金融業への額は6万円＋12万円＝18万円、合計100万円の18％です。TOPIXだけを100万円持ち、同じ10％という仮定なら10万円なので差は8万円です。10％と30％は実際の指数構成比ではありません。高配当40はTOPIX100から選ばれるため、追加銘柄数を分散効果として足し算せず、実商品の同じ日の業種別・企業別比率を確認します。",
    sourceLinks: [{ label: "JPX：TOPIX高配当40ファクトシート", href: "https://www.jpx.co.jp/english/markets/indices/factsheets/files/e_200_fac2_TOPIX%20div40.pdf" }, { label: "JPX：TOPIX", href: "https://www.jpx.co.jp/markets/indices/topix/" }],
  },
  "jreit-vs-global-listed-real-estate": {
    h2: "不動産市場と通貨が別に動く月の円額",
    body: "架空の一か月で国内J-REIT商品50万円が3％下落し、外貨建て世界不動産商品50万円が外貨で5％上昇、円換算係数だけが0.90倍になったとします。前者48万5,000円、後者50万円×1.05×0.90＝47万2,500円で、合計は95万7,500円、100万円との差はマイナス4万2,500円です。外国商品が実際にその通貨に完全連動するという意味ではありません。費用・配当・ヘッジを省いた仮例で、地域の建物分散と納付月の円資金を別に判定します。",
    sourceLinks: [{ label: "JPX：東証REIT指数", href: "https://www.jpx.co.jp/equities/products/reits/outline/index.html" }, { label: "LSEG：FTSE EPRA Nareit", href: "https://www.lseg.com/en/ftse-russell/indices/epra-nareit" }],
  },
  "india-stock-vs-emerging-markets-overlap": {
    h2: "新興国の中のインドと追加後の国別比率",
    body: "仮に新興国商品70万円のインド比率が20％、インド単独商品30万円のインド比率が100％なら、インド向け持分は14万円＋30万円＝44万円、合計100万円の44％です。既存70万円に新しい国が30万円増えたとは数えません。20％は実際のMSCIや投信の比率ではなく、指数会社・商品・確認日で変わります。インド以外の国への残り56万円も国別表で確認し、一国への集中を希望するかを先に決めます。",
    sourceLinks: [{ label: "MSCI：India Index", href: "https://www.msci.com/indexes/index/935600/msci-india-index" }, { label: "MSCI：Emerging Markets Index", href: "https://www.msci.com/indexes/index/891800/msci-emerging-markets-index" }],
  },
  "msci-world-quality-vs-momentum": {
    h2: "二つの因子で同じ企業に傾く額",
    body: "架空の組入表でQuality商品50万円中の企業Bが8％、Momentum商品50万円中の企業Bが12％なら、同じ企業Bへの合計は4万円＋6万円＝10万円です。合計100万円の10％で、因子名が二つでも独立した企業が二倍に増えたとは言えません。Qualityは財務指標、Momentumは過去の価格動向を使う選定ですが、両方に選ばれる企業はあり得ます。同じ基準日の組入表を使用し、過去の上位構成を将来の持分として固定せず、因子商品の追加理由と費用を確認します。",
    sourceLinks: [{ label: "MSCI：World Quality", href: "https://www.msci.com/indexes/index/702787/msci-world-quality-index" }, { label: "MSCI：World Momentum", href: "https://www.msci.com/indexes/index/703755/msci-world-momentum-index" }],
  },
  "nasdaq100-equal-weight-vs-standard": {
    h2: "均等化の直後と値動き後の偏り",
    body: "銘柄A・Bだけを取り出した架空の説明で、均等化直後の各持分を10万円ずつとし、Aだけが20％上昇、Bは変化なしなら、Aは12万円、Bは10万円でAの二銘柄内比率は12÷22≒54.5％です。『均等加重』でも見直し日から次の見直し日まで常時同率ではありません。実際のNASDAQ100 Equal Weightedは対象全銘柄で組入・見直しを行い、この二銘柄例は実指数のリターンではありません。実商品の見直し日、売買費用、通常指数との企業別持分差を同じ日付で調べます。",
    sourceLinks: [{ label: "Nasdaq：Equal Weighted指数方法書", href: "https://indexes.nasdaqomx.com/docs/methodology_NDXE.pdf" }],
  },
  "ftse-global-all-cap-vs-msci-acwi-imi": {
    h2: "入替える前に保有の重なりと費用を判定",
    body: "架空の移行案で既存のFTSE商品60万円を残してMSCI商品40万円を追加し、ある企業の各商品内比率がそれぞれ1％と1.5％なら、この企業への額は6,000円＋6,000円＝1万2,000円です。『小型株を含む全世界指数が二本あるからこの企業の分散先が二倍』とはなりません。分類や銘柄の違いは同じ日付の構成表で、商品の違いは費用と口座区分で別に見ます。全額入替えをする場合には売却時の税・売買費用も移行判断に含め、指数の過去成績だけで決めません。",
    sourceLinks: [{ label: "LSEG：FTSE Global Equity Index Series", href: "https://www.lseg.com/en/ftse-russell/indices/global-equity-index-series" }, { label: "MSCI：ACWI IMI", href: "https://www.msci.com/indexes/index/664204/msci-acwi-imi-index" }],
  },
  "us-tips-vs-nominal-treasury-notes": {
    h2: "米国物価を置いた単純比較の境目",
    body: "元本100ドルの説明用として、通常債の一年後額を104ドル、TIPS案を米国物価調整前102ドルと単純化すると、米国物価上昇率が3％なら後者は102×1.03＝105.06ドルです。二案が等しくなる米国物価上昇率は104÷102−1≒1.96％です。この例は価格変動、クーポン、税、満期の元本下限を省き、実際の二債券の利回りや投信の結果を示しません。日本円で学費を払うなら円転時の為替と売却日も加わり、この境目を日本のインフレ率や将来の投資推奨へ読み替えません。",
    sourceLinks: [{ label: "米国財務省：TIPS", href: "https://www.treasurydirect.gov/marketable-securities/tips/" }, { label: "米国財務省：Treasury Notes", href: "https://treasurydirect.gov/marketable-securities/treasury-notes/" }],
  },
  "short-vs-long-duration-bond-funds": {
    h2: "支払日に金利が動いた場合の概算感応度",
    body: "架空の商品資料で短期債ファンドの修正デュレーションを2年、長期債ファンドを8年とします。市場金利が一律1ポイント上がるとした小幅変化の一次近似では、それぞれ価格は約2％、約8％下落です。各50万円なら税・分配・凸性等を省いた合計は49万円＋46万円＝95万円となり、100万円から5万円の不足です。これは正確な基準価額予測ではなく、実際の金利曲線、信用、通貨、費用で結果は変わります。[納付月の現金](/guide/school-fees-staggered-payments)が必要なら、債券ファンドの『長期』という名称を期日の元本保証へ置き換えないでください。",
    sourceLinks: [{ label: "FINRA：Durationと金利変化", href: "https://syndication.finra.org/content/duration-what-interest-rate-hike-could-do-your-bond-portfolio" }, { label: "米国SEC：固定利付債券の金利リスク", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-86" }],
  },
};

export const PHASE27_CONTENT_IMPROVED_SLUGS = Object.keys(examples);

export function enrichPhase27Content(page: GuidePage): GuidePage {
  const example = examples[page.slug];
  return example ? { ...page, sections: [...(page.sections ?? []), example] } : page;
}
