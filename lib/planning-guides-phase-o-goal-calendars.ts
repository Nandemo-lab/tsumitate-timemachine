import type { GuidePage, GuideSection } from "./guide-pages";

// All amounts are hypothetical visitor cash flows. Official links describe
// the source of the timing/eligibility question, not these sample amounts.
const jasso = { label: "JASSO：採用通知と初回振込", href: "https://www.jasso.go.jp/shogakukin/saiyochu/kyufu/tuuti.html" };
const jassoPostpayment = { label: "JASSO：授業料後払い制度", href: "https://www.jasso.go.jp/shogakukin/about/taiyo/atobarai/index.html" };
const housing = { label: "国土交通省：住宅購入に必要な費用", href: "https://www.mlit.go.jp/sumai_literacy_pf/knowledge02/0005/" };
const zaikei = { label: "厚生労働省：財形貯蓄制度", href: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000106564.html" };
const pension = { label: "日本年金機構：年金の支払月", href: "https://www.nenkin.go.jp/section/faq/jukyu/uketori/uketori/shiharaiduki/20140421-01.html" };
const fsa = { label: "金融庁：資産形成の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" };

const additions: Record<string, GuideSection> = {
  "education-two-children-payment-calendar": {
    h2: "二人の請求が重なる月の不足を逆算する",
    body: "上の架空例の教育用現金30万円、3か月目に14万円、4か月目に12万円と10万円の請求を[月別の現金計算](/tools/payment-calendar)へ別行で入れます。毎月の収入と支払を0円、確認期間を4か月にすると、3か月目は16万円残り、4か月目に6万円不足し、開始時点で追加6万円が必要です。4か月目に10万円の請求が1か月早まる別案では、3か月目の24万円を払った後に6万円残るため、その時点では不足しませんが、4か月目の12万円を払うと結局6万円不足します。初回奨学金が5か月目なら両案の4か月目までの不足を消さず、確定通知のない振込は未確定入金へ置きます。学校ごとの通知で請求日と本人の入金を確認し、月内の前後関係は別に照合します。",
    sourceLinks: [jasso],
  },
  "pause-overlaps-tuition-deadline": {
    h2: "積立を止めても残る請求を現金表で追う",
    body: "上の架空例を3月を1か月目として[月別の現金計算](/tools/payment-calendar)に開始現金50万円、毎月の支払12万円、1か月目の学費35万円、2か月の期間で入力すると、1か月目は3万円、2か月目は9万円不足します。止めた積立額を毎月の入金へ自動追加しません。停止前に別口座から確保済みの月5万円が本当に支払前に移せる場合だけ、毎月の確定入金5万円という別案なら2か月目は1万円残ります。既に開始現金50万円に含めた金額を再入金へ数えず、JASSOの本人通知にある初回振込と学校の期限を照合します。",
    sourceLinks: [jasso, fsa],
  },
  "jasso-tuition-postpayment-school-vs-living-cash": {
    h2: "学校充当と生活用口座を分けて不足を試す",
    body: "架空に本人の生活用現金2万円、月の生活費6万円、2か月目に本人の口座へ4万円の貸与が着金するなら、[月別の現金計算](/tools/payment-calendar)に開始現金2万円・毎月の支払6万円・2か月目の確定一時入金4万円を入れます。1か月目は4万円、2か月目も6万円の累積不足です。本人の口座へ振り込まれない学校充当50万円を確定入金に足して不足を消すことはできません。まだ本人の貸与額や日付が確定していなければ4万円も未確定入金の別案へ置き、返還義務は別の家計表へ残します。学校の取扱いによる例外は正式通知で確認してください。",
    sourceLinks: [jassoPostpayment],
  },
  "home-sale-receipt-after-school-payment": {
    h2: "売却決済が学費より後なら立替原資を残す",
    body: "上の架空例を4月から3か月の[月別の現金計算](/tools/payment-calendar)へ開始現金50万円、1か月目の学費80万円、3か月目の売却手取100万円として入れると、1か月目と2か月目に30万円不足し、3か月目の入金後は70万円残ります。開始現金を30万円増やす案なら一度も不足せず、3か月目は100万円残りますが、その30万円は別の資金から実際に立て替えた額です。立替元への返済を3か月目の支払として追加すれば、住宅に使えるのは70万円です。売却は成約・決済前なら未確定入金へ分け、契約の日程と手取額を確認してください。",
    sourceLinks: [housing],
  },
  "housing-repayment-start-vs-retirement-budget": {
    h2: "返済開始後の固定費を月別に増やして検算",
    body: "上の架空例で7月から返済・管理費13万円、以前の住居費9万円がなくなるなら、追加の住宅支払は月4万円です。7月を1か月目として確保済み現金6万円、月の現金入金5万円、月の追加住宅支払4万円、2か月目の学費12万円を[月別の現金計算](/tools/payment-calendar)へ置くと、1か月目は7万円、2か月目は4万円不足し、追加開始現金4万円が必要です。『投資余力が月1万円』はこの5万円から4万円を引いた後の残額なので、5万円を投資へも全額拠出しません。既存の家賃9万円を月次支払へ入れるなら、新たな返済13万円との差額だけに加えて再度13万円を入れないでください。返済予定表と管理費請求書で開始月を置き換えます。",
    sourceLinks: [housing],
  },
  "home-sale-delay-after-new-repayment-start": {
    h2: "売却が一か月遅れたときの必要現金を比べる",
    body: "上の架空例で旧居と新居の重複費用が月20万円、開始現金40万円、決済手取100万円が3か月目の請求より後に着金するなら、[月別の現金計算](/tools/payment-calendar)では4か月目の入金として扱います。2か月目は現金0円、3か月目に20万円不足し、追加開始現金も20万円必要です。重複期間も4か月に延び、売却入金が5か月目なら追加開始現金は40万円へ増えます。売却が未確定なら入金は別案とし、20万円の立替を決済後の手取100万円から返す支払も別行に入れます。査定額を現金とせず、決済日と旧居費用の終了日を契約資料で確認します。",
    sourceLinks: [housing],
  },
  "housing-savings-payroll-vs-down-payment-cash": {
    h2: "財形の払出しが手付金に間に合う案だけ使う",
    body: "架空に普通預金30万円、1か月目の手付金50万円、3か月目の残額70万円、財形からの払出し120万円が2か月目に着金する案なら、[月別の現金計算](/tools/payment-calendar)は手付金の月に20万円の不足を表示します。財形の120万円を確認済みの入金月へ置いても支払前の不足は消えません。契約金融機関で払出しが手付金より前に確定した案では、1か月目の入金に移せますが、月内の入金と請求の順序を計算機は判定しません。給与手取りが財形天引き後なら、天引き額を毎月の支払にも重ねず、払出可能額・使途・入金日を勤務先と契約先で確認します。",
    sourceLinks: [zaikei],
  },
  "pension-bimonthly-cashflow-vs-monthly-withdrawal": {
    h2: "偶数月の振込だけを置いた現金底を確認",
    body: "架空に開始現金10万円、毎月生活費20万円、2か月目に年金20万円、3か月目には入金なしという3か月なら、[月別の現金計算](/tools/payment-calendar)で月次入金0円・2か月目の確定入金20万円にすると、1か月目は10万円不足、2か月目も10万円不足、3か月目は30万円の累積不足です。現金を最初に30万円増やすか、別の確定収入を請求前に用意する必要があります。取り崩し資産から毎月10万円を現金化する案では、その手取を現金入金へ置くと同時に投資残高を減らし、月平均の年金10万円を毎月入金にも二重計上しません。本人の振込通知で月と手取を確認してください。",
    sourceLinks: [pension],
  },
  "retirement-inflation-plus-one-off-repair": {
    h2: "修繕月の現金不足を資産寿命と分けて試す",
    body: "架空に開始現金25万円、通常生活費の不足を毎月10万円、3か月目だけ修繕費30万円なら、[月別の現金計算](/tools/payment-calendar)で3か月目の支払後は35万円不足し、開始時点の追加必要現金も35万円です。修繕の支払が4か月目に遅れた案では、3か月目までの残高は5万円不足、4か月目に45万円不足します。これは物価と運用を0とする短期の現金計算です。長期の[取り崩し計算](/tools/withdrawal)で生活費の将来物価率や一時支出を別に試し、現金25万円を投資初期残高にも満額含めないでください。将来の物価は金融庁の資料から確定しません。",
    sourceLinks: [fsa],
  },
  "early-pension-vs-normal-claim-cashflow": {
    h2: "受給方法ごとに最初の振込前の月を残す",
    body: "架空に生活費の月額25万円、退職後の現金40万円、初回の年金手取20万円が3か月目に確定している案なら、[月別の現金計算](/tools/payment-calendar)へ毎月支払25万円、3か月目の確定入金20万円を置くと、1か月目は15万円、2か月目は10万円不足し、3か月目は15万円の累積不足です。初回振込が4か月目へずれる案では3か月目の累積不足は35万円です。繰上げ案と通常受給案は本人の正式な年金見込と最初の振込月を別案にし、制度上の繰上げ減額をこの架空の20万円から逆算しません。振込後の不足月額と前半で実際に使った資産を[取り崩し計算](/tools/withdrawal)へ渡してください。",
    sourceLinks: [pension],
  },
};

export function enrichPhaseOGoalCalendars(page: GuidePage): GuidePage {
  const section = additions[page.slug];
  if (!section) return page;
  const sections = page.sections ?? [];
  if (sections.length === 0) return page;
  // The template displays only its first section open by default, so keep a
  // short calculator entry visible while the detailed worked example is below.
  const first = {
    ...sections[0],
    body: `${sections[0].body} 支払月と入金月を本人の資料で確認したら、[月別の現金計算](/tools/payment-calendar)で確定条件の不足を先に検算できます。未確定の入金は別案へ分けます。`,
  };
  return { ...page, sections: [first, ...sections.slice(1), section] };
}
