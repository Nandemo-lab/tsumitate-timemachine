import type { GuidePage, GuideSection } from "./guide-pages";

// Invented examples only. No benchmark data, issuer returns or user series.
const examples: Record<string, GuideSection> = {
  "fangplus-before-launch-backtest-boundary": {
    h2: "指数の遡及月を購入可能な月数へ足さない",
    body: "架空に指数の遡及表示が2015年からあり、連動投信の購入可能な月次実績が2020年からなら、2015～2019年の60か月はその投信の保有実績ではありません。2018年開始の5年間積立結果を『当該投信で購入した結果』として作らず、二商品に共通する購入可能月から窓を取ります。年度は実商品の設定日ではない説明用です。[端末内月次比較](/tools/own-data)ではライセンスを確認した実商品系列だけを扱い、遡及指数を将来成功確率へ使いません。",
    sourceLinks: [{ label: "ICE：NYSE FANG+指数方法書", href: "https://www.nyse.com/publicdocs/data/NYSE_FANGplus_Index_Methodology.pdf" }],
  },
  "fangplus-quarterly-reset-concentration": {
    h2: "再均等化後の一社上昇で比率は変わる",
    body: "10社が各10万円、計100万円という架空の再均等化直後に、企業Aだけ50％上がり他9社が変わらなければ、Aは15万円、全体は105万円で比率は15÷105≒14.3％です。四半期見直しまで『常時10％』とはなりません。実際の商品は株価以外に組替え・費用・為替等があり、50％は実績ではありません。S&P500と併用するならAの持分を両商品から合算し、同日の明細を確かめます。",
    sourceLinks: [{ label: "ICE：NYSE FANG+指数方法書", href: "https://www.nyse.com/publicdocs/data/NYSE_FANGplus_Index_Methodology.pdf" }],
  },
  "nasdaq100-financial-exclusion-bank-balance": {
    h2: "銀行株の追加は米国株全体の下落余地を消さない",
    body: "架空のNASDAQ100商品80万円に銀行株20万円を足し、前者が10％、後者が40％下落するストレス条件では72万円＋12万円＝84万円、元本100万円との差は16万円です。非金融の指数へ銀行を足すと業種が広がっても、株式100万円を保有する点は同じです。これは市場の実相関や今後の予測ではありません。学費期限にこの損失を補える現金を別に確認します。",
    sourceLinks: [{ label: "Nasdaq：NASDAQ100の非金融企業条件", href: "https://indexes.nasdaq.com/index/Overview/NDX" }],
  },
  "nasdaq100-us-listing-vs-country-exposure": {
    h2: "上場市場と企業国分類を二列で集計",
    body: "架空のNASDAQ100商品100万円のうち、米国外に分類される企業群への組入を8％と仮定すると、その企業群の持分は8万円です。Nasdaq上場だから100万円全額を『米国企業の株式』として国別台帳へ入れると、この8万円の国分類を見落とします。一方、米ドル建て表示だから8万円だけに為替がかかるわけでもありません。8％は実指数の構成比ではなく、企業の本拠・指数の国分類・収益地域を同一視せず最新の保有資料で確認します。",
    sourceLinks: [{ label: "Nasdaq：NASDAQ100の国内外企業", href: "https://indexes.nasdaq.com/index/Overview/NDX" }],
  },
  "acwi-country-classification-changes": {
    h2: "古い国別比率と現在の残高を掛け合わせない",
    body: "説明用に全世界商品100万円の国A比率が古い資料では5％、現在の保有資料では7％なら、同じ100万円を固定した国A持分の見積りは5万円から7万円へ変わります。差2万円を『新しく積み立てた国A元本』や確定利益とは呼びません。市場分類、企業の入替え、株価・為替による比率変化を日付ごとに記録し、過去の構成を現在の家計へ固定しません。",
    sourceLinks: [{ label: "MSCI：ACWI指数の対象", href: "https://www.msci.com/indexes/index/892400/msci-acwi-index" }],
  },
  "topix-float-adjustment-personal-holdings": {
    h2: "指数内の一社持分に個別株を足す",
    body: "架空のTOPIX商品100万円で企業Bの実商品内比率が5％ならB持分は5万円です。B株を個別に10万円買えば、保有合計110万円のB持分は15万円、約13.6％となります。TOPIXの浮動株調整比率と実商品内比率は同一と決めず、5％は実測ではありません。個別株の単元株・株主優待と投信内の間接保有を混ぜず、企業集中額だけを同日に合算します。",
    sourceLinks: [{ label: "JPX：TOPIXと浮動株調整", href: "https://www.jpx.co.jp/english/markets/indices/topix/" }],
  },
  "gold-benchmark-usd-yen-fund-nav": {
    h2: "ドルの金価格と円の受取額を順に掛ける",
    body: "架空にドル建て金指標が10％上がり、同時に円高でドルの円換算係数が0.90倍なら、手数料等を除く円建ての単純な変化係数は1.10×0.90＝0.99でマイナス1％です。ドルで10％の上昇を円での10％の利益へ直結しません。実際の金投信は指標の取得権利、基準価額の算出時点、費用・ヘッジ・価格差が加わり、ここに金の過去系列を収録していません。",
    sourceLinks: [{ label: "LBMA：Gold Priceの指標", href: "https://www.lbma.org.uk/prices-and-data/lbma-gold-price" }],
  },
  "monthly-close-drawdown-limit": {
    h2: "月末だけの最大下落と月中の安値を区別",
    body: "架空の月末値が100→80→90なら、観測できる月末ピークからの最大下落率は20％です。しかし二月目の月中に仮に60を付けて80で終えたなら、日中の最大下落率は40％にもなり得ます。月次系列しかないとき60を実測したと主張せず、日次リスクを20％と断定もしません。月次の下落と積立残高の元本割れは入金の影響も異なるため[端末内比較](/tools/own-data)の表示条件を確認します。",
    sourceLinks: [{ label: "S&P DJI：指数方法と観測頻度", href: "https://www.spglobal.com/spdji/en/research-insights/index-literacy/methodology-matters/" }],
  },
  "underwater-months-total-vs-streak": {
    h2: "赤字月が途切れると連続月数は戻る",
    body: "架空の5か月の積立評価額がその時点の累計元本を下回ったかを順に『下、上、下、下、上』と置きます。この場合、元本割れ月の合計は3か月ですが最長連続は2か月です。合計3か月を『3か月連続で元本割れした』とは表示しません。月末評価を使うなら月中の損失日数は分からず、支払月に現金が必要ならその月の円評価額を別に確認します。",
    sourceLinks: [{ label: "米国SEC：定額投資と価格変動", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging" }],
  },
  "index-recovery-vs-savings-breakeven": {
    h2: "指数が高値へ戻る前に積立残高が元本へ戻る例",
    body: "株価が100円のとき1口を100円で買い、80円に下がった月にもう1口を80円で買う架空例なら、累計元本180円で2口です。その後価格が90円なら残高は90円×2＝180円で累計元本と同額ですが、価格は前の高値100円へ戻っていません。毎月の購入時点と口数を省くと二つの回復を混同します。税・費用・実商品の購入口数を省いた概念例で、実市場の回復月や将来確率を示しません。",
    sourceLinks: [{ label: "米国SEC：Dollar-Cost Averaging", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging" }],
  },
};

export const PHASE31_CONTENT_IMPROVED_SLUGS = Object.keys(examples);
export function enrichPhase31Content(page: GuidePage): GuidePage {
  const example = examples[page.slug];
  return example ? { ...page, sections: [...(page.sections ?? []), example] } : page;
}
