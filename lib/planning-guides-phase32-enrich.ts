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
    body: "架空に偶数月の年金振込が24万円、毎月の家計支出が12万円なら、二か月の収支は同額です。しかし振込の前の奇数月に12万円の支払が来る場合、前回の入金から12万円を残していなければその日に現金不足です。月平均12万円を毎月銀行へ入金したかのように扱わず、年金通知の振込日と引落日をカレンダーで確認します。[取り崩し試算](/tools/withdrawal)の定額収入へ月平均12万円を入れる場合も、二か月合計の資産負担を整理するだけで奇数月の現金を再現しません。開始年・終了年は年単位で、余った偶数月入金を投資残高へ自動加算しません。実際の振込額は控除後の通知を使います。",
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
  "spouse-income-ends-withdrawal-step": {
    h2: "終了年を入れて配偶者収入を期間外へ延ばさない",
    body: "架空に生活費25万円、配偶者収入20万円が最初の一年だけ続き、その後は収入なしとします。[取り崩し試算](/tools/withdrawal)では初月支出25万円、定額収入の開始年1・終了年1・月20万円と置くと、1年目は月5万円、2年目以降は月25万円を資産から賄う条件になります。終了年を0にすると期間末まで20万円が続く別の仮定です。収入終了後の不足を平均月額へ薄めず、本人の退職月と最終給与の入金月を別に確認します。収入の余りは投資資産へ加算されず、一時支出にも使われません。",
    sourceLinks: [{ label: "金融庁：ライフプランと資産形成", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }],
  },
  "retirement-income-gap-bridge-vs-lifetime": {
    h2: "開始前と開始後を一つの計算条件で分ける",
    body: "架空に退職後の生活費不足が月20万円、2年目から年金等の定額収入が月12万円始まり、その後も続く場合、初月支出20万円・収入開始年2・終了年0・月12万円と入力します。1年目は月20万円、2年目以降は月8万円を資産から賄う条件です。開始前に使った資産を後半の開始額へ満額で戻さず、収入開始を初年から受け取ったことにしません。これは一定の将来名目収入による仮定で、実際の受給額や改定を予測しません。",
    sourceLinks: [{ label: "日本年金機構：年金見込額の試算", href: "https://www.nenkin.go.jp/n_net/" }],
  },
  "retirement-income-start-gap": {
    h2: "最初の無収入年を定額収入で埋めない",
    body: "退職後12か月は収入なし、2年目から月10万円の定額収入が始まる架空例で、生活費不足が月18万円なら、開始年2・終了年0・月10万円と入力します。1年目に必要な資産取崩しは18万円×12＝216万円、2年目の資産負担は物価率0％なら月8万円です。2年目の収入120万円を1年目の不足へ遡って充てず、別の一時支出にも流用しません。実際の初回入金日は通知書で確かめます。",
    sourceLinks: [{ label: "日本年金機構：年金の支払月", href: "https://www.nenkin.go.jp/section/faq/jukyu/uketori/uketori/shiharaiduki/20140421-01.html" }],
  },
  "retirement-two-phase-spending": {
    h2: "期間限定収入と支出変化を混同しない",
    body: "[取り崩し試算](/tools/withdrawal)の収入開始・終了年は、一定の生活費に対して期間限定収入がある条件を表します。退職後3年間だけ月8万円の再就職収入があり、生活費不足が月15万円なら、開始年1・終了年3・月8万円で最初の3年は資産負担7万円、その後は15万円です。一方、生活費自体が4年目から変わる場合は同じ入力だけでは再現できません。支出変更時点の残高を控え、後半を新しい初月額で再計算します。",
    sourceLinks: [{ label: "金融庁：長期・積立・分散投資", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }],
  },
  "spouses-staggered-retirement": {
    h2: "二人目の最終給与年を終了年へ固定する",
    body: "一人目の退職後、配偶者の手取相当15万円が2年間だけ続く架空例では、世帯支出25万円を初月額、収入開始年1・終了年2・月15万円とします。物価率0％なら最初の2年は月10万円、3年目以降は月25万円を資産から賄います。二人目の退職後も15万円が継続する案にせず、退職金や最終給与を毎月収入へ混ぜません。給与の税・社会保険料控除後と支出の基準を揃えます。",
    sourceLinks: [{ label: "金融庁：家計管理と資産形成", href: "https://www.fsa.go.jp/policy/nisa2/invest/" }],
  },
  "pension-deferral-bridge-and-withdrawal": {
    h2: "繰下げ待機年を開始年の前として残す",
    body: "架空に生活費不足が月16万円で、6年目から月12万円の年金相当収入が始まるなら、収入開始年6・終了年0・月12万円とします。最初の5年は月16万円、6年目以降は物価率0％なら月4万円を資産から賄います。開始後の月12万円を待機中へ前倒しせず、待機中に使った資産を6年目の開始残高へ戻しません。繰下げ後の実額・開始月・税は本人の見込額で置き換えます。",
    sourceLinks: [{ label: "日本年金機構：年金の繰下げ受給", href: "https://www.nenkin.go.jp/service/jukyu/seido/roureinenkin/jukyu-yoken/20140421-02.html" }],
  },
  "early-pension-vs-normal-claim-cashflow": {
    h2: "開始年と月額を同時に変えた二案を保存する",
    body: "繰上げ案と通常開始案は開始年だけでなく月額も異なり得ます。説明用に生活費不足18万円、案Aは1年目から月8万円、案Bは3年目から月10万円と置くなら、計算機で二つのURLを別々に保存します。案Aは開始年1・終了年0・月8万円、案Bは開始年3・終了年0・月10万円です。受給前に使う資産と受給後の不足を同時に比較しますが、この月額は制度上の実額ではありません。本人の見込額を使い、早期受給の有利不利を計算結果だけで断定しません。",
    sourceLinks: [{ label: "日本年金機構：繰上げ受給", href: "https://www.nenkin.go.jp/service/jukyu/seido/roureinenkin/jukyu-yoken/20140421-01.html" }],
  },
  "retirement-pension-gap-monthly": {
    h2: "年金開始年を使って前半の資産不足も残す",
    body: "生活費25万円、2年目から定額収入16万円という架空例では、初月支出25万円・開始年2・終了年0・月16万円と入力します。物価率0％なら1年目は資産から300万円、2年目以降は月9万円を賄う条件です。以前のように前半を別計算する方法も使えますが、同じ開始資産を二回使わないことが必要です。計算機の収入は一定名目額で、実際の年金改定や控除、偶数月入金を再現しません。",
    sourceLinks: [{ label: "日本年金機構：ねんきんネット", href: "https://www.nenkin.go.jp/n_net/" }],
  },
  "working-pension-earnings-adjustment-cashflow": {
    h2: "就労終了年で給与相当の仮定を止める",
    body: "在職中の給与手取相当を一定額として試す場合でも、退職後まで継続させません。架空に生活費22万円、最初の3年だけ月14万円の就労収入があるなら、初月支出22万円・開始年1・終了年3・月14万円とします。最初の3年は月8万円、4年目以降は月22万円の資産負担です。在職老齢年金の調整額、給与、税・社会保険料は一定ではなく、正式通知を一つの月額へ置き換えた仮定であることを明記します。",
    sourceLinks: [{ label: "日本年金機構：在職老齢年金", href: "https://www.nenkin.go.jp/service/jukyu/seido/roureinenkin/zaishoku/20150401-01.html" }],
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
