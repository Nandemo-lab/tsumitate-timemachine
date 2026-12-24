import type { GuidePage } from "./guide-pages";

// Monetary examples below are deliberately hypothetical household cashflows.
// Eligibility, actual bills and receipt dates must come from personal notices.
type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "家計の確認事項", recommendFor: draft.conclusion });

export const PHASE38_FAMILY_GUIDES: GuidePage[] = [
  guide({
    slug: "child-allowance-newborn-application-vs-first-payment",
    metaTitle: "出生後の児童手当申請と初回入金｜15日の期限と積立開始月",
    metaDescription: "出生後の認定請求と額改定請求を区別し、15日の手続期限、対象月、実際の初回振込を教育積立の開始月と分ける。",
    h1: "子どもが生まれたら、児童手当は申請なしで翌月から入る？",
    intro: "出生届と児童手当の請求は別の手続きです。既に受給中でも子が増えた場合の額改定請求を確認し、支給対象になる月と実際に口座へ入る月を分けます。制度は変更され得るため、支給元の最新案内を確認してください。",
    systemCheck: [{ topic: "出生後の児童手当申請期限・申請先・対象月", lastConfirmed: "2026-12-02", source: "こども家庭庁：児童手当Q&A", sourceUrl: "https://www.cfa.go.jp/policies/kokoseido/jidouteate/faq/ippan/" }],
    conclusion: ["出生の翌日から15日以内の申請・額改定を確認します。", "受給者が公務員なら申請先は原則勤務先です。", "対象月と初回の口座入金月を分けて積立額を設定します。"],
    sections: [
      { h2: "出生届と児童手当の請求は別", body: "こども家庭庁のQ&Aでは、出生の日の翌日から15日以内に、通常は現住所の市区町村へ請求し、公務員の受給者は勤務先に申請すると案内します。初めてなら認定請求、既に手当を受ける家庭で子が増えたなら額改定請求を確認します。月末近くに出生して翌月に請求する場合の特例もあり、申請遅れは原則として受け取れない対象月を生じさせます。", sourceLinks: [{ label: "こども家庭庁：出生時の児童手当Q&A", href: "https://www.cfa.go.jp/policies/kokoseido/jidouteate/faq/ippan/" }] },
      { h2: "初回振込前の積立をどう扱うか", body: "架空に教育積立を出生日の翌月から月1万円増やす計画で、本人の認定通知は出たものの初回振込がまだなら、その引落し分1万円は手元の別の現金が必要です。『支給対象になった月』を『銀行へ1万円入金済みの月』へ書き換えません。二か月間の引落しが先なら別現金2万円を確保するか、実入金後の開始案と比較します。この1万円は児童手当の法定額ではない説明用の積立予算です。" },
      { h2: "受給者と入金口座を確認", body: "[児童手当の偶数月支給](/guide/child-allowance-bimonthly-vs-monthly-investment)で後続の振込間隔を確認し、[積立変更](/tools/contribution-changes)には実際に支払える月からの月額を入れます。自治体か勤務先か、受給者名義の口座、認定通知、初回振込の実日付を一つの家計表に記録します。" },
    ],
    faqs: [{ q: "二人目以降なら出生届だけで手当も増えますか？", a: "既に受給中の場合にも額改定認定請求を確認してください。受給者が公務員なら勤務先が申請先です。" }],
    relatedGuides: ["child-allowance-bimonthly-vs-monthly-investment", "education-two-children-payment-calendar", "income-drop-contribution-reset"],
  }),
  guide({
    slug: "childbirth-lump-sum-direct-payment-vs-cash",
    metaTitle: "出産育児一時金の直接支払｜病院差額と家計の現金",
    metaDescription: "出産育児一時金の直接支払は病院への支払。本人の預金への現金入金と区別し、費用超過・差額精算と積立原資を検算。",
    h1: "出産育児一時金の50万円を、産後の預金に加えてよい？",
    intro: "直接支払制度を利用すると、保険者から出産施設へ給付が支払われ、本人は出産費用との差額を精算します。病院に支払われた額を家計の現金収入としても二重に足すと、育休中の積立予算を過大に見積もります。制度条件は保険者と厚生労働省の最新資料で確認してください。",
    systemCheck: [{ topic: "出産育児一時金の原則額と直接支払・差額精算", lastConfirmed: "2026-12-02", source: "厚生労働省：出産育児一時金等について", sourceUrl: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryouhoken/shussan/index.html" }],
    conclusion: ["加入保険者と施設の直接支払対応を確認します。", "施設へ支払った給付を本人の銀行現金へ加えません。", "実際の請求額と差額精算・入金時期を別に記録します。"],
    sections: [
      { h2: "保険者から施設へ支払う場合", body: "厚生労働省は出産育児一時金を原則として子一人につき50万円と案内します。直接支払制度を利用すると、保険者が施設へ支給し、施設の総費用から給付額を差し引いた残りを本人が窓口で支払います。費用が給付額を下回った場合は保険者から差額を受け取れる取扱いですが、手続きと入金日は保険者に確認します。施設によって直接支払の利用可否は異なります。", sourceLinks: [{ label: "厚生労働省：出産育児一時金・直接支払制度", href: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryouhoken/shussan/index.html" }] },
      { h2: "窓口差額と利用可能現金を計算", body: "仮に直接支払の給付が50万円、施設の総請求が60万円なら、他の支払・費用を除いた窓口差額は10万円です。預金が事前に30万円なら、支払後に単純に残るのは20万円であり、30万円に給付50万円を足して80万円の現金資産としません。逆に請求45万円なら、保険者からの差額5万円は実入金が確認できるまで翌月の積立原資へ先取りしません。施設の実請求、保険適用と追加費用は本人明細を優先します。" },
      { h2: "育休中の現金予算へ渡す", body: "[育児休業給付の申請と着金](/guide/parental-leave-benefit-application-vs-cash-month)と[生活予備現金](/guide/emergency-reserve-before-plan)を参照します。[積立変更](/tools/contribution-changes)には施設への実支払後に残る現金と、その後の給与・給付の入金月を使います。直接支払の50万円を投資の一時入金にも病院請求の控除にも同時に加えません。" },
    ],
    faqs: [{ q: "出産費用が50万円より安ければ、その場で差額を受け取れますか？", a: "差額は保険者から受け取る取扱いですが、実際の手続きと入金日は加入保険者へ確認してください。" }],
    relatedGuides: ["parental-leave-benefit-application-vs-cash-month", "emergency-reserve-before-plan", "income-drop-contribution-reset"],
  }),
  guide({
    slug: "maternity-allowance-vs-parental-leave-benefit-gap",
    metaTitle: "出産手当金と育休給付の間｜対象期間と口座入金を分ける",
    metaDescription: "健康保険の出産手当金と雇用保険の育児休業給付は別制度。産前産後の対象期間・申請と育休給付の振込を混同せず家計を計算。",
    h1: "産休中の出産手当金と、育休中の給付は同じ月に入る？",
    intro: "出産手当金は加入する健康保険等から、育児休業給付は雇用保険から支給される別制度です。対象期間が続いていても、給付の振込日が給与日と一致したり、同時に入金したりするわけではありません。加入する保険と本人の決定通知で確認します。",
    systemCheck: [
      { topic: "協会けんぽの出産手当金の対象期間と申請", lastConfirmed: "2026-12-02", source: "協会けんぽ：出産手当金FAQ", sourceUrl: "https://www.kyoukaikenpo.or.jp/faq/benefit/007/" },
      { topic: "雇用保険の育児休業給付と申請", lastConfirmed: "2026-12-02", source: "厚生労働省：育児休業等給付", sourceUrl: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000135090_00001.html" },
    ],
    conclusion: ["本人の保険者、雇用保険の加入、勤務先の申請状況を分けて確認します。", "産休・育休の対象期間と実際の振込月を別列にします。", "入金前の家計不足を現金で確認して積立を調整します。"],
    sections: [
      { h2: "健康保険と雇用保険の別の給付", body: "協会けんぽの出産手当金は、被保険者が出産のため休み給与を受けられない期間のうち、原則産前42日（多胎は98日）から産後56日までを対象にします。給与の支払状況や保険加入によって扱いは異なり、産前・産後を分けて申請することも可能です。雇用保険の育児休業給付とは対象・申請先が異なり、どちらも本人に必ず同時入金すると置きません。", sourceLinks: [{ label: "協会けんぽ：出産手当金FAQ", href: "https://www.kyoukaikenpo.or.jp/faq/benefit/007/" }, { label: "厚生労働省：育児休業等給付", href: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000135090_00001.html" }] },
      { h2: "対象月だけで支払を埋めない", body: "架空に産休後の二か月の生活費不足が月18万円で、その間に出産手当金の見込30万円、育児休業給付の見込20万円があっても、二か月とも口座への入金が未確認なら、支払前に必要な現金は36万円です。将来の見込計50万円を前倒しして『現金余力14万円』とは表示しません。額は給付率や本人の支給額を示すものではありません。" },
      { h2: "復職と積立再開の月を分ける", body: "[育休給付の入金月](/guide/parental-leave-benefit-application-vs-cash-month)と[復職後の手取り予算](/guide/childcare-work-return-net-budget)を確認します。[積立変更](/tools/contribution-changes)には実際の手元現金を使い、産休対象月に受ける見込みと育休対象月に受ける見込みを同じ一か月分の定期収入に二重に入れません。公務員・共済など保険体系が違う場合、この協会けんぽの給付条件をそのまま適用しません。" },
    ],
    faqs: [{ q: "勤務先が公務員でも協会けんぽの出産手当金の条件を使えますか？", a: "保険者と給付制度が異なる場合があります。本人の共済・勤務先の公式資料で対象と請求先を確認してください。" }],
    relatedGuides: ["parental-leave-benefit-application-vs-cash-month", "childcare-work-return-net-budget", "income-drop-contribution-reset"],
  }),
  guide({
    slug: "childcare-fee-free-age-three-class-start",
    metaTitle: "3歳の保育料無償化は誕生日から？｜年少クラス開始月と積立",
    metaDescription: "認可保育所等の無償化は原則満3歳後の4月1日。幼稚園との開始日差を確認し、誕生日直後の家計余力を先取りしない。",
    h1: "3歳の誕生日が来た月から、保育料がなくなる？",
    intro: "保育所と幼稚園では無償化の開始時期に違いがあります。利用施設とクラスを確認し、誕生日を迎えただけで翌月から保育料全額を積立へ回せると見込まないようにします。制度・自治体の取扱いは最新通知で確かめます。",
    systemCheck: [{ topic: "保育所と幼稚園の3歳からの無償化開始時点", lastConfirmed: "2026-12-02", source: "こども家庭庁：幼児教育・保育の無償化概要", sourceUrl: "https://www.cfa.go.jp/policies/kokoseido/mushouka/gaiyou/" }],
    conclusion: ["保育所等は原則3歳後の4月1日を確認します。", "幼稚園は満3歳からの例外があり施設で確認します。", "支払いがなくなる実際の請求月から積立額を見直します。"],
    sections: [
      { h2: "保育所等と幼稚園の開始時点", body: "こども家庭庁は、原則として無償化を満3歳になった後の4月1日から小学校入学前までと説明し、幼稚園は入園できる時期に合わせ満3歳からの対象としています。保育所で3歳の誕生日を迎えても、その日の翌月から年少クラスの利用料が必ず0円になるとは限りません。施設・自治体から年齢、クラス、利用者負担の通知を確認します。", sourceLinks: [{ label: "こども家庭庁：無償化の概要", href: "https://www.cfa.go.jp/policies/kokoseido/mushouka/gaiyou/" }, { label: "こども家庭庁：開始年齢Q&A", href: "https://www.cfa.go.jp/policies/kokoseido/mushouka/about/faq1/" }] },
      { h2: "誕生日と翌4月の間の月数を数える", body: "架空に認可保育所の子が10月に3歳を迎え、それまでの月の利用者負担が3万円で、その負担が翌4月からなくなると確認できたなら、11月から翌3月までの五か月はなお月3万円、合計15万円の支払いです。10月の誕生日の翌月から月3万円の積立増額にすると、この五か月で15万円の原資を過大に見ます。実際の請求額や無償化対象は施設・自治体の通知に従います。" },
      { h2: "対象外の費用を残す", body: "[保育料が終わる月と住宅返済](/guide/childcare-end-mortgage-start-budget)を確認し、[積立変更](/tools/contribution-changes)では無償化の開始月以降も残る食材料費、通園送迎費や行事費を差し引いた余力を使います。幼稚園や認可外施設の条件を認可保育所の家計へ機械的に当てはめません。" },
    ],
    faqs: [{ q: "10月に3歳なら11月の認可保育所の利用料は必ず無償ですか？", a: "原則として満3歳後の4月1日からが対象です。園と自治体の年齢クラス・請求通知を確認してください。" }],
    relatedGuides: ["childcare-end-mortgage-start-budget", "childcare-work-return-net-budget", "education-two-children-payment-calendar"],
  }),
  guide({
    slug: "free-childcare-tuition-vs-meals-extended-hours",
    metaTitle: "保育料無償化でも残る費用｜食費・延長保育と積立余力",
    metaDescription: "利用料が無償化されても食材料費、通園送迎費、行事費、延長保育などは別。前年の保育料全額を投資予算へ移す前に現金支出を検算。",
    h1: "保育料が無償化されたら、園への支払いは全部なくなる？",
    intro: "無償化されるのは対象となる利用料です。食材料費、通園送迎費、行事費、延長保育料など支払いが続く費用を分け、前年の請求総額を全額そのまま積立へ振り替えないようにします。施設の請求明細と自治体の最新案内を確認してください。",
    systemCheck: [{ topic: "保育利用料の無償化対象と対象外費用", lastConfirmed: "2026-12-02", source: "こども家庭庁：幼児教育・保育の無償化Q&A", sourceUrl: "https://www.cfa.go.jp/policies/kokoseido/mushouka/about/faq1/" }],
    conclusion: ["園の請求書で利用料と実費を分けます。", "食材・送迎・行事と延長保育の実支出を残します。", "積立増額は無償化後に本当に減る現金支出だけで試します。"],
    sections: [
      { h2: "対象となる利用料と残る実費", body: "こども家庭庁のQ&Aでは、通園送迎費、食材料費、行事費は原則として無償化の対象外で、認可保育所等の延長保育料も対象外と説明しています。一部の世帯・子には副食費の免除条件がありますが、全家庭へ一律適用しません。園の請求明細にある各費用を確認し、自治体独自支援があればその通知も分けて見ます。", sourceLinks: [{ label: "こども家庭庁：無償化Q&A（対象外の費用）", href: "https://www.cfa.go.jp/policies/kokoseido/mushouka/about/faq1/" }] },
      { h2: "実際に浮く月額の仮計算", body: "架空に従来の園請求が利用料3万円、食材料費5,000円、送迎等3,000円の計3万8,000円だったとします。無償化で利用料のみが0円になり実費8,000円が続くなら、同じ条件の家計で新たに空く額は月3万円です。請求総額3万8,000円を積立へ全額振り替えると月8,000円不足し、年換算では9万6,000円の差になります。各金額は実際の園の料金ではありません。" },
      { h2: "変更月と給付の入金を分ける", body: "[無償化の開始時点](/guide/childcare-fee-free-age-three-class-start)と[復職後の手取り](/guide/childcare-work-return-net-budget)を確認します。[積立変更](/tools/contribution-changes)には実際の利用料が下がった月と、残る実費を差し引いた月額を使います。児童手当の偶数月入金も別の現金であり、保育の費用減へ重複加算しません。" },
    ],
    faqs: [{ q: "無償化後も給食費や延長保育料が請求されることはありますか？", a: "あります。対象外の実費や延長保育料は施設・自治体の請求明細で確認してください。" }],
    relatedGuides: ["childcare-fee-free-age-three-class-start", "childcare-end-mortgage-start-budget", "child-allowance-bimonthly-vs-monthly-investment"],
  }),
];
