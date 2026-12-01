import type { GuidePage } from "./guide-pages";

// Index methodology and interpretation only. No vendor return history is copied.
export const PHASE9_PLANNING_GUIDES: GuidePage[] = [
  {
    slug: "acwi-ex-usa-vs-world-ex-usa", metaTitle: "米国除く全世界株式と米国除く先進国株式｜新興国の扱い", metaDescription: "MSCI ACWI ex USAとMSCI World ex USAを公式指数資料で比較。どちらも米国を除くが、新興国の有無は異なる。商品資料と過去積立の確認手順。",
    h1: "米国を除く全世界株式は、米国を除く先進国株式と同じ？", intro: "米国株を別枠で保有していると、「米国除く」の指数が気になるかもしれません。MSCI ACWI ex USAとMSCI World ex USAはともに米国を除外しますが、前者は新興国を含み、後者は先進国が対象です。", lastUpdated: "2026年12月",
    conclusion: ["二指数とも米国株を対象から除きます。", "新興国を含むのはACWI ex USAです。", "保有する米国株を合算し、商品の費用と通貨を確認します。"], points: [],
    sections: [
      { h2: "米国の除外と新興国の除外は別", body: "MSCI ACWI ex USAは米国を除く先進国と新興国の大型・中型株を対象とします。MSCI World ex USAは米国を除く先進国の大型・中型株です。どちらも日本を除くわけではありません。国と企業規模の範囲を指数の正式名称で確かめます。", sourceLinks: [{ label: "MSCI：ACWI ex USA Index", href: "https://www.msci.com/indexes/index/899901/msci-acwi-ex-usa-index" }, { label: "MSCI：World ex USA Index", href: "https://www.msci.com/indexes/index/991000/msci-world-ex-usa-index" }] },
      { h2: "米国株を別に積み立てる場合", body: "S&P500などを別に持てば、全資産の米国比率は保有額と毎月の入金先で変わります。指数を二本合わせただけでACWIと同じ国別配分になるわけではありません。[商品確認表](/tools/product-check)で参照指数を、交付目論見書で費用や為替ヘッジを確認してください。[日本除く全世界株式](/guide/acwi-vs-acwi-ex-japan)は除外する国が異なります。" },
      { h2: "実績の比較は商品系列を同じ月で", body: "指数提供元のグラフを保有投信の実績に置き換えず、使用権限のある二商品の月次率だけを[手元の月次比較](/tools/own-data)へ入力します。設定月が違えば共通期間を明示的に選び、除外した月数を確認します。入金額と暦月を固定しても通貨、配当、費用が違えば、その差も結果へ含まれます。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "ACWI ex USAは日本を含みますか？", a: "米国以外の先進国と新興国を対象とするため、日本は除外対象ではありません。商品の採用指数を別に確認してください。" }], relatedGuides: ["acwi-vs-acwi-ex-japan", "acwi-vs-msci-world-emerging-markets", "global-us-japan-overlap"], recommendHeading: "対象範囲の確認項目", recommendFor: ["米国以外の対象国", "新興国の有無", "保有する米国株との合計"],
  },
  {
    slug: "sp500-equal-weight-vs-market-cap", metaTitle: "S&P500均等ウェイトと通常のS&P500｜同じ銘柄でも比率が違う", metaDescription: "S&P500 Equal Weightと時価総額加重の通常指数を公式資料で比較。四半期の均等化、保有比率、商品費用、過去実績の条件を整理。",
    h1: "同じS&P500銘柄なら、均等ウェイト型も同じ値動き？", intro: "二つの指数は採用する銘柄が同じでも、各社へ割り当てる比率が違います。銘柄数を見て「同じ分散」と結論づけず、投資額がどの会社に向かうかを確認します。", lastUpdated: "2026年12月",
    conclusion: ["均等ウェイト型は四半期ごとの比率調整時に各社を等しい比率へ戻します。", "通常のS&P500では浮動株調整時価総額の大きい会社の影響が大きくなります。", "指数の差と商品費用・通貨の差を区別します。"], points: [],
    sections: [
      { h2: "採用銘柄は同じ、配分のルールが違う", body: "S&P Dow Jones Indicesは、Equal Weight Indexを通常のS&P500と同じ構成銘柄を使う均等加重版と説明します。四半期の調整時に各社を等しい比率へ戻し、その後は値動きに伴って比率が変わります。通常の指数は浮動株調整時価総額で重みを付けるため、同じ企業が上がっても指数への寄与は一致しません。", sourceLinks: [{ label: "S&P DJI：S&P 500 Equal Weight Index", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500-equal-weight-index/" }, { label: "S&P DJI：S&P 500", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/" }] },
      { h2: "指数と購入商品を分けて見る", body: "均等ウェイトの投信やETFにも費用、売買方法、通貨、分配方針があります。通常S&P500商品の信託報酬を均等型にも当てはめず、対象商品の交付目論見書を見ます。[FANG+との比率の違い](/guide/equal-weight-vs-market-weight)は採用企業の範囲も異なる比較です。" },
      { h2: "値動き差を配分効果だけとは呼ばない", body: "権利を確認した商品月次率を[手元の2系列比較](/tools/own-data)で同じ年月・月額にそろえられます。比較の差には配分ルールだけでなく費用、配当、為替、実際の約定条件も関わります。過去に片方が上回ったことから次の期間の優劣を推定しません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "均等型は常にすべての銘柄が同じ比率ですか？", a: "四半期の比率調整時にそろえるルールです。その後、価格が動けば次の調整まで比率も変わります。" }], relatedGuides: ["equal-weight-vs-market-weight", "sp500-vs-us-total-market-scope", "benchmark-and-fund-tracking"], recommendHeading: "指数と商品の確認項目", recommendFor: ["銘柄比率のルール", "調整頻度", "商品の費用と通貨"],
  },
  {
    slug: "russell2000-vs-russell3000-overlap", metaTitle: "ラッセル2000とラッセル3000の違い｜米国小型株の重複", metaDescription: "Russell 2000と3000の構成範囲をLSEG公式資料で確認。全米株式に小型株を追加した場合の重複と商品月次実績の比べ方。",
    h1: "全米株式にラッセル2000を追加すると、小型株だけが増える？", intro: "Russell 2000は米国小型株の範囲、Russell 3000は大型・中型・小型株を含む広い範囲です。Russell 3000に連動する商品へ小型株商品を足すと、既存の小型株部分への配分を厚くすることになります。", lastUpdated: "2026年12月",
    conclusion: ["Russell 2000は小型株の指数です。", "Russell 3000には大型株と小型株が含まれます。", "追加購入は重複する小型株部分も合算して考えます。"], points: [],
    sections: [
      { h2: "2000と3000は独立した二市場ではない", body: "LSEGはRussell 2000を米国小型株の指標、Russell 3000を米国の大型・中型・小型株を含む指数と説明します。Russell 1000とRussell 2000は互いに重ならない組み合わせですが、Russell 2000とRussell 3000を二本持つ場合には小型株部分が重なります。", sourceLinks: [{ label: "LSEG：Russell 2000 Index", href: "https://www.lseg.com/en/ftse-russell/indices/russell-2000-index" }, { label: "LSEG：Russell 3000 Index", href: "https://www.lseg.com/en/ftse-russell/indices/russell-3000-index" }] },
      { h2: "全米株式商品の指数名を確認する", body: "「全米株式」という商品名だけでRussell 3000に連動するとは限りません。採用する指数と小型株の範囲、費用、投資通貨を商品の交付目論見書で確認します。[S&P500と全米株式の範囲](/guide/sp500-vs-us-total-market-scope)では別の指数系列を扱い、二指数間の持ち分は自動計算しません。" },
      { h2: "小型株の月次結果を比べる条件", body: "ご自身に利用権限がある商品月次率を[2系列の端末内比較](/tools/own-data)へ入れる場合は同じ暦月・円建て条件・毎月額を確かめます。指数設定前の参考値を実際に購入できた投信の結果として扱わず、過去の順位で将来の上昇を決めません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "Russell 2000とRussell 3000を持てば銘柄数は単純に合計できますか？", a: "いいえ。Russell 3000には小型株も含まれ、Russell 2000の対象と重なる部分があります。" }], relatedGuides: ["sp500-vs-us-total-market-scope", "growth-index-overlap-with-core", "past-returns-same-months"], recommendHeading: "重複の確認項目", recommendFor: ["参照指数の正式名称", "既存保有の小型株部分", "費用と購入可能期間"],
  },
  {
    slug: "msci-world-vs-world-imi-small-cap", metaTitle: "MSCI WorldとWorld IMIの違い｜先進国小型株を含む範囲", metaDescription: "MSCI Worldは先進国の大型・中型株、World IMIは小型株も対象。全世界株式との違い、商品を比較する際の指数条件を公式資料で確認。",
    h1: "先進国株式に小型株も含めたいなら、MSCI WorldとWorld IMIのどこを見る？", intro: "MSCI WorldにWorld IMIと付くかどうかで企業規模の対象が変わります。両者とも先進国を対象としますが、World IMIには小型株まで含まれます。小型株の有無と新興国の有無を混同しないための確認です。", lastUpdated: "2026年12月",
    conclusion: ["MSCI Worldは先進国の大型・中型株を対象とします。", "MSCI World IMIは同じ先進国で小型株も対象です。", "新興国を追加する話とは分けて考えます。"], points: [],
    sections: [
      { h2: "国の範囲をそろえて企業規模を比較", body: "MSCIの公式説明ではWorldは先進国の大型・中型株、World IMIは先進国の大型・中型・小型株を対象とします。World Small Capは先進国小型株の指数です。IMIを選んだからといって新興国株が追加されるわけではありません。", sourceLinks: [{ label: "MSCI：World Index", href: "https://www.msci.com/indexes/index/990100/msci-world-index" }, { label: "MSCI：World IMI Index", href: "https://www.msci.com/indexes/index/664185/msci-world-imi-index" }, { label: "MSCI：World Small Cap Index", href: "https://www.msci.com/indexes/index/106230/msci-world-small-cap-index" }] },
      { h2: "小型株商品を加える場合", body: "Worldを保有していて小型株商品を別に買う場合は、既存の指数が小型株を含むか、追加する商品がどの国と企業規模を対象にするかを先に確認します。[ACWIとWorldの新興国の差](/guide/acwi-vs-msci-world-emerging-markets)は国の対象に関する別の判断です。商品の費用と分配は交付目論見書で確かめます。" },
      { h2: "指数の範囲と積立成果を分ける", body: "対象が広いから高いリターンになるとは限りません。権利を確認した商品の月次率があれば[手元の月次比較](/tools/own-data)で共通期間の積立結果を確認できます。二商品の設定月が違うなら除外月数も読み、将来計画の年率へ過去差を自動転記しません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "World IMIには新興国の小型株も入りますか？", a: "MSCI World IMIの公式説明は先進国の大型・中型・小型株です。新興国を含む場合はACWI系の正式名称を確認してください。" }], relatedGuides: ["acwi-imi-small-cap-scope", "acwi-vs-msci-world-emerging-markets", "sp500-vs-us-total-market-scope"], recommendHeading: "企業規模の確認項目", recommendFor: ["先進国と新興国", "小型株の有無", "目論見書の採用指数"],
  },
  {
    slug: "sp500-growth-vs-sp500-parent", metaTitle: "S&P500グロースと通常のS&P500｜指数の選別条件と重複", metaDescription: "S&P500 Growthが母体のS&P500から成長株を選ぶ公式ルールを確認。二本持つ場合の重複、投信費用、同じ期間の実績比較を整理。",
    h1: "S&P500グロースを通常のS&P500に追加すると、銘柄は分散する？", intro: "S&P500 GrowthはS&P500の構成企業から成長株に分類された部分を測る指数です。通常のS&P500と別の市場ではなく、同じ企業へ重ねて投資する可能性があります。", lastUpdated: "2026年12月",
    conclusion: ["GrowthはS&P500から選ぶスタイル指数です。", "両方の保有額を合計して企業への集中を確認します。", "成長株という名前だけで将来利益を保証しません。"], points: [],
    sections: [
      { h2: "グロースの判定軸は指数提供元で確認", body: "S&P Dow Jones IndicesはS&P500 Growthを、S&P500の銘柄から売上成長、株価に対する利益の変化、モメンタムを用いて分類する指数と説明します。業種名やニュース上の「ハイテク株」と同一ではありません。判定ルールや構成は更新されるため、現在の資料を参照します。", sourceLinks: [{ label: "S&P DJI：S&P 500 Growth", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500-growth/" }, { label: "S&P DJI：S&P 500", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/" }] },
      { h2: "既存のS&P500との重なりを読む", body: "S&P500 Growthを追加しても、母体に含まれる企業への投資額は重なります。既存の全世界株式にも米国株が含まれます。指数の構成と配分、商品ごとの信託報酬を見て、家計の投資額と支出期限に対して集中しすぎないかを検討します。[商品確認表](/tools/product-check)のS&P500参考商品費用をGrowth商品の費用として流用しません。" },
      { h2: "過去の成績を比較するとき", body: "利用権限のある二商品月次データを[同じ年月の積立比較](/tools/own-data)で使う場合は、通貨、配当再投資、費用、開始月をそろえます。途中の月が足りないときは補完せず、共通期間外の月を除外した数も確認します。観測期間の順位は次の期間の順位を示しません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "Growthと通常のS&P500を両方買うと別々の500社になりますか？", a: "いいえ。GrowthはS&P500の構成企業から分類されるため、投資先に重なる部分があります。" }], relatedGuides: ["growth-index-overlap-with-core", "sp500-equal-weight-vs-market-cap", "global-us-japan-overlap"], recommendHeading: "重複と費用の確認項目", recommendFor: ["成長株の選別ルール", "既存商品との重なり", "商品ごとの費用と通貨"],
  },
  {
    slug: "monthly-close-drawdown-limit", metaTitle: "月次データの最大下落率は暴落時の安値？月末観測の限界", metaDescription: "月次騰落率だけで計算したピークからの下落と日中安値を区別。手元の月次データで最大下落・回復月を読む際の確認項目。",
    h1: "月末データの最大下落率は、途中の一番大きな損失も示す？", intro: "月次の騰落率をつなぐと、各月末の高値と安値の差は計算できます。しかし月中に大きく下がって戻った値動きは月末の二点だけでは分かりません。購入や売却が月中なら、試算と実際の経験は異なります。", lastUpdated: "2026年12月",
    conclusion: ["月次率から測る下落は月末観測値の範囲です。", "期間中の日中安値や実際の口座残高は示しません。", "回復月も月末の単位投資が以前の高値へ達した時期です。"], points: [],
    sections: [
      { h2: "観測する点を先に決める", body: "[端末内の月次計算](/tools/own-data)は1単位を追加拠出せず保有した指標を月次率から連乗し、開始直前の値も含めて過去の月末高値から下落幅を求めます。月中の売却可能価格、約定日の基準価額、積立残高の下落率は計算しません。比較対象が日次の下落率なら、観測間隔から異なることを明示します。", sourceLinks: [{ label: "S&P DJI：指数の計算方法を確認する", href: "https://www.spglobal.com/spdji/en/research-insights/index-literacy/methodology-matters/" }] },
      { h2: "元本割れ月数とは分母が違う", body: "最大下落率は単位投資の高値からの割合です。一方、積立元本割れは当月までの累計入金額と月末評価額の比較です。下落があっても買い増しの時期によって元本割れの有無は変わるため、どちらか一方を家計の損失額とは呼べません。" },
      { h2: "急な支出の予定は別に見る", body: "教育費や住宅購入の支払月に売却が必要なら、月末だけの過去試算で十分な資金を確保できると断定しません。[3計画比較](/tools/compare-plans)では将来年率を別の仮定として複数設定し、支出期限に使う資金を別途確認します。過去の下落幅をそのまま将来の下限にはしません。", sourceLinks: [{ label: "米国SEC：過去実績表示の読み方", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-47" }] },
    ], fundCards: [], simRows: [], faqs: [{ q: "月末の最大下落が小さければ、その月は安全でしたか？", a: "月中の安値を観測していないため、その月の変動や実際の売却価格までは判断できません。" }], relatedGuides: ["drawdown-index-vs-savings", "monthly-return-order-and-savings", "past-returns-same-months"], recommendHeading: "下落率の確認項目", recommendFor: ["月末か日次か", "単位投資か積立残高か", "実際の売却日"],
  },
  {
    slug: "index-recovery-vs-savings-breakeven", metaTitle: "指数の高値回復と積立の元本回復は違う？二つの基準", metaDescription: "月末指数の以前の高値への回復と、毎月積立の累計元本超えを区別。手元月次データで回復月・元本割れ月数を読み違えない方法。",
    h1: "指数が以前の高値を回復したら、積立も元本割れを脱した？", intro: "指数の高値回復は、追加拠出しない単位投資が過去の高値へ戻ることです。毎月積立の元本回復は、月末評価額がその時点までの累計拠出額を上回ることです。二つの基準線が異なるため、同じ月とは限りません。", lastUpdated: "2026年12月",
    conclusion: ["単位投資の高値回復は過去の高値が基準です。", "積立の元本割れは増え続ける累計拠出額が基準です。", "どちらも過去の観測で、実際の換金時点を保証しません。"], points: [],
    sections: [
      { h2: "高値からの下落と回復", body: "[手元の月次データ](/tools/own-data)は月次率を連乗した1単位の値から最大下落の月末ピークと底を特定し、そのピーク以上に戻った最初の月末を回復月と表示します。観測が終わるまで達しなければ「未回復」です。日中や月中の価格、途中の分配条件が異なる商品をそのまま代入しません。", sourceLinks: [{ label: "S&P DJI：指数方法と過去値の確認", href: "https://www.spglobal.com/spdji/en/research-insights/index-literacy/methodology-matters/" }] },
      { h2: "積立元本は月ごとに増える", body: "積立案は月初に毎月拠出し、その月末評価額を累計入金額と比較します。安い月に買うと口数の増え方も変わるため、高値回復月と元本割れの解消月は一致する必要がありません。元本割れ月数と連続した期間は各月末の評価額を基準に別に表示します。", sourceLinks: [{ label: "米国SEC：定額積立の仕組み", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging" }] },
      { h2: "支出月に使える資金へ読み替えない", body: "損益がプラスでも、税・取引費用・売却日の値動きで実際の受取額は変わります。家計の支払い期限には[取り崩し計算](/tools/withdrawal)を将来仮定として別に使い、過去の最終評価額を現在の保有資産として自動入力しません。" },
    ], fundCards: [], simRows: [], faqs: [{ q: "最大下落後の回復が未表示なら、積立も必ず損失ですか？", a: "いいえ。高値回復と各月末の累計元本との比較は別です。積立元本割れは実際の拠出時点と額で決まります。" }], relatedGuides: ["monthly-close-drawdown-limit", "drawdown-index-vs-savings", "fund-annual-return-vs-monthly-savings-result"], recommendHeading: "回復の確認項目", recommendFor: ["高値か累計元本か", "月末観測の範囲", "売却時の費用"],
  },
  {
    slug: "underwater-months-total-vs-streak", metaTitle: "積立の元本割れ月数と連続期間｜累計と最長の違い", metaDescription: "月末評価額が累計拠出額を下回る月の合計と、続けて下回る最長・直近の月数を区別。過去データから将来の安全期間を推測しない。",
    h1: "元本割れが12か月あったら、1年間ずっと損失だった？", intro: "元本割れ月数の合計だけでは、それが連続した一期間か、離れた複数の期間かは分かりません。端末内の月次試算は、月末ごとの累計入金額と評価額を比較し、合計月数・最長の連続月数・最終月まで続く月数を分けます。", lastUpdated: "2026年12月",
    conclusion: ["合計月数は観測期間内の元本割れの回数です。", "連続最長と直近継続は支出期限との重なりを考える別の数字です。", "観測期間を変えると三つの数字が変わり得ます。"], points: [],
    sections: [
      { h2: "累計入金額を各月末の基準にする", body: "[手元月次計算](/tools/own-data)では、月初に拠出し当月の騰落率を適用した月末評価額が、その月までの累計拠出額を下回る月を1回と数えます。後で回復しても過去の元本割れ月は合計から消しません。費用、税、売却時点は入力系列に反映された範囲のみです。", sourceLinks: [{ label: "米国SEC：定額積立", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging" }] },
      { h2: "連続最長と直近継続を分ける", body: "元本を超えた月が一つ入れば連続期間は区切られます。たとえば最長期間が過去の早い時期で、今は元本超えなら「最終月まで継続」は0か月になります。この表示は月次観測のまとめであり、将来いつ回復するかを計算していません。最大下落の高値回復はさらに別の基準です。" },
      { h2: "一括案との比較でも基準を固定する", body: "[一括と積立の同額元本比較](/tools/own-data)で一括案は全額を初月に投入し、積立案は毎月投入します。累計元本の増え方が異なるため、両案の元本割れ月数だけで有利不利を決めません。生活資金の支払日と現在の現金余力を別に考えます。", sourceLinks: [{ label: "米国SEC：投資成績の表示を読む", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-47" }] },
    ], fundCards: [], simRows: [], faqs: [{ q: "元本割れが続いた最長月数は将来の回復待ち時間ですか？", a: "いいえ。入力した過去の月末系列の観測結果です。次の価格経路や購入日を予測しません。" }], relatedGuides: ["index-recovery-vs-savings-breakeven", "monthly-close-drawdown-limit", "monthly-return-order-and-savings"], recommendHeading: "元本割れの読み分け", recommendFor: ["合計月数", "連続した最長月数", "最終月まで続く月数"],
  },
];
