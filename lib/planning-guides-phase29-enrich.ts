import type { GuidePage, GuideSection } from "./guide-pages";

// Explicitly invented composition, rate and market scenarios; no history data.
const examples: Record<string, GuideSection> = {
  "msci-acwi-screened-vs-acwi": {
    h2: "除外型を足しても元の保有企業は消えない",
    body: "仮にACWI商品70万円に企業Aが2％含まれ、Screened商品30万円では企業Aが除外されて0％なら、二本保有後の企業Aへの額は1万4,000円＋0円＝1万4,000円です。全額100万円をScreened商品へ入れ替えた案の0円とは違います。2％と除外対象は実際の構成ではありません。投資方針上その企業への持分をゼロにしたいなら、既存ACWI保有を残すかを先に決め、実商品の同日組入と売却時の税・費用を確認します。",
    sourceLinks: [{ label: "MSCI：ACWI Screened", href: "https://www.msci.com/indexes/index/722376/msci-acwi-screened-index" }, { label: "MSCI：ACWI", href: "https://www.msci.com/indexes/index/892400/msci-acwi-index" }],
  },
  "jpx-prime150-vs-topix": {
    h2: "選定企業を足した後の個別持分",
    body: "架空の同一企業がTOPIX商品60万円内で3％、JPX Prime150商品40万円内で8％なら、同社への持分は1万8,000円＋3万2,000円＝5万円、総額100万円の5％です。二指数に採用されたから企業数が二倍になるわけではありません。ROEや株価純資産倍率など選定条件を満たすことも、同社の将来収益の保証ではありません。確認日を揃えた保有明細と商品費用で、上乗せする理由を判定します。",
    sourceLinks: [{ label: "JPX：JPX Prime150", href: "https://www.jpx.co.jp/markets/indices/jpx-prime150/index.html" }],
  },
  "jreit-vs-topix-stock": {
    h2: "二資産が同時に下がる場合の支払余力",
    body: "家賃の支払月に国内REIT50万円が仮に10％下落しTOPIX株式50万円が5％下落するなら、二商品の評価額合計は45万円＋47万5,000円＝92万5,000円です。二商品に分けても元の100万円を確保したとは言えず、25万円の家賃支払に同じ月の分配金を二重に足しません。これは実際の価格相関ではなく同時下落を調べる架空ストレス条件です。支払日までの現金化可否と費用を別に確認します。",
    sourceLinks: [{ label: "JPX：東証REIT", href: "https://www.jpx.co.jp/equities/products/reits/outline/index.html" }, { label: "JPX：TOPIX", href: "https://www.jpx.co.jp/markets/indices/topix/" }],
  },
  "personal-jgb-floating10-vs-fixed35": {
    h2: "利率が変わる半年と固定の半年を別計算",
    body: "架空の元本100万円で、変動10年の税引前適用利率を前半半年1.0％・後半半年2.0％、固定型を通年1.5％と置く単純例なら、前者の年内利息は5,000円＋1万円＝1万5,000円、後者は7,500円＋7,500円＝1万5,000円です。実際の発行条件、最低金利、利払日、税、通常の中途換金調整を省いた比較で、今後の利率推移ではありません。学費支払日が発行後1年より前なら、利息が同額でも通常の中途換金条件に合わない点を先に確認します。",
    sourceLinks: [{ label: "財務省：個人向け国債の種類", href: "https://www.mof.go.jp/jgbs/individual/kojinmuke/main/guide/index.html" }],
  },
  "msci-acwi-vs-acwi-ex-us": {
    h2: "米国を除く商品を足しても米国比率はゼロにならない",
    body: "架空のACWI商品60万円の米国比率を60％、ACWI ex USA商品40万円の米国比率を0％とすれば、米国への額は36万円、総額100万円の36％です。既存ACWIを売らずに米国除く商品を追加しても米国投資は続きます。60％は指数・実商品の現在比率ではありません。米国を完全に除く目的なのか比率を下げる目的なのかを決め、同日の組入、購入と既存保有の売却税を別に確認します。",
    sourceLinks: [{ label: "MSCI：ACWI", href: "https://www.msci.com/indexes/index/892400/msci-acwi-index" }, { label: "MSCI：ACWI ex USA", href: "https://www.msci.com/indexes/index/899901/msci-acwi-ex-usa-index" }],
  },
  "acwi-ex-us-imi-vs-acwi-ex-us": {
    h2: "米国外に小型株を追加したときの全体比率",
    body: "架空の家計で米国株60万円と米国外ACWI ex USA IMI商品40万円を持ち、後者の小型株比率を仮に12％とすれば、家計全体の米国外小型株持分は4万8,000円、総額100万円の4.8％です。『小型株を含む』ことと家計全体の12％を小型株にしたことは異なります。MSCI ACWI ex USAとの比較では対象企業規模と実商品の小型株比率を同じ日で確認し、12％を実指数の比率としません。",
    sourceLinks: [{ label: "MSCI：ACWI ex USA IMI", href: "https://www.msci.com/indexes/index/664211/msci-acwi-ex-usa-imi-index" }, { label: "MSCI：ACWI ex USA", href: "https://www.msci.com/indexes/index/899901/msci-acwi-ex-usa-index" }],
  },
  "msci-world-small-cap-vs-world": {
    h2: "追加した小型株の割合を家計総額で確認",
    body: "架空の先進国株式100万円をWorld商品85万円・World Small Cap商品15万円に分けるなら、説明上の小型株商品への配分は15％です。『小型株を追加したから先進国以外の地域に15万円分散した』とは言えません。大型・中型から小型への構成変更や個別商品の組入方法によって実際の企業・国比率は変わります。分散目的を国の追加と企業規模の追加で分け、同日資料と費用を照合します。",
    sourceLinks: [{ label: "MSCI：World Small Cap", href: "https://www.msci.com/indexes/index/106230/msci-world-small-cap-index" }, { label: "MSCI：World", href: "https://www.msci.com/indexes/index/990100/msci-world-index" }],
  },
  "msci-usa-vs-sp500-selection": {
    h2: "米国大型株を二指数で持つ場合の重複",
    body: "同じ米国企業Cが架空のMSCI USA商品40万円の4％、S&P500商品60万円の3％なら、企業Cへの合計は1万6,000円＋1万8,000円＝3万4,000円、総額100万円の3.4％です。対象企業数が異なっても企業Cは二つの異なる投資先にはなりません。4％と3％は実際の指数構成ではなく、両指数の採用基準と商品の保有比率を同日で確認してください。円建て商品の費用と設定日も比較します。",
    sourceLinks: [{ label: "MSCI：USA Index", href: "https://www.msci.com/indexes/index/984000/msci-usa-index" }, { label: "S&P DJI：S&P500", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/" }],
  },
  "japan-inflation-linked-jgb-vs-personal-jgb": {
    h2: "物価調整額と円で使える金額を分ける",
    body: "説明用に物価連動国債の調整前の想定元本100万円に対応する物価指数が2％上がる単純例なら、利子・税・売買価格を除いた調整後元本のイメージは102万円です。一方、個人向け国債の元本100万円を同じ2％で自動増額する仕組みではありません。ただし日本の物価指数が2％上昇したら投資家が必ず102万円を途中売却で受け取れるという意味でもありません。発行条件、購入方法、売却市場価格、必要な学費の月を分けて確認します。",
    sourceLinks: [{ label: "財務省：物価連動国債の商品設計", href: "https://www.mof.go.jp/jgbs/topics/bond/10year_inflation-indexed/syouhinsekkei.htm" }, { label: "財務省：個人向け国債", href: "https://www.mof.go.jp/jgbs/individual/kojinmuke/main/guide/index.html" }],
  },
  "historical-exit-month-selection-bias": {
    h2: "同じ積立開始月でも出口を選ぶと比較が変わる",
    body: "第三者実績を使わない架空例で、ある月末の積立資産が100万円、翌月に80万円、さらに翌月に90万円と変わるなら、最初と最後の月だけ示すと中間の20万円下落が見えません。学費の支払月が中間なら使える評価額は80万円です。都合のよい終了月だけ事後選択して利益を提示せず、比較対象の終了月と期間を先に固定します。実データの権利を確認した系列だけを[端末内比較](/tools/own-data)で使い、共有URLに月次率を入れません。",
    sourceLinks: [{ label: "米国SEC：投資信託の実績表示とリスク", href: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs/mutual-funds" }],
  },
};

export const PHASE29_CONTENT_IMPROVED_SLUGS = Object.keys(examples);

export function enrichPhase29Content(page: GuidePage): GuidePage {
  const example = examples[page.slug];
  return example ? { ...page, sections: [...(page.sections ?? []), example] } : page;
}
