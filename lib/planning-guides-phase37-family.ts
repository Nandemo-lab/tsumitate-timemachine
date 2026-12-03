import type { GuidePage } from "./guide-pages";

// Worked household amounts are hypothetical. Actual entitlement, pay date and
// account credit require each claimant's official notice and bank statement.
type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
function guide(draft: Draft): GuidePage {
  return { ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "家計で確認", recommendFor: draft.conclusion };
}

export const PHASE37_FAMILY_GUIDES: GuidePage[] = [
  guide({
    slug: "child-allowance-bimonthly-vs-monthly-investment",
    metaTitle: "児童手当の偶数月支給と毎月積立｜入金前の現金を確認",
    metaDescription: "児童手当の偶数月支給を月平均の家計収入と混同せず、積立の引落月、入学費用、手元現金を並べて確認。",
    h1: "児童手当の月平均額を、そのまま毎月の積立原資にできる？",
    intro: "児童手当は毎月同額が振り込まれる仕組みではありません。年間や二か月分の平均額と、毎月の投資商品の引落日に使える現金を分けます。制度条件は将来変更され得るため、こども家庭庁と支給元の最新案内を確認してください。",
    systemCheck: [{ topic: "児童手当の偶数月支給と対象月", lastConfirmed: "2026-12-02", source: "こども家庭庁：児童手当制度のご案内", sourceUrl: "https://www.cfa.go.jp/policies/kokoseido/jidouteate/annai/" }],
    conclusion: ["本人の支給通知で支給月・対象月を確認します。", "毎月積立するなら入金のない月をつなぐ現金を確保します。", "支給額を二か月分と月平均の両方で収入に足しません。"],
    sections: [
      { h2: "偶数月の振込と毎月の予算", body: "こども家庭庁は、児童手当を原則として偶数月に、それぞれ前月分までの二か月分を支給すると案内します。支給日は自治体や勤務先等の通知で確認してください。振込のある月の額を翌月にも同じ現金入金があるものとして家計表に重ねません。", sourceLinks: [{ label: "こども家庭庁：児童手当の支給時期", href: "https://www.cfa.go.jp/policies/kokoseido/jidouteate/annai/" }] },
      { h2: "一か月先の引落しを払う仮の家計", body: "架空に4月の手当振込が2万円、4月・5月それぞれの積立引落しが1万円なら、4月の2万円を二か月へ配分すると5月に使う1万円を残せます。4月に2万円を別の支出へ全部使い、5月の給与にも余裕がないなら、月平均1万円の手当だけを根拠に5月の積立を継続できません。これは手当の実際の子別月額ではなく資金繰りの説明用です。" },
      { h2: "学費が入金のない月に重なる場合", body: "上の架空例で5月に学費1万5,000円の支払もあるなら、4月の積立後に取り置いた1万円だけでは、5月の積立1万円と学費1万5,000円の計2万5,000円に対して1万5,000円不足します。4月の手当2万円を『5月積立分の原資』と『学費用の現金』の両方へ満額ずつ割り当てません。学費用に別の確定現金を用意する案と、積立額を変える案を分け、本人の振込日と納付期限に置き換えます。" },
      { h2: "教育費と投資の使途を分ける", body: "[二人の子の支払日](/guide/education-two-children-payment-calendar)を参照し、[積立変更](/tools/contribution-changes)には入金がない月でも続けられる予算を使います。教育費に回す手当を投資の月額にも二重に割り当てず、入学金の納付月は手元現金を先に確保します。" },
    ],
    faqs: [{ q: "児童手当が偶数月に2万円入れば、毎月2万円の積立ができますか？", a: "その手当だけでは二か月で計2万円です。毎月2万円の積立には別の家計原資が必要です。" }],
    relatedGuides: ["education-two-children-payment-calendar", "two-goal-same-month-cash-reserve", "childcare-work-return-net-budget"],
  }),
  guide({
    slug: "parental-leave-benefit-application-vs-cash-month",
    metaTitle: "育児休業給付の申請月と振込月｜積立停止の現金計画",
    metaDescription: "育児休業給付は支給対象期間、申請、支給決定、実入金が別。初回給付を給与の翌月入金と決めず、積立を変更する月を確認。",
    h1: "育休に入った翌月から、毎月給付金が振り込まれる？",
    intro: "育児休業給付は給与の月々の振込と同じ日付で支払われるとは限りません。支給対象期間、勤務先等の申請、支給決定、口座入金を別の予定に置きます。制度は変更され得るため、厚生労働省と勤務先の最新案内を確認してください。",
    systemCheck: [{ topic: "育児休業給付の支給申請頻度と入金確認", lastConfirmed: "2026-12-02", source: "厚生労働省：育児休業等給付の内容と支給申請手続", sourceUrl: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000135090_00001.html" }],
    conclusion: ["対象期間と申請時期を勤務先の通知で確認します。", "入金前に必要な生活費と積立引落しを現金で確保します。", "給付を見込み段階で毎月の確定入金として繰り返し加えません。"],
    sections: [
      { h2: "対象期間、申請、振込は別", body: "厚生労働省の手続案内では育児休業給付金の支給申請は原則二か月に一度で、本人の希望により一か月ごとの申請も可能です。支給決定は申請後であり、申請月と口座への振込月を同じ日付に固定できません。個々の給付要件、支給額、次回申請日は本人と勤務先の資料で確かめます。", sourceLinks: [{ label: "厚生労働省：育児休業等給付", href: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000135090_00001.html" }, { label: "厚生労働省：支給申請手続（PDF）", href: "https://www.mhlw.go.jp/content/11600000/001461102.pdf" }] },
      { h2: "入金がまだない二か月の例", body: "説明用に育休開始後の生活費不足が毎月18万円、従来の積立引落しが毎月5万円で、最初の二か月は給付の振込をまだ確認できないとします。この間に必要な手元現金は積立継続なら46万円、積立を一時停止できれば36万円です。後日の給付見込40万円を初月の現金に前倒しして不足6万円と表示しません。例の額は給付率や本人の受給見込を示しません。" },
      { h2: "手元資金から計画変更へ", body: "[収入減と積立変更](/guide/income-drop-contribution-reset)を確認します。上の架空例で最初の2か月の積立を停止できれば必要な手元現金は36万円、引落しを続ければ46万円で、差の10万円は二か月の新規積立元本です。停止できる実際の引落月と再開可能月は金融機関の手続と家計表で確かめます。[積立変更](/tools/contribution-changes)は固定例の説明で二つの暦月を入力できません。[目標金額と費用の計算](/tools/goal-cost)の休止開始は整数年後、休止期間はか月単位なので、途中月開始なら試算との差を現金表に残します。後日の給付40万円を初期資産と月々の拠出の両方へ入れず、実入金前の現金不足を給付見込で埋めません。" },
    ],
    faqs: [{ q: "勤務先が申請すると、必ずその月に入金しますか？", a: "申請、支給決定、銀行入金は別の時点です。本人の支給決定通知と口座明細で確認します。" }],
    relatedGuides: ["income-drop-contribution-reset", "pause-overlaps-tuition-deadline", "childcare-work-return-net-budget"],
  }),
  guide({
    slug: "reduced-hours-childcare-benefit-vs-paycheck-budget",
    metaTitle: "育児時短就業給付と給与手取り｜復職後の積立余力",
    metaDescription: "育児時短就業給付の要件と給付率の調整を確認。時短の額面給与と給付をそのまま手取りへ足さず、保育料・通勤費を含む実収支で計画。",
    h1: "時短勤務後の給与に、育児時短給付を一律10％足して積立できる？",
    intro: "時短勤務中の給与、給付金、実際に振り込まれる手取り、復職後の支出は別の数字です。給付の対象・算定条件も個別に確認し、額面給与だけで積立増額を決めません。制度変更の可能性があるため厚生労働省の最新案内を確認してください。",
    systemCheck: [{ topic: "育児時短就業給付の対象と賃金に応じた給付率調整", lastConfirmed: "2026-12-02", source: "厚生労働省：育児休業等給付Q&A", sourceUrl: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html" }],
    conclusion: ["子の年齢・雇用保険・時短勤務など本人の対象条件を確認します。", "給付は賃金条件で調整されるため一律10％の追加手取りと置きません。", "実際の振込と保育・通勤費を確認してから積立余力を決めます。"],
    sections: [
      { h2: "給付率を一律に固定しない", body: "厚生労働省は、二歳未満の子を養育するための時短勤務で一定の要件を満たす場合、原則としてその月の賃金額の10％を支給し得ると説明します。ただし賃金が時短開始前に近い場合には給付率が調整されるほか、上限・下限など本人条件があります。元の額面給与の10％を無条件に足して手取りとしません。", sourceLinks: [{ label: "厚生労働省：育児時短就業給付Q&A", href: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html" }, { label: "厚生労働省：育児時短就業給付", href: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000135090_00001.html" }] },
      { h2: "本人入金と支出から逆算", body: "架空の復職月に時短給与の振込手取りが20万円、本人の給付決定・口座入金が2万円、その他の世帯収入が10万円、生活費26万円、保育・通勤費4万円なら、積立に回せる現金は32万円−30万円＝2万円です。給付の2万円は制度率から推測した数字ではなく、入金済みと仮定した説明額です。給付がまだ未入金なら当月は差引0円で、積立2万円を実行するには別の現金が必要です。" },
      { h2: "復職後の変更月を一つにしない", body: "[復職後の家計](/guide/childcare-work-return-net-budget)と[積立変更](/tools/contribution-changes)を参照します。復職日、保育料発生日、時短給付の決定日・入金日はそれぞれ異なり得るため、最初の一か月の余力を一年中の投資予算に延ばしません。" },
    ],
    faqs: [{ q: "時短勤務の給与額にいつでも10％を足せば実際の手取りですか？", a: "給付は本人条件と賃金に応じて調整され、入金時期も給与と同じとは限りません。支給決定と口座明細を確認してください。" }],
    relatedGuides: ["childcare-work-return-net-budget", "childcare-end-mortgage-start-budget", "income-drop-contribution-reset"],
  }),
];
