import type { GuidePage } from "./guide-pages";
import { NISA_SYSTEM_DISCLAIMER } from "./nisa";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "正式な通知と契約で確認", recommendFor: draft.conclusion });

// Amounts and dates in examples are invented household inputs. They are not
// benefit determinations, promises of loan changes, or investment forecasts.
export const PHASE66_CONTINGENT_CASH_GUIDES: GuidePage[] = [
  guide({
    slug: "graduate-scholarship-waiver-before-decision-repayment",
    metaTitle: "大学院第一種奨学金の返還免除申請｜認定前の返還資金を残す",
    metaDescription: "大学院第一種の業績優秀者返還免除は申請や内定だけで確定しない。貸与終了年度の申請、返還開始・猶予の正式通知と毎月の返還現金を分けて確認する。",
    h1: "大学院の返還免除を申請したら、返還予定をゼロにしてよい？",
    intro: "大学院第一種奨学金の『特に優れた業績による返還免除』は、貸与終了時に大学へ申請し、推薦と機構の審査を経て決定します。申請中の期待額を現金収入にせず、返還予定と正式に認められた猶予を月別に区別します。",
    systemCheck: [{ topic: "大学院第一種の業績優秀者返還免除と申請中の返還期限猶予", lastConfirmed: "2026-12-03", source: "JASSO：返還免除制度の概要・申請中の返還に関するFAQ", sourceUrl: "https://www.jasso.go.jp/shogakukin/saiyochu/gyosekimenjo/seidogaiyo/index.html" }],
    conclusion: ["貸与終了年度の大学の申請期限を確認します。", "返還開始月・猶予承認・免除認定を別の出来事として記録します。", "認定前の返還予定額を教育・住宅・投資資金に二重配分しません。"],
    sections: [
      { h2: "申請と免除決定は別", body: `JASSOによると、大学院第一種の対象者は貸与終了時に大学へ申請し、大学の推薦と機構の審査後に全額または半額の免除が決まります。貸与が終了した年度に申請する必要があり、修了年度と必ずしも一致しません。博士課程の一部支援を受けた人には対象外の条件もあります。申請・推薦・内定だけで返還残高をゼロとせず、本人の決定通知で判断します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "JASSO：業績優秀者返還免除の対象と手続き", href: "https://www.jasso.go.jp/shogakukin/saiyochu/gyosekimenjo/seidogaiyo/index.html" }] },
      { h2: "認定待ちの架空の月別資金", body: "架空に9月に貸与終了し、翌年4月から月1万5,000円の返還予定、4〜9月の6か月に別途9万円を確保するとします。認定待ちの期間に返還へ使える現金は9万円で、免除を見込んで同じ9万円を投資に回すと支払原資が重なります。JASSOは特定の9月終了例で、大学を通じて専用の返還期限猶予願を提出すれば翌年10月開始にできると案内しています。これは自動停止ではなく、本人の手続き・承認後の返還予定表で4〜9月の計画を更新します。" },
      { h2: "二つの計画を比較する", body: "猶予の承認前は4〜9月の返還原資として月1万5,000円ずつ計9万円を手元現金に留保し、承認後も返還債務が消えたとせず本人の再開月・返還予定を確認します。[積立変更](/tools/contribution-changes)は固定例の説明ページで本人の返還開始・再開月を入力できません。[目標金額と費用の計算](/tools/goal-cost)で月額変更を試すときは開始から整数年後の変更となるため、4月開始の返還や10月への猶予とずれる月は別の現金表で判断します。留保した9万円を投資元本と返還原資の双方へ配分せず、免除確定額や新たな奨学金入金にも加えません。" },
      { h2: "結果通知後に残高を更新", body: "認定後は全額・半額・対象外の本人通知と返還予定を確認します。半額免除でも毎月返還額が単純に半分になると決めつけず、機構が示す予定表を使います。[一部繰上返還](/guide/jasso-early-repayment-period-not-monthly-relief)など別手続きの効果とも混同しません。出願・辞退・貸与終了の年を大学と確認し、制度情報は確認日以降も更新を点検します。" },
    ],
    faqs: [{ q: "免除内定を受けたら返還準備は不要ですか？", a: "内定と貸与終了時の免除認定は別です。本人の正式な免除決定または返還期限猶予の承認までは、予定の返還原資を手元に残して確認してください。" }],
    relatedGuides: ["jasso-repayment-reduction-vs-deferral-budget", "jasso-early-repayment-period-not-monthly-relief", "retirement-start-and-last-tuition-overlap"],
  }),
  guide({
    slug: "flat35-parent-child-relay-retirement-payment",
    metaTitle: "フラット35親子リレー返済｜親の退職後と子の支払原資",
    metaDescription: "後継者は融資当初から連帯債務者。返済期間だけで安心せず、親の退職月前後の家計分担と子の教育・老後積立余力を月別に照合する。",
    h1: "親が退職してから子が払う予定なら、最初の返済期間は子の家計と無関係？",
    intro: "フラット35の親子リレー返済は二世代で一つの住宅ローンを返す仕組みです。後継者は最初から連帯債務者になります。親から子への家族内の負担移動は、融資契約の支払義務が自動で切り替わる時期を意味しません。",
    systemCheck: [{ topic: "フラット35親子リレー返済の後継者要件と連帯債務", lastConfirmed: "2026-12-03", source: "住宅金融支援機構：親子リレー返済", sourceUrl: "https://www.flat35.com/loan/lineup/oyako/index.html" }],
    conclusion: ["後継者の連帯債務と返済予定表を契約で確認します。", "親の退職による家族内の負担移動を月別の現金表に反映します。", "同じ住宅返済を親子双方の世帯費用へ二重計上しません。"],
    sections: [
      { h2: "最初から後継者も連帯債務者", body: `住宅金融支援機構は、親子リレー返済の後継者を定期的収入のある子・孫等またはその配偶者、申込時70歳未満、連帯債務者となる一名と定めています。後継者の申込時年齢を基準に借入期間を選ぶことができ、融資当初から後継者は連帯債務者です。期間が長いから親の退職月に契約上の債務が子へ初めて移る、とは読み替えません。適用条件・金利・団信は本人の契約で確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "住宅金融支援機構：後継者の要件と当初からの連帯債務", href: "https://www.flat35.com/loan/lineup/oyako/index.html" }] },
      { h2: "退職前後の架空の負担表", body: "架空にローン返済が毎月12万円で、親が3月まで12万円全額を家族内で負担、4月の退職後は子が8万円、親が4万円を負担する取り決めとします。3月の子の住宅返済原資は0円、4月から8万円ですが、金融機関への返済は毎月12万円のままです。この家族内配分は契約による自動変更ではなく、当事者の仮の計画です。子の教育費の支払月と重なるか、親の年金入金前に4万円を用意できるかを別々に確認します。" },
      { h2: "二世帯の余力と一口の返済を整合", body: "3月まで親12万円・子0円、4月から親4万円・子8万円、と親子それぞれの月別表に置けば、金融機関へ出る現金はどちらの月も12万円です。[積立変更](/tools/contribution-changes)は固定例で4月の配分変更を直接入力できず、[目標金額と費用の計算](/tools/goal-cost)で試す拠出変更は開始から整数年後です。[取り崩し計算](/tools/withdrawal)で親の生活費へ月4万円を加えた案を試すなら、4月以降の開始資産は3月までに使った残高から始めます。同じ返済12万円を親子双方の費用へ全額ずつ載せず、立替金があれば家計間の受渡しを一方の支出・もう一方の入金として一度ずつ記録します。教育資金と住宅返済にも同じ現金を同時使用しません。" },
      { h2: "長い期間と総支払を別に判断", body: "返済期間が延びれば月額が変わり得ますが、具体的な返済額・総額は金利や融資条件によります。住宅金融支援機構の返済予定表で退職年と完済年を照合し、[住宅返済開始と老後積立](/guide/housing-repayment-start-vs-retirement-budget)の積立余力に反映します。親子の一方の収入減を団信による返済免除と決めつけず、加入証書と金融機関の説明を確認します。" },
    ],
    faqs: [{ q: "親が退職するまでは後継者に返済義務がありませんか？", a: "フラット35の親子リレー返済では後継者が融資当初から連帯債務者です。家族内の負担割合と契約上の債務は分けて確認してください。" }],
    relatedGuides: ["housing-repayment-start-vs-retirement-budget", "flat35-pair-loan-two-repayments-after-income-drop", "mortgage-group-life-coverage-vs-survivor-cash"],
  }),
  guide({
    slug: "survivor-pension-first-deposit-bridge-cash",
    metaTitle: "遺族年金の初回振込まで｜請求後の生活費を月別に確保",
    metaDescription: "遺族年金は請求と審査、決定通知を経て初回振込。予定年金を当月の現金に前倒しせず、手元資金と取り崩しで空白期間を点検する。",
    h1: "遺族年金を請求した月から、生活費の振込を当てにできる？",
    intro: "遺族基礎年金や遺族厚生年金は請求手続きが必要です。受給の可否・額は個別の条件で決まり、初回振込も請求日と同日ではありません。家計が変わった直後の生活費は、正式な通知と銀行の入金を分けて月別に計画します。",
    systemCheck: [{ topic: "遺族年金の請求から決定通知・初回振込まで", lastConfirmed: "2026-12-03", source: "日本年金機構：遺族年金の請求手続き（パンフレット）", sourceUrl: "https://www.nenkin.go.jp/service/pamphlet/kyufu.files/LK03-3.pdf#page=15" }],
    conclusion: ["請求前に受給要件と必要書類を年金事務所等で確認します。", "正式な初回振込までは別の現金で生活費の不足を賄います。", "初回のまとめ入金を定期月額に上乗せして二重計上しません。"],
    sections: [
      { h2: "請求、決定、振込の順序", body: `日本年金機構の案内では遺族年金には年金請求書の提出が必要で、必要な添付書類は死亡原因や子の有無などでも異なります。案内上、年金証書・決定通知は提出から約1か月（確認により約2か月以上の場合も）後、振込は証書が届いてから約1〜2か月後が目安です。受給権や正確な日付を保証する期間ではありません。本人の審査と支払通知を待ち、請求時点で見込み額を口座残高へ加えません。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "日本年金機構：遺族年金の請求と初回振込", href: "https://www.nenkin.go.jp/service/pamphlet/kyufu.files/LK03-3.pdf#page=15" }, { label: "日本年金機構：遺族年金の請求案内", href: "https://www.nenkin.go.jp/service/mokutekibetsu/kojin/seikyu/index.html" }] },
      { h2: "初回入金を待つ架空の三か月", body: "架空に家計の生活費が月20万円、手元預金が35万円、他の確定収入は月5万円、遺族年金の初回振込はまだ不明とします。毎月の不足は15万円で、1か月後は20万円、2か月後は5万円、3か月後には預金だけでは10万円不足します。いつ入金されるか未確定なら、確定資金のみで三か月の不足45万円を先に点検します。金額・時期は架空であり、個別の年金支給額や審査日程の推定ではありません。" },
      { h2: "取り崩しと初回振込の扱い", body: "[取り崩し計算](/tools/withdrawal)は最初の月の取崩額を基に一定の仮定で進み、年金の初回振込月を入力したりその月から不足額を自動変更したりできません。入金前の不足15万円と、正式な通知・実入金後の不足を別の試算にし、後半はそれまでの生活費で減った資産残高を開始額にします。上の架空例では預金35万円から最初の二か月で30万円を使い残り5万円、三か月目の不足は10万円です。初回に過去分がまとまって入金されても前の二か月の支出を帳簿から消さず、入金月の現金に一度だけ加えます。[隔月年金の現金表](/guide/pension-bimonthly-cashflow-vs-monthly-withdrawal)で翌月分も留保します。" },
      { h2: "他の年金・一時金と重ねない", body: "遺族年金と本人の老齢年金等との併給調整、未支給年金などは別の審査・請求になる場合があります。額や受給可能性を一律に足し合わせず、年金事務所・本人の各通知で確認します。死亡保険など別の入金がある場合も、申請中の見込みと実入金を区別し、教育・住宅費に使う同じ現金を老後資産にも重複して割り当てません。" },
    ],
    faqs: [{ q: "年金請求書を出せば翌月から必ず振り込まれますか？", a: "請求後に審査と決定通知を経て初回振込になります。日本年金機構の案内は目安であり、本人の支払通知と銀行の入金日を確認してください。" }],
    relatedGuides: ["pension-bimonthly-cashflow-vs-monthly-withdrawal", "pension-notice-gross-vs-bank-deposit-net", "retirement-bridge-expense-before-pension"],
  }),
];
