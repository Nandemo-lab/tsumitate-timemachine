import type { GuidePage, GuideSection } from "./guide-pages";

// Index definitions are from the linked index providers. Amounts, weights,
// exchange rates and future movements are explicitly hypothetical examples.
type ProductCase = {
  slug: string; title: string; description: string; question: string; intro: string;
  sections: [GuideSection, GuideSection, GuideSection, GuideSection]; faq: { q: string; a: string };
  related: string[]; checks: string[];
};

const world = { label: "MSCI：World Index", href: "https://www.msci.com/indexes/index/990100/msci-world-index" };
const em = { label: "MSCI：Emerging Markets Index", href: "https://www.msci.com/indexes/index/891800/msci-emerging-markets-index" };
const topix = { label: "JPX：TOPIX", href: "https://www.jpx.co.jp/english/markets/indices/topix/index.html" };
const nikkei = { label: "日経指数：日経平均株価", href: "https://indexes.nikkei.co.jp/en/nkave/index/profile" };
const nasdaq = { label: "Nasdaq：NASDAQ100方法書", href: "https://beta.indexes.nasdaq.com/docs/methodology_NDX.pdf" };
const gold = { label: "LBMA：Gold Price benchmark", href: "https://www.lbma.org.uk/prices-and-data/lbma-gold-price" };
const reit = { label: "JPX：J-REITの仕組みと指数", href: "https://www.jpx.co.jp/english/equities/products/reits/guidebook/b5b4pj000003984r-att/REIT.pdf" };
const fang = { label: "ICE：NYSE FANG+方法書", href: "https://www.ice.com/publicdocs/data/NYSE_FANGplus_Index_Methodology.pdf" };

