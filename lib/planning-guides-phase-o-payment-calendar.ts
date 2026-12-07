import type { GuidePage, GuideSection } from "./guide-pages";

// These are visitor-entered cash arithmetic examples, not school-fee,
// pension, housing-price, or return forecasts. Month numbers are relative.
const additions: Record<string, GuideSection> = {
  "school-fees-staggered-payments": {
    h2: "入学前と入学後の請求を月ごとに検算する",
    body: "架空に今ある教育用現金60万円、毎月確保できる現金2万円、3か月目に入学金40万円、6か月目に別の請求30万円なら、3か月目の支払後は26万円、6か月目の支払後は2万円です。毎月ほかに3万円の教育関連支出があれば、6か月目には16万円の不足へ変わります。[月別の現金計算](/tools/payment-calendar)に毎月の支払も入れ、将来の合計目標だけで最初の請求を見落とさないようにします。支払月の明細と実際の入金日を本人の資料で確認してください。",
  },
  "housing-down-payment-deadline": {
    h2: "手付金と引渡し時の支払を同じ期末額へまとめない",
    body: "架空に住宅用現金100万円、2か月目の手付金40万円、8か月目の諸費用90万円、毎月確保できる現金5万円とします。2か月目は70万円残り、8か月目には10万円残ります。諸費用が1か月前倒しなら、7か月目の支払後は5万円です。[月別の現金計算](/tools/payment-calendar)で支払月を変更しても実際の日割りや売却の受渡日は分かりません。引渡しに使う現金と長期投資の開始残高を二重に置かないでください。",
  },
  "retirement-pension-gap-monthly": {
    h2: "年金の平均不足と実際の入金月を二段階で見る",
    body: "月の生活費25万円と年金手取の月平均16万円という架空例では、長期の平均不足9万円を[取り崩し計算](/tools/withdrawal)へ置く案があります。ただし入金が二か月ごとなら奇数月の現金不足は平均額だけでは分かりません。[月別の現金計算](/tools/payment-calendar)では毎月入金を0円にし、本人通知に基づく実際の振込月へ確定入金を入力します。同じ年金を毎月入金欄と一時入金欄へ二度足さないでください。",
  },
  "withdrawal-cash-buffer": {
    h2: "予定している投資売却を入金済み現金と区別する",
    body: "架空に手元の支払用現金30万円、来月の生活費20万円、翌々月の生活費20万円を置くと、収入がなければ翌々月に10万円不足します。投資の売却予定10万円は受渡前なら[月別の現金計算](/tools/payment-calendar)の確定入金へ入れず、着金月の別案で比較します。現金30万円を投資から取り置いたなら、[取り崩し計算](/tools/withdrawal)の初期投資額をその分だけ減らし、双方へ30万円を満額入力しません。",
  },
  "retirement-bridge-expense-before-pension": {
    h2: "受給開始前に必要な現金を月別に残す",
    body: "架空に年金開始まで4か月、毎月の支払18万円、別の確保済み現金50万円なら、運用も他の入金も0の単純表では3か月目に4万円、4か月目に22万円不足します。5か月目の年金見込を4か月目の支払原資へ繰り上げません。[月別の現金計算](/tools/payment-calendar)で受給月を別に置き、実際の年金手取・最初の振込月を本人通知で確かめます。後半の取り崩し試算は前半の支出後の資産から始めます。",
  },
  "withdrawal-sale-settlement-before-rent": {
    h2: "売却約定と現金の着金を別の月に置く",
    body: "架空に初月の家賃20万円、確保済み現金15万円、投資売却見込み10万円が翌月の振込なら、初月は5万円不足します。[月別の現金計算](/tools/payment-calendar)で翌月10万円を確定入金に置いても初月の不足は消えません。売却そのものが未成立なら未確定入金の別案へ置き、実際の受渡予定日と家賃の引落日を照合します。月内の前後関係は計算機が判定しないため、同月入金でも支払より後なら翌月として扱います。",
  },
  "temporary-expense-investment-plan": {
    h2: "給付の申請月と着金月を分ける",
    body: "架空に修繕請求150万円、支払用現金90万円、給付の申請額20万円がある場合、支払月まで入金が確定していなければ、その月の必要な追加現金は60万円です。[月別の現金計算](/tools/payment-calendar)では20万円を未確定入金の別案へ置き、着金が支払月より後なら前倒ししません。投資から60万円を売るなら[3計画比較](/tools/compare-plans)の一時支出との重複を確認し、実際の売却手取と日付を別途照合します。",
  },
  "housing-move-after-purchase": {
    h2: "引越しの一時費用と毎月の費用増を分ける",
    body: "架空に入居時の引越し30万円、購入後の固定費増が毎月2万円なら、入居月に両方が必要です。半年の合計42万円を半年後の一回払いにまとめると、入居月に使える現金を過大評価します。[月別の現金計算](/tools/payment-calendar)で引越しは一時支払、固定費増は毎月支払へ分けます。前の住居費が終わる月、引落日、売却手取はこの例に含めず、家計の資料で置き換えます。",
  },
};

export function enrichPhaseOPaymentCalendar(page: GuidePage): GuidePage {
  const section = additions[page.slug];
  if (!section) return page;
  return { ...page, sections: [...(page.sections ?? []), section] };
}
