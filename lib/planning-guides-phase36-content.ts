import type { GuidePage } from "./guide-pages";

// All amounts and prices in the worked examples are invented for explanation.
// They are not historical returns, current quotes or forecasts.
const guide = (page: Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides">): GuidePage => ({
  ...page,
  lastUpdated: "2026年12月",
  points: [], fundCards: [], simRows: [],
  recommendHeading: "比較前に確認",
  recommendFor: page.conclusion,
});

export const PHASE36_CONTENT_GUIDES: GuidePage[] = [
  guide({
    slug: "target-date-to-vs-through-retirement",
    metaTitle: "ターゲットデート型のto型とthrough型｜退職後の配分と現金",
    metaDescription: "同じ退職年を冠するターゲットデート型でも、目標年で配分を止める型と目標年後も変える型を区別。初年の生活費の現金を試算。",
    h1: "同じ退職年のターゲットデート型なら、退職後の配分も同じ？",
    intro: "目標年が同じ商品でも、目標年で資産配分をほぼ固定する設計と、その後も配分を変えていく設計があります。商品名の年だけで退職直後の現金化や価格変動を決められません。",
    conclusion: ["商品資料で目標年の前後の株式・債券配分を確認します。", "退職初年の支出を、商品の将来評価額とは別の現金で確保します。", "同じ目標年の商品でも費用と配分の経路を比較します。"],
    sections: [
      { h2: "to型とthrough型の違い", body: "米国SECの投資家向け資料は、目標年に向けた配分変更がその年付近で止まるto型と、退職後も続くthrough型を区別します。同じ目標年でも保有する株式の比率やリスクは異なり得ます。呼び方よりも交付目論見書の目標年前後の配分表と実際の保有資産を確認します。", sourceLinks: [{ label: "米国SEC：Target Date Funds Investor Bulletin", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/target-date-funds-investor-bulletin" }] },
      { h2: "退職初年の請求月には現金が必要", body: "架空の退職初年に毎月生活費の不足が8万円ある場合、最初の12か月の不足は96万円です。商品残高500万円を見込んでいても、目標年の到来だけで96万円が預金に移るわけではありません。もし退職時点の売却見積りが購入元本より低ければ、必要口数と残りの保有額も変わります。500万円・8万円は説明用で、商品利回りや元本保証を示しません。" },
      { h2: "同じ条件で二商品を並べる", body: "[ターゲットデート型と固定配分](/guide/target-date-fund-vs-fixed-allocation)を確認し、二商品の目標年の株式比率、目標年後の配分、商品内費用、引出可能日を同一表に置きます。[取り崩し計算](/tools/withdrawal)へは初年の不足額と現時点の利用可能な資産額を入れ、商品名の年から確定利回りを作りません。" },
    ],
    faqs: [{ q: "目標年が来たら保有商品は自動で全額現金になりますか？", a: "通常、目標年は資産配分を設計する目安です。売却・入金条件と目標年後の配分は商品資料で確認します。" }],
    relatedGuides: ["target-date-fund-vs-fixed-allocation", "withdrawal-cash-buffer", "retirement-bridge-expense-before-pension"],
  }),
  guide({
    slug: "individual-jreit-vs-reit-etf-income",
    metaTitle: "個別J-REITと東証REIT ETF｜分配日と投資対象",
    metaDescription: "個別J-REITの決算・分配とREIT指数連動ETFの組入れ・費用を区別し、生活費に使える現金と売却額を別計算。",
    h1: "個別J-REITとREIT ETFでは、同じ分配金を毎月受け取れる？",
    intro: "個別J-REITは特定の投資法人の不動産と分配方針に投資します。REIT ETFは複数の証券を組み入れる投資信託です。指数や過去の分配額が似ていても、支払日・費用・価格は商品別に確認します。",
    conclusion: ["投資法人の分配金とETF自身の分配金を別に調べます。", "ETFには組入れ銘柄の入金と投資家への支払の間に時点差があります。", "毎月の不足額は受取済み現金と必要な売却額で確認します。"],
    sections: [
      { h2: "投資する単位が異なる", body: "JPXはJ-REITを不動産等へ投資する上場投資法人、ETFを指数等への連動を目指す上場投資信託として案内します。東証REIT指数連動のETFは個別のJ-REITと同じ一銘柄ではありません。ETFの指数、対象銘柄、経費、分配方針はその商品の目論見書で照合し、複数銘柄だから元本が守られるとは扱いません。", sourceLinks: [{ label: "JPX：J-REITの概要", href: "https://www.jpx.co.jp/equities/products/reits/outline/" }, { label: "JPX：ETFの銘柄一覧と資料", href: "https://www.jpx.co.jp/equities/products/etfs/issues/01-07.html" }] },
      { h2: "分配金で月々の不足を埋める例", body: "説明用に個別J-REIT案から半年後の入金を1万2,000円、ETF案から半年後の入金を9,000円と仮置きし、生活費の不足を毎月4,000円とします。半年間の不足は2万4,000円であり、どちらの入金も支払日より前の月の請求には使えません。分配日以降も不足を埋めきれない額は、個別J-REIT案で1万2,000円、ETF案で1万5,000円です。金額・時点は架空で、分配予想や実績ではありません。" },
      { h2: "利回り表示と口座現金を分離", body: "[J-REITの権利落ちと入金日](/guide/jreit-ex-rights-date-vs-distribution-payment)を参照し、ETFにはETF自身の決算・支払通知を使います。[取り崩し計算](/tools/withdrawal)では分配金を生活費に使う場合、同じ額を投資残高にも再投資したことにしません。売却を併用するなら証券の市場価格と取引費用・受渡日も加えます。" },
    ],
    faqs: [{ q: "組入れJ-REITの分配日とETFの分配日は同じですか？", a: "いいえ。ETFの分配条件はETF自身の目論見書・決算通知で確認します。" }],
    relatedGuides: ["jreit-ex-rights-date-vs-distribution-payment", "jreit-vs-topix-stock", "distribution-cash-vs-reinvested"],
  }),
  guide({
    slug: "individual-tips-vs-tips-fund-maturity-floor",
    metaTitle: "個別TIPSとTIPS投信｜満期時の額面下限を混同しない",
    metaDescription: "米国個別TIPSの満期時元本条件と、TIPS投信の任意売却時の基準価額を比較。ドル額面と日本円の学費を分ける。",
    h1: "TIPS投信を売ると、個別TIPSの満期時と同じ元本が戻る？",
    intro: "米国財務省が示すTIPSの満期時の元本条件は、その個別債券の条件です。TIPSを保有する投信を学費の月に売却したときの円建て評価額を保証する条件ではありません。",
    conclusion: ["個別債の満期日と投信の売却希望月を揃えます。", "満期時の米ドル元本下限を投信の円建て受取額へ転用しません。", "基準価額・為替・費用・受渡日を別々に確認します。"],
    sections: [
      { h2: "満期時の条件は個別TIPSに付く", body: "米国財務省は個別TIPSの元本が米国物価に応じて変動し、満期時には物価調整後と当初額面の大きい方が支払われると案内します。満期前の市場売却はその日の価格であり、額面で買い戻されるわけではありません。TIPS投信には投資家ごとに同じ満期日・当初額面がありません。", sourceLinks: [{ label: "米国財務省：Treasury Inflation-Protected Securities", href: "https://www.treasurydirect.gov/marketable-securities/tips/" }, { label: "米国SEC：債券ファンドの価格", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/bond-funds-and-income-funds" }] },
      { h2: "学費日に売る架空例", body: "額面1,000ドルの個別TIPSを満期まで保有する案と、購入時1,000ドル相当のTIPS投信を学費月に売る案を仮定します。投信のその日の売却見積りが930ドルなら学費月に使うドルは930ドルで、個別債の満期元本1,000ドルを投信に加算しません。もし円換算を仮に1ドル140円で置けば130,200円ですが、この為替も架空です。税・手数料・約定差は省いており、実際の価格系列や将来見込ではありません。" },
      { h2: "比較するときの四列", body: "[TIPSと通常の米国債](/guide/us-tips-vs-nominal-treasury-notes)、[債券ファンドと個別債券](/guide/bond-fund-vs-individual-bond-maturity)を参照します。[教育計画](/tools/education)には、商品の種類、学費の支払日、売却・満期の入金日、円転後の利用可能額を一度ずつ反映します。米国の物価連動と日本の授業料上昇を同一率と置きません。" },
    ],
    faqs: [{ q: "個別TIPSを満期前に売れば当初額面は保証されますか？", a: "いいえ。額面との比較は個別債の満期時の条件で、途中売却は市場価格で取引されます。" }],
    relatedGuides: ["us-tips-vs-nominal-treasury-notes", "bond-fund-vs-individual-bond-maturity", "overseas-tuition-exchange-rate-payment-calendar"],
  }),
];
