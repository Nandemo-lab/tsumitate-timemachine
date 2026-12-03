import type { GuidePage, GuideSection } from "./guide-pages";

// All amounts and weights below are hypothetical arithmetic. Official links
// support index scope only; the examples are not current constituent data.
const MSCI_EM_EX_CHINA = { label: "MSCI：Emerging Markets ex China", href: "https://www.msci.com/indexes/index/139037/msci-emerging-markets-ex-china-index" };
const MSCI_JAPAN = { label: "MSCI：Japan Index", href: "https://www.msci.com/indexes/index/939200/msci-japan-index" };
const SP400 = { label: "S&P DJI：S&P MidCap 400", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-400/" };
const SP600 = { label: "S&P DJI：S&P SmallCap 600", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-600/" };
const DOW = { label: "S&P DJI：Dow Jones Industrial Average", href: "https://www.spglobal.com/spdji/en/indices/equity/dow-jones-industrial-average/" };
const MSCI_WORLD_EX_US = { label: "MSCI：World ex USA Index", href: "https://www.msci.com/indexes/index/991000/msci-world-ex-usa-index" };
const MSCI_ACWI_IMI = { label: "MSCI：ACWI IMI Index", href: "https://www.msci.com/indexes/index/664204/msci-acwi-imi-index" };
const SP500_TECH = { label: "S&P DJI：S&P 500 Information Technology", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500-information-technology-sector/" };
const TOPIX_SERIES = { label: "JPX：TOPIX New Index Series", href: "https://www.jpx.co.jp/english/markets/indices/line-up/files/e_mei2_12_size.pdf" };

const decisions: Record<string, GuideSection> = {
  "msci-em-ex-china-vs-em": {
    h2: "追加と入替えで中国株の円額が違う",
    body: "中国を含む新興国商品を20万円持ち、その中国比率を説明用に25％とすると中国株相当は5万円です。別資金20万円で中国除く商品を追加しても、中国株相当は5万円のまま、全体40万円の12.5％になります。一方、元の商品20万円を売って中国除く商品へ全額入れ替える仮定なら中国株相当は0円です。比率低下と保有額削減を分け、売却時の税・費用と既存全世界株内の中国持分も別に確認します。",
    sourceLinks: [MSCI_EM_EX_CHINA],
  },
  "msci-japan-vs-topix-size": {
    h2: "値動き後の比率を新規入金だけで戻す",
    body: "MSCI Japan連動70万円、TOPIX連動30万円の架空配分が、値動き後に75万円と25万円になったとします。次の10万円を全てTOPIX側へ入れると75万円対35万円、合計110万円に対して約68.2％対31.8％となり、70対30へ完全には戻りません。売却せず70対30へ戻すなら、追加後総額110万円のTOPIX目標は33万円なので、TOPIXへ8万円、MSCI Japanへ2万円という計算です。実商品の共通企業と費用は別に確認します。",
    sourceLinks: [MSCI_JAPAN],
  },
  "sp400-vs-sp500-us-midcap": {
    h2: "二つの下落率を足さず家計全体へ加重する",
    body: "大型株80万円・中型株20万円の架空配分で、大型株商品が10％、中型株商品が25％下がると、期末は72万円＋15万円＝87万円、全体では13％下落です。−10％と−25％を足した−35％でも、単純平均の−17.5％でもありません。中型株側の損失5万円と大型株側の8万円を円額で合算します。二本とも米国株であること、実商品の費用・為替を残して、企業規模の違いだけを国際分散と呼びません。",
    sourceLinks: [SP400],
  },
  "sp600-vs-sp400-size": {
    h2: "売却せず次回入金で規模配分を調整する",
    body: "小型株8万円・中型株12万円を持ち、二つを50対50へ近づけたい架空例では、次の4万円を小型株へ全額入れると12万円対12万円になります。4万円を半分ずつ入れると10万円対14万円で目標から離れたままです。これは価格変動を無視した入金時点の算数で、常に小型株へ入れる助言ではありません。実際は米国大型株を含む全資産、商品費用、売買・税、次回入金までの値動きも確認します。",
    sourceLinks: [SP600, SP400],
  },
  "dow30-vs-sp500-weighting": {
    h2: "共通企業を指数値でなく商品内円額で足す",
    body: "S&P500連動商品90万円で企業Aの実商品内比率が仮に4％、NYダウ連動商品30万円で同社が8％なら、企業A相当は3万6,000円＋2万4,000円＝6万円、合計120万円の5％です。NYダウの指数水準や企業Aの株価そのものを保有比率として掛けません。価格加重・時価総額加重という指数方法を確認した上で、実商品の同日付明細、円換算、配当・費用を使います。",
    sourceLinks: [DOW],
  },
  "msci-world-ex-us-vs-world": {
    h2: "米国除く商品を足しても既存の米国持分は残る",
    body: "MSCI World連動商品120万円の米国比率を説明用に65％とすると、米国株相当は78万円です。World ex USA連動商品80万円を追加した後も米国株相当は78万円で、全体200万円の39％です。追加前の65％から比率は下がりますが、米国株を売ったわけではありません。Worldを売却して二商品へ配分し直す案とは、税・費用・対象企業も含めて別の操作として記録します。",
    sourceLinks: [MSCI_WORLD_EX_US],
  },
  "msci-world-vs-acwi-imi-universe": {
    h2: "新興国と小型株の重複を包除して数える",
    body: "ACWI IMI連動商品40万円について、新興国比率を仮に12％、小型株比率を14％、両方に該当する新興国小型株を3％とします。『新興国または小型株』は12＋14−3＝23％、円額は9万2,000円です。12％と14％をそのまま足した10万4,000円では重複3％分を二度数えます。数値は説明用で、実際は同日付の地域×規模の構成表と商品追随方法を確認します。",
    sourceLinks: [MSCI_ACWI_IMI],
  },
  "sp500-tech-vs-sp500-parent": {
    h2: "技術株下落が家計全体へ与える額を分ける",
    body: "S&P500連動100万円の情報技術相当を仮に28万円、技術セクター商品を別に20万円持つなら、技術株相当は48万円、総額120万円の40％です。技術株部分だけが20％下がり他が不変という単純例では損失は9万6,000円、家計全体では8％です。セクター商品の−20％だけを全体下落率にせず、親指数内の同じ企業への影響も円額へ含めます。28万円は実測値ではありません。",
    sourceLinks: [SP500_TECH],
  },
  "topix100-vs-core30-scope": {
    h2: "Core30上限へ戻すのに必要な非Core額を逆算する",
    body: "TOPIX100とCore30商品の合計100万円のうち、Core30企業相当が64万円という架空例で、上限を60％とするなら、売却せず非Core企業だけへ追加する額をxとして64÷(100＋x)＝60％です。xは約6万6,667円になります。単に超過4万円を非Coreへ入れても64÷104＝約61.5％です。上限60％は説明用の自己条件で、JPXの推奨ではありません。実商品で非Coreだけを買えるか、構成・費用も確認します。",
    sourceLinks: [TOPIX_SERIES],
  },
  "russell2000-vs-sp600-method": {
    h2: "共通する小型株群への合計額を分ける",
    body: "Russell2000連動商品20万円のうち両指数共通企業群が仮に40％、S&P600連動商品20万円では同じ企業群が60％なら、共通群への相当額は8万円＋12万円＝20万円、二商品合計40万円の50％です。二つの指数名を持つだけで40万円全てが別企業になるとは扱いません。40％・60％は説明用で、実際は同一基準日の企業別明細を照合し、片方だけにある企業と共通企業を分けます。",
    sourceLinks: [SP600],
  },
};

export const PHASE76_INDEX_IMPROVED_SLUGS = Object.keys(decisions);

export function enrichPhase76IndexDecision(page: GuidePage): GuidePage {
  const decision = decisions[page.slug];
  return decision ? { ...page, sections: [...(page.sections ?? []), decision] } : page;
}
