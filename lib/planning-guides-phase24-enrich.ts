import type { GuidePage, GuideSection } from "./guide-pages";

// All weights, prices, balances and return paths here are invented arithmetic.
// They are neither index constituent data nor product performance observations.
const examples: Record<string, GuideSection> = {
  "acwi-vs-acwi-ex-japan": {
    h2: "国内株を別に持つときの円額を計算する",
    body: "説明用にACWI連動商品100万円の日本株比率を仮に5％とし、国内株投信20万円も保有するなら、日本株への円建て配分は5万円＋20万円＝25万円、全体120万円の約20.8％です。ACWI ex Japan連動商品100万円に国内株20万円を合わせる別案なら、指数対象の区分だけでみた日本株は20万円／120万円＝約16.7％です。5％は実際の指数・商品の現在比率ではありません。現に買う商品の同日付の国別構成と費用を確認し、二案で日本株を何万円にしたいかを先に決めます。[商品確認表](/tools/product-check)で参照指数も照合できます。",
    sourceLinks: [{ label: "MSCI：ACWI", href: "https://www.msci.com/indexes/index/892400/msci-acwi-index" }, { label: "MSCI：ACWI ex Japan", href: "https://www.msci.com/indexes/index/899904/msci-acwi-ex-japan-index" }],
  },
  "acwi-vs-msci-world-emerging-markets": {
    h2: "新興国を含む円額と投資先の重複を分ける",
    body: "説明用にACWI連動商品80万円の新興国比率を仮に10％とし、MSCI World連動商品20万円を足すと、新興国の円額は8万円、二商品の合計100万円の8％です。World側に新興国がないため『二本で新興国が20％』とは計算しません。一方で先進国部分は両方に含まれます。10％は公式の現時点構成比ではなく計算の仮定です。国別の最新比率と実商品が追う指数・基準日を照合し、新興国の額を増やしたいのか、先進国の既存保有を増やしたいのかを分けます。[商品条件](/tools/product-check)へ個別の参照先を記録します。",
    sourceLinks: [{ label: "MSCI：ACWI", href: "https://www.msci.com/indexes/index/892400/msci-acwi-index" }, { label: "MSCI：World", href: "https://www.msci.com/indexes/index/990100/msci-world-index" }],
  },
  "topix-vs-nikkei225-weighting": {
    h2: "同じ一社でも家計の持分は足し算で変わる",
    body: "ある会社の組入比率を説明用にTOPIX商品で3％、日経平均商品で8％と仮定します。TOPIX商品60万円・日経平均商品40万円なら、その会社の保有額は60万円×3％＋40万円×8％＝5万円、株式計100万円の5％です。銘柄数を足して二倍の分散とは読めません。両指数の採用銘柄と重み付け方式は異なり、この3％・8％は実際の指数値ではありません。同じ基準日の実商品組入表で金額を再計算し、特定会社への集中と商品費用を別々に判断します。",
    sourceLinks: [{ label: "JPX：TOPIX", href: "https://www.jpx.co.jp/markets/indices/topix/" }, { label: "日経指数：日経平均株価", href: "https://indexes.nikkei.co.jp/nkave/index/profile?idx=nk225" }],
  },
  "sp500-vs-us-total-market-scope": {
    h2: "全市場への追加額を小型株の追加額と混同しない",
    body: "S&P500連動商品80万円に、S&P TMI連動商品20万円を加える架空の家計です。仮に後者の中小・超小型株部分が15％なら、その追加額は20万円×15％＝3万円で、残り17万円は大型株などの既存範囲にも重なります。『20万円を小型株へ追加した』とは表示しません。15％は商品組入の現時点数値ではなく説明用です。小型株だけが目的なら、購入する指数に含まれる企業規模、比率の基準日、費用を交付目論見書で確認してください。",
    sourceLinks: [{ label: "S&P DJI：S&P TMIとS&P500の対象", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-total-market-index-tmi/" }],
  },
  "nasdaq100-vs-composite-scope": {
    h2: "ニュースの指数騰落を口座の損益に代入しない",
    body: "同じ期間にニュースのNasdaq Compositeが仮に3％上がり、自分のNASDAQ100連動投信の円建て基準価額が仮に1％下がったとします。期首100万円なら、前者の指数変化を機械的に掛けた額は103万円、後者の基準価額変化を掛けた参考額は99万円で差は4万円です。この4万円をすべて為替や費用の影響と断定できません。指数の対象範囲、配当の扱い、円換算、商品費用が違うためです。数値は実績ではありません。保有商品の参照指数の正式名称と、比較する同じ日付の実際の基準価額を先に確認します。",
    sourceLinks: [{ label: "Nasdaq：Composite", href: "https://www.nasdaq.com/products/global-indexes/nasdaq-composite" }, { label: "Nasdaq：NASDAQ100", href: "https://indexes.nasdaq.com/Index/Overview/NDX" }],
  },
  "ftse-all-world-vs-global-all-cap": {
    h2: "小型株を含む商品に買い足す額を分解する",
    body: "FTSE All-World連動商品50万円とGlobal All Cap連動商品50万円を同時に持つ架空例で、後者の小型株比率を仮に10％と置きます。新たな小型株は5万円で、商品全体100万円の5％です。Global All Cap側の残り45万円は大型・中型株の範囲なので、後者50万円の全額を『小型株の追加』とは数えません。10％は指数の最新値でも特定商品の組入比率でもありません。実際の組入資料で同じ日付の規模別比率を確認し、企業規模を広げることと商品を二本保有することを分けます。",
    sourceLinks: [{ label: "LSEG：FTSE Global Equity Index Series", href: "https://www.lseg.com/en/ftse-russell/indices/global-equity-index-series" }],
  },
  "target-date-fund-vs-fixed-allocation": {
    h2: "退職年の商品比率を家計全体へ戻す",
    body: "架空の退職年に、ターゲットデート型の評価額200万円で株式比率40％、別の株式投信100万円も保有する場合、株式の円額は80万円＋100万円＝180万円、金融資産300万円の60％です。商品単体の40％を家計全体の株式比率と読みません。同じ年名の商品でも目標年の前後で配分が変わる時期や費用は異なります。40％は実商品比率ではなく仮定です。退職初年度の生活費として現金を分けるなら、投資額と別に置き、[取り崩し試算](/tools/withdrawal)の初期資産と毎月不足額を実際の家計条件で確認します。",
    sourceLinks: [{ label: "米国SEC：ターゲットデート型の配分経路と費用", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/target-date-funds-investor-bulletin" }],
  },
  "mortgage-prepayment-vs-investment-budget": {
    h2: "繰上返済後の現金と積立変更月を分ける",
    body: "手元現金100万円から70万円を繰上返済し、残り30万円を5か月後の学費へ残す架空例では、投資計画の追加初期資産は0円です。返済額軽減型を借入先で試算して月5,000円の減額を確認できた場合だけ、変更後12か月の家計余力を最大6万円（月5,000円×12回）増やす別案を置きます。期間短縮型で月返済が変わらないなら、翌月から月5,000円を新規積立へ足しません。金利、手数料、税制、完済日は個別契約によるため、この例は利息節約額を推定していません。[三計画比較](/tools/compare-plans)の初期額と変更年を現金台帳の月順に合わせます。",
    sourceLinks: [{ label: "住宅金融支援機構：繰上返済の試算", href: "https://www.simulation.jhf.go.jp/henkou/" }],
  },
  "world-government-bonds-vs-global-stocks": {
    h2: "別資産でも円換算で同時に減る例",
    body: "説明用に世界国債の現地通貨での価格・利子込み係数を1.02、全世界株式の係数を1.05、同じ期間の円換算係数を0.90と仮定します。費用とヘッジを除けば、円換算の変化は国債1.02×0.90−1＝−8.2％、株式1.05×0.90−1＝−5.5％です。『国債と株式だから片方は円で必ず上がる』とは言えません。仮の数字は指数や投信の実績ではなく、実商品では通貨構成、円換算時点、ヘッジと費用が違います。教育費の支払月に売らずに済む円現金を別に確認します。",
    sourceLinks: [{ label: "LSEG：FTSE World Government Bond Index", href: "https://www.lseg.com/en/ftse-russell/indices/world-government-bond-index" }, { label: "MSCI：ACWI", href: "https://www.msci.com/indexes/index/892400/msci-acwi-index" }],
  },
  "gold-physical-etf-vs-futures": {
    h2: "同じ金のニュースでも実商品差を分解する",
    body: "同じ月に金現物のドル建て参考価格が仮に5％上がり、円建ての現物裏付けETFの基準価額が2％、金先物を使う商品の基準価額が1％上がったとします。期首の評価額がそれぞれ100万円なら、期末の参考評価額は102万円と101万円ですが、その1万円差をすべて先物の乗換え費用と呼べません。ヘッジ方針、円換算日、売買価格と基準価額の差、保有費用も確認が必要です。数値は架空であり、実商品の月次系列を転載していません。各目論見書で保管資産・先物契約の利用方法を照合し、[商品条件表](/tools/product-check)に違いを記録します。",
    sourceLinks: [{ label: "World Gold Council：金現物ETFと先物", href: "https://www.gold.org/goldhub/how-to-invest" }],
  },
};

export const PHASE24_CONTENT_IMPROVED_SLUGS = Object.keys(examples);

export function enrichPhase24Content(page: GuidePage): GuidePage {
  const example = examples[page.slug];
  return example ? { ...page, sections: [...(page.sections ?? []), example] } : page;
}
