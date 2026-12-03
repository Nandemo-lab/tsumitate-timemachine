import type { GuidePage, GuideSection } from "./guide-pages";

// Amounts below are hypothetical cashflow checks, never benefit estimates.
const examples: Record<string, GuideSection> = {
  "income-drop-contribution-reset": {
    h2: "育休給付は対象月と着金月を分ける",
    body: "説明用に給付見込が二か月合計40万円でも、最初の二か月の生活費不足が月18万円でまだ給付が入金していなければ、支払前に36万円の現金が必要です。見込の平均月20万円を毎月の銀行入金として扱うと不足を隠します。[育児休業給付の申請と入金](/guide/parental-leave-benefit-application-vs-cash-month)を確認し、積立額の変更は口座の実際の引落月へ合わせます。",
  },
  "childcare-work-return-net-budget": {
    h2: "時短給付と給与を別の入金として確認",
    body: "架空の復職後家計で給与振込20万円、保育・通勤費4万円増なら、以前の積立額を維持できるかは生活費との残額で決まります。[育児時短就業給付](/guide/reduced-hours-childcare-benefit-vs-paycheck-budget)は対象・給付率・入金月に条件があるため、時短給与の額面に一律10％を加えた数字を復職月の手取りとせず、給付がまだ入らない月も試します。",
  },
  "two-school-ages-overlap": {
    h2: "児童手当の二か月分を兄弟へ二度配らない",
    body: "架空に兄弟二人の同月学費が各8万円で、手元現金が10万円、同月の児童手当の実入金が2万円なら、使える現金は12万円で不足は4万円です。手当2万円を一人ずつの教育資金へ重複配分して14万円と書きません。[児童手当の支給月](/guide/child-allowance-bimonthly-vs-monthly-investment)を見て、支払日までに入金済みの額のみ数えます。",
  },
  "emergency-reserve-before-plan": {
    h2: "給付未入金期間の現金も別に置く",
    body: "説明用に預金100万円、育休中の生活費の現金不足が次の二か月で36万円、確保したい他の予備現金が30万円なら、長期投資へ新たに割り当てられる額は単純には34万円以下です。36万円に充てるはずの将来給付は実入金前には預金100万円へ足しません。これは必要予備費の推奨額ではなく、[育児休業給付の入金月](/guide/parental-leave-benefit-application-vs-cash-month)と支払日の検算です。",
  },
  "childcare-end-mortgage-start-budget": {
    h2: "支出終了と児童手当振込は別の予算変更",
    body: "架空に保育料月3万円が6月で終わり、住宅返済月5万円が9月からなら、7・8月の余力は元の家計より月3万円増え、9月以降は月2万円減ります。この二か月の一時的な余力6万円を、9月以降も毎月3万円ずつ増える余力とは扱いません。偶数月の児童手当も実際の入金日を別に記録し、[月次積立とのずれ](/guide/child-allowance-bimonthly-vs-monthly-investment)を確認します。",
  },
};

export const PHASE37_IMPROVED_SLUGS = Object.keys(examples);
export function enrichPhase37(page: GuidePage): GuidePage {
  const section = examples[page.slug];
  return section ? { ...page, sections: [...(page.sections ?? []), section] } : page;
}
