import type { GuidePage } from "./guide-pages";
import { NISA_SYSTEM_DISCLAIMER } from "./nisa";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "本人の判定・契約で確認", recommendFor: draft.conclusion });

// All illustrative figures are household inputs, not actual grants, loan
// balances, tax amounts, or projections of investment returns.
export const PHASE65_ADJUDICATED_AMOUNTS_GUIDES: GuidePage[] = [
  guide({
    slug: "multi-child-university-aid-october-reassessment",
    metaTitle: "多子世帯の大学授業料減免｜10月の再判定と残る学費",
    metaDescription: "JASSOの多子世帯判定は申告した子の数と税情報などを照合。毎年10月の支援区分見直しを受け、学校の請求残を確認して教育資金を更新する。",
    h1: "入学時に多子世帯の減免を受けたら、卒業まで同額が続く？",
    intro: "多子世帯向けの高等教育の授業料等減免は、家族の子どもの数だけでなくJASSOの判定と対象校であることが必要です。在学中の適格認定では支援区分が見直され得るため、過去の請求残を全学年へ固定しません。",
    systemCheck: [{ topic: "多子世帯の高等教育修学支援と在学中の10月適格認定", lastConfirmed: "2026-12-03", source: "JASSO：多子世帯の授業料等減免FAQ（2026年4月更新）", sourceUrl: "https://www.jasso.go.jp/faq/shogakukin/about/kyufu/1213246_2633.html" }],
    conclusion: ["本人の判定区分と学校の減免・請求通知を照合します。", "10月の区分見直し後の請求月を別案で計算します。", "減免額を学費の控除と自由な現金入金の両方に足しません。"],
    sections: [
      { h2: "対象は子の数だけでは決まらない", body: `JASSOは申込時の生計維持者の子の数と市町村民税情報等によって多子世帯該当を判定し、授業料等減免には申込みと確認大学等への在籍が必要と案内します。在学中も毎年の適格認定で10月以降の区分・支援額が変わり得ます。扶養関係や個別判定を家族構成の見た目だけから決めつけず、本人のJASSO・学校通知を確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "JASSO：多子世帯の判定と対象校", href: "https://www.jasso.go.jp/faq/shogakukin/about/kyufu/1213246_2633.html" }, { label: "JASSO：毎年10月の適格認定", href: "https://www.jasso.go.jp/shogakukin/saiyochu/kyufu/tekikaku_kakei/tsujo/" }] },
      { h2: "見直し月の架空の支払例", body: "架空に前期の学校請求60万円に減免40万円が正式に適用されて本人負担20万円、10月の見直し後の後期請求60万円には減免20万円が適用されて本人負担40万円だったとします。二期の現金負担は合計60万円であり、前期20万円を二倍した40万円では足りません。後期の減免20万円と負担40万円は実際の支援額でも判定結果でもなく、学校の確定通知で置き換えます。" },
      { h2: "計算機には学校へ払う残額", body: "前期20万円と後期40万円は、それぞれ学校請求の納付月に別々の現金として備えます。[二つの教育期限](/tools/education-two-deadlines)は10年後100万円・16年後200万円の固定例で、前期・後期の請求月や額を入力する画面ではありません。[目標金額と費用の計算](/tools/goal-cost)で将来資金を別々に逆算する場合は、本人が負担する不足額を現在価値で入れ、物価仮定で増やした額をさらに入力しません。同じ年度の前期20万円を後期へ持ち越せず、別途の生活費や教材費を学校請求と重ねません。学校へ充当された減免額60万円も預金に現金入金したことにはしません。" },
      { h2: "給付月額と授業料減免は別欄", body: "JASSOの月額給付の区分と学校の授業料減免は同じ通知だけで完全に推測できません。両方の本人資料を確認し、[支援区分の見直し](/guide/jasso-october-grant-reclassification-budget)と[学費納付と還付](/guide/tuition-before-grant-reimbursement)を別に記録します。認定前の減免見込みを入学前や前期の現金に先取りしません。" },
    ],
    faqs: [{ q: "扶養する子が3人なら申請せずに学費が無料ですか？", a: "JASSOでの判定、学力等の要件、対象校であることと学校での減免手続きが必要です。本人の正式通知を確認してください。" }],
    relatedGuides: ["jasso-october-grant-reclassification-budget", "tuition-before-grant-reimbursement", "school-fees-staggered-payments"],
  }),
  guide({
    slug: "flat35-pair-loan-two-repayments-after-income-drop",
    metaTitle: "フラット35ペアローンの二口返済｜片方の収入減でも両方の支払日",
    metaDescription: "ペアローンは二つの融資と返済口座。片方の育休・休職で家計収入が減る場合も、双方の返済予定を別々に確認して投資余力を更新する。",
    h1: "ペアローンの一方が休職すれば、その人の返済も自動で止まる？",
    intro: "フラット35のペアローンは一つの物件に二つの融資を組み合わせる仕組みです。家族のどちらかの収入が減った月も、返済口座と支払予定を二本とも確認し、各契約の変更手続きを経ずに一口が停止するとみなしません。",
    systemCheck: [{ topic: "フラット35ペアローンの二つの融資・返済口座と保険加入", lastConfirmed: "2026-12-03", source: "住宅金融支援機構：ペアローンの概要（2026年4月）", sourceUrl: "https://www.flat35.com/loan/lineup/pair/conditions.html" }],
    conclusion: ["二口それぞれの残高・返済額・引落日を予定表で確認します。", "収入減の月も承認済み変更がなければ双方の支払を残します。", "団信の適用と休職による返済猶予を同じ制度として扱いません。"],
    sections: [
      { h2: "二つの融資は別の支払", body: `住宅金融支援機構はフラット35のペアローンについて、二つの融資にそれぞれ返済口座を設定し、返済方法も異なる設定が可能と案内します。団体信用生命保険もそれぞれ別に加入を申し込む仕組みです。これはペアローン商品の説明で、休職や育休の申請だけで一口の返済を免除する制度ではありません。変更の可否は取扱金融機関の契約で確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "住宅金融支援機構：二つの融資と返済口座", href: "https://www.flat35.com/loan/lineup/pair/conditions.html" }] },
      { h2: "収入減の月の架空の現金表", body: "架空に一方の返済が月8万円、もう一方が月7万円、世帯の手取りが月35万円から休職中に25万円へ減るとします。返済予定が変わらなければ二口合計15万円は続き、返済後の手取りは20万円から10万円になります。その他の生活費が月18万円なら休職中は月8万円の現金不足です。これらの額は実契約や休業給付の見込みではありません。" },
      { h2: "積立余力を切り替える", body: "上の架空例では休職前の返済後手取り20万円から生活費18万円を引くと投資余力は2万円ですが、休職中は返済後手取り10万円−生活費18万円＝月8万円の現金不足です。従来の積立2万円まで続ければ不足は月10万円となるので、停止できる実際の引落月と別の確定現金を確認します。[積立変更](/tools/contribution-changes)は固定例で収入減の暦月を入力する画面ではありません。[目標金額と費用の計算](/tools/goal-cost)の一時停止開始は整数年後、期間はか月単位で、本人の休職が年途中なら月別の現金表との差を残します。休業給付の未入金分を返済口座へ先取りせず、二口返済15万円を既に引いた後に再び生活費へ足しません。" },
      { h2: "団信と通常の収入減を区別", body: "団信は加入・所定事由・保険金による債務弁済などの条件を確認するもので、勤務形態の変更だけで債務が消えるものではありません。[団信の保障範囲](/guide/mortgage-group-life-coverage-vs-survivor-cash)を参照し、二口がどう扱われるか本人の加入証書で照合します。[返済開始後の住宅費](/guide/housing-repayment-start-vs-retirement-budget)には管理費等の継続費用も残します。" },
    ],
    faqs: [{ q: "片方が収入を失った月は二本のうち一口だけ払えばよいですか？", a: "契約上の返済予定はそれぞれ続きます。変更・猶予の手続きと承認がある場合は金融機関の正式な返済予定表で確認してください。" }],
    relatedGuides: ["mortgage-group-life-coverage-vs-survivor-cash", "housing-repayment-start-vs-retirement-budget", "unpaid-leave-housing-payment-school-fee"],
  }),
  guide({
    slug: "pension-2027-dependent-declaration-net-deposit",
    metaTitle: "2027年分年金扶養親族等申告書｜控除と手取りの入金月を確認",
    metaDescription: "令和9年分の提出対象拡大と本人の控除該当を日本年金機構資料で確認。源泉徴収・住民税を見込額で一律推測せず振込通知から不足額を更新する。",
    h1: "年金の扶養親族等申告書が届いたら、全員の手取りが同じ額変わる？",
    intro: "令和9年分の公的年金等の受給者の扶養親族等申告書は、所得税の源泉徴収対象者に加え、住民税の課税対象となり得る一部の人にも送付されます。提出の要否、該当する控除、翌年の振込への反映を本人資料で確認します。",
    systemCheck: [{ topic: "令和9年分扶養親族等申告書の送付対象・提出と控除", lastConfirmed: "2026-12-03", source: "日本年金機構：令和9年分扶養親族等申告書", sourceUrl: "https://www.nenkin.go.jp/service/jukyu/tetsuduki/rourei/jukyu/fuyo/2027fuyoukami.html" }],
    conclusion: ["本人の送付・提出対象と控除該当の有無を確認します。", "紙の未着だけで未提出と判断せず電子申請の履歴も確認します。", "税額を推計で年金に足さず、振込通知の手取りで不足額を更新します。"],
    sections: [
      { h2: "2027年分の対象と控除を確認", body: `日本年金機構は令和9年分の申告書を所得税源泉徴収の対象者に加え住民税課税対象となり得る人へ送付すると案内します。配偶者控除等に該当しない人は提出不要の場合があり、電子申請・ペーパーレス登録者は紙が届かない場合もあります。住民税の非課税限度額は自治体ごとに異なります。本人の通知と機構の最新手続きを確認し、申告書が届いた全員の手取りが増えるとは断定しません。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "日本年金機構：令和9年分の送付対象と提出要否", href: "https://www.nenkin.go.jp/service/jukyu/tetsuduki/rourei/jukyu/fuyo/2027fuyoukami.html" }, { label: "日本年金機構：令和8年度税制改正の要点", href: "https://www.nenkin.go.jp/oshirase/taisetu/kojin/2026/202606/0617.html" }] },
      { h2: "振込通知が変わる架空例", body: "架空に生活費が月20万円、2月の年金二か月分の手取り振込が32万円、4月の振込が本人の通知で33万円だったとします。月平均でみると2月時点は16万円、4月時点は16万5,000円で、生活費不足の単純な月平均は4万円から3万5,000円へ変わります。この差5,000円が申告書だけの効果とは限らず、実際の税・保険料・改定の内訳を通知で確認します。" },
      { h2: "取り崩しの開始額を本人通知で切替", body: "架空例の2月入金32万円を2月・3月の生活費各20万円へ充てるなら、二か月で8万円の不足です。4月入金33万円の通知が出ても3月の残高へその差1万円を前倒ししません。[取り崩し計算](/tools/withdrawal)は年金の隔月入金・4月からの手取り変更を直接入力できないため、月平均不足4万円と、通知後の月平均不足3万5,000円を別の仮案で試します。後半の開始資産は前半で取り崩した分を差し引き、年金増分を初期資産と月額収入へ二重に加えません。[年金の振込前後](/guide/pension-notice-gross-vs-bank-deposit-net)で額面と税・保険料控除後の実入金を揃え、実際の振込日と翌月費用は別の現金表で確かめます。" },
      { h2: "住民税と所得税の時期も区別", body: "申告書の控除が個人住民税に反映される条件・年度は本人の自治体通知を確認します。源泉徴収額の差を所得税の確定還付と住民税の両方へ二度加えず、[退職後の住民税](/guide/resident-tax-after-retirement-next-june-cash)の別納付と同じ年度か照合します。税制・控除条件が将来変わる可能性があるため、2027年以降の手取りへ同じ差を固定しません。" },
    ],
    faqs: [{ q: "申告書が郵送されない人は控除を受けられませんか？", a: "電子申請やペーパーレス登録のため紙が届かない場合があります。提出要否と手続き履歴を日本年金機構で確認してください。" }],
    relatedGuides: ["pension-notice-gross-vs-bank-deposit-net", "resident-tax-after-retirement-next-june-cash", "pension-bimonthly-cashflow-vs-monthly-withdrawal"],
  }),
];
