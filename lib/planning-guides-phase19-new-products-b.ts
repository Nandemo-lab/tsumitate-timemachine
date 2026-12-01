import type { GuidePage, GuideSection } from "./guide-pages";

type Case = { slug: string; title: string; description: string; question: string; intro: string;
  sections: [GuideSection, GuideSection, GuideSection]; faq: { q: string; a: string }; related: string[]; checks: string[] };
const exJapan = { label: "MSCI：ACWI ex Japan Index", href: "https://www.msci.com/indexes/index/899904/msci-acwi-ex-japan-index" };
const topix = { label: "JPX：TOPIX", href: "https://www.jpx.co.jp/english/markets/indices/topix/index.html" };
const em = { label: "MSCI：Emerging Markets Index", href: "https://www.msci.com/indexes/index/891800/msci-emerging-markets-index" };
const reit = { label: "JPX：東証REIT指数と分配込み指数", href: "https://www.jpx.co.jp/english/equities/products/reits/guidebook/b5b4pj000003984r-att/REIT.pdf" };
const gold = { label: "LBMA：Gold Price benchmark", href: "https://www.lbma.org.uk/prices-and-data/lbma-gold-price" };

// Portfolio weights and payment amounts are invented. No official constituent
// weight, fund fee or unlicensed price series is reproduced.
const cases: Case[] = [
  {
    slug: "acwi-ex-japan-plus-topix-target-weight", title: "日本除く全世界株とTOPIXで日本比率を決める場合",
    description: "MSCI ACWI ex JapanとTOPIXを併用する際、除外した日本株を家計予算内で追加する算数と指数・実商品の違い。",
    question: "日本除く全世界株にTOPIXを足すと、全世界株と同じ比率になる？",
    intro: "ACWI ex Japanは日本株を除きます。TOPIXを足せば日本株への投資は作れますが、比率は自動で通常のACWIと同じにならず、投資額を決める必要があります。",
    sections: [
      { h2: "除外した範囲と追加する範囲", body: "MSCI ACWI ex Japanは日本を除く先進国・新興国の大型・中型株を対象とし、TOPIXは日本株の浮動株調整時価総額指数です。二本を保有する場合、各指数の算出方法・組入対象と、実際の商品の費用・通貨・設定日を別に確認します。通常のACWIが採用する日本比率へ自動調整する仕組みではありません。", sourceLinks: [exJapan, topix] },
      { h2: "家計の日本比率を自分の金額から計算", body: "日本除く全世界株100万円とTOPIX25万円を持つ架空例では、株式合計125万円のうち日本株へ直接配分する額は25万円、比率20％です。20％は実際のACWIの日本比率ではありません。家計の総予算が125万円なら、追加の25万円を他の目標の資産からも残したことにせず、同じ評価日の保有額で合計を確認します。" },
      { h2: "過去実績と家計期限は別に検討", body: "二商品の実績を比べるなら、双方の実商品が購入可能だった共通月、円建て・配当・費用の条件を[端末内比較](/tools/own-data)で揃えます。[二目標の予算](/tools/two-goals)には近い教育費の現金と長期投資額を別に入力し、20％という地域配分を元本保全策と呼びません。" },
    ], faq: { q: "二本で日本比率20％なら通常のACWIと同じ？", a: "通常のACWIの日本比率は基準日で変わります。20％は架空の家計配分であり一致する保証はありません。" },
    related: ["acwi-vs-acwi-ex-japan", "topix-and-acwi-japan-overlay", "msci-world-topix-developed-japan-budget"], checks: ["除外される市場", "実商品の同日保有額", "元のACWIとの比率差"],
  },
  {
    slug: "jreit-vs-gold-cash-or-sale", title: "J-REITと金｜老後の分配現金と売却現金を分ける",
    description: "J-REITの分配と金商品の売却による円の現金を比較。分配込み指数と価格系列、生活費の請求月を区別する。",
    question: "J-REITと金を持てば、老後の生活費は売らずに払える？",
    intro: "J-REIT商品から分配を受ける場合も金を売却する場合も、家計に入る現金の日付が必要です。価格だけの指数を分配込み商品や円での売却手取りと混同しません。",
    sections: [
      { h2: "分配と価格のデータ系列", body: "JPXは東証REIT指数について価格指数と分配込み指数を示します。LBMA Gold Priceは金価格の指標で、金そのものから企業の配当は生じません。J-REIT投信の分配額は指数の分配込み成績と同じ現金額とは限らず、金商品にも信託報酬、円換算、売買価格が関わります。", sourceLinks: [reit, gold] },
      { h2: "生活費の支払日に使える現金", body: "月の生活費不足10万円に対しJ-REIT商品から税・費用後の現金分配3万円をその月に受けた架空例では、残り7万円が別途必要です。分配が届かない月は同じ7万円ではありません。金商品を売って補う場合、評価額と円で受け取れる売却額・受渡日は別です。分配3万円を生活費に使い、同じ3万円を再投資後残高にも残しません。" },
      { h2: "資産寿命は収入時点を別に置く", body: "[取り崩し試算](/tools/withdrawal)は商品別の分配月を再現しないため、実際の入金予定と生活費の現金表を先に作ります。[商品条件表](/tools/product-check)で分配方針と費用を確認し、金が下落時に必ず反対方向へ動くという仮定を支払計画に置きません。" },
    ], faq: { q: "J-REITの分配だけで元本を減らさず暮らせる？", a: "分配額と評価額は変わり、分配原資の扱いも商品で違います。支払月の不足と残高を両方確認します。" },
    related: ["jreit-vs-topix-stock", "gold-stock-role-comparison", "distribution-cash-vs-reinvested"], checks: ["価格か分配込みか", "税・費用後の実入金月", "金の円売却額"],
  },
  {
    slug: "emerging-equity-vs-jreit-two-risk-buckets", title: "新興国株とJ-REIT｜異なる対象でも同時下落を想定",
    description: "MSCI新興国株と東証J-REIT指数の対象と分配条件を比較し、二商品への円予算と教育費の期限を分ける。",
    question: "新興国株にJ-REITを加えると、教育費を使う月の損失は防げる？",
    intro: "新興国の株式と国内の上場不動産投資法人は異なる対象ですが、どちらも価格変動があります。商品数を増やすことと、円の学費を確保することは別です。",
    sections: [
      { h2: "二指数は地域と資産が違う", body: "MSCI Emerging Marketsは新興国の大型・中型株を対象とし、東証REIT指数は東証に上場するJ-REITを対象とします。国別構成、為替、分配を含む指数系列、連動商品の費用を同一基準日で確認します。国内REITを足しても新興国株商品の為替影響が消えるわけではありません。", sourceLinks: [em, reit] },
      { h2: "購入額の配分と手元の現金", body: "架空の家計で新興国株60万円、J-REIT40万円なら保有商品の比率は6対4です。しかし来年の学費80万円に対し手元現金が30万円しかなければ50万円の不足があり、どちらかの商品を売却する案でも価格と受渡日は未確定です。『投資額合計100万円だから学費80万円は確保済み』とは書きません。" },
      { h2: "比較できる過去と将来の前提", body: "商品二本の過去積立を比べる場合は、権利を確認した円建て実商品系列の共通月を[端末内比較](/tools/own-data)へ入れます。[二目標の予算](/tools/two-goals)で学費と老後を同じ共有予算から割り振り、過去の同時下落回数を将来の損失確率として表示しません。" },
    ], faq: { q: "対象資産が違えば二商品は同時に下がらない？", a: "対象が違っても同時に下落する可能性があります。近い支払には円の現金を別に確認します。" },
    related: ["msci-emerging-vs-acwi-allocation", "jreit-vs-global-listed-real-estate", "two-goal-same-month-cash-reserve"], checks: ["指数と実商品の定義", "同じ月の円建て比較", "学費用の確定現金"],
  },
];

export const PHASE19_NEW_PRODUCT_B_GUIDES: GuidePage[] = cases.map((item) => ({
  slug: item.slug, metaTitle: item.title, metaDescription: item.description,
  h1: item.question, intro: item.intro, lastUpdated: "2026年12月",
  conclusion: item.sections.map((section) => section.h2), points: [], sections: item.sections,
  fundCards: [], simRows: [], faqs: [item.faq], relatedGuides: item.related,
  recommendHeading: "家計で照合する条件", recommendFor: item.checks,
}));
