import type { GuidePage, GuideSection } from "./guide-pages";

// Each example adds a distinct cashflow boundary to a previously published guide.
const additions: Record<string, GuideSection> = {
  "annual-housing-cost-vs-monthly-plan": {
    h2: "長期修繕計画の増額は年払いと別の列へ",
    body: "架空に固定資産税等の年払い12万円を毎月1万円ずつ確保し、さらに修繕積立金が数年後に月1万円増える計画なら、変更後に必要な現金予算の増分は月1万円です。年払い積立1万円と合わせて月2万円を追加費用として別途確保します。既に毎月予算へ年払い分を含めた場合に同じ12万円を年末に投資残高から再び引きません。[修繕積立金の段階増額](/guide/condo-repair-reserve-step-up-vs-investment-budget)は本人の長期計画で確認します。",
  },
  "housing-loan-payment-change-investment-budget": {
    h2: "住宅ローンの月額据置きと残債を別に照合",
    body: "借入先で[5年・125％ルール](/guide/variable-mortgage-five-year-cap-vs-principal)が適用されるかを契約で確認します。説明用に返済10万円の利息部分が3万円から5万円へ変われば、同じ月の現金支出でも元金の減少は月2万円少なくなります。次回の返済額変更が決まるまでは増額を確定とせず、残債と当月の投資余力を別の表で管理します。",
  },
  "us-money-market-fund-vs-bank-sweep": {
    h2: "超短期債券ファンドも別の商品区分",
    body: "銀行預金スイープ、MMFに加えて『超短期債券ファンド』が表示される場合は[米国MMFとの違い](/guide/ultrashort-bond-fund-vs-money-market-fund-tuition)を確認します。架空の100万円を売却してその日の価格が98万円なら、商品名が短期でも当日の生活費へ使える額は100万円と記録しません。口座の見かけの現金欄と、実際の保有商品・売却見積りを分けます。",
  },
  "high-yield-corporate-vs-government-bond-funds": {
    h2: "投資適格社債は国債とも別に比較",
    body: "国債ファンドとハイイールド社債ファンドの二択にせず、[投資適格社債との比較](/guide/investment-grade-vs-high-yield-corporate-bond-funds)では格付と組入れを確認します。架空に100万円の投信で現金分配が年2万円増えても、売却見積りが同じ期間に5万円低ければ、分配と売却の合計は3万円少なくなります。表示利回りだけで学費の必要月の手取を確定しません。",
  },
  "etf-market-price-vs-nav": {
    h2: "上場CEFをETFの設定・交換と同一視しない",
    body: "[クローズドエンド投信とETF](/guide/closed-end-fund-vs-etf-premium-discount)を比べる場合、同じ日のNAVと市場価格を各商品ごとに確認します。架空にNAV一口100円でもCEFを一口90円で100口売るなら売却見積りは9,000円で、NAV換算の1万円とは千円異なります。商品構造の違いを確認せず、乖離が必ず買付日のうちにゼロになると仮定しません。",
  },
  "fee-gap-with-same-contributions": {
    h2: "同じファンドでも購入時の実投資額を揃える",
    body: "米国の[投信シェアクラスの比較](/guide/mutual-fund-share-classes-same-assets-different-fees)では、家計からの支払10万円と商品に実際に投資される元本を区別します。架空の購入時費用2％なら投資元本は9万8,000円です。費用なしの10万円を初期額にした比較では、支払額10万円は同じでも運用開始額が2,000円違います。年率費用と購入時の費用を重ねて毎年控除しません。",
  },
};

export const PHASE40_IMPROVED_SLUGS = Object.keys(additions);
export function enrichPhase40(page: GuidePage): GuidePage {
  const section = additions[page.slug];
  return section ? { ...page, sections: [...(page.sections ?? []), section] } : page;
}
