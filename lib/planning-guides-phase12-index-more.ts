import type { GuidePage } from "./guide-pages";
import { toGuide, type Entry } from "./planning-guides-phase12";

const questions: Entry[] = [
  {
    slug: "msci-em-ex-china-vs-em", title: "新興国株と中国除く新興国株｜国別配分", description: "MSCI公式の新興国指数と中国除く指数を比較。中国以外の市場、保有額、商品費用を確認。",
    question: "新興国株から中国を除くと、新興国全体の分散は増える？", intro: "中国除く指数は中国を外した新興国市場の大型・中型株を対象にします。除外した比率は他の新興国へ再配分され、世界株全体の保有額も確認が必要です。",
    scope: "MSCI Emerging Markets ex Chinaは新興国市場から中国を除き、各対象国の大型・中型株を捉えます。元のEmerging Marketsと同じ国別比率ではありません。台湾・インドなどの構成比率は日付により動くため、同じ月の指数資料を見ます。",
    decision: "既存の全世界株を持つ場合、中国を除く新興国商品を足しても、全世界株に含まれる中国部分が消えるわけではありません。商品ごとの保有額と国別比率を掛け合わせ、合計した中国比率を算出します。為替ヘッジと信託報酬も確認します。",
    example: "全世界株100万円に中国除く新興国株20万円を加える案では、中国の直接追加額は0円でも、既存100万円に含まれる中国株は残ります。中国の保有を減らす案と、新興国の他国を厚くする案を区別します。",
    source: { label: "MSCI：Emerging Markets ex China", href: "https://www.msci.com/indexes/index/139037/msci-emerging-markets-ex-china-index" }, related: ["msci-emerging-vs-acwi-allocation", "global-us-japan-overlap"], faq: { q: "中国除く商品を買えば既存の中国株もなくなりますか？", a: "既存の全世界株や新興国株に含まれる中国株は残ります。" },
  },
  {
    slug: "msci-japan-vs-topix-size", title: "MSCI JapanとTOPIX｜日本株の採用規模", description: "MSCI Japanの大型・中型株とTOPIXの市場対象を公式資料で比較。円建て商品と外貨建て指数値も区別。",
    question: "MSCI JapanとTOPIXを半分ずつ持つと、日本以外に広がる？", intro: "両者とも日本株を対象とします。採用する企業規模、指数の重み付け、実商品の通貨・費用を比較する問いです。",
    scope: "MSCI Japanは日本市場の大型・中型株を捉えます。TOPIXはJPXが算出する日本株の指数で、対象や見直し方法が異なります。日本の大型企業が両方に含まれ得るので、保有企業数を単純加算しません。",
    decision: "MSCI Japan連動商品とTOPIX連動商品を比べる際は、同じ基準日の採用銘柄と上位比率、商品側の信託報酬と通貨を確認します。MSCIの米ドル建て指数値を円建てTOPIX投信の収益率へそのまま重ねません。",
    example: "二本を50万円ずつ持つと日本株100万円です。日本以外の株式を加えたわけではなく、企業別合計額がどう変わるかを集計します。[TOPIXと日経平均](/guide/topix-vs-nikkei225-weighting)とは指数の組み合わせが異なります。",
    source: { label: "MSCI：Japan Index", href: "https://www.msci.com/indexes/index/939200/msci-japan-index" }, related: ["topix-vs-nikkei225-weighting", "topix-core30-vs-topix-breadth"], faq: { q: "MSCI Japanは先進国全部を対象にしますか？", a: "この指数は日本株を対象とします。MSCI Worldとは異なります。" },
  },
  {
    slug: "sp400-vs-sp500-us-midcap", title: "S&P MidCap400とS&P500｜米国中型株の追加", description: "S&P公式の中型株と大型株指数を比較。米国株の規模別配分と実商品費用の確認手順。",
    question: "S&P500にMidCap400を足すと、国際分散になる？", intro: "MidCap400は米国の中型企業、S&P500は大型企業を捉えます。企業規模の違いであり、投資対象国を増やすものではありません。",
    scope: "S&P Dow Jones IndicesはMidCap400を大型株のS&P500とは異なる米国中型企業の指数として説明しています。企業が成長すると規模帯が変わり得るので、個別銘柄を固定しません。",
    decision: "追加資金のうち中型株にどの程度置くかを決めるなら、S&P500へ既に含まれる企業との当日重複と、商品側の費用・売買差を確かめます。両方とも米国株であるリスクを残します。",
    example: "大型株商品80万円、中型株商品20万円は元本の8対2配分です。時価の動きで比率が変わるため、毎月同額入金と定期的な比率調整は異なる計画になります。過去比較は購入可能な共通月で行います。",
    source: { label: "S&P DJI：S&P MidCap 400", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-400/" }, related: ["sp500-vs-us-total-market-scope", "russell1000-vs-russell2000-size"], faq: { q: "MidCap400は米国以外の中型株も含みますか？", a: "米国株の中型企業を対象とする指数です。" },
  },
  {
    slug: "sp600-vs-sp400-size", title: "S&P SmallCap600とMidCap400｜米国規模別株式", description: "S&Pの小型株・中型株指数を比較。対象企業の規模と入替え、商品費用と投資額を整理。",
    question: "米国小型株と中型株の商品を二本持つ意味は？", intro: "SmallCap600は小型株、MidCap400は中型株という異なる規模帯の米国企業を捉えます。国と通貨の分散効果と混同しません。",
    scope: "S&Pの公式説明ではSmallCap600が米国小型株、MidCap400が中型株です。指数の銘柄入替えで境界は動くため、現時点で別企業でも将来同じ集合のままとは限りません。基準日と採用方法を合わせます。",
    decision: "二本を組み合わせる案は、小型株の価格変動と商品費用をどの金額で引き受けるかという配分です。米国大型株を既に持つ場合は三つの規模帯を合算し、米国株全体の金額を把握します。",
    example: "小型株10万円、中型株10万円、大型株80万円なら、合計100万円は米国株です。各指数の銘柄数を足して『海外分散』とは説明せず、地域と規模を別の軸にします。",
    source: { label: "S&P DJI：S&P SmallCap 600", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-600/" }, related: ["sp400-vs-sp500-us-midcap", "russell2000-vs-russell3000-overlap"], faq: { q: "小型・中型株を足せば債券も入りますか？", a: "どちらも米国株式指数です。債券は含みません。" },
  },
  {
    slug: "dow30-vs-sp500-weighting", title: "NYダウとS&P500｜価格加重と時価総額加重", description: "Dow Jones Industrial AverageとS&P500の採用企業・重み付けを比較。指数値と投信実績を区別。",
    question: "NYダウとS&P500の値動きが違うのは、企業数だけ？", intro: "二指数は企業の選び方と重み付け方法も異なります。銘柄数だけを原因として過去の差を説明できません。",
    scope: "Dow Jones Industrial Averageは選定された米国企業の株価加重指数です。S&P500は代表的な大型株を浮動株調整時価総額で加重します。同じ企業が含まれていても重みが異なり、株式分割の扱いにも注意が必要です。",
    decision: "二本へ投資するなら共通企業の合計額を確認し、同じ米国大型株への上乗せを把握します。配当込み・価格のみ、ドル建て・円建て、信託報酬込みかをそろえなければ、新聞の指数値差を実商品の差と見なせません。",
    example: "S&P500商品100万円とNYダウ商品20万円なら米国株配分は120万円です。20万円が新しい国や債券へ向かうのではなく、選定企業の重み付けを変えます。",
    source: { label: "S&P DJI：Dow Jones Industrial Average", href: "https://www.spglobal.com/spdji/en/indices/equity/dow-jones-industrial-average/" }, related: ["sp500-vs-us-total-market-scope", "topix-vs-nikkei225-weighting"], faq: { q: "NYダウの指数値が大きければ収益率も高いですか？", a: "指数の水準の大小は投資収益率の比較になりません。変化率と計算条件を確認します。" },
  },
  {
    slug: "msci-world-ex-us-vs-world", title: "MSCI Worldと米国除く先進国｜米国別枠の設計", description: "先進国株から米国を除き、米国株を別商品で加える場合の国別配分と費用を整理。",
    question: "先進国株から米国だけを除き、米国比率を自分で決められる？", intro: "MSCI World ex USAは米国を除く先進国株を対象とします。米国株商品を別に持てば、投資額の割合で米国を含む構成を自分で調整します。",
    scope: "MSCI Worldは米国を含む先進国の大型・中型株です。World ex USAでは米国を除きますが、新興国を追加するわけではありません。World商品の保有額を残したままex USAを買えば、元の商品に含まれる米国株も残ります。",
    decision: "米国株商品とex USA商品を組み合わせる案は、国別比率の見直しを利用者が担います。指数の米国比率と一致する入金割合は固定されません。商品ごとの信託報酬、為替ヘッジ、配当方針を比較します。",
    example: "ex USA商品50万円、米国株商品50万円なら投資額は同額です。これはMSCI World指数の国別比率を再現したという意味ではなく、米国株商品の対象企業規模にも左右されます。",
    source: { label: "MSCI：World ex USA Index", href: "https://www.msci.com/indexes/index/991000/msci-world-ex-usa-index" }, related: ["msci-world-vs-acwi-emerging", "acwi-ex-usa-vs-world-ex-usa"], faq: { q: "米国除く先進国に中国株が含まれますか？", a: "World ex USAは先進国市場を対象とします。中国など新興国の対象とは区別します。" },
  },
  {
    slug: "msci-world-vs-acwi-imi-universe", title: "MSCI WorldとACWI IMI｜新興国と小型株", description: "先進国の大型・中型株と全世界の大型・中型・小型株を比較。国と企業規模の二軸を分けます。",
    question: "WorldからACWI IMIに変えると、何が一緒に加わる？", intro: "MSCI Worldは先進国の大型・中型株です。ACWI IMIは新興国市場と小型株まで対象に含め、二つの軸が同時に変わります。",
    scope: "MSCI ACWI IMIは先進国・新興国の大型・中型・小型株を捉えます。Worldから乗り換える場合、新興国の有無と小型株の有無を別々に確認しないと、後の成績差を一方の要因だけで説明できません。",
    decision: "実際の商品が指数の銘柄を完全にすべて保有するとは限りません。投信の運用方法、費用、分配、為替ヘッジを確認し、両商品の購入可能な共通期間を比較します。小型株が多いという数だけを将来収益の保証にしません。",
    example: "World商品100万円から20万円をACWI IMI商品へ移す案では、80万円の先進国大型・中型株が残り、20万円側もその市場を含みます。新興国・小型株の追加額は20万円全額ではありません。",
    source: { label: "MSCI：ACWI IMI Index", href: "https://www.msci.com/indexes/index/664204/msci-acwi-imi-index" }, related: ["msci-world-vs-acwi-emerging", "msci-acwi-imi-vs-acwi-small-cap"], faq: { q: "ACWI IMIは新興国だけの指数ですか？", a: "先進国も含む全世界株の大型・中型・小型株指数です。" },
  },
  {
    slug: "sp500-tech-vs-sp500-parent", title: "S&P500情報技術と親指数｜業種上乗せ", description: "S&P500の技術セクター指数と親指数の内包関係を確認し、企業別保有額と費用を整理。",
    question: "S&P500を持ちながら情報技術だけを追加すると何が増える？", intro: "S&P500情報技術セクターは親指数の一部です。二本保有は米国技術企業の比率を上げる案になります。",
    scope: "S&P 500 Information TechnologyはS&P500構成企業のうちGICS情報技術セクターに分類される企業を対象とします。親指数の技術企業が消えるわけではなく、同じ企業への保有額が上乗せされます。分類や比率は見直しで変わります。",
    decision: "業種集中を確認するには両商品の企業別時価を合算します。技術セクター以外にも事業がある企業の分類は指数方法に従い、一般的な『ハイテク』という印象で追加しません。商品費用や為替、分配の条件も別に確認します。",
    example: "親指数商品100万円に技術セクター商品10万円を足すと、米国株は110万円です。技術企業への合計額は親指数内の比率に応じた額と追加10万円の合計です。",
    source: { label: "S&P DJI：S&P 500 Information Technology", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500-information-technology-sector/" }, related: ["sp500-tech-vs-nasdaq100", "nasdaq100-vs-sp500-technology-sector"], faq: { q: "技術セクター商品を足せば親指数の技術企業と重ならない？", a: "親指数に含まれる企業を再び保有する部分があります。" },
  },
  {
    slug: "topix100-vs-core30-scope", title: "TOPIX100とCore30｜大型株内の選択", description: "JPXのTOPIXニューインデックスシリーズでCore30とTOPIX100の関係を確認。大型株への集中を整理。",
    question: "TOPIX Core30とTOPIX100は別々の日本市場？", intro: "どちらもTOPIXニューインデックスシリーズの日本大型株区分です。Core30はさらに規模の大きい企業群で、保有先に重なりがあります。",
    scope: "JPXの指数体系図ではCore30とLarge70を合わせた上位群がTOPIX100です。Core30商品とTOPIX100商品を同額ずつ買うと、Core30企業への額は二本から積み上がります。毎回の定期選定で構成が動くため基準日を固定します。",
    decision: "TOPIX100を既に保有する場合はCore30を加えた後の上位企業への集中を計算します。日本株内の規模配分の変更であり、新しい国や債券への分散ではありません。実商品の費用・分配条件も確認します。",
    example: "TOPIX100商品100万円とCore30商品20万円では、合計120万円の日本株です。Core30の20万円を独立した日本株市場への追加と数えず、両商品に共通する企業への金額を合算します。",
    source: { label: "JPX：TOPIX New Index Series", href: "https://www.jpx.co.jp/english/markets/indices/line-up/files/e_mei2_12_size.pdf" }, related: ["topix-core30-vs-topix-breadth", "topix-mid400-vs-core30"], faq: { q: "Core30を足せばTOPIX100にない小型株が増えますか？", a: "Core30はTOPIX100に含まれる大型株群で、小型株追加とは別です。" },
  },
  {
    slug: "russell2000-vs-sp600-method", title: "Russell2000とS&P SmallCap600｜米国小型株の選定", description: "米国小型株二指数の母体・採用方法を比較。銘柄数だけで分散や将来収益を決めません。",
    question: "米国小型株ならRussell2000とS&P600は同じ企業？", intro: "どちらも米国小型株を捉えますが、母体指数と選定方法が違います。同じ企業が入り得る一方、二つの構成は一致しません。",
    scope: "Russell2000はRussell3000の小型株部分です。S&P SmallCap600はS&Pの米国小型株指数です。指数の適格性と見直し方法が違うため、構成企業と比率を同じ日付の資料で比較します。",
    decision: "二本を併用するなら小型株同士の重複を合算し、米国株全体への金額を確認します。円建て投信の設定日、費用、為替ヘッジと配当再投資の扱いをそろえずに指数の過去差を商品差と呼びません。",
    example: "Russell2000商品10万円とS&P600商品10万円は20万円の米国小型株への配分です。二商品を持つこと自体で米国以外へ広がるわけではありません。",
    source: { label: "S&P DJI：S&P SmallCap 600", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-600/" }, related: ["sp600-vs-sp400-size", "russell2000-vs-russell3000-overlap"], faq: { q: "指数の銘柄数差は将来成績の差ですか？", a: "対象と選定の違いを示しますが、将来収益の大小を決めません。" },
  },
];

export const PHASE12_INDEX_MORE_GUIDES: GuidePage[] = questions.map(toGuide);
