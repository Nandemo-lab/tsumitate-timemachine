import type { GuidePage } from "./guide-pages";

// Index methodology and interpretation only. No vendor return history is copied.
export const PHASE9_PLANNING_GUIDES: GuidePage[] = [
  {
    slug: "acwi-ex-usa-vs-world-ex-usa", metaTitle: "米国除く全世界株式と米国除く先進国株式｜新興国の扱い", metaDescription: "MSCI ACWI ex USAとMSCI World ex USAを公式指数資料で比較。どちらも米国を除くが、新興国の有無は異なる。商品資料と過去積立の確認手順。",
    h1: "米国を除く全世界株式は、米国を除く先進国株式と同じ？", intro: "米国株を別枠で保有していると、「米国除く」の指数が気になるかもしれません。MSCI ACWI ex USAとMSCI World ex USAはともに米国を除外しますが、前者は新興国を含み、後者は先進国が対象です。", lastUpdated: "2026年12月",
    conclusion: ["二指数とも米国株を対象から除きます。", "新興国を含むのはACWI ex USAです。", "保有する米国株を合算し、商品の費用と通貨を確認します。"], points: [],
    sections: [
      { h2: "米国の除外と新興国の除外は別", body: "MSCI ACWI ex USAは米国を除く先進国と新興国の大型・中型株を対象とします。MSCI World ex USAは米国を除く先進国の大型・中型株です。どちらも日本を除くわけではありません。国と企業規模の範囲を指数の正式名称で確かめます。例えば米国株と米国除く指数を半分ずつ保有すれば、指数内の国別比率がいかなる値でも家計の米国枠は少なくとも米国株商品側の半分を占めます。母体のACWIと同じ比率に戻したい場合は、現在の構成と保有額を用いた計算が必要です。", sourceLinks: [{ label: "MSCI：ACWI ex USA Index", href: "https://www.msci.com/indexes/index/899901/msci-acwi-ex-usa-index" }, { label: "MSCI：World ex USA Index", href: "https://www.msci.com/indexes/index/991000/msci-world-ex-usa-index" }] },
      { h2: "米国株を別に積み立てる場合", body: "S&P500などを別に持てば、全資産の米国比率は保有額と毎月の入金先で変わります。指数を二本合わせただけでACWIと同じ国別配分になるわけではありません。[商品確認表](/tools/product-check)で参照指数を、交付目論見書で費用や為替ヘッジを確認してください。[日本除く全世界株式](/guide/acwi-vs-acwi-ex-japan)は除外する国が異なります。" },
      { h2: "実績の比較は商品系列を同じ月で", body: "指数提供元のグラフを保有投信の実績に置き換えず、使用権限のある二商品の月次率だけを[手元の月次比較](/tools/own-data)へ入力します。設定月が違えば共通期間を明示的に選び、除外した月数を確認します。入金額と暦月を固定しても通貨、配当、費用が違えば、その差も結果へ含まれます。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "ACWI ex USAは日本を含みますか？", a: "米国以外の先進国と新興国を対象とするため、日本は除外対象ではありません。商品の採用指数を別に確認してください。" }], relatedGuides: ["acwi-vs-acwi-ex-japan", "acwi-vs-msci-world-emerging-markets", "global-us-japan-overlap"], recommendHeading: "対象範囲の確認項目", recommendFor: ["米国以外の対象国", "新興国の有無", "保有する米国株との合計"],
  },
  {
    slug: "sp500-equal-weight-vs-market-cap", metaTitle: "S&P500均等ウェイトと通常のS&P500｜同じ銘柄でも比率が違う", metaDescription: "S&P500 Equal Weightと時価総額加重の通常指数を公式資料で比較。四半期の均等化、保有比率、商品費用、過去実績の条件を整理。",
    h1: "同じS&P500銘柄なら、均等ウェイト型も同じ値動き？", intro: "二つの指数は採用する銘柄が同じでも、各社へ割り当てる比率が違います。銘柄数を見て「同じ分散」と結論づけず、投資額がどの会社に向かうかを確認します。", lastUpdated: "2026年12月",
    conclusion: ["均等ウェイト型は四半期ごとの比率調整時に各社を等しい比率へ戻します。", "通常のS&P500では浮動株調整時価総額の大きい会社の影響が大きくなります。", "指数の差と商品費用・通貨の差を区別します。"], points: [],
    sections: [
      { h2: "採用銘柄は同じ、配分のルールが違う", body: "S&P Dow Jones Indicesは、Equal Weight Indexを通常のS&P500と同じ構成銘柄を使う均等加重版と説明します。四半期の調整時に各社を等しい比率へ戻し、その後は値動きに伴って比率が変わります。通常の指数は浮動株調整時価総額で重みを付けるため、同じ企業が上がっても指数への寄与は一致しません。大型株一社の値動きに家計の評価額がどれほど左右されるかを見たい場合は、両指数の最新構成比率を同じ日付で比較します。均等型も次の四半期調整まで株価の上昇した銘柄の比率が高くなるため、毎日必ず均等とは読みません。", sourceLinks: [{ label: "S&P DJI：S&P 500 Equal Weight Index", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500-equal-weight-index/" }, { label: "S&P DJI：S&P 500", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/" }] },
      { h2: "指数と購入商品を分けて見る", body: "均等ウェイトの投信やETFにも費用、売買方法、通貨、分配方針があります。通常S&P500商品の信託報酬を均等型にも当てはめず、対象商品の交付目論見書を見ます。[FANG+との比率の違い](/guide/equal-weight-vs-market-weight)は採用企業の範囲も異なる比較です。" },
      { h2: "値動き差を配分効果だけとは呼ばない", body: "権利を確認した商品月次率を[手元の2系列比較](/tools/own-data)で同じ年月・月額にそろえられます。比較の差には配分ルールだけでなく費用、配当、為替、実際の約定条件も関わります。過去に片方が上回ったことから次の期間の優劣を推定しません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "均等型は常にすべての銘柄が同じ比率ですか？", a: "四半期の比率調整時にそろえるルールです。その後、価格が動けば次の調整まで比率も変わります。" }], relatedGuides: ["equal-weight-vs-market-weight", "sp500-vs-us-total-market-scope", "benchmark-and-fund-tracking"], recommendHeading: "指数と商品の確認項目", recommendFor: ["銘柄比率のルール", "調整頻度", "商品の費用と通貨"],
  },
  {
    slug: "russell2000-vs-russell3000-overlap", metaTitle: "ラッセル2000とラッセル3000の違い｜米国小型株の重複", metaDescription: "Russell 2000と3000の構成範囲をLSEG公式資料で確認。全米株式に小型株を追加した場合の重複と商品月次実績の比べ方。",
    h1: "全米株式にラッセル2000を追加すると、小型株だけが増える？", intro: "Russell 2000は米国小型株の範囲、Russell 3000は大型・中型・小型株を含む広い範囲です。Russell 3000に連動する商品へ小型株商品を足すと、既存の小型株部分への配分を厚くすることになります。", lastUpdated: "2026年12月",
    conclusion: ["Russell 2000は小型株の指数です。", "Russell 3000には大型株と小型株が含まれます。", "追加購入は重複する小型株部分も合算して考えます。"], points: [],
    sections: [
      { h2: "2000と3000は独立した二市場ではない", body: "LSEGはRussell 2000を米国小型株の指標、Russell 3000を米国の大型・中型・小型株を含む指数と説明します。Russell 1000とRussell 2000は互いに重ならない組み合わせですが、Russell 2000とRussell 3000を二本持つ場合には小型株部分が重なります。仮に広範な指数の商品100万円の中に小型株が10万円、別の小型株商品を20万円追加したなら、小型株への家計配分は30万円／120万円の25％です。10％と20万円を足すのではなく、追加後の総額を分母に置きます。これは配分計算例で、指数の実際の構成比ではありません。", sourceLinks: [{ label: "LSEG：Russell 2000 Index", href: "https://www.lseg.com/en/ftse-russell/indices/russell-2000-index" }, { label: "LSEG：Russell 3000 Index", href: "https://www.lseg.com/en/ftse-russell/indices/russell-3000-index" }] },
      { h2: "全米株式商品の指数名を確認する", body: "「全米株式」という商品名だけでRussell 3000に連動するとは限りません。採用する指数と小型株の範囲、費用、投資通貨を商品の交付目論見書で確認します。[S&P500と全米株式の範囲](/guide/sp500-vs-us-total-market-scope)では別の指数系列を扱い、二指数間の持ち分は自動計算しません。" },
      { h2: "小型株の月次結果を比べる条件", body: "ご自身に利用権限がある商品月次率を[2系列の端末内比較](/tools/own-data)へ入れる場合は同じ暦月・円建て条件・毎月額を確かめます。指数設定前の参考値を実際に購入できた投信の結果として扱わず、過去の順位で将来の上昇を決めません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "Russell 2000とRussell 3000を持てば銘柄数は単純に合計できますか？", a: "いいえ。Russell 3000には小型株も含まれ、Russell 2000の対象と重なる部分があります。" }], relatedGuides: ["sp500-vs-us-total-market-scope", "growth-index-overlap-with-core", "past-returns-same-months"], recommendHeading: "重複の確認項目", recommendFor: ["参照指数の正式名称", "既存保有の小型株部分", "費用と購入可能期間"],
  },
  {
    slug: "msci-world-vs-world-imi-small-cap", metaTitle: "MSCI WorldとWorld IMIの違い｜先進国小型株を含む範囲", metaDescription: "MSCI Worldは先進国の大型・中型株、World IMIは小型株も対象。全世界株式との違い、商品を比較する際の指数条件を公式資料で確認。",
    h1: "先進国株式に小型株も含めたいなら、MSCI WorldとWorld IMIのどこを見る？", intro: "MSCI WorldにWorld IMIと付くかどうかで企業規模の対象が変わります。両者とも先進国を対象としますが、World IMIには小型株まで含まれます。小型株の有無と新興国の有無を混同しないための確認です。", lastUpdated: "2026年12月",
    conclusion: ["MSCI Worldは先進国の大型・中型株を対象とします。", "MSCI World IMIは同じ先進国で小型株も対象です。", "新興国を追加する話とは分けて考えます。"], points: [],
    sections: [
      { h2: "国の範囲をそろえて企業規模を比較", body: "MSCIの公式説明ではWorldは先進国の大型・中型株、World IMIは先進国の大型・中型・小型株を対象とします。World Small Capは先進国小型株の指数です。IMIを選んだからといって新興国株が追加されるわけではありません。小型株を加えたいという目的なら、World保有者がWorld Small Capを加える場合と、World IMI保有者が同じ商品を加える場合では、すでに含む小型株の重複が違います。新興国への投資はこの変更だけでは増えません。", sourceLinks: [{ label: "MSCI：World Index", href: "https://www.msci.com/indexes/index/990100/msci-world-index" }, { label: "MSCI：World IMI Index", href: "https://www.msci.com/indexes/index/664185/msci-world-imi-index" }, { label: "MSCI：World Small Cap Index", href: "https://www.msci.com/indexes/index/106230/msci-world-small-cap-index" }] },
      { h2: "小型株商品を加える場合", body: "Worldを保有していて小型株商品を別に買う場合は、既存の指数が小型株を含むか、追加する商品がどの国と企業規模を対象にするかを先に確認します。[ACWIとWorldの新興国の差](/guide/acwi-vs-msci-world-emerging-markets)は国の対象に関する別の判断です。商品の費用と分配は交付目論見書で確かめます。" },
      { h2: "指数の範囲と積立成果を分ける", body: "対象が広いから高いリターンになるとは限りません。権利を確認した商品の月次率があれば[手元の月次比較](/tools/own-data)で共通期間の積立結果を確認できます。二商品の設定月が違うなら除外月数も読み、将来計画の年率へ過去差を自動転記しません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "World IMIには新興国の小型株も入りますか？", a: "MSCI World IMIの公式説明は先進国の大型・中型・小型株です。新興国を含む場合はACWI系の正式名称を確認してください。" }], relatedGuides: ["acwi-imi-small-cap-scope", "acwi-vs-msci-world-emerging-markets", "sp500-vs-us-total-market-scope"], recommendHeading: "企業規模の確認項目", recommendFor: ["先進国と新興国", "小型株の有無", "目論見書の採用指数"],
  },
  {
    slug: "sp500-growth-vs-sp500-parent", metaTitle: "S&P500グロースと通常のS&P500｜指数の選別条件と重複", metaDescription: "S&P500 Growthが母体のS&P500から成長株を選ぶ公式ルールを確認。二本持つ場合の重複、投信費用、同じ期間の実績比較を整理。",
    h1: "S&P500グロースを通常のS&P500に追加すると、銘柄は分散する？", intro: "S&P500 GrowthはS&P500の構成企業から成長株に分類された部分を測る指数です。通常のS&P500と別の市場ではなく、同じ企業へ重ねて投資する可能性があります。", lastUpdated: "2026年12月",
    conclusion: ["GrowthはS&P500から選ぶスタイル指数です。", "両方の保有額を合計して企業への集中を確認します。", "成長株という名前だけで将来利益を保証しません。"], points: [],
    sections: [
      { h2: "グロースの判定軸は指数提供元で確認", body: "S&P Dow Jones IndicesはS&P500 Growthを、S&P500の銘柄から売上成長、株価に対する利益の変化、モメンタムを用いて分類する指数と説明します。業種名やニュース上の「ハイテク株」と同一ではありません。判定ルールや構成は更新されるため、現在の資料を参照します。「S&P500を100万円、Growthを20万円」の場合、Growthの上位銘柄には通常S&P500側からも投資しています。追加の20万円を新しい地域への分散額と数えず、同じ企業・業種の合計を最新構成で確認してください。", sourceLinks: [{ label: "S&P DJI：S&P 500 Growth", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500-growth/" }, { label: "S&P DJI：S&P 500", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/" }] },
      { h2: "既存のS&P500との重なりを読む", body: "S&P500 Growthを追加しても、母体に含まれる企業への投資額は重なります。既存の全世界株式にも米国株が含まれます。指数の構成と配分、商品ごとの信託報酬を見て、家計の投資額と支出期限に対して集中しすぎないかを検討します。[商品確認表](/tools/product-check)のS&P500参考商品費用をGrowth商品の費用として流用しません。" },
      { h2: "過去の成績を比較するとき", body: "利用権限のある二商品月次データを[同じ年月の積立比較](/tools/own-data)で使う場合は、通貨、配当再投資、費用、開始月をそろえます。途中の月が足りないときは補完せず、共通期間外の月を除外した数も確認します。観測期間の順位は次の期間の順位を示しません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "Growthと通常のS&P500を両方買うと別々の500社になりますか？", a: "いいえ。GrowthはS&P500の構成企業から分類されるため、投資先に重なる部分があります。" }], relatedGuides: ["growth-index-overlap-with-core", "sp500-equal-weight-vs-market-cap", "global-us-japan-overlap"], recommendHeading: "重複と費用の確認項目", recommendFor: ["成長株の選別ルール", "既存商品との重なり", "商品ごとの費用と通貨"],
  },
  {
    slug: "monthly-close-drawdown-limit", metaTitle: "月次データの最大下落率は暴落時の安値？月末観測の限界", metaDescription: "月次騰落率だけで計算したピークからの下落と日中安値を区別。手元の月次データで最大下落・回復月を読む際の確認項目。",
    h1: "月末データの最大下落率は、途中の一番大きな損失も示す？", intro: "月次の騰落率をつなぐと、各月末の高値と安値の差は計算できます。しかし月中に大きく下がって戻った値動きは月末の二点だけでは分かりません。購入や売却が月中なら、試算と実際の経験は異なります。", lastUpdated: "2026年12月",
    conclusion: ["月次率から測る下落は月末観測値の範囲です。", "期間中の日中安値や実際の口座残高は示しません。", "回復月も月末の単位投資が以前の高値へ達した時期です。"], points: [],
    sections: [
      { h2: "観測する点を先に決める", body: "[端末内の月次計算](/tools/own-data)は1単位を追加拠出せず保有した指標を月次率から連乗し、開始直前の値も含めて過去の月末高値から下落幅を求めます。月中の売却可能価格、約定日の基準価額、積立残高の下落率は計算しません。比較対象が日次の下落率なら、観測間隔から異なることを明示します。説明用に月末指標が100→80→95なら、観測した最大下落は20％で最終月の高値との差は5％です。月中に一時70となっていても月次三点だけでは検出できません。数字は計算例で実在指数のデータではありません。", sourceLinks: [{ label: "S&P DJI：指数の計算方法を確認する", href: "https://www.spglobal.com/spdji/en/research-insights/index-literacy/methodology-matters/" }] },
      { h2: "元本割れ月数とは分母が違う", body: "最大下落率は単位投資の高値からの割合です。一方、積立元本割れは当月までの累計入金額と月末評価額の比較です。下落があっても買い増しの時期によって元本割れの有無は変わるため、どちらか一方を家計の損失額とは呼べません。" },
      { h2: "急な支出の予定は別に見る", body: "教育費や住宅購入の支払月に売却が必要なら、月末だけの過去試算でその日の現金を確保できると断定しません。[3計画比較](/tools/compare-plans)の想定年率はA・B・Cに共通の一欄です。説明用に3％案と0％案を試すなら、三案の現在資産・目標年・支出月を固定して年率を変更し二回計算し、異なる年率を同じ一回のA・B・Cに設定したと解釈しません。計算機の「一時支出の月」は開始からの月数で、実際の売却受渡日や月中の価格を表しません。支払日より前の円の現金は別の月次表で確認し、過去の下落幅を将来の下限へ転用しません。", sourceLinks: [{ label: "米国SEC：過去実績表示の読み方", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-47" }] },
    ], fundCards: [], simRows: [], faqs: [{ q: "月末の最大下落が小さければ、その月は安全でしたか？", a: "月中の安値を観測していないため、その月の変動や実際の売却価格までは判断できません。" }], relatedGuides: ["drawdown-index-vs-savings", "monthly-return-order-and-savings", "past-returns-same-months"], recommendHeading: "下落率の確認項目", recommendFor: ["月末か日次か", "単位投資か積立残高か", "実際の売却日"],
  },
  {
    slug: "index-recovery-vs-savings-breakeven", metaTitle: "指数の高値回復と積立の元本回復は違う？二つの基準", metaDescription: "月末指数の以前の高値への回復と、毎月積立の累計元本超えを区別。手元月次データで回復月・元本割れ月数を読み違えない方法。",
    h1: "指数が以前の高値を回復したら、積立も元本割れを脱した？", intro: "指数の高値回復は、追加拠出しない単位投資が過去の高値へ戻ることです。毎月積立の元本回復は、月末評価額がその時点までの累計拠出額を上回ることです。二つの基準線が異なるため、同じ月とは限りません。", lastUpdated: "2026年12月",
    conclusion: ["単位投資の高値回復は過去の高値が基準です。", "積立の元本割れは増え続ける累計拠出額が基準です。", "どちらも過去の観測で、実際の換金時点を保証しません。"], points: [],
    sections: [
      { h2: "高値からの下落と回復", body: "[手元の月次データ](/tools/own-data)は月次率を連乗した1単位の値から最大下落の月末ピークと底を特定し、そのピーク以上に戻った最初の月末を回復月と表示します。観測が終わるまで達しなければ「未回復」です。日中や月中の価格、途中の分配条件が異なる商品をそのまま代入しません。説明用に単位投資が100→80→100と戻れば高値は回復します。しかし二月目にも積み立てれば累計元本は増え、保有口数も変わります。積立口座の損益がゼロになる月は別に計算する必要があります。この数値は仮定例です。", sourceLinks: [{ label: "S&P DJI：指数方法と過去値の確認", href: "https://www.spglobal.com/spdji/en/research-insights/index-literacy/methodology-matters/" }] },
      { h2: "積立元本は月ごとに増える", body: "積立案は月初に毎月拠出し、その月末評価額を累計入金額と比較します。安い月に買うと口数の増え方も変わるため、高値回復月と元本割れの解消月は一致する必要がありません。元本割れ月数と連続した期間は各月末の評価額を基準に別に表示します。", sourceLinks: [{ label: "米国SEC：定額積立の仕組み", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging" }] },
      { h2: "支出月に使える資金へ読み替えない", body: "損益がプラスでも、税・取引費用・売却日の値動きで実際の受取額は変わります。家計の支払い期限には[取り崩し計算](/tools/withdrawal)を将来仮定として別に使い、過去の最終評価額を現在の保有資産として自動入力しません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "最大下落後の回復が未表示なら、積立も必ず損失ですか？", a: "いいえ。高値回復と各月末の累計元本との比較は別です。積立元本割れは実際の拠出時点と額で決まります。" }], relatedGuides: ["monthly-close-drawdown-limit", "drawdown-index-vs-savings", "fund-annual-return-vs-monthly-savings-result"], recommendHeading: "回復の確認項目", recommendFor: ["高値か累計元本か", "月末観測の範囲", "売却時の費用"],
  },
  {
    slug: "underwater-months-total-vs-streak", metaTitle: "積立の元本割れ月数と連続期間｜累計と最長の違い", metaDescription: "月末評価額が累計拠出額を下回る月の合計と、続けて下回る最長・直近の月数を区別。過去データから将来の安全期間を推測しない。",
    h1: "元本割れが12か月あったら、1年間ずっと損失だった？", intro: "元本割れ月数の合計だけでは、それが連続した一期間か、離れた複数の期間かは分かりません。端末内の月次試算は、月末ごとの累計入金額と評価額を比較し、合計月数・最長の連続月数・最終月まで続く月数を分けます。", lastUpdated: "2026年12月",
    conclusion: ["合計月数は観測期間内の元本割れの回数です。", "連続最長と直近継続は支出期限との重なりを考える別の数字です。", "観測期間を変えると三つの数字が変わり得ます。"], points: [],
    sections: [
      { h2: "累計入金額を各月末の基準にする", body: "[手元月次計算](/tools/own-data)では、月初に拠出し当月の騰落率を適用した月末評価額が、その月までの累計拠出額を下回る月を1回と数えます。後で回復しても過去の元本割れ月は合計から消しません。費用、税、売却時点は入力系列に反映された範囲のみです。説明用に月末の元本割れが1月、2月、4月だけなら、累計3か月、最長連続2か月、4月が最終月なら直近継続1か月です。どの数字を質問しているかで答えが変わります。これは仮定例で過去の投資実績ではありません。", sourceLinks: [{ label: "米国SEC：定額積立", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging" }] },
      { h2: "連続最長と直近継続を分ける", body: "元本を超えた月が一つ入れば連続期間は区切られます。たとえば最長期間が過去の早い時期で、今は元本超えなら「最終月まで継続」は0か月になります。この表示は月次観測のまとめであり、将来いつ回復するかを計算していません。最大下落の高値回復はさらに別の基準です。" },
      { h2: "一括案との比較でも基準を固定する", body: "[一括と積立の同額元本比較](/tools/own-data)で一括案は全額を初月に投入し、積立案は毎月投入します。累計元本の増え方が異なるため、両案の元本割れ月数だけで有利不利を決めません。生活資金の支払日と現在の現金余力を別に考えます。", sourceLinks: [{ label: "米国SEC：投資成績の表示を読む", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-47" }] },
    ], fundCards: [], simRows: [], faqs: [{ q: "元本割れが続いた最長月数は将来の回復待ち時間ですか？", a: "いいえ。入力した過去の月末系列の観測結果です。次の価格経路や購入日を予測しません。" }], relatedGuides: ["index-recovery-vs-savings-breakeven", "monthly-close-drawdown-limit", "monthly-return-order-and-savings"], recommendHeading: "元本割れの読み分け", recommendFor: ["合計月数", "連続した最長月数", "最終月まで続く月数"],
  },
  {
    slug: "ftse-all-world-vs-global-all-cap", metaTitle: "FTSE All-WorldとGlobal All Capの違い｜小型株を含むか", metaDescription: "FTSE公式指数資料でAll-Worldの大型・中型株とGlobal All Capの小型株を含む範囲を確認。全世界株式商品の指数名と過去積立条件を整理。",
    h1: "FTSEの全世界株式はAll-WorldとGlobal All Capで何が違う？", intro: "同じFTSEの全世界株式でも、All-Worldは大型・中型株、Global All Capは大型・中型・小型株を対象とします。国の対象だけではなく企業規模の範囲も商品選択の条件です。", lastUpdated: "2026年12月",
    conclusion: ["両指数は先進国と新興国を対象とします。", "Global All Capには小型株も含まれます。", "商品名より交付目論見書の参照指数を確認します。"], points: [],
    sections: [
      { h2: "FTSEのサイズ区分を読む", body: "FTSE RussellはAll-Worldを大型・中型株、Global All Capを大型・中型・小型株と区別します。Global Total Capにはさらに超小型株も含まれる別の対象があります。「全世界」「オールキャップ」という略称だけでは商品がどの範囲を採用するか確定しません。Global All Capを保有する人がさらに小型株投信を買う場合、小型株はもともと含まれています。地域と規模が同じ商品なら小型株の上乗せです。All-World保有者が追加する場合にも、購入する小型株指数の国の範囲をそろえてから合計します。", sourceLinks: [{ label: "LSEG：FTSE All-World Index", href: "https://www.lseg.com/en/ftse-russell/indices/ftseall-world" }, { label: "LSEG：Global Equity Index Series", href: "https://www.lseg.com/en/ftse-russell/indices/global-equity-index-series" }] },
      { h2: "小型株を足す意味を分ける", body: "All-World保有者が小型株商品を追加するなら対象地域と既存の大型・中型株の重複を確認します。Global All Capを保有する人はすでに小型株を含むため、同じ目的でも追加効果が異なります。[MSCI WorldとIMI](/guide/msci-world-vs-world-imi-small-cap)は先進国だけの別指数系列であり、指数提供元を横断して構成が完全一致すると扱いません。" },
      { h2: "商品実績と指数履歴を区別する", body: "権利が確認できた商品の月次率を[端末内の二系列比較](/tools/own-data)で同じ期間へそろえます。指数の過去の値を購入可能だった投信の実績に読み替えず、費用、配当、円建て評価を交付目論見書と公式商品資料で確認してください。対象範囲が広い方の成果が必ず高いとは言えません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "All-Worldには小型株も入りますか？", a: "FTSEのAll-Worldは大型・中型株、Global All Capは小型株も対象です。実際の商品がどちらを採用するか確認してください。" }], relatedGuides: ["msci-world-vs-world-imi-small-cap", "acwi-imi-small-cap-scope", "benchmark-and-fund-tracking"], recommendHeading: "対象規模の確認項目", recommendFor: ["指数の正式名称", "小型株の有無", "商品の通貨・費用"],
  },
  {
    slug: "jpx-nikkei400-vs-topix-selection", metaTitle: "JPX日経400とTOPIXの違い｜企業の選び方と重なり", metaDescription: "JPX公式資料でJPX日経400のROE・利益等の選定とTOPIXの市場範囲を比較。日本株投信の重複、費用、過去実績を確認。",
    h1: "TOPIXにJPX日経400を足すと、日本株の種類は広がる？", intro: "TOPIXは日本株市場を広く捉える指数、JPX日経400は資本効率や利益などで銘柄を選ぶ指数です。二つの商品を持つ場合、銘柄や投資先の市場が完全に独立するとは限りません。", lastUpdated: "2026年12月",
    conclusion: ["JPX日経400はROE・利益・時価総額等を用いて銘柄を選びます。", "TOPIXは市場を広く捉える浮動株時価総額加重の指数です。", "重複する企業への合計投資額と商品費用を確認します。"], points: [],
    sections: [
      { h2: "選抜の目的を比較する", body: "JPXの公式ルールでは、JPX日経400は適格性・流動性で絞った後、3年平均ROE、3年累積営業利益、時価総額などをスコアに使って400銘柄を選びます。TOPIXは日本株市場を広範に網羅する指標です。どちらも浮動株調整後の時価総額を重みに使いますが、採用銘柄と選別の目的は異なります。ROEが高い企業へ絞る選択は、企業の採用・除外が生じることも意味します。単に二商品の保有額を半分ずつにしても市場全体と同じ比率にはならないため、構成銘柄の入替日と費用を最新の商品資料で点検します。", sourceLinks: [{ label: "JPX：JPX日経インデックス400", href: "https://www.jpx.co.jp/markets/indices/jpx-nikkei400/index.html" }, { label: "JPX：TOPIX", href: "https://www.jpx.co.jp/markets/indices/topix/" }] },
      { h2: "利益の条件と将来収益を混同しない", body: "過去のROEや利益を使った選別は今後の株価上昇を保証しません。TOPIX保有者がJPX日経400商品を追加するなら最新の構成銘柄、既存保有との重なり、信託報酬と分配方針を確認します。[TOPIXと日経平均](/guide/topix-vs-nikkei225-weighting)は株価平均型との重み付けに着目した別の比較です。" },
      { h2: "商品同士を同じ条件で試す", body: "商品の月次データの権利がある場合だけ[手元の月次比較](/tools/own-data)に二系列を貼り、同じ暦月と月額で計算します。指数値やバックテストを投信の購入結果と呼ばず、選抜ルールだけで過去成果差の原因を一つに断定しません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "JPX日経400とTOPIXを両方買えば日本株の分散は必ず増えますか？", a: "構成銘柄が重なる可能性があります。商品ごとの最新の保有銘柄と比率を合算して確認してください。" }], relatedGuides: ["topix-vs-nikkei225-weighting", "topix-vs-global-allocation", "benchmark-and-fund-tracking"], recommendHeading: "日本株指数の確認項目", recommendFor: ["銘柄選定", "保有銘柄の重なり", "商品費用"],
  },
  {
    slug: "sp500-dividend-aristocrats-vs-sp500", metaTitle: "S&P500配当貴族とS&P500の違い｜増配条件と分配金", metaDescription: "S&P500 Dividend Aristocratsの25年連続増配条件を公式資料で確認。通常S&P500との重複、配当実績と投信の分配金を分けて読む。",
    h1: "S&P500配当貴族なら、毎年同じように分配金が増える？", intro: "S&P500 Dividend AristocratsはS&P500構成企業のうち、過去に長く増配を続けた企業を対象にする指数です。企業が増配した履歴と、投信・ETFの分配金が今後増えるという約束は別です。", lastUpdated: "2026年12月",
    conclusion: ["指数はS&P500構成企業から増配履歴で選びます。", "過去25年連続の増配条件は将来配当を保証しません。", "商品の分配方針と税・費用を別に確認します。"], points: [],
    sections: [
      { h2: "連続増配の条件は過去の選別", body: "S&P Dow Jones Indicesの公式説明では、S&P500 Dividend AristocratsはS&P500企業のうち少なくとも25年連続で増配した企業の指数です。通常のS&P500全体と対象数や重み付けが異なります。既存のS&P500商品に追加すれば、同じ企業に投資する部分が含まれます。配当企業を絞った指数を毎月10万円購入する場合、受取額を家計の毎月固定収入として見込むには、投信の分配頻度と税・費用の条件が足りません。企業の増配年数は購入者への現金支払回数を示しません。", sourceLinks: [{ label: "S&P DJI：S&P 500 Dividend Aristocrats", href: "https://www.spglobal.com/spdji/en/indices/dividends-factors/sp-500-dividend-aristocrats/" }, { label: "S&P DJI：S&P 500", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/" }] },
      { h2: "企業配当と商品の現金受取を分ける", body: "分配金を出さない投信、再投資する商品、分配するETFでは投資家が受け取る現金の扱いが異なります。企業の過去の増配条件から毎月の現金収入額を推定しません。目論見書の分配方針、費用、課税と実際の受取時期を確認します。" },
      { h2: "過去の積立を比べる", body: "二商品に利用権限のある月次率があれば[端末内の二系列比較](/tools/own-data)へ同じ暦月と月額を入れます。配当込み系列と価格のみの系列を混在させず、分配金を別途加算して二重計上しないでください。過去に配当が続いた事実から今後の取り崩し財源を保証しません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "配当貴族の投信は今後も必ず増配しますか？", a: "いいえ。指数の採用条件は企業の過去の増配履歴です。投資商品の分配方針と将来の受取額は別に確認します。" }], relatedGuides: ["price-return-vs-total-return", "sp500-growth-vs-sp500-parent", "withdrawal-cash-buffer"], recommendHeading: "配当の確認項目", recommendFor: ["指数の採用条件", "投信の分配方針", "配当込み実績と費用"],
  },
  {
    slug: "msci-emerging-vs-acwi-allocation", metaTitle: "新興国株式と全世界株式の違い｜ACWIに追加する場合の重複", metaDescription: "MSCI Emerging MarketsとACWIの公式対象範囲を確認。全世界株式に新興国投信を上乗せする意味、商品費用、過去月次比較を整理。",
    h1: "全世界株式に新興国株式を追加すると、新しい国だけが増える？", intro: "MSCI ACWIは先進国と新興国を含み、MSCI Emerging Marketsは新興国の大型・中型株を対象にします。全世界株式商品に新興国商品を加えると、既存の新興国部分への配分を厚くする場合があります。", lastUpdated: "2026年12月",
    conclusion: ["ACWIは新興国をすでに含みます。", "新興国商品を追加すると地域配分が変わります。", "商品の採用指数と実際の新興国比率を最新資料で確認します。"], points: [],
    sections: [
      { h2: "対象国と企業規模", body: "MSCIの公式説明ではACWIは先進国と新興国の大型・中型株、Emerging Marketsは新興国の大型・中型株を対象とします。組み合わせれば国の数が単純に足し算されるわけではありません。日本を除くか、小型株まで含むかは各指数の正式名称を見ます。仮に全世界商品100万円中の新興国相当が10万円なら、新興国商品20万円を追加した後の新興国相当は30万円／総額120万円の25％です。10％に20％を足す計算ではありません。これは仮定例で、実際の構成比率は確認日時点の商品資料で置き換えてください。", sourceLinks: [{ label: "MSCI：ACWI Index", href: "https://www.msci.com/indexes/index/892400/msci-acwi-index" }, { label: "MSCI：Emerging Markets Index", href: "https://www.msci.com/indexes/index/891800/msci-emerging-markets-index" }] },
      { h2: "上乗せした後の家計配分", body: "全世界株式と新興国株式を毎月別額で積み立てるなら、総額に対して新興国へいくら向かうかを最新の商品資料で点検します。[ACWIと先進国株式の違い](/guide/acwi-vs-msci-world-emerging-markets)は新興国を含むかどうか、ここではすでに含む全世界株式への上乗せ額が論点です。特定地域が将来有利という結論は出しません。" },
      { h2: "二商品の積立成果の条件", body: "権利を確認できた二商品月次率のみ[手元比較](/tools/own-data)へ入力します。通貨、費用、配当込みの定義、共通期間外を除外した月数を確認してください。全世界株式の一部である指数と単独の新興国指数を並べても、将来の優劣や分散効果を数値だけで決められません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "ACWIに新興国株は含まれませんか？", a: "MSCI ACWIの公式説明では新興国を含みます。上乗せ時は既存部分と合算した地域比率を確認してください。" }], relatedGuides: ["acwi-vs-msci-world-emerging-markets", "acwi-ex-usa-vs-world-ex-usa", "global-us-japan-overlap"], recommendHeading: "上乗せの確認項目", recommendFor: ["元の新興国部分", "追加後の月額配分", "商品の費用と通貨"],
  },
  {
    slug: "russell1000-growth-vs-value-overlap", metaTitle: "Russell 1000 GrowthとValueは完全に別銘柄？重複する理由", metaDescription: "FTSE Russell公式のスタイル指数構築方法を確認。GrowthとValueに同じ企業が現れる意味、二商品を持つ場合の比率、過去比較を整理。",
    h1: "米国大型株のGrowthとValueを二本持てば、企業は重ならない？", intro: "Russell 1000 GrowthとValueは同じ大型株指数を母体にします。FTSE Russellの公式説明では、一部の中間的な企業は両方のスタイル指数に含まれます。二本の名前だけで投資先を完全に分けたと考えないための確認です。", lastUpdated: "2026年12月",
    conclusion: ["両指数はRussell 1000の企業をスタイルで分けます。", "一部企業はGrowthとValueの双方に現れます。", "別の商品でも保有企業と比率を合算して見ます。"], points: [],
    sections: [
      { h2: "同じ企業が双方に現れる仕組み", body: "FTSE Russellは、銘柄の成長と割安の指標を使ってスタイルを判断し、中間的な企業の重みの一部をGrowthとValueへ配分すると説明します。二指数の銘柄数を足してRussell 1000より多く見えても、独立した投資先がその数だけ増えるわけではありません。スタイル分類は見直され得ます。中間の企業がGrowthとValueの両方に現れる場合、両指数の採用企業数を足して固有企業数としないでください。二商品の投資額と現在の構成比率を掛けて同じ企業への重複額を確認する方が、単純な銘柄数より家計の集中を表します。", sourceLinks: [{ label: "LSEG：Russellスタイル指数の構築", href: "https://www.lseg.com/en/ftse-russell/index-ideas/how-we-build-the-russell-style-indexes" }, { label: "LSEG：Russell US Indexes", href: "https://www.lseg.com/en/ftse-russell/indices/russell-us" }] },
      { h2: "商品の選び方は費用・比率も含む", body: "Growth商品とValue商品の保有比率は家計の追加投資額と既存の米国株で決まります。どちらも「米国大型株」であって別の国への分散ではありません。商品の採用指数、信託報酬、為替、分配方針を各目論見書で確認します。[S&P500 Growth](/guide/sp500-growth-vs-sp500-parent)は別の指数提供元と選別基準です。" },
      { h2: "過去順位の意味", body: "利用権限のある二商品月次率を[端末内比較](/tools/own-data)で同じ期間・月額にそろえても、差にはスタイルだけでなく費用と通貨が入ります。過去にGrowthが勝った期間やValueが勝った期間を選んで将来の順序を決めず、目標額には将来仮定を別に置きます。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "GrowthとValueを半分ずつならRussell 1000に必ず一致しますか？", a: "二商品の指数の比率、費用、通貨、入金時点によって異なります。単純に半分ずつ持っても指数そのものの配分と一致すると限りません。" }], relatedGuides: ["sp500-growth-vs-sp500-parent", "growth-index-overlap-with-core", "benchmark-and-fund-tracking"], recommendHeading: "スタイル指数の確認項目", recommendFor: ["中間銘柄の重複", "現在の構成比率", "実際の商品の費用"],
  },
  {
    slug: "ftse-all-world-vs-msci-acwi-method", metaTitle: "FTSE All-WorldとMSCI ACWIは同じ全世界株式？指数の違い", metaDescription: "二つの公式指数資料で先進国・新興国と企業規模の対象を確認。全世界株式投信を比較する際の国分類・費用・通貨と商品実績の違い。",
    h1: "全世界株式のFTSE All-WorldとMSCI ACWIは同じ指数？", intro: "どちらも先進国と新興国の大型・中型株を広く捉えますが、提供会社の国分類や銘柄採用、ウェイトのルールまで一致する一つの指数ではありません。投信の商品名より採用指数の正式名称を先に確認します。", lastUpdated: "2026年12月",
    conclusion: ["両指数とも先進国・新興国の大型・中型株が中心です。", "提供会社の分類と採用ルールは別々です。", "投信の過去成果を指数の数値だけで代用しません。"], points: [],
    sections: [
      { h2: "同じ「全世界」でも運営会社が違う", body: "LSEGのFTSE All-WorldはFTSE Global Equity Index Seriesの大型・中型株を対象とします。MSCI ACWIも先進国・新興国の大型・中型株を対象とします。ただし構成国や銘柄、見直しルールはそれぞれの運営会社の資料で確認する必要があります。[FTSE Global All Capとの違い](/guide/ftse-all-world-vs-global-all-cap)は小型株の有無という同一社内の別の判断です。国分類差の具体例は韓国です。MSCIとFTSE Russellの現行の分類を同じ日付で確認すると、同じ「全世界」の中でも先進国・新興国としての集計先が異なる可能性があります。[韓国の分類差](/guide/msci-ftse-emerging-korea-classification)で確認手順を詳しく示します。", sourceLinks: [{ label: "LSEG：FTSE All-World", href: "https://www.lseg.com/en/ftse-russell/indices/ftseall-world" }, { label: "MSCI：ACWI", href: "https://www.msci.com/indexes/index/892400/msci-acwi-index" }] },
      { h2: "目論見書で商品固有の差を確認", body: "二つの投信が別の全世界指数に連動する場合、通貨、為替ヘッジ、信託報酬、分配方針と設定日を個別に見ます。指数の対象の似通いと投資家の受け取る結果が同じことは別です。比較資料の構成比率には確認日を付け、変化する比率を恒久的な数字として載せません。" },
      { h2: "積立の比較は同じ暦月から", body: "権利を確認した商品月次率を[手元の二系列比較](/tools/own-data)へ入れ、同じ期間・月額へそろえます。系列の開始月が違えば共通期間の採用を自分で選び、除外した月数を確認します。指数の長い履歴を商品の設定前まで購入できた実績として扱いません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "どちらの全世界指数が必ず高いリターンになりますか？", a: "対象範囲から将来の優劣は分かりません。商品の費用、通貨、入金時点も別に確認してください。" }], relatedGuides: ["ftse-all-world-vs-global-all-cap", "acwi-vs-msci-world-emerging-markets", "benchmark-and-fund-tracking"], recommendHeading: "指数と商品の確認項目", recommendFor: ["指数提供元と正式名", "企業規模と国分類", "商品の費用と実績期間"],
  },
  {
    slug: "msci-world-minimum-volatility-vs-world", metaTitle: "MSCI World最小分散と通常指数の違い｜損失を防ぐ指数？", metaDescription: "MSCI公式のMinimum Volatilityは先進国大型・中型株の最小分散戦略。通常Worldとの選別・通貨・費用、元本割れを区別して確認。",
    h1: "最小分散の先進国株式なら、元本割れを避けられる？", intro: "MSCI World Minimum Volatilityは、先進国の大型・中型株を母体に価格変動の小さい組み合わせを目指す指数です。「最小分散」は損失ゼロや積立元本の保証を意味しません。", lastUpdated: "2026年12月",
    conclusion: ["母体はMSCI Worldの先進国株式です。", "最小分散は変動を抑える指数の設計目標です。", "元本割れ、通貨変動、商品費用は別に確認します。"], points: [],
    sections: [
      { h2: "指数が最適化するもの", body: "MSCIの公式説明では、World Minimum Volatility (USD)は先進国大型・中型株の母体に最小分散戦略を適用します。基準通貨を指定した戦略であり、円建て投信の損失を常に最小にする約束ではありません。通常のMSCI Worldとの構成・比率を最新指数資料で見ます。支出直前の資金が100万円必要な場合、「平均的な変動を抑える」指数を保有しているだけでは100万円の円現金を確保できません。円建て換金額、売却日、手数料を確認し、必要な支払月の資金を別に用意します。", sourceLinks: [{ label: "MSCI：World Minimum Volatility (USD)", href: "https://www.msci.com/indexes/index/129896/msci-world-minimum-volatility-index-usd" }, { label: "MSCI：World", href: "https://www.msci.com/indexes/index/990100/msci-world-index" }] },
      { h2: "小さい変動と支払い時の安全は別", body: "損失の可能性がなくなるわけではないため、教育費や住宅資金を使う期限には現金の余力を別に確認します。最小分散商品を通常の先進国株式へ追加しても母体の銘柄が重なります。商品固有の信託報酬、為替ヘッジと分配方針は目論見書で見ます。" },
      { h2: "観測した下落を定義する", body: "[手元月次比較](/tools/own-data)で権利を確認した二商品系列の同じ月を比べても、月末最大下落は日中の安値ではありません。積立の元本割れは累計入金額との比較で、単位投資の変動とは別に表示されます。過去の最小値を将来の損失上限にしません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "最小分散の名前なら元本が減りませんか？", a: "減る可能性があります。指数の設計目標は価格変動の抑制で、元本や将来の損失幅を保証しません。" }], relatedGuides: ["monthly-close-drawdown-limit", "index-recovery-vs-savings-breakeven", "msci-world-vs-world-imi-small-cap"], recommendHeading: "値動きの確認項目", recommendFor: ["指数の最適化対象", "表示通貨", "使う時期と元本割れ"],
  },
  {
    slug: "sp500-quality-vs-sp500", metaTitle: "S&P500クオリティと通常指数の違い｜ROEだけで選ぶ？", metaDescription: "S&P500 Qualityの公式選別指標ROE・発生高・財務レバレッジを確認。通常S&P500との重複と商品費用、過去実績の条件を整理。",
    h1: "S&P500クオリティを追加すれば、通常のS&P500より安全？", intro: "S&P500 QualityはS&P500の構成企業から財務指標で選ぶ指数です。会社の品質に着目する選別ルールと、株価の値下がりを防ぐ商品という意味を混同しないための比較です。", lastUpdated: "2026年12月",
    conclusion: ["ROE、発生高比率、財務レバレッジで品質スコアを作ります。", "母体のS&P500との投資先重複があります。", "過去の品質指標は将来の株価や配当を保証しません。"], points: [],
    sections: [
      { h2: "品質の定義は指数のルール", body: "S&P Dow Jones IndicesはS&P500 Quality Indexを、S&P500銘柄のROE、発生高比率、財務レバレッジに基づく品質スコアで選ぶ指数と説明します。一般的な「良い会社」の主観的評価や将来利益の予測そのものではありません。構成銘柄と比率は改定されます。企業の財務スコアは選別時点の指標です。二商品を併用する場合、Qualityの採用企業が通常指数にも含まれるため、企業ごとの投資額を合算してください。上位銘柄と業種比率の差には確認日を添え、古い構成を現在の保有比率に流用しません。", sourceLinks: [{ label: "S&P DJI：S&P 500 Quality Index", href: "https://www.spglobal.com/spdji/en/indices/dividends-factors/sp-500-quality-index/" }, { label: "S&P DJI：S&P 500", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/" }] },
      { h2: "既存の米国株と合算", body: "通常のS&P500や全世界株式商品を既に持つ場合、同じ企業が重なる部分への投資額が増えます。商品の費用、為替、分配方針を交付目論見書で確認し、品質指数の対象が絞られることで値動きが必ず小さくなると考えないでください。" },
      { h2: "二つの商品を比べる場合", body: "利用権限のある商品月次率だけを[端末内の同期間比較](/tools/own-data)へ入力し、月額、暦月、配当条件をそろえます。費用の差まで含まれる評価額差を品質スコア単独の効果と断定しません。[将来の3計画比較](/tools/compare-plans)には過去の相対順位を年率として転記しません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "クオリティ指数は必ず通常のS&P500より下落しにくいですか？", a: "いいえ。品質スコアによる選別は損失の保証ではありません。価格変動と費用を別に確認します。" }], relatedGuides: ["sp500-growth-vs-sp500-parent", "sp500-equal-weight-vs-market-cap", "growth-index-overlap-with-core"], recommendHeading: "指数と商品を確認", recommendFor: ["品質の選別指標", "既存企業との重複", "商品の通貨と費用"],
  },
  {
    slug: "gold-backed-etf-vs-gold-miners", metaTitle: "金現物ETFと金鉱株は同じ？値動きの対象を区別", metaDescription: "現物裏付け金ETFと金採掘企業の株式指数を公式資料で区別。金価格以外の企業リスク、通貨、費用を見て過去積立を比較する方法。",
    h1: "金鉱株の投信は、金の価格をそのまま買うのと同じ？", intro: "現物裏付け金ETFは金地金への投資手段で、金鉱株指数は金を採掘する企業の株式を対象とします。金価格に影響され得る点が同じでも、保有する資産の種類は異なります。", lastUpdated: "2026年12月",
    conclusion: ["金現物裏付け型は金地金を裏付けとする仕組みです。", "金鉱株は採掘企業の株式で、企業固有の要因も含みます。", "二つの商品の過去月次率を金価格そのものとして混同しません。"], points: [],
    sections: [
      { h2: "何を保有する商品か", body: "World Gold Councilは現物裏付け金ETFを金地金へ投資する取引所上場商品と説明します。一方、MSCI ACWI Select Gold Miners IMIは金採掘業の企業を対象とする株式指数です。採掘コスト、経営、株式市場の値動きも金鉱株には影響します。金価格が一定でも、採掘会社の操業費用や負債・株式市場の評価が変われば鉱業株の価格は変わり得ます。金地金の保管に伴う費用と企業株式の運営・市場リスクを別々に記入してから、家計の金関連資産として合算します。", sourceLinks: [{ label: "World Gold Council：金への投資方法", href: "https://www.gold.org/goldhub/how-to-invest" }, { label: "MSCI：ACWI Select Gold Miners IMI", href: "https://www.msci.com/indexes/index/701928/msci-acwi-select-gold-miners-imi-index" }] },
      { h2: "商品説明を必ず確認", body: "「金」と名付けられた投信・ETFでも、現物裏付け、先物、鉱業株では仕組みと費用が違います。価格指標、為替ヘッジ、保管費用や運用費用、売買時の価格差を各商品の資料で確認します。[円で使う生活費と金価格](/guide/gold-price-and-household-yen)は通貨の別の論点です。" },
      { h2: "実績を比較するとき", body: "利用権限がある二商品の月次率だけを[手元の月次比較](/tools/own-data)に入力します。指数値と商品の市場価格を混在させず、共通期間と同じ毎月額に固定します。金価格と鉱業株の過去差から、将来の家計支出を賄える商品を決めつけません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "金鉱株の基準価額は金価格と同じ割合で動きますか？", a: "いいえ。採掘企業の株式には金価格以外に企業の経営や株式市場などの要因も関わります。" }], relatedGuides: ["gold-price-and-household-yen", "world-stock-gold-currency", "etf-market-price-vs-nav"], recommendHeading: "金関連商品の確認項目", recommendFor: ["保有資産は金か株式か", "通貨と為替", "運用・売買費用"],
  },
  {
    slug: "bond-fund-vs-individual-bond-maturity", metaTitle: "債券ファンドと個別債券の満期は同じ？元本の受取条件", metaDescription: "米国SEC公式資料で債券ファンドの価格変動と個別債券の満期を区別。老後の支払期限に使う前に信用・為替・売却時点を確認。",
    h1: "債券ファンドを持てば、支払期限に元本が戻る？", intro: "債券ファンドは複数の債券を保有する投資商品です。中の債券に満期があっても、ファンドそのものを任意の月に換金すれば、その時点の価格で評価されます。個別債券を満期まで保有する条件とは別に考えます。", lastUpdated: "2026年12月",
    conclusion: ["債券ファンドの基準価額は変動し、元本割れがあり得ます。", "個別債券にも発行体の信用、途中売却、通貨のリスクがあります。", "教育費・老後支出の期限に合わせ、実際の換金条件を確認します。"], points: [],
    sections: [
      { h2: "ファンドの満期と中身の債券の満期を分ける", body: "米国SECは債券ファンドについて、金利変動などで損失が生じ得ると説明します。個別債券は発行体の支払能力など条件が満たされて満期まで保有すれば定められた償還があり得ますが、途中で売れば時価と流動性に左右されます。日本の特定商品へ米国制度を当てはめず、商品と発行条件を確認してください。満期に受け取る金額と時期を固定したい場合、個別債券でも途中換金が必要になればその時点の価格が問題になります。ファンドの保有銘柄の平均残存期間を、投資家自身への元本償還予定日と読み替えないでください。", sourceLinks: [{ label: "米国SEC：Bond Funds and Income Funds", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/bond-funds-and-income-funds" }, { label: "米国SEC：金利と固定利付債券価格", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-86" }] },
      { h2: "支出期限へ必要な現金を合わせる", body: "住宅資金や数年以内の教育費へ使う予定があるなら、債券ファンドを「元本が確実に返る現金」として[3計画比較](/tools/compare-plans)の現在運用資産に混ぜないでください。外貨建てなら円換算額も変動します。近い支払いに必要な現金と、価格変動を許容する長期保有を分けます。" },
      { h2: "過去の月次成果は購入商品で", body: "権利を確認した債券ファンド月次率なら[手元の月次試算](/tools/own-data)で過去の積立結果を計算できます。将来の金利と元本償還をそのまま表す試算ではありません。債券利回りの表示と商品基準価額の月次率を混同せず、費用・分配の反映範囲を確認してください。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "債券ファンドの中の債券が満期になれば、私の元本も保証されますか？", a: "いいえ。ファンドの価格は保有債券や金利に応じて変動します。特定の商品条件を目論見書で確認してください。" }], relatedGuides: ["withdrawal-cash-buffer", "emergency-reserve-before-plan", "goal-deadline-before-return"], recommendHeading: "期限前の確認項目", recommendFor: ["ファンドか個別債券か", "信用・通貨・金利", "実際の売却月"],
  },
];
