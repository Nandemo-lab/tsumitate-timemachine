import type { GuidePage, GuideSection } from "./guide-pages";

// These additions make calculator boundaries auditable. All yen figures are
// hypothetical arithmetic examples; they are not product returns or advice.
const FSA_BASIC = {
  label: "金融庁：資産形成の基本",
  href: "https://www.fsa.go.jp/policy/nisa2/invest/",
};
const JITA_NAV = {
  label: "投資信託協会：投資信託の基準価額",
  href: "https://www.toushin.or.jp/investmenttrust/about/what/",
};
const JITA_COST = {
  label: "投資信託協会：投資信託にかかる費用",
  href: "https://www.toushin.or.jp/investmenttrust/costtax/cost/",
};
const PENSION_PAYMENT = {
  label: "日本年金機構：年金の支払月",
  href: "https://www.nenkin.go.jp/section/faq/jukyu/uketori/uketori/shiharaiduki/20140421-01.html",
};

const additions: Record<string, GuideSection> = {
  "existing-assets-and-new-deposits": {
    h2: "残高差を四項目で照合する",
    body: "期末残高は、期首の運用資産＋期間中の新規拠出＋運用損益−期間中の売却・支出に分けます。架空に期首120万円、新規拠出24万円、期末150万円、売却0円なら、差額の運用損益は6万円です。過去の購入元本100万円や別管理の生活予備費をもう一度足しません。これは口座の厳密な資金加重収益率ではなく、二重計上を見つける照合式です。投資には元本割れのおそれがあるため、期末差を確定収益へ置き換えません。",
    sourceLinks: [FSA_BASIC],
  },
  "emergency-reserve-before-plan": {
    h2: "月別現金表と運用計画の境界を固定する",
    body: "月初預金−確定支払＋確定入金＝月末に使える現金、という順で月ごとに記録します。架空に月初75万円、当月支払25万円、当月入金20万円なら月末現金は70万円です。緊急用35万円を維持するなら、残る35万円までが次月以降に再配分を検討できる上限で、期待運用益を当月の確定入金へ含めません。[3計画比較](/tools/compare-plans)には運用へ回した額だけを現在資産として置き、預金に残した35万円を同時に投資開始額へ入れません。",
    sourceLinks: [FSA_BASIC],
  },
  "goal-gap-monthly-budget": {
    h2: "不足額を必要月額へ単純に割らない",
    body: "目標不足額÷残月数は、運用損益・現在資産・拠出時期をすべて無視した無利回りの目安です。架空に不足120万円、残24か月なら単純差は月5万円ですが、これは将来の相場や到達を保証する必要積立額ではありません。[目標と月予算の不足](/tools/budget-shortfall)で現在資産、期限、物価、仮定年率を固定し、月額変更・期限変更・目標内訳の見直しを別案にします。高い仮定年率だけで不足を消した案を家計で確定できる入金と同じに扱いません。",
    sourceLinks: [FSA_BASIC],
  },
  "withdrawal-cash-buffer": {
    h2: "現金を使う月と補充する月を分ける",
    body: "現金バッファから生活費を払う期間は、同じ生活費を投資残高からも取り崩しません。架空に現金60万円、月10万円を6か月払うなら、6か月後の現金は0円です。3か月目に投資から30万円を売却して補充した場合は、投資残高から30万円を一度だけ減らし、以後の現金表へ30万円を一度だけ加えます。年金は原則として偶数月に2か月分が支払われるため、月平均額だけで支払日前の現金不足がないとは判断しません。",
    sourceLinks: [PENSION_PAYMENT],
  },
  "nav-fee-double-count": {
    h2: "費用の表示場所を三列で残す",
    body: "元系列、既に反映された費用、別途必要な個人費用の三列を作ります。投資信託協会は基準価額を信託財産の純資産総額を口数で割った値として説明し、信託報酬は信託財産から間接的に支払われる費用と案内しています。基準価額から作った月次率へ同じ信託報酬を再控除しません。一方、購入時手数料、換金時費用、個人の税が月次率に含まれるかは商品・口座ごとに確認し、未確認なら手取り実績とは表示しません。",
    sourceLinks: [JITA_NAV, JITA_COST],
  },
};

export function enrichPhase80CalculationTransparency(page: GuidePage): GuidePage {
  const section = additions[page.slug];
  if (!section) return page;
  return { ...page, sections: [...(page.sections ?? []), section] };
}
