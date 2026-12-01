import type { GuidePage } from "./guide-pages";

export type Entry = {
  slug: string; title: string; description: string; question: string; intro: string;
  scope: string; decision: string; example: string; exercise?: string;
  source: { label: string; href: string }; related: string[];
  faq: { q: string; a: string };
};

// Methodology comparisons describe index scope; they do not publish or infer licensed returns.
const indexQuestions: Entry[] = [
  {
    slug: "msci-usa-vs-sp500-selection", title: "MSCI USAとS&P500｜米国大型株の選び方", description: "MSCI USAとS&P500の採用範囲と選定方法を公式資料から比較。二本保有時の企業重複を確認します。",
    question: "MSCI USAをS&P500へ足すと、米国以外に分散する？",
    intro: "どちらも米国の大型・中型企業を中心とする指数です。投資する国を増やす比較ではなく、米国内での採用範囲と配分方法の比較です。",
    scope: "MSCI USAは米国の大型・中型株を対象にします。S&P500は米国大型株の代表的な企業を選定します。対象企業には重なりがあり、二つの投信を買っても保有企業の数を単純に足せません。銘柄と比率はそれぞれの指数資料の同じ基準日で照合します。",
    decision: "S&P500にMSCI USAを加える場合は、追加した投資額を『新しい国への分散』と数えないことが重要です。企業別の重複を合算し、米国内の中型株へ実際に何円増えるかを確認します。実商品では信託報酬、為替ヘッジ、分配方針も別に比較します。",
    example: "既存のS&P500商品100万円とMSCI USA商品20万円を持つ案では、120万円すべてが米国株の配分です。手元の実績値を比較するなら両商品の購入可能な共通月・円建て月次率で[端末内比較](/tools/own-data)を行い、指数値を商品実績へ代入しません。",
    exercise: "先に両商品の同日付の上位構成銘柄と各比率を表へ写します。共通企業AのS&P500商品内比率を4%、MSCI USA商品内比率を3%と仮置きした場合、Aへの金額は100万円×4%＋20万円×3%＝4万6,000円です。この4%と3%は計算例であり実際の構成比率ではありません。共通企業について同じ式で合計し、米国中型株を追加した金額と分けます。指数構成表と実商品の組入比率は異なる場合があります。",
    source: { label: "MSCI：USA Index", href: "https://www.msci.com/indexes/index/984000/msci-usa-index" }, related: ["sp500-vs-us-total-market-scope", "russell1000-vs-sp500-large-us"], faq: { q: "MSCI USAは米国以外も含みますか？", a: "この指数の対象国は米国です。国際分散は別の商品・指数の対象国を確認します。" },
  },
  {
    slug: "msci-world-vs-acwi-emerging", title: "MSCI WorldとACWI｜新興国の有無", description: "MSCI公式の先進国指数と全世界指数を比較。新興国の有無と既存保有との重複を整理します。",
    question: "MSCI Worldを全世界株と呼ぶと、新興国を見落とす？",
    intro: "MSCI Worldは先進国の大型・中型株、MSCI ACWIは先進国と新興国の大型・中型株を対象とします。名称のWorldだけで全世界の市場群を判断できません。",
    scope: "MSCI Worldの対象は先進国です。ACWIはその対象に新興国市場を加える設計です。両者の米国や日本の株式は大きく重なり、新興国の有無と国別比率が主な確認点になります。対象国と構成は指数の見直し時に変わるため、同じ基準日のファクトシートで比較します。",
    decision: "先進国商品を保有して新興国商品を追加する案と、ACWI連動商品一本にする案では、新興国の比率を自分で決めるか指数へ任せるかが異なります。二本案では入金配分とリバランスの条件も記録し、重複する先進国部分を二重の分散効果として数えません。",
    example: "先進国株100万円にACWI株20万円を足すと、後者の20万円すべてが新興国へ向かうわけではありません。商品別の国別構成を確認し、先進国と新興国の合計金額を算出します。円建て商品の比較では配当と費用の扱いもそろえます。",
    exercise: "ACWI商品の新興国比率を仮に10%とすると、追加の20万円のうち新興国へ向かうのは2万円、先進国へは18万円です。10%は説明用であり現在の実測値ではありません。実際には商品資料の同日付の国別内訳を用い、既存World商品の先進国100万円と合算します。新興国を10%追加したい場合と、ACWI商品を10%保有したい場合は目標が違います。[端末内比較](/tools/own-data)では両商品に存在する同じ月だけを比較します。",
    source: { label: "MSCI：World Index", href: "https://www.msci.com/indexes/index/990100/msci-world-index" }, related: ["acwi-vs-msci-world-emerging-markets", "msci-emerging-vs-acwi-allocation"], faq: { q: "Worldという名前なら新興国も含みますか？", a: "MSCI Worldは先進国指数です。新興国を含むかは指数の正式な対象市場を確認します。" },
  },
  {
    slug: "acwi-small-cap-vs-acwi-large-mid", title: "MSCI ACWI Small CapとACWI｜時価総額帯", description: "全世界株の小型株指数と大型・中型株指数を公式資料で比較。追加投資時の国別・規模別の配分を確認します。",
    question: "ACWIにSmall Capを足すと、同じ株式を二重保有する？",
    intro: "ACWIは世界の大型・中型株、ACWI Small Capは先進国と新興国の小型株を捉える別の時価総額帯です。どちらも株式リスクを持ちます。",
    scope: "MSCIはACWIを先進国・新興国の大型・中型株、ACWI Small Capを同じ市場群の小型株として説明します。対象市場が共通でも、採用する時価総額帯を分けています。銘柄の成長・見直しにより境界は動くため、銘柄集合を永続的に固定しません。",
    decision: "小型株を加える場合は商品側の費用と売買のしやすさを確認します。大中型株の商品と小型株商品の保有比率を固定する案は、一本の全時価総額指数と自動的に同じ配分にはなりません。[ACWI IMIとの違い](/guide/msci-acwi-imi-vs-acwi-small-cap)を確認します。",
    example: "ACWI商品90万円と小型株商品10万円では小型株へ10万円を明示的に配分します。両商品の通貨・分配と共通購入期間が違う場合、指数の過去差だけを費用込みの投資成果として扱いません。",
    exercise: "全時価総額型の指数に近づけたいなら、ACWI IMIの規模別構成を同日付で調べ、例の小型株10%がその比率と一致するかを検算します。10%は自分で決めた配分で、指数の実比率を示しません。小型株商品が新興国の小型株まで対象とするか、実商品の目論見書で確認します。二本の実績比較は[端末内比較](/tools/own-data)へ円建て・同一分配方針の月次データを入力し、設定前の指数履歴を商品購入可能期間と混同しません。",
    source: { label: "MSCI：ACWI Small Cap Index", href: "https://www.msci.com/indexes/index/655045/msci-acwi-small-cap-index" }, related: ["msci-acwi-imi-vs-acwi-small-cap", "acwi-imi-small-cap-scope"], faq: { q: "小型株を足すと債券にも分散しますか？", a: "どちらも株式指数です。資産クラスを変える分散ではありません。" },
  },
  {
    slug: "nasdaq-next100-vs-nasdaq100", title: "Nasdaq Next Generation 100とNASDAQ100｜採用境界", description: "Nasdaqの公式指数方法に基づき、NASDAQ100の採用銘柄と次点群の違い、投信の重複と入れ替えを整理。",
    question: "Next Generation 100はNASDAQ100の小型株版？",
    intro: "Nasdaq Next Generation 100はNASDAQ100の外側にいるNasdaq上場の非金融企業から選ばれます。単に時価総額の小さい同じ100社を永久に持つ設計ではありません。",
    scope: "Nasdaqの方法書は、NASDAQ100の適格性条件を使いながら、NASDAQ100に含まれない企業の中から上位を選ぶと説明します。組み入れ見直しがあり、企業がNASDAQ100へ移る場合もあります。二指数の基準日をそろえた構成表で重複と変更を確かめます。",
    decision: "二本を保有する際は、現時点の直接重複だけでなく入れ替えのルールを確認します。どちらもNasdaq上場企業を中心とし、国際株式や債券を加えるのと同じ分散にはなりません。商品化された実際の投信・ETFの費用と分配条件は指数とは別です。",
    example: "NASDAQ100商品80万円とNext Generation 100商品20万円なら、後者の20万円を『米国以外の株式』へ分けたとは数えません。[NASDAQ100とComposite](/guide/nasdaq100-vs-composite-scope)との対象範囲とも混同せず、保有先の市場と指数の採用ルールを並べます。",
    exercise: "方法書の『Nasdaq-100の外側から選ぶ』という条件と、現在の両指数の構成表を別々に記録します。組替え時にNext Generation 100からNasdaq-100へ移った企業を、過去と現在で同じ指数に固定して遡及計算しません。二本で80対20にした場合、翌年も80対20を維持するなら売買が必要になる可能性があります。商品費用と課税口座での売買コストも含め、単純な銘柄数だけで選びません。",
    source: { label: "Nasdaq：Next Generation 100 Index Methodology", href: "https://indexes.nasdaq.com/docs/methodology_NGX.pdf" }, related: ["nasdaq100-vs-composite-scope", "nasdaq-fang-concentration"], faq: { q: "Next Generation 100はNASDAQ100と常に同じ銘柄ですか？", a: "方法書ではNASDAQ100の外側から選定します。見直し時には対象企業が変わります。" },
  },
  {
    slug: "sp500-tech-vs-nasdaq100", title: "S&P500情報技術とNASDAQ100｜業種集中と指数境界", description: "S&Pの情報技術セクター指数とNasdaq100を比較。技術企業、他業種、銘柄重複の確認方法。",
    question: "S&P500情報技術をNASDAQ100へ足すと、IT以外に広がる？",
    intro: "S&P500 Information TechnologyはS&P500内の情報技術セクターを対象にします。NASDAQ100はNasdaq上場の非金融企業を選ぶ指数で、業種だけで切り出していません。",
    scope: "S&Pのセクター指数は親指数S&P500の構成企業から情報技術セクターに分類される企業を対象とします。NASDAQ100はNasdaq市場、非金融という採用条件を持ちます。技術企業が両方に入る一方、NASDAQ100の全企業が情報技術に分類されるわけではありません。",
    decision: "二つを組み合わせると情報技術企業への金額が集中する場合があります。『銘柄が違うから分散』と即断せず、共通企業の合計保有額と業種比率を基準日をそろえて確かめます。市場価格の指数リターンと円建て投信の分配込み実績も分けます。",
    example: "NASDAQ100商品100万円に技術セクター商品20万円を追加するときは、技術企業ごとに保有比率を積み上げます。20万円が新たな技術以外の投資先へ向かうとは仮定しません。[S&P500とNASDAQ100の技術比率](/guide/nasdaq100-vs-sp500-technology-sector)も参照します。",
    exercise: "同じ基準日の商品資料で情報技術セクター比率を調べます。仮にNASDAQ100商品が50%、技術セクター商品が100%なら、100万円×50%＋20万円＝70万円、合計120万円の約58.3%です。50%は計算例で実測値ではありません。GICSの情報技術分類に入らない技術関連企業もあるため、『技術関連すべて』の比率とは呼びません。企業別重複も別に合算します。",
    source: { label: "S&P DJI：S&P 500 Information Technology", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500-information-technology-sector/" }, related: ["nasdaq100-vs-sp500-technology-sector", "nasdaq-fang-concentration"], faq: { q: "NASDAQ100は技術株だけですか？", a: "非金融企業を対象とする指数であり、技術セクターだけを選ぶ指数ではありません。" },
  },
  {
    slug: "sp-global1200-vs-acwi-scope", title: "S&P Global 1200とMSCI ACWI｜世界株の網羅範囲", description: "S&PとMSCIの世界株指数の範囲を公式情報で比較。地域・企業規模・商品費用を分けて確認します。",
    question: "世界株指数なら、二つの指数の採用範囲は同じ？",
    intro: "S&P Global 1200とMSCI ACWIはいずれも世界株式を捉えますが、構成指数と対象企業の選定方法が異なります。名称だけで完全に同じ企業群とは判断できません。",
    scope: "S&PはGlobal 1200を複数地域の株式指数を合わせた世界株指数系列として説明しています。MSCI ACWIは先進国と新興国の大型・中型株を対象とします。国の分類や企業規模の境界、採用銘柄の数をそれぞれの資料で固定して比較します。",
    decision: "商品選択では、指数そのもののカバー範囲と投資信託が実際に購入する株式、先物、費用を切り分けます。同じ『全世界』でも、米国や新興国の重みは同日で比較し、指数名を理由に同じ収益になるとは扱いません。",
    example: "Global 1200商品とACWI商品を半分ずつ保有する案では、二つの全世界株を持つので株式以外へ分散するわけではありません。地域別構成を合算し、実商品の円建て・配当込みの共通期間だけで過去結果を確認します。",
    exercise: "両指数の資料から同一基準日の対象市場・上位企業・地域別構成を三列で比較します。商品AとBを各50万円保有し、仮に米国比率がそれぞれ60%と65%なら、米国への合計は30万円＋32万5,000円＝62万5,000円です。60%と65%は例示値です。二本に分けた後の米国比率62.5%は単純平均でも求められますが、保有金額が異なると加重平均が必要です。指数値と購入する商品の為替・費用条件も別記します。",
    source: { label: "S&P DJI：Global 1200 Index Family", href: "https://www.spglobal.com/spdji/en/index-family/equity/global-equity/sp-global-1200/" }, related: ["ftse-all-world-vs-msci-acwi-method", "ftse-global-all-cap-vs-msci-acwi-imi"], faq: { q: "全世界株指数を二本持つと地域が二倍に増えますか？", a: "共通する国と企業があるため、保有先の種類を単純に二倍と数えません。" },
  },
  {
    slug: "topix-core30-vs-topix-breadth", title: "TOPIX Core30とTOPIX｜日本株の大型集中", description: "JPXの指数体系でTOPIX Core30とTOPIXを比較。大型企業の集中と資産配分への影響を整理します。",
    question: "TOPIX Core30を加えると日本株の投資先は広がる？",
    intro: "TOPIX Core30はTOPIXニューインデックスシリーズに属する大型株群です。TOPIX全体を持つ場合は既に共通企業を保有している可能性があります。",
    scope: "JPXの指数体系図はCore30を大きな時価総額帯の区分として示します。TOPIXを親にした構成との関係を確認し、二つの指数名を異なる資産クラスとして扱いません。銘柄入替えや構成比率は基準日ごとに変わります。",
    decision: "日本株の中心企業へ比率を上乗せする案か、市場全体の比率を維持する案かを分けます。Core30商品に追加した金額が既存TOPIX保有とどこで重なるか、企業別の配分を確認します。指数と実商品の信託報酬や分配は別です。",
    example: "TOPIX商品100万円とCore30商品10万円なら、日本株配分は110万円です。Core30の10万円を新規の外国株配分へ数えず、上位企業への合計額と円建ての資金目標を別に管理します。",
    exercise: "Core30商品の組入表で企業Aが仮に8%、TOPIX商品で同企業が2%なら、企業Aへの合計は100万円×2%＋10万円×8%＝2万8,000円です。8%と2%は説明用の値です。Core30への追加額10万円を『新規30社へ分散』と数えず、既存TOPIXに含まれる企業への上乗せとして検算します。TOPIX側の採用範囲や浮動株比率の見直しをまたぐ場合は両商品の同じ資料日を採用します。",
    source: { label: "JPX：TOPIXニューインデックスシリーズ体系図", href: "https://www.jpx.co.jp/english/markets/indices/line-up/files/e_mei2_12_size.pdf" }, related: ["topix-vs-nikkei225-weighting", "jpx-nikkei400-vs-topix-selection"], faq: { q: "Core30を追加すると日本の小型株が増えますか？", a: "大型株の区分です。小型株への追加とは別の選択です。" },
  },
  {
    slug: "topix-mid400-vs-core30", title: "TOPIX Mid400とCore30｜企業規模の境界", description: "JPX公式の指数体系に沿って大型・中型株の区分と、TOPIXと併用する際の重複を整理。",
    question: "Core30とMid400は同じ日本株の別名？",
    intro: "JPXのTOPIXニューインデックスシリーズではCore30とMid400は異なる規模帯を示します。一方、どちらも日本株というリスクは共通です。",
    scope: "JPXの指数体系はCore30を特に規模の大きい群、Mid400を中型群として配置します。特定の企業が永続的に一方に固定されるわけではなく、定期見直し後の構成表と基準日を確認します。TOPIX全体との内包関係も把握します。",
    decision: "Core30からMid400へ一部移すと上位企業への集中は変わりますが、国や通貨が変わるとは限りません。商品数を増やしただけで分散と呼ばず、企業規模、上位銘柄、費用の違いを並べます。",
    example: "TOPIX商品100万円の上にMid400商品20万円を持つと、合計120万円の日本株です。Mid400の中型株部分をどれだけ厚くしたかを計算し、TOPIX商品の構成との重複を差し引いて解釈します。",
    exercise: "TOPIX商品内のMid400相当銘柄の比率を同日付の組入表から確認します。仮に25%なら既存の中型株相当は25万円で、Mid400商品20万円の追加後は45万円／120万円＝37.5%です。25%は例示であり指数の実比率ではありません。これは銘柄の対応を簡略化した試算なので、実際は各構成銘柄のウェイトと基準日を照合します。Core30とMid400の境界変更後は再計算します。",
    source: { label: "JPX：TOPIXニューインデックスシリーズ", href: "https://www.jpx.co.jp/english/markets/indices/line-up/files/e_mei2_12_size.pdf" }, related: ["topix-core30-vs-topix-breadth", "topix-vs-nikkei225-weighting"], faq: { q: "Core30とMid400で通貨分散になりますか？", a: "いずれも日本株の区分です。通貨リスクは実商品の通貨条件も確認します。" },
  },
  {
    slug: "russell1000-vs-russell2000-size", title: "Russell1000とRussell2000｜米国株の規模別配分", description: "LSEGのRussell指数体系で大型・小型株の境界を比較。Russell3000保有時の重複も確認。",
    question: "Russell1000とRussell2000を組み合わせると何が増える？",
    intro: "Russell1000はRussell3000の大型株部分、Russell2000は小型株部分を捉えます。規模帯を組み合わせる比較であり、米国以外の国を加える比較ではありません。",
    scope: "LSEGはRussell3000から大型株部分と小型株部分を分けます。大型と小型の境界は指数の再構成に伴い動くため、個別企業の所属を永続的なものとして説明しません。既にRussell3000商品を持つ場合、構成群を別々に重ねることになります。",
    decision: "二本へ入金する金額比率を自分で決める場合、Russell3000の時価総額加重と同じ配分には自動的になりません。小型株側の商品費用、売買差、流動性、共通の円建て実績期間も確認します。",
    example: "大型株商品80万円、小型株商品20万円なら保有時点の元本比率は80対20です。過去成績を比較する際は、指数の長い履歴を実商品の設定前に購入可能だったかのように使わず、同じ開始月と終了月にします。",
    exercise: "Russell 3000商品一本の時価総額配分を複製したい場合、同日付のRussell 1000と2000の時価総額ウェイトを調べます。80対20は例示の自己配分で、親指数と一致するとは限りません。二商品で過去積立を比べる場合、[端末内比較](/tools/own-data)に実商品それぞれの円建て同一月の実績を入れ、少なくとも共通開始月・終了月、費用、配当再投資、為替をそろえます。指数の1990年代の値を現行商品が買えた時期として扱いません。",
    source: { label: "LSEG：Russell US Indexes", href: "https://www.lseg.com/en/ftse-russell/indices/russell-us" }, related: ["russell2000-vs-russell3000-overlap", "russell1000-vs-sp500-large-us"], faq: { q: "二本を持つと米国以外にも投資できますか？", a: "いずれも米国株式指数の規模帯です。対象国は広がりません。" },
  },
  {
    slug: "msci-usa-imi-vs-usa-breadth", title: "MSCI USA IMIとMSCI USA｜米国小型株の有無", description: "MSCI公式の米国株指数でIMIが加える小型株、既存保有との重複と費用条件を比較。",
    question: "MSCI USAをIMIへ変えると、何が投資対象に加わる？", intro: "MSCI USAは米国の大型・中型株、MSCI USA IMIは大型・中型・小型株を対象にします。両指数の中心企業は大きく重なります。",
    scope: "MSCI公式はUSA IMIを米国の大型・中型・小型株、USAを大型・中型株を対象と説明します。小型株を加えることは国を追加することではありません。時価総額の区分と構成は見直し時に変わるため、比較日をそろえます。",
    decision: "USA商品からIMI商品へ一部移すなら、小型株が加わる範囲と同時に大型・中型株の重複を確認します。商品費用や分配、実際の購入可能期間も別に比べます。単純に銘柄数が増えるほど将来結果が良くなるとは推測しません。",
    example: "USA商品100万円にIMI商品20万円を足した場合、20万円すべてが小型株へ向かうわけではありません。IMI商品の当日の規模別構成比率を掛けて小型株への追加額を計算します。",
    exercise: "IMI商品の小型株比率が仮に15%なら、追加20万円のうち小型株は3万円、大型・中型株は17万円です。15%は仮定で実測値ではありません。小型株を自分の保有額の10%にしたい、という目標なら『IMI商品を10%買う』では達しません。商品の同日付の規模別構成と既存USA商品の保有額から逆算します。二商品の実績は[端末内比較](/tools/own-data)で共通期間だけを比較します。",
    source: { label: "MSCI：USA IMI Index", href: "https://www.msci.com/indexes/index/664187/msci-usa-imi-index" }, related: ["msci-usa-vs-sp500-selection", "sp500-vs-us-total-market-scope"], faq: { q: "USA IMIを足すと米国以外も増えますか？", a: "対象国は米国のまま、企業規模の範囲が広がります。" },
  },
];

export function toGuide(entry: Entry): GuidePage {
  return {
    slug: entry.slug, metaTitle: entry.title, metaDescription: entry.description,
    h1: entry.question, intro: entry.intro, lastUpdated: "2026年12月",
    conclusion: [entry.scope.split("。")[0] + "。", entry.decision.split("。")[0] + "。"], points: [],
    sections: [
      { h2: "公式の対象範囲", body: entry.scope, sourceLinks: [entry.source] },
      { h2: "保有額と費用をどう比較するか", body: entry.decision },
      { h2: "金額に置き換えると", body: entry.example },
      ...(entry.exercise ? [{ h2: "自分の保有額で検算する手順", body: entry.exercise, sourceLinks: [entry.source] }] : []),
    ], fundCards: [], simRows: [], faqs: [entry.faq], relatedGuides: entry.related,
    recommendHeading: "比較条件の確認", recommendFor: ["指数の採用範囲", "実商品の費用と通貨", "同じ基準日と期間"],
  };
}

export const PHASE12_PLANNING_GUIDES: GuidePage[] = indexQuestions.map(toGuide);
