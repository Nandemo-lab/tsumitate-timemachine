import type { GuidePage } from "./guide-pages";
import { NISA_SYSTEM_DISCLAIMER } from "./nisa";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "手続きと現金を確認", recommendFor: draft.conclusion });

// All balances, expenses and timing assumptions in examples are hypothetical, not payment guarantees.
export const PHASE55_IDECO_LIFE_EVENT_GUIDES: GuidePage[] = [
  guide({
    slug: "ideco-provider-change-cash-gap-vs-fees",
    metaTitle: "iDeCo運営管理機関の変更｜移換中の現金化と費用を比較",
    metaDescription: "iDeCoの運営管理機関変更では商品の現金化や移換処理が生じる。商品費用だけでなく移換期間と再投資時期を確認。",
    h1: "手数料が安いiDeCoへ移せば、同じ投資信託をずっと保有できる？",
    intro: "運営管理機関の変更は可能ですが、いったん商品を現金化するなどの移換処理が発生します。変更先の商品の費用差だけで判断せず、変更届、現金化、資産・記録の移換、再投資指図を時系列に並べます。これは資産の引出しではありません。",
    systemCheck: [{ topic: "iDeCo運営管理機関変更時の商品現金化・移換期間・手数料", lastConfirmed: "2026-12-02", source: "iDeCo公式：よくあるご質問", sourceUrl: "https://www.ideco-koushiki.jp/faq/" }],
    conclusion: ["変更先に移換費用と取扱商品を確認します。", "現金化・再投資の期間を運用実績から切り分けます。", "変更前後の資産残高を同じ日に記録します。"],
    sections: [
      { h2: "変更手続き中は同一商品を継続保有とは限らない", body: `iDeCo公式FAQは変更先から届出を取り寄せる手続きと、商品を現金化するなどの移換完了まで書類提出後およそ2～3か月を要すること、機関によって手数料がかかる場合を案内しています。個別の売却日、掛金引落し、再投資日と費用は両機関に確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "iDeCo公式：運営管理機関の変更", href: "https://www.ideco-koushiki.jp/faq/" }] },
      { h2: "費用だけに換算できない架空の価格変動", body: "架空に移換前の投資資産が200万円で、現金化から再投資までの期間に同じ商品の価格が3%上昇した場合、保有を続けた仮定との差は約6万円です。逆に3%下落すれば現金化が有利だった可能性もあります。実際の売却・買付価格や期間は選べるとは限らず、将来の市場方向は予測できません。費用差と市場リスクを同一の確定節約額として足さない例です。" },
      { h2: "手数料差と一回の移換費用を別に計算", body: "仮に変更後の管理費用が月100円安く、一回の変更費用が3,000円かかる案なら、単純な費用差だけの累積が3,000円に達するのは30か月後です。30か月で移換が有利になるという予測ではなく、商品費用、移換中の値動き、掛金の取扱いは別です。一回の費用を支払月の現金支出として記録した場合は、初期運用資産からも同額を差し引いたことにしません。逆に年金資産から控除された費用を現金口座の支出へ重ねず、実際の明細で確認します。" },
      { h2: "通常のスイッチングと混同しない", body: "同じ機関内の商品変更とは事務・日程が異なります。[企業型DCからの自動移換](/guide/corporate-dc-auto-transfer-after-job-change)とも区別し、[積立シナリオ](/tools/scenario)で移換前後の空白期間を別に検討します。" },
    ],
    faqs: [{ q: "変更時も市場に投資し続けられますか？", a: "商品が現金化されるなどの処理があり得ます。本人の資産と運営管理機関の手続日を確認してください。" }],
    relatedGuides: ["corporate-dc-auto-transfer-after-job-change", "ideco-stop-contributions-keep-invested-assets", "fund-redemption-order-vs-applied-nav-date"],
  }),
  guide({
    slug: "ideco-death-benefit-survivor-cash-timing",
    metaTitle: "iDeCo死亡一時金｜受取人指定と遺族の生活費の空白",
    metaDescription: "iDeCo死亡一時金は遺族の請求手続きが必要。受取人指定、裁定請求と葬儀・家計支払月を分けて備える。",
    h1: "iDeCo残高を家族の翌月の生活費にそのまま見込める？",
    intro: "iDeCo加入者等が亡くなった場合、遺族が死亡一時金を請求できます。事前の受取人指定が可能ですが、死亡届と裁定請求の手続きがあります。家族の直近支出を、iDeCo評価額の即時入金だけに頼る計画にしないための確認です。",
    systemCheck: [{ topic: "iDeCo死亡一時金の受取人指定と遺族による請求手続き", lastConfirmed: "2026-12-02", source: "iDeCo公式：死亡一時金", sourceUrl: "https://www.ideco-koushiki.jp/join/benefits.html" }],
    conclusion: ["受取人指定と運営管理機関の連絡先を確認します。", "死亡届と裁定請求の窓口を遺族へ共有します。", "入金日未確定の期間は別の銀行現金を確認します。"],
    sections: [
      { h2: "遺族の請求と入金は同日ではない", body: `iDeCo公式は一定範囲の遺族を受取人に指定でき、加入者・運用指図者の死亡後に運営管理機関への死亡届と、記録関連運営管理機関への死亡一時金裁定請求書を別に提出する手続きを案内しています。未指定の場合の受取順位は民法上の相続順位と異なります。個別の必要書類と入金日は各機関に確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "iDeCo公式：死亡一時金と請求", href: "https://www.ideco-koushiki.jp/join/benefits.html" }] },
      { h2: "直近の現金を先に分ける架空例", body: "架空に遺族の月々の支出18万円、銀行現金30万円、iDeCo評価額300万円とします。3か月分の支出54万円に対して銀行現金の差は24万円です。死亡一時金の実入金日・支給額は決め打ちできないため、300万円を翌月の口座残高として先に足さず、支払期限と請求の見通しを確認します。税や他の給付もこの単純差額には含めません。" },
      { h2: "資産形成計画との接点", body: "[年金前の生活費](/guide/retirement-bridge-expense-before-pension)と[取り崩し前の現金余力](/guide/withdrawal-cash-buffer)を参照し、[資金不足額の計算](/tools/budget-shortfall)では遺族の直近支払額を運用資産と分けて扱います。" },
    ],
    faqs: [{ q: "受取人を指定すれば手続き不要で自動振込されますか？", a: "いいえ。遺族が所定の届出と裁定請求を行います。運営管理機関と記録関連運営管理機関に手続方法を確認してください。" }],
    relatedGuides: ["withdrawal-cash-buffer", "retirement-bridge-expense-before-pension", "ideco-lump-sum-vs-periodic-retirement-cash"],
  }),
  guide({
    slug: "ideco-disability-benefit-vs-emergency-cash",
    metaTitle: "iDeCo障害給付金｜休職直後の生活費と受給条件を分ける",
    metaDescription: "iDeCo障害給付金は一定の障害状態など受給要件がある。休職直後の現金不足を自動で補う前提にしない。",
    h1: "休職したらiDeCoの資産をすぐ生活費に回せる？",
    intro: "iDeCoは原則中途引出しができず、障害給付金には一定の障害状態などの条件があります。休職や収入減だけで受給を前提にせず、当面の生活費、給与・他の給付の入金、iDeCoの確認と請求を分けます。",
    systemCheck: [{ topic: "iDeCo障害給付金の概要と受給要件の確認先", lastConfirmed: "2026-12-02", source: "iDeCo公式：障害給付金", sourceUrl: "https://www.ideco-koushiki.jp/join/benefits.html" }],
    conclusion: ["iDeCoの受給要件を運営管理機関に確認します。", "休職直後の支払は銀行現金と他の確定入金で点検します。", "給付を受ける月は確認できてから予算へ反映します。"],
    sections: [
      { h2: "休職と障害給付金の認定は別", body: `iDeCo公式は、60歳前の傷病による一定以上の障害状態が一定期間続く場合などに障害給付金を受け取れると案内します。受給方法の詳細は運営管理機関に問い合わせる必要があります。本人の休職初日から給付対象であると推定しません。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "iDeCo公式：障害給付金", href: "https://www.ideco-koushiki.jp/join/benefits.html" }] },
      { h2: "受給未確定期間の架空計算", body: "架空に月支出24万円、確定している給与等の入金12万円なら、月の不足は12万円です。仮にこの状態が6か月続くと不足は72万円です。iDeCo評価額300万円は、この半年に使える現金と見なさず、受給条件・裁定・入金が確認された時点で別案に反映します。他の給付を利用できる場合も金額と入金時期を個別に確認します。" },
      { h2: "掛金調整と受給は違う", body: "[iDeCo掛金の停止](/guide/ideco-stop-contributions-keep-invested-assets)は掛金支出の調整であり引出しではありません。[収入減の積立額](/guide/income-drop-contribution-reset)と[積立変更](/tools/contribution-changes)では不足月の家計を見直します。" },
    ],
    faqs: [{ q: "休職届があればiDeCoからすぐ払い戻されますか？", a: "休職だけで受給できるとは限りません。障害給付金の条件と手続きは運営管理機関へ確認してください。" }],
    relatedGuides: ["ideco-stop-contributions-keep-invested-assets", "income-drop-contribution-reset", "ideco-short-participation-retirement-bridge"],
  }),
];
