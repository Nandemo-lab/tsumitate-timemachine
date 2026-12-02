import type { GuidePage } from "./guide-pages";
import { NISA_SYSTEM_DISCLAIMER } from "./nisa";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "通知と支払月を確認", recommendFor: draft.conclusion });

// The example balances and rates are invented solely to compare timing, not current product terms.
export const PHASE54_RETIREMENT_HOUSING_GUIDES: GuidePage[] = [
  guide({
    slug: "ideco-lump-sum-vs-periodic-retirement-cash",
    metaTitle: "iDeCoの一時金と年金受取｜老後現金の入金時期を分ける",
    metaDescription: "iDeCo老齢給付金の一括・有期年金・併用は受取時期が異なる。運営管理機関の選択肢と公的年金の入金を分けて計画。",
    h1: "iDeCo残高を老後の毎月収入として、そのまま家計に足してよい？",
    intro: "iDeCoの老齢給付金は一時金や有期年金で受け取る選択肢があります。併用を扱う運営管理機関もあります。口座の評価額を受け取る前から毎月同額の銀行預金へ変換した計画にせず、本人の請求方法、支払頻度と公的年金の入金を分けます。",
    systemCheck: [{ topic: "iDeCo老齢給付金の一時金・年金・併用の受取方法", lastConfirmed: "2026-12-02", source: "iDeCo公式：給付方法", sourceUrl: "https://www.ideco-koushiki.jp/guide/structure.html" }],
    conclusion: ["運営管理機関の選べる受取方法と請求時期を確認します。", "一時金と定期受取を異なる入金月へ置きます。", "税と手数料の個別見積りは受取額から別に確認します。"],
    sections: [
      { h2: "年金資産と銀行入金の時間差", body: `iDeCo公式は老齢給付金の一時金と有期年金、取扱機関によっては両方の併用を説明しています。受給可能時期や実際の支払日は本人の記録関連運営管理機関で確認します。公的年金とiDeCo年金を同じ入金日に自動で足しません。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "iDeCo公式：受取方法", href: "https://www.ideco-koushiki.jp/guide/structure.html" }] },
      { h2: "同じ残高でも月別現金が違う架空例", body: "架空にiDeCo評価額600万円で、一時金で600万円を受ける案と、単純に5年間・年120万円ずつ受ける案を考えます。後者で毎月10万円が振り込まれるとは限らず、支払月に合わせて年単位の現金を管理します。運用変動・税・費用を省いた架空の割算であり、受取額の保証ではありません。" },
      { h2: "同じ600万円を二度使わない月別表", body: "上の年120万円という架空案で初年度に120万円を受け取った場合、残る運用資産をさらに600万円のまま家計の使える現金に加えると同じ資産を二重に数えます。税・費用・値動きを無視した単純例では、受取後の元の600万円の内訳は受取現金120万円と残り480万円です。実際の残高は支払通知と評価額で更新し、銀行へまだ入金されていない額を当月の支払原資へ足しません。" },
      { h2: "老後支出との接続", body: "[iDeCo資産と教育資金](/guide/dc-ideco-locked-assets-vs-education-cash)で受給前の拘束を確認し、[公的年金の隔月入金](/guide/pension-bimonthly-cashflow-vs-monthly-withdrawal)と[取り崩し計算](/tools/withdrawal)では実際の受取月と不足額を比較します。" },
    ],
    faqs: [{ q: "iDeCoを年金受取にすると必ず毎月入金されますか？", a: "受取方法・支払頻度は運営管理機関の取扱いを確認してください。単純に残高を月数で割った額と入金日を同一視しません。" }],
    relatedGuides: ["dc-ideco-locked-assets-vs-education-cash", "pension-bimonthly-cashflow-vs-monthly-withdrawal", "withdrawal-cash-buffer"],
  }),
  guide({
    slug: "ideco-short-participation-retirement-bridge",
    metaTitle: "iDeCoの加入期間が短い場合｜60歳から受け取れない空白",
    metaDescription: "iDeCo老齢給付金は通算加入者等期間により受給可能年齢が変わる。退職予定日と銀行現金の橋渡しを確認。",
    h1: "60歳で退職したら、iDeCo残高は同じ月から使える？",
    intro: "iDeCo老齢給付金を受け取り始められる年齢は、通算加入者等期間により変わります。受給手続きも必要です。60歳の退職予定からiDeCoの実際の受取までに空白がある場合、給与が止まる月と公的年金の開始月も別に並べます。",
    systemCheck: [{ topic: "iDeCoの通算加入者等期間と老齢給付金受給可能年齢", lastConfirmed: "2026-12-02", source: "iDeCo公式：給付開始年齢", sourceUrl: "https://www.ideco-koushiki.jp/join/benefits.html" }],
    conclusion: ["本人の通算加入者等期間と受給可能年齢を確認します。", "退職月から入金月までの現金を別に確保します。", "給付の請求と実際の振込時期を管理機関で確認します。"],
    sections: [
      { h2: "60歳到達だけで現金化しない", body: `iDeCo公式は60歳からの受給には一定の通算加入者等期間が必要で、不足する場合は受給可能年齢が後になると説明します。60歳以上で初めて加入する場合も別の条件があります。会社の退職日と本人の給付可能日を通知で確かめます。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "iDeCo公式：受給開始年齢", href: "https://www.ideco-koushiki.jp/join/benefits.html" }] },
      { h2: "空白期間の架空例", body: "架空に60歳で退職し、生活費の不足が月15万円、iDeCo給付を使えるのが61歳以降なら、単純な12か月の橋渡しに180万円が必要です。iDeCo評価額500万円を60歳の銀行現金へ足しません。実際の受給可能年齢、公的年金、退職金、税・費用は本人の条件で置き換えます。" },
      { h2: "途中の入金を月ごとに差し引く", body: "架空例で最初の6か月は月15万円の不足、7か月目から別の確定収入で不足が月5万円になるなら、必要な橋渡し現金は最初の90万円と後半の30万円の計120万円です。一年を通じて15万円として180万円を確保する案とは条件が異なります。本人の支払・入金日が確定するまで、未受給のiDeCo資産や未確定の収入を先行月へ振り替えません。" },
      { h2: "給付方法も別の決定", body: "[iDeCo一時金と定期受取](/guide/ideco-lump-sum-vs-periodic-retirement-cash)で受取の形を選び、[年金開始前の生活費](/guide/retirement-bridge-expense-before-pension)と[取り崩し計算](/tools/withdrawal)で給付開始前の現金不足を試します。" },
    ],
    faqs: [{ q: "iDeCo加入が短くても60歳で必ず全額を引き出せますか？", a: "受給可能年齢は通算加入者等期間等で異なります。本人の加入記録と運営管理機関の案内を確認してください。" }],
    relatedGuides: ["ideco-lump-sum-vs-periodic-retirement-cash", "retirement-bridge-expense-before-pension", "pension-deferral-bridge-and-withdrawal"],
  }),
  guide({
    slug: "equal-principal-vs-equal-payment-mortgage-cash",
    metaTitle: "住宅ローンの元金均等と元利均等｜初期返済と総額を比較",
    metaDescription: "同じ金利・期間でも元金均等は初期月額が高く、元利均等は月額が概ね一定。学費と重なる時期の現金で比較。",
    h1: "総返済額が小さい元金均等なら、学費のある初年度も家計は楽？",
    intro: "元金均等返済は毎月の元金返済額を揃え、残高に応じた利息を足すため初期の支払が大きくなります。元利均等は毎月の元利合計を揃える方式です。同じ融資条件の総額差だけで選ばず、子どもの進学や引越しが重なる最初の数年の現金を確認します。",
    systemCheck: [{ topic: "住宅金融支援機構の元金均等・元利均等返済方式", lastConfirmed: "2026-12-02", source: "住宅金融支援機構：返済プラン比較", sourceUrl: "https://www.jhf.go.jp/simulation_loan/index.html" }],
    conclusion: ["同じ借入額・金利・期間で二方式を比較します。", "初年度の月額と教育費の重なりを確認します。", "総支払額に諸費用も含めて比較します。"],
    sections: [
      { h2: "初期月額と後半月額の違い", body: `住宅金融支援機構の資料は、元利均等では月の元利合計が概ね一定、元金均等では元金返済を一定にして残高減少に伴い総返済額が減る特徴を示します。適用金利、諸費用、審査条件は本人の借入先に確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "住宅金融支援機構：返済プラン比較", href: "https://www.jhf.go.jp/simulation_loan/index.html" }, { label: "住宅金融支援機構：返済方法変更", href: "https://www.jhf.go.jp/hensai/hensai/kibou.html" }] },
      { h2: "初月の架空比較", body: "架空に120万円を年6%・12か月返済、毎月利息を年率÷12で単純計算すると、元金均等の初月は元金10万円と利息6,000円で10万6,000円です。同じ前提の元利均等は初月の元利合計が約10万3,280円。差約2,720円は住宅ローンの実金利や返済予定ではなく、費用・端数を除いた計算例です。" },
      { h2: "初月差を全期間へ掛けない", body: "元金均等の架空例では、2か月目の元金10万円に対する利息は残高110万円の0.5%で5,500円、支払合計10万5,500円です。初月の10万6,000円が12回続くわけではありません。比較するときは初月だけでなく、教育費を払う月と最終月の返済表を両方式で取得し、月別の不足と総返済額を別々に確認します。" },
      { h2: "借換えと積立予算", body: "[住宅ローン借換え費用](/guide/mortgage-refinance-fees-vs-monthly-payment-savings)と[返済開始月の老後予算](/guide/housing-repayment-start-vs-retirement-budget)を確認し、[積立変更](/tools/contribution-changes)では実際の返済予定表に沿って初月以降の予算を試します。" },
    ],
    faqs: [{ q: "元金均等は常に月の返済が少ないですか？", a: "一般に初期返済は元利均等より大きくなります。同一条件の返済表で確認してください。" }],
    relatedGuides: ["mortgage-refinance-fees-vs-monthly-payment-savings", "housing-repayment-start-vs-retirement-budget", "mortgage-prepayment-vs-investment-budget"],
  }),
  guide({
    slug: "mortgage-debit-date-vs-payday-cash-gap",
    metaTitle: "住宅ローン引落日と給料日｜数日の現金不足を防ぐ",
    metaDescription: "住宅金融支援機構の融資では返済方法変更として払込期日の変更を申請できる場合がある。承認前は既存日付で資金を用意。",
    h1: "毎月の収入が足りていれば、給料日より前の住宅ローン引落しも問題ない？",
    intro: "一か月の収支が黒字でも、住宅ローン引落しが給与振込より前なら口座現金が一時的に足りないことがあります。住宅金融支援機構の融資では払込期日の変更を相談できる場合がありますが、変更は申請・承認が必要です。今月の引落し予定を先に確認します。",
    systemCheck: [{ topic: "住宅金融支援機構の払込期日変更手続き", lastConfirmed: "2026-12-02", source: "住宅金融支援機構：返済方法変更", sourceUrl: "https://www.jhf.go.jp/hensai/hensai/kibou.html" }],
    conclusion: ["ローン引落日と給与振込日を同じカレンダーに置きます。", "返済日変更は金融機関の承認後に反映します。", "変更前の月には引落し分の現金を用意します。"],
    sections: [
      { h2: "月次黒字でも支払日には不足する", body: `住宅金融支援機構は同機構融資の返済方法変更として払込期日の変更を案内していますが、取引金融機関への申請と審査結果が必要です。他社融資の条件には一般化しません。手続きが完了するまで元の期日で引落しがある前提で資金を管理します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "住宅金融支援機構：払込期日変更", href: "https://www.jhf.go.jp/hensai/hensai/kibou.html" }] },
      { h2: "五日間の架空の橋渡し", body: "架空に毎月20日に住宅ローン9万円が引き落とされ、給与20万円が25日に入る月、20日朝の口座残高が5万円なら、月末は黒字でも引落日には4万円足りません。返済日が27日へ変更され承認された場合と、変更前の月を混同しません。日付と金額は本人の契約ではありません。" },
      { h2: "残高の下限は日付順で確認", body: "この架空例で20日より前に追加で2万円の学費引落しもあれば、20日朝に必要な現金は11万円で、5万円の残高との差は6万円です。給与20万円を25日より前に加えたり、学費2万円を翌月の予算だけへ移したりすると当日の不足を見落とします。引落口座・営業日・振替結果を明細で確かめ、他口座の残高を自動的に使える現金として数えません。" },
      { h2: "積立引落しとの順序", body: "[奨学金と住宅ローンの同時返済](/guide/scholarship-repayment-and-mortgage-budget)と[月次予算が減る場合](/guide/income-drop-contribution-reset)を確認し、[積立変更](/tools/contribution-changes)で現金が不足する月だけ積立額を別案にします。" },
    ],
    faqs: [{ q: "返済日変更を申し込んだ月から必ず新日付になりますか？", a: "申請と承認が必要です。変更契約が有効になる月を金融機関へ確認してください。" }],
    relatedGuides: ["scholarship-repayment-and-mortgage-budget", "income-drop-contribution-reset", "housing-repayment-start-vs-retirement-budget"],
  }),
];
