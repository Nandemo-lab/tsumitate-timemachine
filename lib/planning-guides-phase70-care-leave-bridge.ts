import type { GuidePage } from "./guide-pages";
import { NISA_SYSTEM_DISCLAIMER } from "./nisa";

// Monetary figures are invented household inputs; eligibility and actual
// payment dates require the employer's and Hello Work's formal notices.
export const PHASE70_CARE_LEAVE_BRIDGE_GUIDES: GuidePage[] = [{
  slug: "care-leave-benefit-after-claim-household-bridge",
  metaTitle: "介護休業給付の入金前｜休業中の生活費と積立を月別に分ける",
  metaDescription: "介護休業給付は休業開始日に即時入金されない。雇用保険の受給要件と事業主経由の申請、支給決定通知後の振込を確認し、休業月の現金不足を試す。",
  h1: "介護休業を取った月から、給付金を生活費へ充てられる？",
  intro: "介護休業給付金は一定の家族を介護するため実際に取得した休業などの要件を満たし、申請・支給決定を経て支払われます。休業開始月の給与減と給付金の入金は別の時点です。家計の支払日には使える現金だけを数えます。",
  lastUpdated: "2026年12月",
  systemCheck: [{ topic: "介護休業給付の対象・申請・決定後の振込", lastConfirmed: "2026-12-03", source: "厚生労働省：介護休業給付Q&A", sourceUrl: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158665.html" }],
  conclusion: ["事業主へ休業期間・賃金と雇用保険の受給条件を確認します。", "支給決定前は給付見込みを支払月の現金に入れません。", "給付入金後の預金と休業中に使った資産を二重に数えません。"],
  points: [], fundCards: [], simRows: [],
  sections: [
    { h2: "申請は休業の取得と別の手続き", body: `厚生労働省のQ&Aは、介護休業給付の対象として一定の家族の介護、雇用保険の被保険者期間、実際の休業取得などの要件を挙げ、原則として事業主経由でハローワークへ申請すると案内します。支給対象は同じ家族について93日を限度に3回までですが、個別の受給可否は休業・賃金等の状況により決まります。休業開始日を給付の銀行入金日に置き換えません。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "厚生労働省：介護休業給付の条件・申請", href: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158665.html" }] },
    { h2: "給与減の架空の二か月", body: "架空に4月と5月を介護休業し、それまで月28万円だった手取り給与が休業中は0円、生活費が月20万円、3月末の使える現金が30万円とします。4月末には10万円残り、5月末には10万円不足します。給付見込みを仮に各月12万円と書いても、支給決定前に口座残高へ24万円を足しません。給与・給付額・日付は仮の数字で、実際の支給率や制度上限を計算した結果ではありません。" },
    { h2: "支給決定後の振込を別に記録", body: "厚生労働省は介護休業給付支給決定通知書の確認を案内し、支給決定日から概ね1週間程度で振込と説明します。個々の決定・入金日は保証されません。上の架空例では4月末残10万円に対して5月生活費20万円なので、5月の支払前に10万円の追加現金が必要です。[積立変更](/tools/contribution-changes)は固定例の説明ページで4月の停止月を入力する画面ではありません。[取り崩し計算](/tools/withdrawal)も毎月の取崩額を起点にする長期試算で、5月の10万円だけを任意の一時支出月に指定できません。5月の現金不足は日付付きの家計表で先に確認し、給付が実際に入金した月に一回だけ家計へ足します。" },
    { h2: "介護費と休業の収入減を二度引かない", body: "介護サービスの請求や交通費などの増加と、働けない間の給与減は別の明細です。[介護で積立を休む](/guide/caregiving-break-contributions)の予算に給与減を反映したうえで、同じ減収を一時支出として資産から再度引きません。介護施設の費用は[食費・居住費の認定](/guide/care-facility-food-room-cost-certified-limit)と明細で確認します。" },
  ],
  faqs: [{ q: "介護休業給付を申請した月に必ず振り込まれますか？", a: "支給決定通知を経てから振込になります。具体的な月と額は勤務先の申請状況とハローワークの通知で確認してください。" }],
  relatedGuides: ["caregiving-break-contributions", "care-facility-food-room-cost-certified-limit", "retirement-income-start-gap"],
  recommendHeading: "確定した支払日で現金を確認", recommendFor: ["休業中の給与・生活費", "申請と支給決定通知", "現金不足と積立停止月"],
}];
