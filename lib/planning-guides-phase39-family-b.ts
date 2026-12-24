import type { GuidePage } from "./guide-pages";

// Household examples use invented figures, not benefit estimates or advice.
type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "確認する資料", recommendFor: draft.conclusion });

export const PHASE39_FAMILY_B_GUIDES: GuidePage[] = [
  guide({
    slug: "parental-leave-social-insurance-exemption-vs-paycheck",
    metaTitle: "育休中の社会保険料免除と手取り｜給付額に二重加算しない",
    metaDescription: "健康保険・厚生年金の育休期間保険料免除と、育休給付の実入金を別に計算。免除額を口座振込として積立へ二度足さない。",
    h1: "育休中の社会保険料免除分は、給付金と別に預金へ振り込まれる？",
    intro: "育休期間の健康保険・厚生年金保険料の免除は保険料の取扱いです。免除相当額が給付金とは別に現金給付として自動入金するわけではありません。本人の給与明細、保険者と勤務先の届出を確認し、育休中の積立予算を実際の口座入金で計算します。",
    systemCheck: [{ topic: "育児休業等期間の健康保険・厚生年金保険料免除", lastConfirmed: "2026-12-02", source: "日本年金機構：育児休業等を取得したときの手続き", sourceUrl: "https://www.nenkin.go.jp/service/kounen/hokenryo/menjo/ikuji-menjo/20140327-05.html" }],
    conclusion: ["勤務先の保険料免除の届出と対象期間を確認します。", "給与天引きの変化と給付の銀行入金を別にします。", "免除相当額を架空の現金入金として積立へ足しません。"],
    sections: [
      { h2: "保険料免除は事業主経由の届出", body: "日本年金機構は、育児休業等期間について事業主からの届出により、被保険者分と事業主分の健康保険・厚生年金保険料が免除されると案内します。月ごとの免除対象期間には開始日・終了日を踏まえた条件があり、賞与には別の条件があります。本人の育休期間だけで全月免除額や給与振込額を算出しません。公務員・共済など別制度では本人の保険者資料を確認します。", sourceLinks: [{ label: "日本年金機構：育休期間の保険料免除", href: "https://www.nenkin.go.jp/service/kounen/hokenryo/menjo/ikuji-menjo/20140327-05.html" }] },
      { h2: "現金と控除の架空の家計", body: "説明用に育休中のある月に給与振込0円、育児休業給付の実入金20万円、生活費18万円なら、その月の現金の差は2万円です。もし通常の給与から天引きされる保険料が月3万円でも、免除により育休給付20万円に3万円の追加現金が振り込まれたとみなして余力5万円とはしません。保険料3万円も実際の料率や免除額を表す数字ではありません。" },
      { h2: "給付と復職後給与をつなぐ", body: "[育児休業給付の入金時期](/guide/parental-leave-benefit-application-vs-cash-month)と[復職後の給与手取り](/guide/childcare-work-return-net-budget)を確認します。[積立変更](/tools/contribution-changes)へは給与・給付の実入金から生活費を引いた額を入力し、保険料の免除を給与の額面にも給付にも二度加えません。" },
    ],
    faqs: [{ q: "保険料が月3万円免除なら別に3万円の給付が入りますか？", a: "免除は保険料の徴収に関する取扱いです。給付金とは別の振込があるものとして預金へ加えず、本人の明細で確認します。" }],
    relatedGuides: ["parental-leave-benefit-application-vs-cash-month", "maternity-allowance-vs-parental-leave-benefit-gap", "childcare-work-return-net-budget"],
  }),
  guide({
    slug: "childcare-pension-deemed-wage-vs-current-paycheck",
    metaTitle: "育児時短と厚生年金の養育特例｜将来の算定額と今の給与",
    metaDescription: "3歳未満の子の養育期間に標準報酬月額が下がった際の年金計算特例を確認。将来の年金算定上のみなし額を現在の現金収入へ足さない。",
    h1: "時短勤務で下がった給与を、年金の特例で今すぐ補える？",
    intro: "三歳未満の子を養育する期間に標準報酬月額が下がった場合、厚生年金の年金額計算上の特例が設けられています。将来の年金算定の扱いと、いま振り込まれる給与・育児時短就業給付は別です。本人の加入歴と届出を確認します。",
    systemCheck: [{ topic: "養育期間の従前標準報酬月額のみなし措置", lastConfirmed: "2026-12-02", source: "日本年金機構：養育期間の特例", sourceUrl: "https://www.nenkin.go.jp/service/kounen/hokenryo/menjo/20150120.html" }],
    conclusion: ["対象になる養育期間と標準報酬月額の低下を確認します。", "年金額計算の特例申出を勤務先経由で確認します。", "みなし標準報酬月額を今の給与振込へ足しません。"],
    sections: [
      { h2: "将来の年金額計算に関する特例", body: "日本年金機構は、三歳未満の子の養育期間に標準報酬月額が養育前より低くなった場合、申出により、将来の厚生年金額の計算に従前の標準報酬月額をみなして使う仕組みを説明します。本人の特例申出と適用期間・加入状況の確認が必要です。現在の実際の給与や保険料を従前額へ戻す現金支給制度ではありません。", sourceLinks: [{ label: "日本年金機構：養育期間標準報酬月額特例", href: "https://www.nenkin.go.jp/service/kounen/hokenryo/menjo/20150120.html" }] },
      { h2: "年金記録と今月の支出を分離", body: "架空に養育前の標準報酬月額30万円、時短後の本人給与の振込手取り20万円、実入金した時短給付2万円、家計の本人担当支出18万円とします。今月の本人担当の現金余力は4万円で、将来の年金算定に用いる可能性のある30万円を給与に再加算しません。各数字は本人の標準報酬や年金受給額の試算ではなく、現金と算定基礎を区別する例です。" },
      { h2: "復職後の積立は手取りで決める", body: "[育児時短給付と給与](/guide/reduced-hours-childcare-benefit-vs-paycheck-budget)、[老後の年金収入と不足額](/guide/retirement-pension-gap-monthly)を参照します。[積立変更](/tools/contribution-changes)には実際の家計余力を入力し、将来の年金算定上の特例を現在の積立原資や確定受給額として二重に使いません。" },
    ],
    faqs: [{ q: "養育特例で時短前と同じ給与が口座に振り込まれますか？", a: "いいえ。将来の厚生年金額計算に用いる標準報酬月額についての特例です。現在の給与と給付は別に確認します。" }],
    relatedGuides: ["reduced-hours-childcare-benefit-vs-paycheck-budget", "childcare-work-return-net-budget", "retirement-pension-gap-monthly"],
  }),
  guide({
    slug: "birth-time-parental-leave-vs-regular-leave-benefit",
    metaTitle: "出生時育児休業給付と通常の育休給付｜対象日数と入金",
    metaDescription: "出生時育児休業給付の対象日数と通常の育児休業給付を分け、同じ休業日を二制度から二度受給した前提で家計へ計上しない。",
    h1: "出産直後の休業日を、出生時と通常の二つの育休給付へ重ねられる？",
    intro: "出生時育児休業と通常の育児休業は、対象の休業と申請条件が分かれています。雇用保険の本人要件、取得日、給与の支払状況を確認し、同じ休業日を二つの給付の現金入金として家計に加えません。制度変更や実際の支給額は厚生労働省の最新案内を優先します。",
    systemCheck: [{ topic: "出生時育児休業給付の対象期間と通常育休給付との区分", lastConfirmed: "2026-12-02", source: "厚生労働省：育児休業等給付Q&A", sourceUrl: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html" }],
    conclusion: ["出生時休業と通常育休の取得日を勤務先通知で分けます。", "出生時の給付対象は最大28日などの条件を確認します。", "同じ休業日を二つの給付の確定収入として重複計上しません。"],
    sections: [
      { h2: "出生時休業の対象と通常育休の区分", body: "厚生労働省のQ&Aは、出生時育児休業給付について出生後の所定期間内に取得する産後パパ育休を対象とし、支給対象は合計最大28日、取得は二回まで分割できると説明します。通常の育児休業給付には別の申請条件があります。出生時休業の給付を申請せず通常の育休給付のみを申請できる場合もあり、本人の取得形態を勤務先へ確認します。", sourceLinks: [{ label: "厚生労働省：出生時育児休業給付Q&A", href: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html" }, { label: "厚生労働省：2026年改訂手続案内（PDF）", href: "https://www.mhlw.go.jp/content/11600000/001461102.pdf" }] },
      { h2: "同じ休業日の現金を二度足さない", body: "架空に出産直後の28日間について勤務先の見込みで出生時の給付20万円、翌月の別の休業期間について通常の育休給付見込18万円とした場合、対象期間の異なる二額は別行で管理します。最初の28日分に通常育休給付もさらに18万円が重なるとして56万円の入金見込へ膨らませません。実支給額・日付は制度率や本人の賃金と申請により変わり、この数字は受給見積ではありません。" },
      { h2: "入金時期も別に確認", body: "[育休給付の申請と口座入金](/guide/parental-leave-benefit-application-vs-cash-month)を確認し、[積立変更](/tools/contribution-changes)には支給決定後の実際の手元資金に基づく月額を設定します。出産施設への[出産育児一時金の直接支払](/guide/childbirth-lump-sum-direct-payment-vs-cash)も別の支払で、二つの休業給付に上乗せされる現金と混ぜません。" },
    ],
    faqs: [{ q: "出生時育休を28日取れば、その28日分の通常育休給付も重ねて受け取れますか？", a: "同じ休業日を二種類の給付として家計へ二重計上しないでください。勤務先・ハローワークの本人申請区分を確認します。" }],
    relatedGuides: ["parental-leave-benefit-application-vs-cash-month", "childbirth-lump-sum-direct-payment-vs-cash", "parental-leave-social-insurance-exemption-vs-paycheck"],
  }),
  guide({
    slug: "childcare-support-contribution-vs-child-allowance-cash",
    metaTitle: "子ども・子育て支援金と児童手当｜給与控除と家計入金を分ける",
    metaDescription: "2026年度からの子ども・子育て支援金は医療保険料と合わせて拠出。児童手当の振込と異なるため、給与明細の控除額を家計入金にしない。",
    h1: "子ども・子育て支援金は、児童手当と別に口座へ入る？",
    intro: "名前が似ていますが、子ども・子育て支援金は医療保険料と合わせて拠出する制度です。児童手当の家計入金とはお金の向きが異なります。加入する保険者と最新の給与・保険料明細を確かめ、月々の積立余力を手取りから判断します。",
    systemCheck: [{ topic: "子ども・子育て支援金の2026年度拠出開始と医療保険料との関係", lastConfirmed: "2026-12-02", source: "こども家庭庁：子ども・子育て支援金制度", sourceUrl: "https://www.cfa.go.jp/policies/kodomokosodateshienkinseido/" }],
    conclusion: ["給与明細や保険者通知で支援金の控除を確認します。", "児童手当の受取とは別の支出・控除として扱います。", "差額を給与振込の手取りへ二度反映しません。"],
    sections: [
      { h2: "同じ『子育て』でもお金の向きが違う", body: "こども家庭庁は、子ども・子育て支援金を2026年4月分の医療保険料から拠出する制度と説明します。被用者保険では原則として5月の給与天引きから反映されますが、加入する医療保険や給与締切・明細で確認します。児童手当は対象家庭が受け取る給付であり、二制度を混同して支援金も現金給付として積立へ加えません。", sourceLinks: [{ label: "こども家庭庁：子ども・子育て支援金", href: "https://www.cfa.go.jp/policies/kodomokosodateshienkinseido/" }, { label: "こども家庭庁：児童手当の支給", href: "https://www.cfa.go.jp/policies/kokoseido/jidouteate/annai/" }] },
      { h2: "額面と振込額での仮計算", body: "架空に制度変更前の給与振込手取りが30万円で、他の条件が変わらず支援金として新たに月500円を控除されたと仮定すれば、振込手取りは29万9,500円です。同月に児童手当2万円が実入金したなら、その月の合計現金入金は31万9,500円であり、『支援金500円も受け取った』として32万円へ増やしません。500円も2万円も個別の保険料額・児童手当額ではない説明用です。" },
      { h2: "育休中と復職後で明細を分ける", body: "[育休中の保険料免除](/guide/parental-leave-social-insurance-exemption-vs-paycheck)と[児童手当の入金月](/guide/child-allowance-bimonthly-vs-monthly-investment)を確認します。[積立変更](/tools/contribution-changes)には勤務先・保険者から実際に通知された控除後の手取りと給付の実入金を使い、制度の平均額を本人の負担額として固定しません。" },
    ],
    faqs: [{ q: "『子ども・子育て支援金』は子育て世帯への新しい毎月の振込ですか？", a: "支援金は医療保険料と合わせて拠出する制度です。児童手当の支給とは区別して給与・保険者の明細を確認してください。" }],
    relatedGuides: ["parental-leave-social-insurance-exemption-vs-paycheck", "child-allowance-bimonthly-vs-monthly-investment", "childcare-work-return-net-budget"],
  }),
];
