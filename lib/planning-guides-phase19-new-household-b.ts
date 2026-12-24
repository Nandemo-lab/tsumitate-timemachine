import type { GuidePage, GuideSection } from "./guide-pages";

type Case = { slug: string; title: string; description: string; question: string; intro: string;
  sections: [GuideSection, GuideSection, GuideSection]; faq: { q: string; a: string }; related: string[]; checks: string[] };
const fsa = { label: "金融庁：資産形成の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" };
const housing = { label: "国土交通省：住まいの費用", href: "https://www.mlit.go.jp/sumai_literacy_pf/knowledge02/0005/" };
const jasso = { label: "JASSO：貸与奨学金の返還方法", href: "https://www.jasso.go.jp/shogakukin/henkan/houhou/index.html" };

// All amounts and payment months are hypothetical, not loan offers, tuition
// facts or eligibility estimates. Contract terms and take-home cash vary.
const cases: Case[] = [
  {
    slug: "scholarship-repayment-and-mortgage-budget", title: "奨学金の返還と住宅返済が重なる家計の積立上限",
    description: "教育資金の貸与を返還し始める月と住宅返済の開始月を並べ、同じ月の固定支出を共有投資予算から一度だけ差し引く。",
    question: "奨学金の返還と住宅ローンが同月に始まると、積立額は？",
    intro: "貸与奨学金は学費を払う時点の現金を補っても、後で返還予定が残ります。住宅の返済開始と重なるなら、その月からの家計余力を両方の支出後に求めます。",
    sections: [
      { h2: "貸与と給付を同じ支援額にしない", body: "JASSOの貸与奨学金は返還が必要です。返還額・開始月は本人の契約条件を使い、給付が確定した資金と混同しません。住宅ローンの返済額も実際の契約で確認し、特定の返還制度の金額や金利をこのページから推測しません。", sourceLinks: [jasso, housing] },
      { h2: "二支出を開始月から家計へ反映", body: "新たな固定支出前に月7万円の投資余力がある家計で、貸与の返還が月2万円、住宅返済による追加支出が月3万円なら、他条件が同じとき新しい投資上限は7−2−3＝月2万円です。返還だけが一か月早く始まるなら、その月は月5万円で、住宅返済開始後に月2万円です。7万円を二目標へそれぞれ配分しません。" },
      { h2: "教育終了と老後の予算を接続", body: "学校への納付が終わっても、貸与の返還を投資の運用損益へ混ぜません。上の架空例で返還だけが先に始まる月は投資余力5万円、住宅返済も始まった次月からは2万円です。この二か月の新規拠出上限は計7万円で、最初から2万円ずつとした4万円案との差3万円は運用益ではなく拠出時期の差です。[三計画比較](/tools/compare-plans)の月額変更と[二目標の計画](/tools/two-goals)の家計予算変更は開始から整数年後に設定するため、一か月差をそのまま入力できません。返還の通知と住宅契約の引落日を月別表に置き、各月の合計余力を住宅と老後へ一度だけ配分します。" },
    ], faq: { q: "貸与で学費を払ったら老後積立を元に戻せますか？", a: "返還が始まる月の家計余力と住宅費を確認したうえで、実際に使える月額を設定します。" },
    related: ["scholarship-grant-vs-loan-budget", "housing-repayment-start-vs-retirement-budget", "monthly-budget-cut-vs-one-off-expense"], checks: ["本人の返還開始月", "住宅返済の初回月", "二支出後の共通予算"],
  },
  {
    slug: "unpaid-leave-housing-payment-school-fee", title: "収入の空白期間に住宅費と学費を払う現金",
    description: "短期間の収入途絶と固定の住居費、教育費納付が重なる場合に積立停止だけでは解決しない現金不足を確認。",
    question: "二か月収入がない間に住宅費と学費が来たら、積立停止で足りる？",
    intro: "新規積立を止めると入金は減りますが、住宅費や学校への支払は消えません。収入の空白が続く期間は、支払月の現金と取り崩す資産を分けます。",
    sections: [
      { h2: "空白中に必要な額を積み上げる", body: "収入が2か月ない架空例で、住居費が月10万円、2か月目の学費が30万円なら、この二項目だけでも二か月の支払合計は10×2＋30＝50万円です。空白前に使える現金が40万円で他の入金がなければ、生活費などを加える前に少なくとも10万円不足します。予定の職場復帰後の給与を学費の納付前へ繰り上げず、住宅費も投資の元本割れと呼びません。", sourceLinks: [fsa, housing] },
      { h2: "積立停止と売却を別の条件にする", body: "上の架空例で当初現金40万円から二か月の支出50万円を払うと、積立を停止しても10万円不足します。月3万円の積立を二か月続ける案ではさらに6万円の現金が必要で、不足は16万円です。停止で6万円の新規拠出を避けたことと、50万円の請求を払えたことは別です。10万円を投資から売る案では売却手取と受渡日を確認します。[三計画比較](/tools/compare-plans)の休止開始は整数年後、休止期間はか月単位、一時支出は投資資産から引く額なので、暦月の任意の二か月休止や現金からの学費支払を同じ入力だけで再現できません。投資を売らず現金から払う案では一時支出へ50万円を重ねず、月次表で差額を残します。" },
      { h2: "再開時期を固定しない二案", body: "空白が予定より一か月長引く案では、追加の住居費10万円と予定生活費を現金表に加えます。[二目標の予算](/tools/two-goals)に教育資産と生活予備費を同時に満額入力せず、復帰が実現した月から積立予算を更新します。" },
    ], faq: { q: "積立停止額6万円を現金残高へそのまま足してよい？", a: "停止前にそのお金が家計のどこへ残るか確認します。支払い合計と予備費は別です。" },
    related: ["pause-overlaps-tuition-deadline", "emergency-reserve-before-plan", "three-goals-budget-cut-before-tuition"], checks: ["収入の空白月", "住宅と学費の請求月", "売却可能な現金"],
  },
  {
    slug: "home-sale-delay-after-new-repayment-start", title: "旧居売却が遅れて新居返済だけ始まる期間",
    description: "旧居売却の手取り未確定のまま新居の返済が始まる家計で、短期の二重住居費と長期の積立予算を区別。",
    question: "旧居がまだ売れない月の新居返済は、売却見込みで払える？",
    intro: "売却査定額があっても決済前の現金ではありません。新居返済が始まる月から、旧居の費用が終わる月までの現金を別に確保します。",
    sections: [
      { h2: "旧居と新居の期間を重ねる", body: "架空例で旧居の住居費が月8万円、新居の返済・維持費が月12万円、売却決済が3か月遅れるなら、その期間の住居費は月20万円、三か月合計60万円です。旧居が売れた後は同じ月20万円が永久に続くわけではありません。査定額は成約・残債・費用の精算後の現金と区別します。", sourceLinks: [housing] },
      { h2: "売却前の投資月額を直す", body: "購入前の投資余力が月5万円でも、重複住居費の三か月に使える額は家計の手取りと生活費から再計算します。[三計画比較](/tools/compare-plans)へ売却代金の見込みを現在資産として加えず、短期の停止や減額と売却後の長期月額を別の案として示します。" },
      { h2: "決済後の手取りを一回だけ配分", body: "上の架空例で重複住居費だけに使える当初現金が40万円、三か月の請求60万円なら、旧居の売却代金が入る前に少なくとも20万円不足します。別資金で20万円を立て替え、遅れた決済で実際の売却手取が仮に100万円入ったなら、立替元へ20万円を戻す案で新居の残る費用・教育・老後へ配分できるのは計80万円です。生活費や税・維持費の別請求があればさらに減ります。売却の査定額を決済前の現金40万円へ加えず、入金後も100万円を三目標の初期資産へ満額ずつ置きません。[二目標の予算](/tools/two-goals)の年単位の変更では三か月の重複期間と決済日を直接扱えないため、返済請求月と手取入金を月別表で管理します。" },
    ], faq: { q: "旧居の査定額を売却までの返済現金として使えますか？", a: "実際の受取額と入金日が確定するまでは、現在使える現金と区別します。" },
    related: ["home-sale-proceeds-uncertain", "moving-double-housing-cost", "home-sale-receipt-after-school-payment"], checks: ["新居の返済開始", "旧居売却の決済日", "重複期間の現金"],
  },
];

export const PHASE19_NEW_HOUSEHOLD_B_GUIDES: GuidePage[] = cases.map((item) => ({
  slug: item.slug, metaTitle: item.title, metaDescription: item.description,
  h1: item.question, intro: item.intro, lastUpdated: "2026年12月",
  conclusion: item.sections.map((section) => section.h2), points: [], sections: item.sections,
  fundCards: [], simRows: [], faqs: [item.faq], relatedGuides: item.related,
  recommendHeading: "支払前の確認", recommendFor: item.checks,
}));
