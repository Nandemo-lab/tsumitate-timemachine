import type { GuidePage } from "./guide-pages";
import { NISA_SYSTEM_DISCLAIMER } from "./nisa";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "承認と実入金を確認", recommendFor: draft.conclusion });

// Month-by-month numbers are hypothetical cash planning examples; the source
// links establish procedural rules, not household amounts or benefit eligibility.
export const PHASE67_APPROVED_CHANGES_GUIDES: GuidePage[] = [
  guide({
    slug: "jasso-income-linked-switch-first-october-and-guarantee-cash",
    metaTitle: "第一種奨学金の所得連動へ変更｜最初の10月と保証料の現金",
    metaDescription: "JASSOの定額から所得連動への変更は採用年・機関保証などの条件付き。申請だけで当月返還額を減らさず、初回10月と保証変更費用を月別に確認する。",
    h1: "第一種の返還を所得連動へ変更すると、翌月から返還額が下がる？",
    intro: "定額返還方式から所得連動返還方式への変更には対象の採用年度と保証方式などの条件があります。変更後も最初の10月までは所得連動の月額にならないため、申請日と返還予定の変更月を分けて家計を組みます。",
    systemCheck: [{ topic: "第一種奨学金の定額から所得連動への変更条件・最初の10月", lastConfirmed: "2026-12-03", source: "JASSO：所得連動返還方式への変更", sourceUrl: "https://www.jasso.go.jp/shogakukin/henkan/todokede/henkou.html" }],
    conclusion: ["本人の第一種採用年度、保証方式と未延滞・振替口座の条件を確認します。", "変更申請月で返還額を切り替えず、機構の新しい返還予定を使います。", "人的保証から機関保証への変更費用を返還額の減少と相殺せず先に確保します。"],
    sections: [
      { h2: "変更できる人と変更できない状態", body: `JASSOは2017年度以降に第一種へ採用された定額返還方式の人について、所得連動への変更を案内しています。機関保証が条件であり、人的保証なら保証料を一括払いして保証方式を変更する必要があります。延滞中や口座振替未加入など変更できない状態もあります。返還方式を変えた後は減額返還制度を利用できず、貸与終了後に所得連動から定額へ戻すこともできません。本人の適用可否と手続きをJASSOで確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "JASSO：変更条件、保証、返還月額の注意点", href: "https://www.jasso.go.jp/shogakukin/henkan/todokede/henkou.html" }] },
      { h2: "最初の10月までの架空の現金表", body: "架空に4月に変更手続きを始め、変更前の返還予定は月1万2,000円、本人の通知に基づく変更後の仮の予定は月8,000円とします。4〜9月を月1万2,000円で残せば6か月で7万2,000円、10月以降に月8,000円になった場合は3か月で2万4,000円です。4月から9月に毎月4,000円浮くと先取りすると6か月で2万4,000円の原資が足りません。所得・扶養状況により実際の月額は8,000円より高い場合もあります。" },
      { h2: "保証変更の費用と積立予算", body: "人的保証から機関保証へ移る人は保証料の一括支払額と支払月をJASSOの案内で確認し、返還予定の月額とは別行に置きます。上の架空例では4〜9月の返還7万2,000円を先に確保し、10月以降の月4,000円の余力差は本人の新予定表が出てから扱います。保証料が未確定なら『一時支払あり』の別案も残します。[積立変更](/tools/contribution-changes)は固定例の説明で保証料月や10月の切替を入力できず、[目標金額と費用の計算](/tools/goal-cost)の拠出変更は開始から整数年後です。月別の現金表で正式な切替月を確認し、保証料を教育費の預金と運用元本の両方に割り当てません。マイナンバーはサイトの手元データへ入力せず、機構の正式手続きだけで扱います。" },
      { h2: "方式変更と減額返還を混同しない", body: "所得連動方式への変更は毎年の所得等に基づく返還額の仕組みを変えるもので、返還期限猶予や定額方式の減額返還とは別です。[減額返還と猶予](/guide/jasso-repayment-reduction-vs-deferral-budget)と比較し、本人に承認された制度だけを月次表へ反映します。変更後最初の10月以降の予定も、税情報の取得や機構の通知で確認します。" },
    ],
    faqs: [{ q: "返還方式の変更届を出せば翌月の引落しを8,000円へ変えてよいですか？", a: "いいえ。JASSOは変更後も最初の10月までは所得連動の月額にならないと案内します。本人の新しい返還予定と引落しを確認してください。" }],
    relatedGuides: ["jasso-income-linked-repayment-start-year-transition", "jasso-repayment-reduction-vs-deferral-budget", "jasso-guarantee-fee-net-scholarship-deposit"],
  }),
  guide({
    slug: "flat35-bonus-repayment-switch-to-monthly-cash",
    metaTitle: "フラット35ボーナス返済を毎月払いへ｜承認前後の現金表",
    metaDescription: "収入変化でボーナス併用から毎月払いへ変更する場合の申出、審査、契約と引落額の切替月。賞与減の家計で未承認の新月額を先取りしない。",
    h1: "賞与が減ったら、住宅ローンのボーナス払いをすぐ月割りにできる？",
    intro: "住宅金融支援機構は、フラット35で収入等の変化に応じたボーナス併用から毎月払いのみへの変更を案内しています。ただし金融機関への相談、審査、変更契約が必要です。希望した月ではなく、正式な返済予定の切替月で計画を変えます。",
    systemCheck: [{ topic: "フラット35返済方法の変更とボーナス併用から毎月払い", lastConfirmed: "2026-12-03", source: "住宅金融支援機構：返済方法の変更を希望するとき", sourceUrl: "https://www.flat35.com/user/henkou/hensai_henkou.html" }],
    conclusion: ["旧予定のボーナス引落日と変更契約の適用月を確認します。", "賞与減の月と支払変更月の空白を現金で用意します。", "新月額は金融機関の予定表から入力し、単純な12分割を確定額にしません。"],
    sections: [
      { h2: "申出だけで引落額は変わらない", body: `住宅金融支援機構は、ボーナス併用から毎月払いのみへの変更を含む返済方法変更メニューを案内し、収入等の変化について金融機関を通じて申し出るよう示しています。変更には審査結果の通知と変更契約があり、希望に沿えない場合もあります。例示された返済方法変更手続きには手数料がかからないと案内されていますが、毎回の返済額や期間は本人の新予定表で確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "住宅金融支援機構：ボーナス払いから毎月払いへの変更と審査", href: "https://www.flat35.com/user/henkou/hensai_henkou.html" }] },
      { h2: "賞与減と契約変更がずれる架空例", body: "架空に旧予定が毎月6万円、6月と12月には別に各12万円のボーナス加算、4月から賞与が出ないとします。5月に変更を申し込んでも、6月の旧予定が残る場合は6月の引落しは合計18万円です。6月を単なる6万円で計算すると12万円不足します。仮に変更契約後の7月から毎月8万円と通知された場合は、7月から8万円へ切り替えます。8万円は例示用で、年額96万円の単純按分を実際の再計算結果として保証しません。" },
      { h2: "家計の月予算に反映する", body: "旧予定が続く6月は通常6万円とボーナス加算12万円の合計18万円を口座に確保し、変更が承認された7月以降だけ仮の新月額8万円へ切り替えます。ボーナス加算12万円は6月の一時の支払であり、毎月18万円を12か月続ける費用にはしません。[積立変更](/tools/contribution-changes)は固定例で7月の切替を入力できず、[目標金額と費用の計算](/tools/goal-cost)の月額変更は開始から整数年後なので、4〜6月の賞与減と6月の加算は別の現金表で確認します。変更が不承認の案も残し、[ボーナス返済月と学費](/guide/jhf-bonus-repayment-month-vs-tuition-cash)で同じ6月の現金を学費と二重配分しません。" },
      { h2: "税・期間の変更は別途確認", body: "変更メニューには毎月・ボーナス内訳の変更に加え期間短縮もありますが、今回のボーナス払い切替だけから住宅ローン控除や総利息の変化を決めつけません。もし期間短縮も同時に希望する場合は、機構が注意喚起する控除要件を税務資料と金融機関で別に確認します。新旧予定表の年額・完済月を並べて判断します。" },
    ],
    faqs: [{ q: "変更を申し込んだ月からボーナス返済額を積立に回せますか？", a: "審査と変更契約を経て本人の返済予定が変わるまで旧予定を残します。切替月と額は返済中の金融機関に確認してください。" }],
    relatedGuides: ["jhf-bonus-repayment-month-vs-tuition-cash", "housing-loan-payment-change-investment-budget", "mortgage-debit-date-vs-payday-cash-gap"],
  }),
  guide({
    slug: "medical-care-annual-combined-benefit-after-july-cash",
    metaTitle: "高額医療・高額介護の年次合算｜7月締めと後日の支給",
    metaDescription: "医療と介護の自己負担は毎年8月から翌7月の年次合算。月ごとの償還とは分け、申請・審査前の見込み支給を生活費の現金に先取りしない。",
    h1: "医療費と介護費が重なった月に、年次合算の給付をすぐ引いてよい？",
    intro: "高額医療・高額介護合算制度は、医療保険上の世帯について毎年8月1日から翌年7月31日までの医療・介護の自己負担を確認する仕組みです。毎月の高額療養費・高額介護サービス費とは計算期間が異なり、支給の可否と額を確認する前に当月の現金へ加えません。",
    systemCheck: [{ topic: "高額医療・高額介護合算制度の8月〜翌7月の計算期間と申請", lastConfirmed: "2026-12-03", source: "厚生労働省：高額医療・高額介護合算療養費制度の概要", sourceUrl: "https://www.mhlw.go.jp/content/001470960.pdf#page=23" }],
    conclusion: ["医療と介護の自己負担を8月〜翌7月の期間で整理します。", "年間の合算額から月ごとの既支給分を二度数えません。", "実際の支給通知・入金まで見込み額を生活費の現金に足しません。"],
    sections: [
      { h2: "月次制度と年次合算の基準を分ける", body: `厚生労働省は、医療保険の世帯で介護保険の受給者がいる場合、8月1日から翌年7月31日までの医療保険・介護保険の自己負担について、所得・年齢等の限度額に照らして申請に基づき支給する制度を説明しています。対象の世帯・費用・限度額は本人の加入保険者で確認します。食費や居住費などが全て合算対象になるわけではありません。月ごとの給付と同じ額を二回還付される計算にしません。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "厚生労働省：年次合算と支給の手続き", href: "https://www.mhlw.go.jp/content/001470960.pdf#page=23" }, { label: "厚生労働省：支給事務の時期", href: "https://www.mhlw.go.jp/bunya/shakaihosho/iryouseido01/pdf/02-01-01.pdf#page=13" }] },
      { h2: "7月をまたぐ架空の現金表", body: "架空に6月の医療自己負担8万円、7月の介護自己負担6万円、8月の医療自己負担4万円を支払うとします。6〜7月の14万円は7月で終わる計算期間に入り、8月の4万円は次の期間です。6月の生活費が20万円なら6月に必要な現金は28万円、7月は26万円、8月は24万円です。年次合算の支給見込みを先に引いてこの三か月の支払を減らしません。" },
      { h2: "申請後の支給を別の入金行に置く", body: "厚生労働省の支給事務図では、7月締め後に自己負担額証明の申請・交付、医療保険者への申請と支給額の計算が続きます。最短例の図で全員の入金月は固定できません。上の架空例の6月28万円、7月26万円、8月24万円の必要現金は支給決定前に減らさず、支給があれば本人の通知に従う実入金月へ一度だけ足します。[取り崩し計算](/tools/withdrawal)の「別の一時支出の年」はその年の最初の月に一度だけ支出する入力で、6・7・8月の個別支払や後日の還付月を直接再現できません。保険者の決定前は見込給付を開始資産へ足さず、各支払日の預金残を月別表で確認します。" },
      { h2: "既存の月次給付との突合", body: "[高額療養費と老後の現金](/guide/high-cost-medical-reimbursement-vs-retirement-cash)と[高額介護の償還](/guide/high-cost-long-term-care-refund-vs-monthly-cash)で個別に支給された額を整理し、年次合算の対象となる本人負担を通知で照合します。年間の支払合計から限度額を一律に引いた額を確定給付とみなさず、所得区分や対象外費用、保険者の変更等も確認します。" },
    ],
    faqs: [{ q: "7月を過ぎたらすぐに現金が戻りますか？", a: "7月は計算期間の終わりで、申請・自己負担額証明・審査を経て支給が決まります。日付と額は本人の保険者の通知で確認してください。" }],
    relatedGuides: ["high-cost-medical-reimbursement-vs-retirement-cash", "high-cost-long-term-care-refund-vs-monthly-cash", "care-insurance-share-certificate-august-budget"],
  }),
];
