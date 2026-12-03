import type { GuidePage } from "./guide-pages";
import { NISA_SYSTEM_DISCLAIMER } from "./nisa";

// Example repayments and housing budgets are invented. The official source
// describes the general start rule; personal notices control actual amounts.
export const PHASE71_REPAYMENT_ONSET_GUIDES: GuidePage[] = [{
  slug: "jasso-seven-month-repayment-start-housing-budget",
  metaTitle: "JASSO貸与終了から返還開始｜7か月目と住宅費の重複月",
  metaDescription: "JASSO貸与奨学金は終了翌月から数えて7か月目に口座振替の返還が始まる。3月終了なら10月の住居費・積立余力を本人通知と月別に確認。",
  h1: "卒業直後の住宅費計画に、奨学金の返還はいつから入れる？",
  intro: "JASSOの貸与奨学金は貸与終了の翌月から数えて7か月目に返還を開始します。3月に満期終了した場合の一般的な開始月は10月です。就職直後に返還がない期間を、住宅費や積立に永久に使える余力とみなしません。",
  lastUpdated: "2026年12月",
  systemCheck: [{ topic: "JASSO貸与終了後の返還開始と口座振替", lastConfirmed: "2026-12-03", source: "JASSO：返還を始める皆さんへ", sourceUrl: "https://www.jasso.go.jp/shogakukin/henkan/houhou/flow/" }],
  conclusion: ["貸与終了月と口座振替加入通知の返還開始月を確認します。", "返還開始前後で住宅費後の積立余力を切り替えます。", "在学猶予などの申請前に返還が止まると決めつけません。"],
  points: [], fundCards: [], simRows: [],
  sections: [
    { h2: "3月終了の一般例と個人の予定", body: `JASSOは貸与終了翌月から数えて7か月目に口座振替で返還を始めると説明し、3月満期終了なら8月に口座振替加入通知を受け、10月に返還を開始する例を示します。貸与終了が3月以外、辞退、廃止等なら別の月です。進学等による在学猶予は別途願い出が必要で、承認前に開始日を消しません。本人の返還確認票、口座振替加入通知と返還予定表を確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "JASSO：貸与終了から返還開始までの流れ", href: "https://www.jasso.go.jp/shogakukin/henkan/houhou/flow/" }] },
    { h2: "住宅費と重なる架空の10月", body: "架空に3月に貸与終了、手取り給与が月25万円、生活費が14万円、住宅ローン等の新住居費が7月から月8万円、JASSO返還予定が10月から月1万5,000円とします。7〜9月の他費用前の余力は毎月3万円ですが、10月からは1万5,000円です。7月の3万円を恒久積立額にして10〜12月も続けると、三か月で4万5,000円の返還原資が足りません。金額は本人の返還額や融資条件ではありません。" },
    { h2: "二つの引落日に合わせる", body: "7月は手取り25万円−生活費14万円−住居費8万円＝3万円、10月はさらに返還1万5,000円を差し引き1万5,000円、と月別の現金表に二つの転換月を別々に記録します。7〜9月の余力計9万円を10月以降の恒久積立額へ上乗せしません。[積立変更](/tools/contribution-changes)は年単位の変更例を示す説明ページで、7月と10月をそれぞれ入力する画面ではありません。年間の積立案を試す際はリンク先の[目標金額と費用の計算](/tools/goal-cost)の「開始から何年後に変更」が整数年の境界であることを確認し、月途中の引落しに必要な現金は別表で留保します。住宅ローンと奨学金の引落日が給与日前なら当日の口座残高も確かめ、[住宅ローンと奨学金の共通予算](/guide/scholarship-repayment-and-mortgage-budget)へ同じ返還1万5,000円を再び載せません。" },
    { h2: "変更申請・将来の返還方式と区別", body: "返還方式が所得連動の人は初年度の月額計算と後年の見直しを別に確認します。[所得連動の初年度](/guide/jasso-income-linked-repayment-start-year-transition)と[定額からの変更](/guide/jasso-income-linked-switch-first-october-and-guarantee-cash)を参照し、開始月そのものと月額の変更を混同しません。返還期限猶予・減額返還が必要な場合はJASSOで正式に申請し、承認後の予定で計算を直します。" },
  ],
  faqs: [{ q: "3月に卒業すれば全員が10月返還開始ですか？", a: "3月満期貸与終了の一般例です。貸与終了月が違う場合や正式に在学猶予等を申請した場合は本人の返還予定を確認してください。" }],
  relatedGuides: ["scholarship-repayment-and-mortgage-budget", "jasso-income-linked-repayment-start-year-transition", "jasso-repayment-reduction-vs-deferral-budget"],
  recommendHeading: "本人の返還予定を家計へ反映", recommendFor: ["貸与終了月と引落日", "住宅費開始月", "申請した猶予や返還方式"],
}];
