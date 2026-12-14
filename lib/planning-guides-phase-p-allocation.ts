import type { GuidePage, GuideSection } from "./guide-pages";

const source = { label: "金融庁：家計管理と資産形成", href: "https://www.fsa.go.jp/policy/nisa2/invest/" };
const additions: Record<string, GuideSection> = {
  "three-goals-budget-cut-before-tuition": {
    h2: "教育と住宅の取り置きがずれる月を計算する",
    body: "架空に教育用現金15万円、住宅用20万円、月の新たな現金4万円を教育2万円・住宅2万円へ分け、3か月目に教育費24万円を払うとします。教育用は15＋2×3−24＝3万円不足、住宅用は26万円残り、合計現金は23万円です。[教育・住宅の月別配分](/tools/goal-cash-allocation)は、家計全体が23万円残っていても教育へ3万円を支払前に移す必要があると示します。老後用の投資や生活予備費はこの例の35万円に含めず、月4万円のうち別に老後へ拠出するなら2＋2万円の配分から先に減らしてください。", sourceLinks: [source],
  },
  "bonus-earmark-two-goals-once": {
    h2: "受取済みの賞与を目的別に一度だけ配分する",
    body: "架空に賞与40万円が実際に着金した後、そのうち教育用25万円、住宅用15万円へ取り置きます。毎月の追加0円、1か月目に教育費25万円、4か月目に住宅費20万円なら、教育の支払後は0円、住宅の支払月は5万円不足です。[教育・住宅の月別配分](/tools/goal-cash-allocation)へ教育25万円・住宅15万円と入力し、両方へ40万円ずつ置かないでください。賞与が未確定または請求より後なら開始現金に含めず、[月別の現金計算](/tools/payment-calendar)で入金月を別案として確認します。", sourceLinks: [source],
  },
  "initial-assets-three-goals-ledger": {
    h2: "目的別残高と家計合計の両方を同じ月に確認する",
    body: "架空に支払用の預金70万円のうち教育30万円、住宅40万円へ分け、毎月教育1万円・住宅2万円を追加します。2か月目に教育費35万円を払うと教育用は3万円不足、住宅用は44万円、合計41万円です。[教育・住宅の月別配分](/tools/goal-cash-allocation)で支払前に住宅から3万円移す案を検討できますが、その後の住宅請求が不足しないか全期間を確認してください。別の老後用投資や緊急預金をこの70万円にも満額入れず、資金の評価日を揃えます。", sourceLinks: [source],
  },
};

export function enrichPhasePAllocation(page: GuidePage): GuidePage {
  const section = additions[page.slug];
  if (!section || !page.sections?.length) return page;
  const [first, ...rest] = page.sections;
  return { ...page, sections: [{ ...first, body: `${first.body} [教育・住宅の月別配分](/tools/goal-cash-allocation)で、目的別と家計合計の不足を分けて確認できます。` }, ...rest, section] };
}