const cases: ProductCase[] = [
  {
    slug: "msci-world-topix-developed-japan-budget", title: "MSCI WorldとTOPIXを併用｜日本株の重複と新興国の有無",
    description: "先進国株のMSCI WorldへTOPIXを足した家計の日本株比率を計算し、新興国を含まない点と教育費の円支払を別に確認。",
    question: "先進国株へTOPIXを加えると、日本株比率は何％になる？",
    intro: "MSCI Worldは先進国の大型・中型株を対象とし、日本株も含みます。TOPIXを追加すると日本株はゼロから増えるのではなく、既存の日本株持分に上乗せされます。新興国株が必要な計画かも別の問いです。",
    sections: [
      { h2: "指数の対象市場を先に確かめる", body: "MSCI Worldは先進国の大型・中型株、TOPIXは日本株の浮動株調整時価総額指数です。Worldを『日本を除く全世界』と読み違えず、同じ基準日の国別比率と実商品の目論見書を確認します。Worldに新興国は含まれないため、TOPIXの追加だけで新興国への投資が増えるとも言えません。", sourceLinks: [world, topix] },
      { h2: "日本株への家計持分を足す架空例", body: "World連動商品100万円の日本株比率を仮に5％、TOPIX商品を20万円持つなら、日本株の額は5万円＋20万円＝25万円、株式計120万円の約20.8％です。5％は説明用の仮定で最新の指数比率ではありません。二商品を持つだけで『先進国株と日本株の二つの独立した市場』とは数えません。" },
      { h2: "教育費の円支払を別の条件にする", body: "教育費を2年後に円で使う場合、日本株を多くしたからその時点の必要現金が確保できるわけではありません。[商品条件表](/tools/product-check)で費用・通貨・分配を比較し、[二目標の計画](/tools/two-goals)には支払期限と確定現金を別に入れます。過去の二商品比較は利用権限のある実商品系列の共通月だけを[端末内比較](/tools/own-data)で扱います。" },
      { h2: "新規拠出先で日本株比率が変わる幅", body: "前節の架空条件でWorld100万円に日本株5万円、TOPIX20万円なら家計の日本株は25万円／120万円です。別資金10万円をTOPIXへ積み立てる案では35万円／130万円＝約26.9％、Worldへ積み立てる案ではWorldの仮の日本株比率5％が変わらないとして25.5万円／130万円＝約19.6％となります。これは評価額・指数構成・費用が動かない一回の入金例で、日本株比率5％は実測ではありません。実際の月次拠出では両商品の価格も動くため、[商品確認表](/tools/product-check)で指数対象を確かめ、教育費の支払用現金10万円を同時に新規拠出したことにしません。", sourceLinks: [world, topix] },
    ], faq: { q: "MSCI WorldにTOPIXを足せば新興国にも投資できますか？", a: "TOPIXは日本株です。MSCI Worldの対象と合わせても新興国を追加した計算にはなりません。" },
    related: ["topix-and-acwi-japan-overlay", "msci-world-vs-acwi-emerging", "two-deadlines-cash-boundary"], checks: ["World内の日本株比率の基準日", "新興国を含むか", "教育費の支払月と現金"],
  },
  {
    slug: "msci-em-nasdaq100-geography-currency", title: "新興国株とNASDAQ100を比較｜地域分散と円評価の境界",
    description: "MSCI新興国株とNASDAQ100の対象市場を公式資料で区別し、二商品を併用する際の家計配分、為替、共通実績月を確認。",
    question: "新興国株とNASDAQ100を半分ずつ買えば、通貨リスクも半分？",
    intro: "指数の対象地域が異なっても、円建て商品の評価額に反映される通貨は商品ごとに違います。地域配分の比率と為替リスクの比率を同じものとして扱わない手順を示します。",
    sections: [
      { h2: "企業の対象と表示通貨を二列にする", body: "MSCI Emerging MarketsはMSCIが新興国と分類する市場の大型・中型株、NASDAQ100はNasdaq上場の大型非金融企業を対象とする指数です。NASDAQ上場企業をすべて米国企業と決めつけず、新興国指数も単一通貨の商品ではありません。商品の為替ヘッジや円建て基準価額は目論見書で確認します。", sourceLinks: [em, nasdaq] },
      { h2: "家計の購入比率と通貨を混同しない", body: "新興国株商品40万円とNASDAQ100商品60万円の架空例では購入額の配分は40％と60％ですが、『為替変動にさらされる額も40％対60％』とは限りません。商品側での通貨換算とヘッジ、指数内企業の所在地、円での売却価格が必要です。二商品が異なる地域なら一方の元本割れを他方が必ず埋めるとも言えません。" },
      { h2: "共通月の実商品で比較する", body: "指数が存在した時期と実際の投信設定日は別です。同じ毎月円額、購入可能だった共通月、費用反映済みの基準価額が揃う場合だけ[端末内二系列比較](/tools/own-data)へ入力します。長期の老後資金と近い住宅頭金が混在するなら[二目標の予算](/tools/two-goals)で期限別に現在資産を分け、過去の勝敗を将来の成功確率へ転用しません。" },
      { h2: "地域が違っても同時に下がる家計案", body: "前節の架空の新興国商品40万円とNASDAQ100商品60万円を、両商品の円建て評価額が仮に20％、15％それぞれ下がる条件へ置くと32万円＋51万円＝83万円です。元の100万円から17万円減り、投資先を二地域に分けても家計の住宅資金17万円を自動で補えません。これは商品・為替を含む実際の月次率ではなく、二つの円評価変化を置いた感度例です。為替影響の因果をこの17万円から逆算せず、実商品の採用指数、ヘッジ、費用を確認します。[二目標の予算](/tools/two-goals)では近い支払額の現金と老後投資を別に配分します。", sourceLinks: [em, nasdaq] },
    ], faq: { q: "新興国株を足せばNASDAQ100の下落時に必ず上がりますか？", a: "双方とも株式であり、同時に下落する可能性があります。通貨と家計の期限も分けて確認します。" },
    related: ["msci-emerging-vs-acwi-allocation", "nasdaq100-us-listing-vs-country-exposure", "index-currency-vs-fund-currency"], checks: ["商品と指数の設定日", "円換算とヘッジ条件", "二商品の共通月"],
  },
  {
    slug: "nikkei225-gold-yen-cash-need", title: "日経225と金を比較｜円建て株と金価格の換金額",
    description: "日経225の株価平均型とLBMA金価格を区別し、円高を含む架空計算で、教育費の支払月に必要な現金を確認。",
    question: "日本株と金を組み合わせれば円の学費を確保できる？",
    intro: "日経225連動の株式商品と金連動商品は値動きの原因が異なりますが、どちらの将来の円換金額も確定しません。指数と実商品の違いを固定したうえで、支払期限に必要な現金を考えます。",
    sections: [
      { h2: "株価指数と金ベンチマーク", body: "日経225は日経指数が示す東証プライム市場の株価平均型指数です。LBMA Gold Priceは金の価格指標で、金そのものには企業配当がありません。双方の連動投信やETFは費用・分配・ヘッジ・取引価格があるため、指数値をそのまま家計の手取りとしません。", sourceLinks: [nikkei, gold] },
      { h2: "円高を含めた金側の仮計算", body: "日経225商品100万円が仮に横ばい、円建て金商品50万円に対応するドル建て金価格が10％上昇、円／ドルが150から135になったと単純化すると、金側は50万円×1.1×135÷150＝49.5万円、合計149.5万円です。初めの150万円を超えません。この計算は実商品の費用・ヘッジ・売却価格を除いた算数で、値動きの予測ではありません。" },
      { h2: "学費の期限で売却額を確かめる", body: "来年度の教育費120万円に対し評価額149.5万円という仮定でも、支払月の現金が不足すれば売却が必要です。[商品条件表](/tools/product-check)で換金条件を確認し、[教育・老後の予算](/tools/two-goals)で学費用と長期資産を二重配分しません。過去の金と株の相関を支払月の保証額として計算しないでください。" },
      { h2: "評価額が足りても売る商品と着金月を決める", body: "前節の架空の日本株100万円・円建て金49.5万円とは別に、銀行へ学費用現金70万円を持ち、納付額が120万円なら、金だけを売っても70万円＋49.5万円＝119.5万円で5千円足りません。日本株から不足分を売る案は、その売却後の日本株残高が99.5万円相当へ減る単純計算であり、元の100万円を老後目標にも全額残しません。実際は金商品も株商品も売却手取・受渡日・税が異なり、納付日に使える現金で判断します。[二目標の予算](/tools/two-goals)は売却日を自動計算しないため、銀行口座の現金表を併用します。", sourceLinks: [nikkei, gold] },
    ], faq: { q: "金価格が上がれば円建て金商品も同率で上がりますか？", a: "為替、費用、ヘッジ、商品の連動方法によって円評価は異なります。" },
    related: ["topix-vs-nikkei225-weighting", "gold-benchmark-usd-yen-fund-nav", "school-fees-staggered-payments"], checks: ["株価と金価格の系列", "円換算と費用", "学費支払月の現金"],
  },
  {
    slug: "jreit-nasdaq100-income-sale-retirement", title: "J-REITとNASDAQ100｜分配金と売却で老後資金を得る違い",
    description: "J-REITとNASDAQ100の対象資産、分配と売却の家計現金を分け、取り崩し時に同じ入金を二重計上しない方法。",
    question: "J-REITの分配金があればNASDAQ100商品は売らずに済む？",
    intro: "分配金の有無だけで老後の生活費を賄えるかは決まりません。J-REITの指数価格と分配込み系列、NASDAQ100連動商品の実際の分配方針、毎月の不足額を別々に記録します。",
    sections: [
      { h2: "不動産投資法人と大型非金融株", body: "JPXの東証REIT指数は上場J-REITを対象とし、価格指数と分配込み指数の両方を公表します。NASDAQ100はNasdaq上場大型非金融株の指数です。どちらも連動商品が必ず同じ日に現金を分配するわけではなく、商品目論見書と保有明細で入金の有無を確認します。", sourceLinks: [reit, nasdaq] },
      { h2: "受け取る現金と売る額を分ける", body: "毎月の生活費不足が10万円で、J-REIT商品からある月に税引き後の分配を仮に3万円受け取る場合、その月に別途必要な現金は7万円です。分配を受け取らない月は同じ7万円とは限りません。分配3万円を投資残高へ再投資済みとして残しながら、生活費にも3万円使ったことにはできません。元本払戻しの扱いも商品の通知で確認します。" },
      { h2: "資産寿命へ渡す条件を限定する", body: "[取り崩し試算](/tools/withdrawal)は一定年率と毎月支出の仮定であり、個別商品の分配月や二商品の月次価格経路を自動再現しません。実際の不足額を月別に確認してから開始残高と初月額を設定します。[商品比較](/tools/product-check)では価格指数と分配込み指数を混同せず、手元系列を共有URLへ入れません。" },
      { h2: "分配のない月を平均月額で隠さない", body: "家計の毎月不足10万円に対し、ある月にJ-REIT商品の分配金が税引後3万円、次の月には分配が0円という架空例では、資産売却や別現金から必要な額は初月7万円・次月10万円、二か月合計17万円です。初月の不足7万円だけを[取り崩し計算](/tools/withdrawal)へ毎月固定入力して二か月14万円と表示すると3万円不足します。分配がない月をNASDAQ100商品の期待値上がりで確実に埋められるとは置かず、支払日、投信/ETFの分配方針と実手取を記録します。二商品の期末評価額を比較する際も、生活費へ使った分配3万円を投資残高へ戻しません。", sourceLinks: [reit, nasdaq] },
    ], faq: { q: "分配金がある商品なら元本を減らさず生活できますか？", a: "商品評価額や分配額は変動し、分配の原資にも違いがあります。家計の現金と残高を別に確認します。" },
    related: ["jreit-vs-topix-stock", "distribution-cash-vs-reinvested", "withdrawal-cash-buffer"], checks: ["価格指数か分配込みか", "実商品での入金月と手取り", "毎月の現金不足"],
  },
  {
    slug: "fangplus-topix-japan-tech-budget", title: "FANG+とTOPIXの併用｜日本株と集中株の家計配分",
    description: "ICEの均等比率FANG+とJPXの時価総額加重TOPIXを公式ルールから比較。家計の金額配分と住宅頭金の期限を確認。",
    question: "TOPIXを加えるとFANG+の集中リスクは解消する？",
    intro: "FANG+の指数内企業の比率と、家計全体で保有するFANG+商品の割合は違います。TOPIXを併用するなら、企業への円額、通貨、住宅購入月の現金を分けて確認します。",
    sections: [
      { h2: "指数内の重み付けは異なる", body: "ICEのFANG+は採用企業を定期的に均等比率へ調整するルール、JPXのTOPIXは日本株の浮動株調整時価総額に基づく指数です。FANG+の各企業の実際の比率は価格変動で調整日以降に動きます。銘柄数が少ない指数へ別の商品を足すだけで元本割れを防げるとは言えません。", sourceLinks: [fang, topix] },
      { h2: "集中額を家計全体で示す", body: "FANG+連動商品20万円、TOPIX商品80万円の架空例で、FANG+商品内の企業Xを仮に10％とすれば、Xへの持分は2万円、株式合計100万円の2％です。10％は算数のための仮定で現在の構成ではありません。TOPIX側にも同じ発行体を保有する場合はその円額を足します。二商品が同時に下落すれば家計の円額も減り得ます。" },
      { h2: "住宅頭金の支払前に現金を切り出す", body: "頭金を1年後に円で払うなら、FANG+の比率を下げたという事実だけで支払額を確保したことにはなりません。[二目標の予算](/tools/two-goals)では頭金へ使う現金と老後用の投資を分け、[商品条件表](/tools/product-check)では通貨・費用・分配を固定します。過去の高リターンを目標年率へ自動転用しません。" },
      { h2: "住宅頭金の期限に複数商品が下がる例", body: "前節の架空のFANG+20万円とTOPIX80万円に対し、支払月に両商品の円建て評価が仮に30％、10％下がるなら14万円＋72万円＝86万円です。100万円の住宅頭金を同月に全額用意する予定なら14万円不足します。FANG+内の企業Xへの持分が当初2万円という計算と、家計の支払可能額86万円は別の指標です。二商品の減少率は商品実績や将来予測ではなく、通貨・費用・税・受渡を省いた架空の同時下落条件です。頭金の支払期限に現金の別財源があるか[二目標の計画](/tools/two-goals)と月別家計表で分けて確認します。", sourceLinks: [fang, topix] },
    ], faq: { q: "FANG+の商品が20万円なら必ず一社2万円を持つ？", a: "10％は仮定です。調整後の価格変動や実商品の追跡差があり、基準日の明細で確認します。" },
    related: ["fangplus-quarterly-reset-concentration", "topix-float-adjustment-personal-holdings", "housing-down-payment-deadline"], checks: ["指数と商品の組入基準日", "企業ごとの円建て持分", "頭金の現金化時期"],
  },
];

export const PHASE19_NEW_PRODUCT_A_GUIDES: GuidePage[] = cases.map((item) => ({
  slug: item.slug, metaTitle: item.title, metaDescription: item.description,
  h1: item.question, intro: item.intro, lastUpdated: "2026年12月",
  conclusion: item.sections.map((section) => section.h2), points: [], sections: item.sections,
  fundCards: [], simRows: [], faqs: [item.faq], relatedGuides: item.related,
  recommendHeading: "併用前の確認条件", recommendFor: item.checks,
}));
