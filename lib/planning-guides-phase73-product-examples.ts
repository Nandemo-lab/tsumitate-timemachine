import type { GuidePage, GuideSection } from "./guide-pages";

// These are deliberately hypothetical arithmetic examples. They do not copy
// historical return series or turn a past observation into a future return.
const MSCI_ACWI = {
  label: "MSCI：ACWI Index",
  href: "https://www.msci.com/indexes/index/892400/msci-acwi-index",
};
const SP500 = {
  label: "S&P Dow Jones Indices：S&P 500",
  href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/",
};
const NASDAQ100 = {
  label: "Nasdaq：NASDAQ-100 Index",
  href: "https://indexes.nasdaq.com/index/Overview/NDX",
};
const FANG_PLUS = {
  label: "ICE：NYSE FANG+ Index Methodology",
  href: "https://www.nyse.com/publicdocs/data/NYSE_FANGplus_Index_Methodology.pdf",
};
const TOPIX = {
  label: "JPX：TOPIX",
  href: "https://www.jpx.co.jp/english/markets/indices/topix/",
};
const LBMA_GOLD = {
  label: "LBMA：Gold Price benchmark",
  href: "https://www.lbma.org.uk/prices-and-data/lbma-gold-price",
};

const examples: Record<string, GuideSection> = {
  "fangplus-before-launch-backtest-boundary": {
    h2: "実商品で作れる60か月窓だけを数える",
    body: "架空に指数系列が120か月、連動投信の設定後系列が72か月ある場合、連続60か月窓は指数側で120−60＋1＝61本、投信側では72−60＋1＝13本です。投信の過去積立として比較できるのは後者の13本で、残る48本を商品実績へ足しません。13本は互いに多くの月を共有する観測であり、独立した将来予測13回でもありません。元本と終了月をそろえ、指数の公表前値は別欄の参考系列として表示します。",
    sourceLinks: [FANG_PLUS],
  },
  "fangplus-quarterly-reset-concentration": {
    h2: "均等化後から動いた比率を円額へ戻す",
    body: "FANG+連動商品30万円で、同じ確認日の企業Aが8％、企業Bが12％という架空の明細なら、相当額は2万4,000円と3万6,000円です。両社を毎日3万円ずつ持つとは扱いません。別のS&P500商品で企業Aを5万円持つなら、企業Aの家計合計は7万4,000円です。指数の四半期均等化という方法と、確認日の実商品明細、別商品との重複額を三段階に分けます。",
    sourceLinks: [FANG_PLUS, SP500],
  },
  "nasdaq100-financial-exclusion-bank-balance": {
    h2: "銀行株の追加を地域分散と数えない",
    body: "NASDAQ100連動商品80万円へ銀行株商品20万円を追加する架空例では、投資総額は100万円、追加した金融株相当は20％です。二本とも米国株を対象にするなら、商品が二本になっても米国外資産が20万円増えたことにはなりません。NASDAQ100側の企業を事業内容だけで金融株と再分類せず、指数の非金融という採用条件と、追加商品の正式な業種・地域明細を同じ基準日で確認します。",
    sourceLinks: [NASDAQ100, SP500],
  },
  "nasdaq100-us-listing-vs-country-exposure": {
    h2: "上場市場・国分類・売上地域を三つに分ける",
    body: "NASDAQ100連動商品100万円について、架空に指数提供者の国分類が米国90万円・米国外10万円、組入企業の売上地域集計が米国55万円相当・米国外45万円相当でも、後者を国別投資額45万円とは呼びません。企業の本拠と売上先は別の属性です。さらに円建て商品の評価額は為替でも動きます。国別配分には同日付の公式な指数・商品分類を使い、売上地域は企業収益の偏りを見る補助情報として別表に残します。",
    sourceLinks: [NASDAQ100, MSCI_ACWI],
  },
  "acwi-us-plus-sp500-company-doublecount": {
    h2: "米国比率を追加後の総額で計算する",
    body: "ACWI連動商品120万円のうち米国企業相当を仮に60％と置くと72万円です。ここへS&P500連動商品80万円を追加すれば、米国大型株を中心とする相当額は少なくとも72万円＋80万円＝152万円、総額200万円の76％です。60％は実際のACWI比率ではない説明用仮定で、企業重複や費用も省略しています。追加前の60％をそのまま家計全体の米国比率として残さず、同日付の組入明細で企業別円額を再集計します。",
    sourceLinks: [MSCI_ACWI, SP500],
  },
  "acwi-country-classification-changes": {
    h2: "古い国比率を現在残高へ掛けない差額例",
    body: "ACWI連動商品の現在残高が150万円で、日本株比率を古い資料の5％で置けば7万5,000円、同日の確認資料が仮に6％なら9万円で、集計差は1万5,000円です。5％と6％は実際の比率ではありません。国分類の見直しだけでなく株価・為替・企業入替えでも比率は変わるため、古い比率×現在残高を現在の保有額とは表示しません。比較日を一つに固定し、資料日が違う場合は暫定値として分けます。",
    sourceLinks: [MSCI_ACWI],
  },
  "topix-float-adjustment-personal-holdings": {
    h2: "TOPIX内の持分と個別株を合算する",
    body: "TOPIX連動商品100万円で企業Xの実商品内比率が確認日に仮に1.5％なら、X相当は1万5,000円です。同じ企業の個別株10万円を持つ家計ではXの合計は11万5,000円、株式総額110万円の約10.5％です。個別株10万円だけを分子にした9.1％では既存の投信内持分を落とします。1.5％は説明用仮定で、JPXの指数比率を実商品の保有比率へ無条件に置き換えません。",
    sourceLinks: [TOPIX],
  },
  "topix-and-acwi-japan-overlay": {
    h2: "全世界内の日本株と追加額を一つにする",
    body: "ACWI連動商品120万円の日本株相当を仮に5％とすると6万円です。TOPIX連動商品30万円を追加した家計の日本株相当は36万円、株式総額150万円の24％です。TOPIXを追加した30万円だけで20％と計算すると、全世界商品内の6万円を落とします。5％は説明用であり、実際は両商品の同日付明細、追跡差、費用を確認します。円建て表示だけを理由に外国株部分の為替影響を除外しません。",
    sourceLinks: [MSCI_ACWI, TOPIX],
  },
  "gold-benchmark-usd-yen-fund-nav": {
    h2: "ドル金価格と円換算を掛け合わせる",
    body: "ドル建て金価格が架空に8％上がる一方、1ドル150円から135円へ円高になった単純例では、円換算の倍率は1.08×135÷150＝0.972で、費用前でも約2.8％下がります。ドル建ての＋8％を円建て金投信の成果へそのまま移せません。実商品では基準価額の算定時点、為替ヘッジ、保有構造、費用、ETFなら市場価格との差も加わるため、公式な円建て商品系列を同じ月で確認します。",
    sourceLinks: [LBMA_GOLD],
  },
  "gold-hedge-cost-vs-currency-benefit": {
    h2: "ヘッジ効果と費用を別の仮定にする",
    body: "金価格が外貨建てで架空に8％上昇し、為替影響を単純化して0％、ヘッジ等の費用影響を仮に年1.2％と置く感度例なら、概算は8％−1.2％＝6.8％です。一方、ヘッジなしを前の円高例で計算すると約−2.8％です。これは将来の二商品実績予測ではなく、条件を分離する算数です。実際のヘッジ効果を完全な0％とせず、費用が基準価額へ反映済みなら同じ1.2％を再控除しません。",
    sourceLinks: [LBMA_GOLD],
  },
  "sp500-nasdaq100-common-company-yen": {
    h2: "共通企業の家計内比率を出す",
    body: "S&P500連動商品60万円で企業Xが仮に5％、NASDAQ100連動商品40万円で同社が10％なら、X相当は3万円＋4万円＝7万円、株式100万円の7％です。S&P500だけの比率5％やNASDAQ100だけの10％を家計全体の比率にしません。5％・10％は説明用で、両指数と実商品の組入比率は変わります。同じ基準日の実商品明細へ評価額を掛け、通貨・費用・分配の条件も別に記録します。",
    sourceLinks: [SP500, NASDAQ100],
  },
  "fangplus-and-gold-not-offset-guarantee": {
    h2: "片方の上昇で全損失を埋めるとは置かない",
    body: "架空にFANG+連動資産60万円が30％下落し、金連動資産40万円が10％上昇したなら、期末は42万円＋44万円＝86万円で、合計は14％下落です。金が上昇しても株式側の損失を全て相殺するとは限りません。反対に両方が同時に下がる月も排除できません。この数値は過去実績でも将来仮定の推奨値でもなく、必要月の現金不足を資産別の印象ではなく合計円額で確認する例です。",
    sourceLinks: [FANG_PLUS, LBMA_GOLD],
  },
};

export const PHASE73_PRODUCT_IMPROVED_SLUGS = Object.keys(examples);

export function enrichPhase73ProductExample(page: GuidePage): GuidePage {
  const example = examples[page.slug];
  return example ? { ...page, sections: [...(page.sections ?? []), example] } : page;
}
