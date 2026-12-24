import type { GuidePage } from "./guide-pages";
import { NISA_SYSTEM_DISCLAIMER } from "./nisa";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "比較前の確認項目", recommendFor: draft.conclusion });

// Percentages and balances in the examples are hypothetical, never actual fund metrics.
export const PHASE56_FUND_MECHANICS_GUIDES: GuidePage[] = [
  guide({
    slug: "index-fund-full-replication-vs-sampling-tracking",
    metaTitle: "インデックス投信の完全法とサンプリング法｜追跡誤差の比較",
    metaDescription: "同じ指数に連動する投信でも全銘柄保有と標本保有で運用方法が違う。費用と指数との差を同じ期間で確認。",
    h1: "同じ指数のインデックス投信なら、構成銘柄はすべて同じ？",
    intro: "指数を構成する全銘柄を保有する投信も、一部を抽出して指数への連動を目指す投信もあります。方式の名称だけで優劣を決めず、目論見書の運用方法、同期間の指数と基準価額の差、費用、配当・通貨条件をそろえます。",
    systemCheck: [{ topic: "インデックスファンドの全銘柄保有・標本抽出と追跡誤差", lastConfirmed: "2026-12-02", source: "米SEC Investor.gov：Index Funds", sourceUrl: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-4" }],
    conclusion: ["目論見書で指数と銘柄抽出方法を確認します。", "指数と二商品の実績を同一期間・通貨・配当条件で並べます。", "費用と追跡差を分けて調べます。"],
    sections: [
      { h2: "サンプリングは指数を変えることではない", body: `米SECの投資家向け資料は、指数を追う方法に全構成銘柄を組み入れる方式と一部を標本として組み入れる方式があると説明します。標本保有では指数との値動きが一致しない可能性がありますが、全銘柄保有でも費用や売買により差は生じます。個別商品の仕組みは目論見書で確かめます。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "米SEC：Index Funds", href: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-4" }] },
      { h2: "架空の同期間比較", body: "架空に同一の配当込み・円建て指数が一年間で8.0%上がり、A投信の同期間騰落率が7.6%、B投信が7.4%なら、単純差はそれぞれマイナス0.4、マイナス0.6ポイントです。Aが全銘柄、Bが標本抽出でも、この一年だけで方式が原因とは断定できません。費用・現金保有・売買・為替換算等を確認し、起点と終点を一致させます。" },
      { h2: "積立額へ安易に上乗せしない", body: "[同じ指数を掲げる二商品の比較](/guide/benchmark-and-fund-tracking)と[費用の影響](/tools/fee-impact)を確認します。過去の単年度差を将来の確定超過利回りとして入力せず、条件を変えた[シナリオ比較](/tools/scenario)を使います。" },
    ],
    faqs: [{ q: "全銘柄保有なら指数と完全に同じ成績ですか？", a: "費用や売買などの影響があるため一致は保証されません。同じ条件の指数値と投信の実績を比較してください。" }],
    relatedGuides: ["benchmark-and-fund-tracking", "fund-total-expense-ratio-reporting-period", "fund-shareholder-report-asset-weight-denominator"],
  }),
  guide({
    slug: "fund-redemption-fee-vs-back-end-load-sale-cash",
    metaTitle: "米国投信の償還手数料と後払い販売手数料｜売却手取り",
    metaDescription: "海外投信のredemption feeとback-end sales loadは受取先と目的が異なり、両方かかる商品もある。売却手取りを確認。",
    h1: "投資信託の売却費用はひとつの『解約手数料』だけ？",
    intro: "海外投信の資料でredemption feeとback-end sales loadは別の項目です。前者はファンドへ、後者は販売に関係する業者へ支払われる費用として説明され、両方が発生する商品もあります。日本の信託財産留保額と名称だけで同じ契約条件とみなさず、保有商品の目論見書を確認します。",
    systemCheck: [{ topic: "米国投信のredemption feeとback-end sales loadの違い", lastConfirmed: "2026-12-02", source: "米SEC Investor.gov：Mutual Fund and ETF Fees", sourceUrl: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/mutual-fund-and-etf-fees-and-expenses-investor-bulletin" }],
    conclusion: ["目論見書で売却時費用の各項目と適用条件を確認します。", "受渡日に受け取る現金から該当費用を差し引きます。", "国内外の商品で費用名を機械的に対応させません。"],
    sections: [
      { h2: "誰に払う費用か", body: `米SECはredemption feeを投資信託へ支払う費用、back-end sales loadを販売業者の報酬として説明し、両方かかり得るとしています。個別の率・保有期間・費用計算の基礎は目論見書によります。日本の信託財産留保額とは商品ごとの規定を別に確かめます。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "米SEC：投信とETFの費用", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/mutual-fund-and-etf-fees-and-expenses-investor-bulletin" }] },
      { h2: "架空の売却手取り", body: "架空の海外投信で売却時評価額100万円、redemption feeが売却額の1%、back-end sales loadが同じ売却額の0.5%という契約なら、それぞれ1万円と5,000円、税・他費用前の現金は98万5,000円です。実際には後払い販売手数料の計算基礎が当初投資額と売却額の小さい方等の商品もあり、この単純計算を実際の商品へ転用しません。" },
      { h2: "支払日から逆算する", body: "[売却申込日と基準価額適用日](/guide/fund-redemption-order-vs-applied-nav-date)を確認し、[費用影響計算](/tools/fee-impact)と[必要資金逆算](/tools/budget-shortfall)では費用・税控除前後の金額を分けます。" },
    ],
    faqs: [{ q: "『ノーロード』なら売却費用もゼロですか？", a: "米SECはノーロードでもredemption fee等がかかる場合があると説明します。保有商品の費用表で確認してください。" }],
    relatedGuides: ["fund-redemption-order-vs-applied-nav-date", "mutual-fund-share-classes-same-assets-different-fees", "fund-turnover-rate-vs-expense-ratio-cost"],
  }),
  guide({
    slug: "fund-securities-lending-net-revenue-vs-return",
    metaTitle: "投資信託の有価証券貸付｜貸付収益と投資家の受取を分ける",
    metaDescription: "貸付収益は総額が投資家へそのまま分配されるわけではない。貸付代理人費用、担保運用、残るリスクを確認。",
    h1: "投信が株式を貸し付けると、貸付料がそのまま毎月振り込まれる？",
    intro: "投信・ETFが保有証券を貸し付けて収益を得ることがあります。ただし貸付収益の総額とファンドに残る額、投資家に配る現金は別です。貸付を行うか、代理人への対価や担保の扱いは商品資料で確かめます。",
    systemCheck: [{ topic: "米国投資会社の証券貸付収益・代理人費用・担保の扱い", lastConfirmed: "2026-12-02", source: "米SEC：Securities Lending by Investment Companies", sourceUrl: "https://www.sec.gov/investment/divisionsinvestmentsecurities-lending-open-closed-end-investment-companieshtm" }],
    conclusion: ["貸付を行う商品か目論見書で確認します。", "総収益と貸付代理人への費用を分けて見ます。", "貸付収益を確定した毎月分配金に置き換えません。"],
    sections: [
      { h2: "貸付には担保と費用がある", body: `米SECは投信の証券貸付が追加収益を生む一方、担保を受け、代理人へ収益の一部や費用を支払う場合を説明しています。担保再投資や借手の不履行などに伴うリスクもあり、貸付収益が保証されるわけではありません。商品ごとの開示資料と運用報告を確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "米SEC：投資会社の証券貸付", href: "https://www.sec.gov/investment/divisionsinvestmentsecurities-lending-open-closed-end-investment-companieshtm" }, { label: "米SEC：証券貸付の概要", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/securities-lending" }] },
      { h2: "ファンドに残る額の架空計算", body: "架空に一年の貸付総収益が1万円、貸付代理人への対価等が2,000円なら差引8,000円です。これは投資家へ8,000円が個別振込される計算ではありません。さらに貸付対象の価格変動や商品の運用費用・税等は別にあり、実際の収益配分と分配方針は資料で確認します。" },
      { h2: "指数との比較に使うとき", body: "[指数連動とサンプリング](/guide/index-fund-full-replication-vs-sampling-tracking)と[分配金を受け取る・再投資する実績](/guide/distribution-cash-vs-reinvested)を確認します。[商品確認ツール](/tools/product-check)で運用方法・費用・分配を分けて比較します。" },
    ],
    faqs: [{ q: "貸付料が信託報酬を必ず相殺しますか？", a: "貸付収益と費用は変動し、収益の配分は商品ごとに異なります。相殺を前提とせず報告書を確認してください。" }],
    relatedGuides: ["index-fund-full-replication-vs-sampling-tracking", "distribution-cash-vs-reinvested", "fund-total-expense-ratio-reporting-period"],
  }),
];
