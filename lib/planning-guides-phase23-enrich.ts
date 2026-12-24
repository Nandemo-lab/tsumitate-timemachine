import type { GuidePage, GuideSection } from "./guide-pages";

const fsa = { label: "金融庁：資産形成の基本（家計管理と長期・積立・分散）", href: "https://www.fsa.go.jp/policy/nisa2/invest/" };
const secFees = { label: "米国SEC：投資信託・ETFの費用を比較する際の確認事項", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/mutual-fund-and-etf-fees-and-expenses-investor-bulletin" };
const secBalance = { label: "米国SEC：資産配分と新規拠出によるリバランス", href: "https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset" };

// Each addition answers a different numerical decision left open by the
// existing guide. The amounts are illustrative household assumptions, never
// observed fund returns, product quotes or a probability of future success.
const workedExamples: Record<string, GuideSection> = {
  "rebalancing-new-deposits": {
    h2: "新規入金だけで戻せる比率を先に計算する",
    body: "株式70万円・債券30万円（合計100万円）から株式60％・債券40％を目標にする架空例。追加できる10万円をすべて債券へ入れても、株式70÷110＝約63.6％、債券40÷110＝約36.4％です。売却しないまま60対40へ戻ったとは表示しません。値動きをいったん0と仮定しても、株式70万円を総額の60％にするには総額約116.7万円が必要で、新規入金は約16.7万円です。実際の売却・税・手数料と今月出せる予算は別に確かめます。",
    sourceLinks: [secBalance],
  },
  "expense-ratio-not-all-costs": {
    h2: "毎年の費用と一度きりの費用を別の列にする",
    body: "評価額100万円、年0.10％の費用率なら、評価額が一年間100万円で変わらず費用率も一定という単純化では年約1,000円です。一度だけ購入時に0.50％の費用がかかる仮定なら、同じ100万円への購入時費用は5,000円です。前者を5,000円、後者を毎年5,000円として計算しないでください。実際の信託報酬は保有額と日数で変わり、その他の費用・売買時の条件は目論見書と交付資料で確認します。",
    sourceLinks: [secFees],
  },
  "hedged-unhedged-same-index": {
    h2: "円換算の掛け算とヘッジ費用を分ける",
    body: "海外資産の現地通貨価格が仮に10％上がり、同じ間に円換算レートが10％下がる例では、費用等を無視した円換算係数は1.10×0.90＝0.99で、約1％減です。10％と−10％を足して0％としません。ヘッジあり商品なら円換算変化をそのまま0％と見なさず、ヘッジ費用、追跡対象、配当や商品の費用を確認します。この数字は特定指数・投信の過去実績ではなく計算方法の例です。",
    sourceLinks: [fsa],
  },
  "housing-down-payment-investment-currency-risk": {
    h2: "手付金と決済金で別々の不足を点検する",
    body: "契約月に手付100万円、三か月後の決済月に残額300万円が必要な仮定で、契約前の現金80万円・投資残高400万円なら、まず契約月の現金不足は20万円です。投資残高400万円から必要額を一度売却した後も残高を400万円として決済資金へ再利用しません。売却後の入金日と、価格・為替変動を受けた円の受取額を確かめ、決済月までの追加貯蓄と残る現金の二案を比べます。",
    sourceLinks: [fsa],
  },
  "bonus-after-pause-restart-budget": {
    h2: "補填できる元本と支払期限を分ける",
    body: "月2万円の積立を6か月止めると新規入金は12万円少なくなります。再開月の賞与から12万円を一括拠出できても、それより前に教育費10万円の請求があるなら、その請求に賞与を使う計画は成り立ちません。賞与が確定しない案では拠出を0円とし、確定後の現金12万円を入れる案と並べます。二案の元本が同額でも入金月が違い、運用結果が同じになるという意味ではありません。",
    sourceLinks: [fsa],
  },
  "education-two-children-payment-calendar": {
    h2: "年平均では足りない同月の現金を確かめる",
    body: "二人の子の支払いが1月に30万円、4月に50万円、7月にそれぞれ40万円と20万円という架空例では、年合計140万円・月平均約11.7万円でも、7月には60万円を支払える現金が必要です。各子の積立残高を一つの教育資金口座で管理しているなら、口座残高を二人の目標へ満額ずつ加えません。7月の直前残高から60万円を払った後、次の納付月に残す金額も記録します。",
    sourceLinks: [fsa],
  },
  "three-plan-comparison-same-initial-assets": {
    h2: "変更要因を一つずつ固定して差を見る",
    body: "初期資産100万円、月額3万円を12か月続けるA案と、同じ初期資産・目標月のまま7か月目から月額2万円にするB案なら、価格変動と費用を0と置いた元本差は（3−2）万円×6か月＝6万円です。Bだけ初期資産も90万円にすれば、期末差16万円から積立減額だけの影響は読めません。実際の試算では年率・支出・物価条件も同じにしてから一つの入力だけを変えます。",
    sourceLinks: [fsa],
  },
  "withdrawal-cash-buffer": {
    h2: "年額より先に各月の資金繰りを見る",
    body: "現金40万円から、収入のない年に毎月5万円を支出する仮定では、年支出60万円との差は20万円です。投資残高が別に100万円あっても、売却しない案の現金は8か月分で尽きます。7か月目の支出後は5万円、8か月目で0円です。売却する案では注文日・受渡日・実際の入金額を各月の表に置き、期末の運用残高だけを見て途中の現金不足を見逃さないでください。",
    sourceLinks: [fsa],
  },
};

export const PHASE23_CONTENT_IMPROVED_SLUGS = Object.keys(workedExamples);

export function enrichPhase23Content(guide: GuidePage): GuidePage {
  const example = workedExamples[guide.slug];
  return example ? { ...guide, sections: [...(guide.sections ?? []), example] } : guide;
}
