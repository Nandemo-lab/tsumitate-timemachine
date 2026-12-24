import type { GuidePage } from "./guide-pages";

// Worked amounts are hypothetical. Official eligibility and actual transfers
// must be checked against each household's notices.
type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "確認する資料", recommendFor: draft.conclusion });

export const PHASE39_FAMILY_A_GUIDES: GuidePage[] = [
  guide({
    slug: "child-allowance-third-child-count-vs-budget",
    metaTitle: "児童手当の第3子カウント｜上の子の年齢と教育積立",
    metaDescription: "児童手当の第3子以降を数える際、経済的負担のある18歳後の兄姉を含める条件を確認。子の成長に伴う認定額の変更を固定の積立収入にしない。",
    h1: "三人きょうだいなら、末子の児童手当はずっと第3子額？",
    intro: "第3子以降かどうかは、単に家庭の子どもの人数を固定して決まるわけではありません。上の子の年齢や親の経済的負担の条件を確認し、末子の手当を将来も同額の確定収入として教育積立へ置きません。制度改正や個別認定は支給元の最新通知を優先します。",
    systemCheck: [{ topic: "児童手当第3子以降の算定と兄姉等の経済的負担", lastConfirmed: "2026-12-02", source: "こども家庭庁：児童手当制度のご案内", sourceUrl: "https://www.cfa.go.jp/policies/kokoseido/jidouteate/annai/" }],
    conclusion: ["兄姉の年齢と親の経済的負担を確認します。", "第3子として認定された実際の通知額を使います。", "手当変更の可能性がある年は積立予算を再計算します。"],
    sections: [
      { h2: "第3子を数える条件", body: "こども家庭庁は、児童および22歳到達後の最初の3月31日までの兄姉等で、親等に経済的負担がある人を年齢の上から数えて第3子以降を判定すると案内します。18歳到達後の兄姉等を算定対象に含めるための確認・申請が必要な場合があります。上の子が単に成人しただけで機械的に対象外にも、成人後も無条件で算定対象にもなりません。", sourceLinks: [{ label: "こども家庭庁：児童手当の第3子算定", href: "https://www.cfa.go.jp/policies/kokoseido/jidouteate/annai/" }, { label: "こども家庭庁：児童手当Q&A", href: "https://www.cfa.go.jp/policies/kokoseido/jidouteate/faq/ippan/" }] },
      { h2: "増額を長期の元本へ固定しない", body: "説明用に末子の手当の受取見込を、本人通知で月3万円と確認した二年間だけ教育費へ割り当てるなら、対象期間の名目入金見込は72万円です。もし三年目から実際の認定額が月1万円に変わるなら、その年の入金見込は12万円となり、月3万円のまま一年積立し続けると24万円の原資不足です。二つの月額は条件が続くときだけの例で、個々の支給期間や額を予測していません。" },
      { h2: "二か月ごとの入金も確認", body: "[児童手当の支給月](/guide/child-allowance-bimonthly-vs-monthly-investment)を確認し、[二人の教育費の支払](/guide/education-two-children-payment-calendar)と[積立変更](/tools/contribution-changes)に実際の家計から無理なく出せる額を置きます。第3子の加算分を兄姉それぞれの教育目標へ重複配分しません。" },
    ],
    faqs: [{ q: "上の子が18歳を過ぎると末子は必ず第2子額になりますか？", a: "親等の経済的負担などの条件で算定に含まれる場合があります。受給者の認定通知と必要手続きを確認してください。" }],
    relatedGuides: ["child-allowance-bimonthly-vs-monthly-investment", "child-allowance-newborn-application-vs-first-payment", "education-two-children-payment-calendar"],
  }),
  guide({
    slug: "public-employee-child-allowance-employer-switch",
    metaTitle: "公務員になった・退職した時の児童手当｜支給元の変更と家計",
    metaDescription: "児童手当の支給元が市区町村と勤務先の間で変わるときの申請期限と口座入金確認。転職年の教育積立で二重計上を防ぐ。",
    h1: "公務員へ転職すると、児童手当は自治体から勤務先へ自動で移る？",
    intro: "児童手当の受給者が公務員になったり、公務員でなくなったりすると支給元が切り替わります。退職届や転職の報告だけで新しい支給先の手続きも済んだと考えず、最後と最初の支給対象月を照合します。支給元の最新案内と本人通知を優先します。",
    systemCheck: [{ topic: "公務員の児童手当支給元変更時の申請期限", lastConfirmed: "2026-12-02", source: "こども家庭庁：児童手当制度のご案内", sourceUrl: "https://www.cfa.go.jp/policies/kokoseido/jidouteate/annai/" }],
    conclusion: ["自治体と勤務先それぞれの届出・申請を確認します。", "変更日の翌日から15日以内の期限を確認します。", "同じ対象月の手当を両支給元から二度受けたものとして数えません。"],
    sections: [
      { h2: "受給者の勤務区分が変わるとき", body: "こども家庭庁は、公務員になった場合、公務員でなくなった場合、勤務先官署が変わった場合には、原則として変更の翌日から15日以内に現住所の市区町村と勤務先へ届出・申請をするよう案内します。遅れると受けられない月が生じ得ます。本人の雇用区分と受給者名義、届出先を確認します。", sourceLinks: [{ label: "こども家庭庁：公務員の児童手当手続き", href: "https://www.cfa.go.jp/policies/kokoseido/jidouteate/annai/" }, { label: "こども家庭庁：公務員の申請Q&A", href: "https://www.cfa.go.jp/policies/kokoseido/jidouteate/faq/ippan/" }] },
      { h2: "家計での切替月", body: "架空に自治体から最後の手当2万円が6月に入り、勤務先からの最初の対象月は本人通知で確認中なら、6月の2万円を旧支給元からの最終入金として一度だけ記録します。新支給元からも同じ対象期間に2万円入ると予測して、月4万円の積立原資にはしません。額と支給月は説明用で、実際の継ぎ目は両者の通知を照合します。" },
      { h2: "出生時の申請とは別の手続き", body: "[出生後の児童手当申請](/guide/child-allowance-newborn-application-vs-first-payment)と混同せず、[児童手当の偶数月支給](/guide/child-allowance-bimonthly-vs-monthly-investment)に合わせ、[積立変更](/tools/contribution-changes)には認定と実入金を確認した月の家計余力を使います。" },
    ],
    faqs: [{ q: "公務員を辞めたら勤務先の児童手当が自治体へ自動移管されますか？", a: "原則として自治体で改めて申請する手続きがあります。変更の翌日から15日以内の届出と本人通知を確認してください。" }],
    relatedGuides: ["child-allowance-newborn-application-vs-first-payment", "child-allowance-bimonthly-vs-monthly-investment", "income-drop-contribution-reset"],
  }),
  guide({
    slug: "childcare-second-child-fee-discount-eligibility",
    metaTitle: "0〜2歳の保育料と第2子半額｜子の数え方を確認",
    metaDescription: "保育所等の第2子半額・第3子以降無償の国の多子軽減を、同時利用や所得等の条件と分ける。きょうだいの請求額から積立余力を計算。",
    h1: "二人目の子なら、保育料は全家庭で半額になる？",
    intro: "0〜2歳の保育料の多子軽減では、子の数え方と施設の利用状況、所得等の条件を確認します。単に二人きょうだいであるだけで請求額を半減した積立計画を作りません。自治体独自の軽減もあるため実際の利用者負担通知を優先します。",
    systemCheck: [{ topic: "0〜2歳の保育料に対する第2子・第3子の負担軽減", lastConfirmed: "2026-12-02", source: "こども家庭庁：幼児教育・保育の無償化概要", sourceUrl: "https://www.cfa.go.jp/policies/kokoseido/mushouka/gaiyou/" }],
    conclusion: ["施設を同時に利用する子の数え方を確認します。", "国の軽減に加え自治体の通知額を確認します。", "実際に減った月の請求額だけを積立余力へ移します。"],
    sections: [
      { h2: "国の多子軽減の前提", body: "こども家庭庁は、保育所等を利用する最年長の子から数えて0〜2歳の第2子は半額、第3子以降は無償となる国の負担軽減を説明します。所得に応じて兄姉の年齢・同時利用の取扱いが異なります。0〜2歳の住民税非課税世帯への利用料無償化とも区別し、居住自治体の負担額通知を確認します。", sourceLinks: [{ label: "こども家庭庁：無償化と多子軽減", href: "https://www.cfa.go.jp/policies/kokoseido/mushouka/gaiyou/" }, { label: "こども家庭庁：保育料負担Q&A", href: "https://www.cfa.go.jp/policies/kokoseido/mushouka/about/faq1/" }] },
      { h2: "請求額から実際の余力を作る", body: "架空に二人の園への月請求が合計6万円で、本人の最新通知で軽減が適用され請求合計が月4万5,000円になった場合、他の支出が同じなら月に空く現金は1万5,000円です。二人目の従来の請求額が仮に3万円だったからと、請求総額をさらに1万5,000円減らして3万円とは計算しません。実際の利用料と軽減は年齢や施設、自治体で異なります。" },
      { h2: "年齢クラスの変更も別に", body: "[3歳クラスの無償化開始月](/guide/childcare-fee-free-age-three-class-start)を確認し、[二人の教育費](/guide/education-two-children-payment-calendar)と[積立変更](/tools/contribution-changes)には実際の請求変更月を使います。食材料費・延長保育等は[別の請求](/guide/free-childcare-tuition-vs-meals-extended-hours)として残します。" },
    ],
    faqs: [{ q: "上の子が保育所を利用していなくても第2子は半額ですか？", a: "国の算定方法は所得等で異なります。自治体からの本人の利用者負担通知で確認してください。" }],
    relatedGuides: ["childcare-fee-free-age-three-class-start", "free-childcare-tuition-vs-meals-extended-hours", "education-two-children-payment-calendar"],
  }),
  guide({
    slug: "unlicensed-childcare-reimbursement-vs-cash",
    metaTitle: "認可外保育の無償化と償還払い｜先払いの現金",
    metaDescription: "認可外施設の無償化には保育必要性の認定等が必要。上限と支払い方法を自治体で確認し、償還払い前の請求現金を教育積立と区別。",
    h1: "認可外保育施設が無償化の対象なら、毎月の窓口支払は必ずゼロ？",
    intro: "認可外施設では対象要件、月額上限、自治体による請求・償還払いの方法を確認する必要があります。無償化の対象になる見込みだけで窓口の請求月に使う現金をゼロにしません。自治体と施設の最新の請求案内を優先します。",
    systemCheck: [{ topic: "認可外保育施設の無償化要件と上限", lastConfirmed: "2026-12-02", source: "こども家庭庁：幼児教育・保育の無償化概要", sourceUrl: "https://www.cfa.go.jp/policies/kokoseido/mushouka/gaiyou/" }],
    conclusion: ["保育必要性の認定と対象施設を確認します。", "本人の請求・償還方法と上限を自治体に確認します。", "返還前の現金不足を積立予算へ反映します。"],
    sections: [
      { h2: "認可外の対象要件", body: "こども家庭庁は認可外保育等の利用料無償化に市区町村の『保育の必要性の認定』が必要と案内します。3〜5歳の対象利用料は月額3.7万円まで、0〜2歳は住民税非課税世帯などの条件で月額4.2万円までと説明します。対象施設・補助方法、既に認可園へ通う場合の併用可否は個別に確認します。", sourceLinks: [{ label: "こども家庭庁：認可外保育施設の無償化", href: "https://www.cfa.go.jp/policies/kokoseido/mushouka/gaiyou/" }, { label: "こども家庭庁：対象施設と併用Q&A", href: "https://www.cfa.go.jp/policies/kokoseido/mushouka/about/faq1/" }] },
      { h2: "立替と補助後負担は別", body: "架空に対象の利用料4万円を今月先払いし、本人の自治体決定で3万7,000円が翌月に償還される方式なら、今月の現金支出は4万円で、補助後の実質負担は3,000円です。今月の銀行残高へ翌月の3万7,000円を先に足しながら窓口支払も3,000円とすると、同じ補助を二重に使います。額は説明用で、実際の請求と支給日は自治体の通知によります。" },
      { h2: "積立設定と期間を分ける", body: "[保育料と食費等の別請求](/guide/free-childcare-tuition-vs-meals-extended-hours)を参照し、[積立変更](/tools/contribution-changes)には償還前でも払える月額を置きます。補助が入金した後の家計余力と、保育の請求日に必要な現金は分けて確保します。" },
    ],
    faqs: [{ q: "認可外施設ならすべての家庭で月3.7万円の補助がありますか？", a: "対象年齢、保育の必要性の認定、対象施設などの条件があります。自治体の本人決定を確認してください。" }],
    relatedGuides: ["free-childcare-tuition-vs-meals-extended-hours", "childcare-fee-free-age-three-class-start", "income-drop-contribution-reset"],
  }),
];
