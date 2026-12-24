import type { GuidePage } from "./guide-pages";
import { NISA_SYSTEM_DISCLAIMER } from "./nisa";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "支払前に確認する資料", recommendFor: draft.conclusion });

// All amounts and dates below are illustrative cash-flow inputs, not actual fees,
// contractual terms, benefit estimates, or future investment returns.
export const PHASE59_GOAL_PAYMENT_GUIDES: GuidePage[] = [
  guide({
    slug: "exam-fees-two-schools-before-scholarship",
    metaTitle: "併願校の受験料と入学手続金｜奨学金より前の支払を分ける",
    metaDescription: "受験料・交通宿泊費・複数校の入学手続金を期日順に整理。入学後の奨学金を前倒しせず、辞退時の返金も学校ごとに確認する。",
    h1: "奨学金を申請していれば、併願校への入学前の支払を後回しにできる？",
    intro: "進学前には受験料や受験に伴う交通・宿泊費、合格後の入学手続金が別々の月に生じます。学校を複数受ける場合、最終的に進学する一校の授業料だけでは、途中に必要な現金を表せません。給付奨学金の採用候補と銀行への実入金も分けて確認します。",
    systemCheck: [{ topic: "受験・入学前の費用と給付奨学金の支給時点", lastConfirmed: "2026-12-03", source: "JASSO：令和9年度給付奨学金案内（予約用）", sourceUrl: "https://www.jasso.go.jp/shogakukin/moshikomi/yoyaku/tebiki/__icsFiles/afieldfile/2026/03/17/r9kyufuannai_1.pdf" }],
    conclusion: ["学校別の受験費用・手続期限・入金日を一覧にします。", "辞退校の支払金の返金条件は学校の書面で確認します。", "奨学金の初回振込を入学前の確定現金に含めません。"],
    sections: [
      { h2: "JASSOの案内が示す進学前の負担", body: `JASSOの予約採用向け案内は、受験料、受験のための宿泊・交通費、合格後の入学金等を進学前に必要な資金として挙げています。給付奨学金や授業料等減免は進学後の手続きであり、進学前の支払へ自動で使える現金とは扱えません。学校が納付猶予を設ける場合もあるため、期限と手続きは学校の正式案内で確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "JASSO：予約採用の案内・進学前資金", href: "https://www.jasso.go.jp/shogakukin/moshikomi/yoyaku/tebiki/__icsFiles/afieldfile/2026/03/17/r9kyufuannai_1.pdf#page=19" }] },
      { h2: "一校に決める前の架空の現金表", body: "架空に12月の受験料・交通費が5万円、2月にA校の手続金20万円、3月にB校の手続金25万円なら、3月までの現金支出は合計50万円です。B校へ進学しても、A校の20万円が返金されると学校の規程で確認できるまでは、3月の現金を25万円だけで足りると計算しません。各額は実際の学校の料金ではありません。" },
      { h2: "目標額と現金不足を別に計算", body: "12月5万円、2月20万円、3月25万円の計50万円は、3月末の合計だけでなく各校の納付日より前に用意する額です。2月にA校へ20万円を払った預金を3月B校の25万円へもう一度使えず、A校の返金が契約上確定しても入金前に繰り上げません。[教育費の複数納付月](/guide/school-fees-staggered-payments)と学校別の現金表で期限を検算します。[二つの教育期限](/tools/education-two-deadlines)は10年後・16年後の固定例で12月・2月・3月の本人納期を入力できず、長期目標は[目標金額と費用の計算](/tools/goal-cost)で現在価値と年数を別に置きます。入学後の給付見込みを2月の確定現金へ足しません。" },
      { h2: "学校の書面で置き換える項目", body: "願書・募集要項に記された支払名目、合格発表日、手続期限、納付猶予、辞退時の返金対象と入金日を確認します。未確定の進路は複数案として残し、投資商品の売却が必要なら[受渡日](/guide/fund-redemption-order-vs-applied-nav-date)まで含めて逆算します。" },
    ],
    faqs: [{ q: "併願校の手続金は辞退すれば全額戻りますか？", a: "学校・費目ごとの規程により異なります。返金額と時期を学校の正式書面で確認するまで、入学前の現金へ足しません。" }],
    relatedGuides: ["school-fees-staggered-payments", "tuition-before-grant-reimbursement", "jasso-reservation-vs-school-application-timing"],
  }),
  guide({
    slug: "first-mortgage-debit-after-disbursement-cash",
    metaTitle: "住宅ローンの初回引落し｜融資実行月と入居費を並べる",
    metaDescription: "住宅ローンの資金受取、初回返済、管理費・修繕積立金、旧住居費を月順に確認。月額だけで初月の現金余力を決めない。",
    h1: "引渡しの翌月から、住宅費は住宅ローンの月額だけになる？",
    intro: "融資金の受取日と初回返済日、管理費や修繕積立金の請求日、旧住居の家賃や引越し費用はそれぞれ別です。初回の返済開始月を推測して投資積立を増やさず、金融機関と物件の通知を一つの月別表にまとめます。",
    systemCheck: [{ topic: "住宅金融支援機構の融資条件における初回返済日と約定日", lastConfirmed: "2026-12-03", source: "住宅金融支援機構：融資の条件・返済方法（商品案内）", sourceUrl: "https://www.jhf.go.jp/files/topics/7113_ext_99_1.pdf" }],
    conclusion: ["契約上の初回返済日と引落口座を確認します。", "管理費・旧住居費・引越し費用を初月に別々に置きます。", "一時支出と継続する月額の境界を確認します。"],
    sections: [
      { h2: "初回の返済日は契約資料を優先", body: `住宅金融支援機構の一つの融資案内では、元利の返済を契約で定めた返済日に口座引落しとし、初回返済日は通常契約日から1か月以内と説明しています。これは当該商品の案内であり、民間銀行や別商品すべての初回返済日を意味しません。本人の資金実行日・返済予定表と物件の管理費請求を確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "住宅金融支援機構：融資条件・初回返済日", href: "https://www.jhf.go.jp/files/topics/7113_ext_99_1.pdf#page=10" }] },
      { h2: "引渡し月の架空例", body: "架空に9月の新居関連の現金として管理費・修繕積立金3万円、旧住居の家賃8万円、引越し費用15万円が必要で、住宅ローン返済12万円は契約書で10月からと確認できたなら、9月の支払は26万円、10月にはローン12万円と管理費等3万円が続きます。9月に12万円も引き落とす案とは違います。実物件の請求日と保証料・火災保険等は別途書面で確認します。" },
      { h2: "引越し費用を月額へ繰り返さない", body: "9月の一回限りの15万円を、10月以降の月々の住宅費へ再度加えません。一方、旧住居家賃が10月にも発生する契約なら、その月も別途計上します。ローンの初回返済を『年間12回』で一律に置かず、実際の返済予定表にある支払回数と[住宅返済開始後の予算](/guide/housing-repayment-start-vs-retirement-budget)を照合します。" },
      { h2: "投資の設定を変える時点", body: "架空例の9月は管理費等3万円＋旧家賃8万円＋引越し15万円＝26万円、10月は旧家賃が終了した契約ならローン12万円＋管理費等3万円＝15万円です。[二重住居費のある引越し](/guide/moving-double-housing-cost)と[住宅ローン引落日](/guide/mortgage-debit-date-vs-payday-cash-gap)で旧家賃と引落日を確認します。[積立変更](/tools/contribution-changes)は固定例の説明で9月の一時費用と10月の開始月を直接入力できず、[目標金額と費用の計算](/tools/goal-cost)の変更時期は開始から整数年後です。両月の支払前残高を別の現金表で点検し、9月の引越し15万円を継続する月額にも投資資産の一時支出にも重ねません。手付金や融資額も自由現金へ無条件に足しません。" },
    ],
    faqs: [{ q: "融資実行月に必ず住宅ローンの返済が始まりますか？", a: "初回返済日は商品・契約で異なります。本人の金銭消費貸借契約と返済予定表を確認してください。" }],
    relatedGuides: ["moving-double-housing-cost", "housing-repayment-start-vs-retirement-budget", "condo-management-fee-vs-repair-reserve-budget"],
  }),
  guide({
    slug: "care-home-upfront-payment-vs-refund-cash",
    metaTitle: "有料老人ホームの前払金と月額費用｜返還予定を現金にしない",
    metaDescription: "入居前払金と入居後の毎月費用を分け、償却・返還条件を契約書で確認。将来返還見込を生活費の口座残高へ先取りしない。",
    h1: "有料老人ホームの前払金を払えば、毎月の支出はなくなる？",
    intro: "前払金に含まれる費用と、入居後も別に請求される費用は施設の契約ごとに異なります。前払金を支払う月の現金と、その後の生活費を分け、退去時の返還見込を今使える預金とはみなしません。",
    systemCheck: [{ topic: "有料老人ホームの前払金の費用・償却・返還の契約確認項目", lastConfirmed: "2026-12-03", source: "厚生労働省：高齢者向け住まいを選ぶ前に（重要書類）", sourceUrl: "https://www.mhlw.go.jp/content/12300000/001481759.pdf" }],
    conclusion: ["前払金が何の費用を何か月分含むか確認します。", "毎月の別請求と預金残高を月順に並べます。", "返還額・時期を契約で確認するまで当面の現金に加えません。"],
    sections: [
      { h2: "前払金の内訳と返還は契約で確認", body: `厚生労働省の消費者向け資料は、入居契約書や重要事項説明書で前払金の内容、償却期間・開始日、返還金の計算式、保全措置、契約終了後の返還先と日数を確認するよう案内しています。毎月の食費・介護サービス費などが別の請求かどうかも、施設の明細で確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "厚生労働省：高齢者向け住まいの重要書類", href: "https://www.mhlw.go.jp/content/12300000/001481759.pdf#page=8" }] },
      { h2: "入居後三か月の架空の現金表", body: "架空に入居前の預金350万円から前払金300万円を払い、以後の別請求が月18万円なら、支払直後の預金は50万円です。三か月分の別請求54万円には4万円足りません。前払金の一部が将来戻る可能性があっても、退去や返還額・時期が確定しないうちはこの4万円の不足を消しません。ここでの18万円は前払金に含まれない費用のみを想定した仮額です。" },
      { h2: "同じ部屋代を二度計上しない", body: "上の架空例で前払金300万円を払った後の預金は50万円で、別請求月18万円が三か月続けば54万円必要です。最初の二か月に36万円を払うと残り14万円なので、三か月目の不足は4万円です。[取り崩し計算](/tools/withdrawal)で前払金支払後の資産50万円と毎月の別請求18万円を使う案を試す場合、前払金300万円を開始資産に残したまま一時支出へ再入力しません。前払金が一定期間の家賃を含むならその家賃を月18万円へ再び足さず、食事・介護の別請求は契約明細で確認します。将来の返還見込みを初期資産に含めず、入金月の別案とします。" },
      { h2: "返還は入金月の別案に", body: "返還見込を同じ資産の前払金支出と退去後現金へ同時に含めず、返還の条件が満たされた場合の別案で入金月に一度だけ記録します。[施設の月額と食費](/guide/care-facility-fee-vs-meals-housing-retirement-cash)と[老後の現金余力](/guide/withdrawal-cash-buffer)で、当面の費用と運用資産からの売却時期を確認します。" },
    ],
    faqs: [{ q: "前払金は退去時に必ず全額返還されますか？", a: "契約の償却・返還計算と退去時期によります。金額や入金日を推測せず、契約書・重要事項説明書を確認してください。" }],
    relatedGuides: ["care-facility-fee-vs-meals-housing-retirement-cash", "withdrawal-cash-buffer", "retirement-bridge-expense-before-pension"],
  }),
];
