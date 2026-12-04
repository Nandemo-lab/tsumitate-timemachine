import type { GuidePage, GuideSection } from "./guide-pages";

// Existing guides gain a reverse path to the fixed-income boundary checks added
// in phase 77. Each note adds a concrete reconciliation step rather than a
// generic related-link block.
const additions: Record<string, GuideSection> = {
  "retirement-income-gap-bridge-vs-lifetime": {
    h2: "定額収入の開始年を橋渡し期間と照合する",
    body: "退職翌年から年金受給までを橋渡し期間とする場合、受給資格年ではなく実際に使える初回入金を境界にします。たとえば月12万円の不足が10か月続くなら120万円を先に確保し、後年の年金収入でこの不足を遡って消しません。[開始年の境界検算](/guide/withdrawal-fixed-income-start-year-boundary)で年単位入力との差を確認できます。",
  },
  "pension-bimonthly-cashflow-vs-monthly-withdrawal": {
    h2: "初回振込前の月だけを別枠にする",
    body: "隔月入金を月平均へ直す前に、初回振込までの無収入月を分離します。月8万円相当でも最初の3か月に入金がなければ24万円の現金が必要です。[年金の初回入金と取り崩し](/guide/pension-first-deposit-after-retirement-withdrawal)で資格日・請求日・入金日を並べてください。",
  },
  "withdrawal-cash-buffer": {
    h2: "定額収入の超過分を現金余力へ自動加算しない",
    body: "定額収入が月の生活費を上回る結果でも、差額は取り崩し計算の運用残高へ自動加算されません。月5万円の超過を生活口座へ残すのか、追加投資するのかを別に決め、両方へ計上しないようにします。[超過収入の扱い](/guide/withdrawal-fixed-income-surplus-not-reinvested)で境界を確認できます。",
  },
  "withdrawal-inflation-spending-path": {
    h2: "生活費だけを物価調整する条件も比較する",
    body: "生活費を仮に年2％で増やしても、定額収入まで同じ率で増えるとは限りません。初年20万円の支出と12万円の収入なら不足は8万円ですが、6年目の支出約22.1万円に収入12万円を置く条件では不足は約10.1万円です。[固定収入と物価の差](/guide/withdrawal-fixed-income-inflation-gap)を感度条件として比較します。",
  },
  "withdrawal-and-housing-repair-same-month": {
    h2: "一時支出と定額収入を二重に相殺しない",
    body: "同じ月に生活費18万円、定額収入12万円、修繕費100万円がある場合、定額収入は生活費の12万円へ一度だけ充当します。資産からの減少は生活費不足6万円と修繕費100万円です。[定額収入と一時支出の境界](/guide/withdrawal-fixed-income-vs-one-time-expense)で入力欄の役割を確認できます。",
  },
  "retirement-pension-gap-monthly": {
    h2: "配偶者ごとに受給開始年を分ける",
    body: "夫婦の受給開始が異なる場合、二人分の見込額を早い方の開始年から合算しません。月6万円が2年目、月8万円が5年目に始まる架空例なら、2〜4年目は6万円だけを収入に置きます。[夫婦の年金開始年](/guide/spouses-pension-start-years-withdrawal)で段階別に照合できます。",
  },
  "spouses-staggered-retirement": {
    h2: "短時間収入の終了と年金開始の空白を測る",
    body: "退職時期がずれる家計では、短時間勤務の終了と年金開始も同じ年とは限りません。月7万円の収入が3年目で終わり、月9万円の年金が5年目からなら、4年目は定額収入0円として置きます。[収入終了後の空白年](/guide/part-time-income-end-before-pension-withdrawal)で確認してください。",
  },
  "mortgage-tax-credit-refund-vs-monthly-payment": {
    h2: "還付見込額を毎月の定額収入にしない",
    body: "住宅ローン控除は税額控除であり、毎月の返済日に同額が入金される仕組みではありません。仮に年末調整後の還付が12万円でも、毎月1万円の収入として返済不足を小さくせず、入金確認後の年次現金として扱います。[控除還付と月収の違い](/guide/mortgage-deduction-refund-not-monthly-income)を確認できます。",
  },
  "scholarship-grant-vs-loan-budget": {
    h2: "奨学金の振込を世帯の定額収入に混ぜない",
    body: "学生本人の学費・生活費へ使う奨学金は、保護者世帯の老後資産を恒常的に増やす収入ではありません。月5万円の振込と同額の学費支出があるなら、目的別口座の入出金として相殺し、運用資産へ毎月5万円を加算しません。[奨学金振込の境界](/guide/scholarship-payment-not-household-fixed-income)で整理できます。",
  },
  "parental-leave-benefit-application-vs-cash-month": {
    h2: "給付終了月と給与再開月の重なりを確認する",
    body: "育児休業給付の終了と復職給与の入金開始は、申請・締日・支払日の違いで連続しない場合があります。給付が6月で終わり給与が8月入金なら、7月を給与ありとして扱わず現金を確保します。[給付終了と給与再開の境界](/guide/parental-leave-benefit-end-before-salary-return)で月別に確認できます。",
  },
};

export function enrichPhase77ExistingGuide(page: GuidePage): GuidePage {
  const addition = additions[page.slug];
  if (!addition) return page;
  return { ...page, sections: [...(page.sections ?? []), addition] };
}
