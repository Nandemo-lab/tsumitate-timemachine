import type { GuidePage, GuideSection } from "./guide-pages";

// Each worked amount is a disclosed hypothetical, never a market observation.
const examples: Record<string, GuideSection> = {
  "bank-deposit-vs-personal-jgb-cash-access": {
    h2: "半年後の入学金を発行直後の国債へ置く場合",
    body: "架空に入学金50万円を半年後に払う予定で、今月50万円の個人向け国債を購入した場合、通常の中途換金が原則発行から一年後なら入学金の期限に間に合いません。別の預金50万円があるか、納付先に現金を用意する方法を確認します。国債の利率・償還元本と現金化までの時間は別の判断軸です。災害等の例外的な換金条件は本人の状況で確認し、例外を通常の資金計画には置きません。",
    sourceLinks: [{ label: "財務省：個人向け国債の中途換金", href: "https://www.mof.go.jp/jgbs/individual/kojinmuke/main/qa/answer_qd.html" }],
  },
  "deposit-protection-aggregation-education-reserve": {
    h2: "同名義の別行と同一銀行内の別口座を区別",
    body: "架空にA銀行の普通預金600万円・定期預金500万円、B銀行の普通預金300万円を同じ人が保有すると、一般預金等の元本はA銀行1,100万円、B銀行300万円として金融機関ごとに分けて判定します。三口座を平均したり、全口座へ一つの1,000万円枠を適用したりしません。実際の名義、預金種類、金融機関を本人明細で確認し、翌月の教育費は保険上の上限でなく引出可能額で計画します。",
    sourceLinks: [{ label: "金融庁：預金保険制度", href: "https://www.fsa.go.jp/policy/payoff/index.html" }],
  },
  "corporate-bond-call-date-reinvestment-gap": {
    h2: "高い利息を満期まで固定できない条件",
    body: "架空に額面100万円の社債を年3万円の利息があるものとして満期5年で見込み、2年目に発行体が所定条件で繰上償還したら、3～5年目の9万円を確定受取として家計へ加えません。返ってきた元本100万円を翌年の学費へ充てる場合、償還後に再投資して同じ利率を得られる保証はありません。コール価格、償還日、社債の信用条件は発行条件・通知で確認します。",
    sourceLinks: [{ label: "米国SEC：債券のコールリスク", href: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds" }],
  },
  "bond-fund-vs-individual-bond-maturity": {
    h2: "ファンドには保有者の一律満期額がない",
    body: "架空に個別債の額面100万円を満期まで持つ案と、債券ファンド100万円分を二年後に売る案を並べます。ファンドの二年後の基準価額が当初の0.96倍なら、その時点の単純な売却見積りは96万円です。債券を組み替えるファンドへ『個別債の額面100万円が二年後に戻る』条件を付けません。個別債も発行体信用・購入価格・円換算・税等があり、実商品の収益率をこの仮定で示していません。",
    sourceLinks: [{ label: "米国SEC：債券ファンドの価格変動", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/bond-funds-and-income-funds" }],
  },
  "etf-spread-vs-expense-ratio": {
    h2: "一回の取引と一年の保有を同じ率で足さない",
    body: "説明用にETFの売買見積りが100,100円の買値・99,900円の売値で、購入直後に売る仮定なら価格差は200円です。一方、年率費用0.10％を残高10万円が一年変わらないという単純仮定に当てると約100円です。前者はその時点の往復価格差、後者は時間に応じる費用感度であり、短期の買売を繰り返すほど同じ年率0.10％でも取引条件の影響が増えます。板の数字や料率は架空で、税・値動き等を省いています。",
    sourceLinks: [{ label: "米国SEC：ETFのスプレッドと費用", href: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs/exchange-traded-funds-etfs" }],
  },
  "pension-bimonthly-cashflow-vs-monthly-withdrawal": {
    h2: "偶数月の入金だけで奇数月の請求を払えない",
    body: "架空に偶数月の年金振込が24万円、毎月の家計支出が12万円なら、二か月の収支は同額です。しかし振込の前の奇数月に12万円の支払が来る場合、前回の入金から12万円を残していなければその日に現金不足です。月平均12万円を毎月銀行へ入金したかのように扱わず、年金通知の振込日と引落日をカレンダーで確認します。実際の振込額は控除後の通知を使います。",
    sourceLinks: [{ label: "日本年金機構：年金の支払月", href: "https://www.nenkin.go.jp/service/jukyu/tuutisyo/gakukaitei/0601-01.html" }],
  },
  "jasso-guarantee-fee-net-scholarship-deposit": {
    h2: "貸与元本と使える入金を同じ月へ置かない",
    body: "説明用に機関保証の貸与月額3万円、保証料控除300円なら実振込は2万9,700円です。納付期限に3万円が必要なら、この月は別の現金300円が必要です。一方、返還予定の元本を2万9,700円へ減らしたと決めず、本人の契約書と返還予定表を確認します。控除額300円は実際の保証料率ではなく仮定で、卒業後の保証料返戻も直近入金に先取りしません。",
    sourceLinks: [{ label: "JASSO：機関保証の保証料控除", href: "https://www.jasso.go.jp/faq/shogakukin/about/kaigai/1190283_2654.html" }],
  },
  "retirement-pension-basic-employee-double-count": {
    h2: "合計欄から生活費不足を計算する例",
    body: "架空の本人通知で老齢基礎年金の月換算10万円、老齢厚生年金8万円、両者の合計18万円と示され、生活費が22万円なら、税等を省いた概算不足は月4万円です。合計18万円へ内訳の10万円を再加算して『不足なし』としません。実際の家計では年金振込額の控除後と生活費の月を揃えます。本人・配偶者の二人分を計算するときも同じ名義の合計を一度だけ加えます。",
    sourceLinks: [{ label: "日本年金機構：ねんきんネットの見込額", href: "https://www.nenkin.go.jp/section/faq/n_net/mikomigaku/shisan/20130430-01.html" }],
  },
  "personal-jgb-cash-before-one-year": {
    h2: "発行日基準で学費の支払月を線引き",
    body: "架空に個人向け国債を4月に50万円購入し、翌年2月の学費が40万円なら、通常の中途換金は原則発行後一年のためその学費へ使える現金を国債保有額50万円と記録しません。保有したまま学費を払える別の預金40万円の有無を確認します。翌年4月以降の中途換金にも利子相当額の調整や取扱機関の手続きがあるため、額面だけから入金日と手取を確定しません。",
    sourceLinks: [{ label: "財務省：個人向け国債の中途換金", href: "https://www.mof.go.jp/jgbs/individual/kojinmuke/main/qa/answer_qd.html" }],
  },
  "education-loan-parent-vs-student-scholarship-debt": {
    h2: "親子の別契約を二つの家計負担へ配分",
    body: "架空に親名義の教育ローン返済が毎月1万5,000円、子の奨学金返還が卒業後月1万円、親が子の返還も支援するなら、その時期の親家計は月2万5,000円を要します。親のローン資金と子の貸与入金を入学費用へ同時に当てた後、両方の債務を一つの1万5,000円の返済へまとめて消してはいけません。実際の借入元本・返還開始・利息はそれぞれの契約書で照合します。",
    sourceLinks: [{ label: "JASSO：奨学金の返還", href: "https://www.jasso.go.jp/shogakukin/henkan/index.html" }, { label: "日本政策金融公庫：国の教育ローン", href: "https://www.jfc.go.jp/n/finance/search/ippan.html" }],
  },
};

export const PHASE32_CONTENT_IMPROVED_SLUGS = Object.keys(examples);
export function enrichPhase32Content(page: GuidePage): GuidePage {
  const example = examples[page.slug];
  return example ? { ...page, sections: [...(page.sections ?? []), example] } : page;
}
