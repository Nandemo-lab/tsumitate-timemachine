import type { GuidePage } from "./guide-pages";
import { NISA_SYSTEM_DISCLAIMER } from "./nisa";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "本人の書面で確認すること", recommendFor: draft.conclusion });

// Amounts and dates are hypothetical cash-flow inputs, not benefit awards,
// product rates, borrower quotes, or predictions of future returns.
export const PHASE64_NONTUITION_LOAN_CARE_GUIDES: GuidePage[] = [
  guide({
    slug: "high-school-nontuition-grant-vs-tuition-credit",
    metaTitle: "高校生等奨学給付金と就学支援金｜教材費と授業料を二度引かない",
    metaDescription: "授業料以外を対象とする高校生等奨学給付金を、授業料向け就学支援金と区別。代理受領・相殺の有無と実際の入金月を確認する。",
    h1: "高校の授業料支援があれば、教材費もゼロと計算できる？",
    intro: "高校の就学支援金は授業料に充てる制度です。教材費・学用品費など授業料以外の支出は別に発生し、条件に合う家庭への高校生等奨学給付金とも支払先・時期が異なります。学校と自治体の正式な請求・認定通知で現金を整理します。",
    systemCheck: [{ topic: "授業料外の高校生等奨学給付金と学校代理受領・相殺の取扱い", lastConfirmed: "2026-12-03", source: "文部科学省：補助教材・学用品等の保護者負担軽減通知", sourceUrl: "https://www.mext.go.jp/a_menu/shotou/career/05010502/1408866_00001.htm" }],
    conclusion: ["就学支援金で差し引く授業料と教材費等を分けます。", "奨学給付金の対象・申請・支払先を都道府県で確認します。", "学校が給付金を代理受領した場合、保護者の現金入金に再計上しません。"],
    sections: [
      { h2: "二つの制度の対象経費を分ける", body: `文部科学省は高校生等奨学給付金を授業料以外の教育費向けの給付と案内し、就学支援金は授業料に充てる制度と説明します。2025年の通知では、都道府県の交付要綱等で、学校が奨学給付金を代理受領し授業料以外の費用と相殺できる旨を定めることにも言及します。実施条件、対象世帯、受領先は都道府県と学校で異なるため本人の通知で確かめます。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "文科省：高校生等奨学給付金の代理受領と相殺", href: "https://www.mext.go.jp/a_menu/shotou/career/05010502/1408866_00001.htm" }, { label: "文科省：2026年度の高校修学支援", href: "https://www.mext.go.jp/a_menu/shotou/mushouka/" }] },
      { h2: "学校の相殺と保護者への入金の架空例", body: "架空に4月の教材・学用品費が6万円、条件に合い2万円の奨学給付金が認定されたとします。学校が代理受領し教材費と相殺した書面で確認できれば、保護者の教材費現金支出は4万円、保護者の銀行への2万円入金はありません。一方、4月に6万円を払い7月に保護者へ2万円が実際に入金する方式なら、4月の現金は6万円必要です。額・月・制度の対象可否は架空です。" },
      { h2: "教育計算への差額入力", body: "学校相殺の本人通知が確定なら4月の教材費支払は6万円−2万円＝4万円、後日保護者入金方式なら4月は6万円支払い7月の入金後に2万円を現金へ戻します。[二つの教育期限](/tools/education-two-deadlines)は固定例で4月の請求や7月入金を入力できません。[教育資金の考え方](/tools/education)も説明ページなので、本人の支払日を日付付きの現金表へ先に記録し、将来の不足分だけを[目標金額と費用の計算](/tools/goal-cost)で現在価値の目標として試します。学校が相殺済みの案で4万円を払った後に給付2万円を積立初期資産へ再び足しません。就学支援金の授業料減額と今回の教材費給付も別の費目で照合します。" },
      { h2: "授業料向け支援との照合", body: "[高校の就学支援金](/guide/high-school-tuition-support-school-offset-vs-refund)は授業料の請求・還付を扱い、今回の奨学給付金は授業料以外の支出を扱います。両方の通知がある場合、対象費目・代理受領先・学校の請求残を別行へ記録します。給付の名称だけで住居費や一般生活費の自由現金とみなさず、実際の支払先を確認します。" },
    ],
    faqs: [{ q: "就学支援金と奨学給付金は同じ費用に二度使えますか？", a: "就学支援金は授業料、奨学給付金は授業料以外の教育費への支援です。学校の請求書と都道府県の認定通知で対象費目を分けてください。" }],
    relatedGuides: ["high-school-tuition-support-school-offset-vs-refund", "school-fees-staggered-payments", "student-rental-deposit-vs-living-cost-goal"],
  }),
  guide({
    slug: "flat35-fixed-vs-percentage-origination-fee-cash",
    metaTitle: "フラット35の定額・定率手数料｜契約時現金と返済月額を比較",
    metaDescription: "定額型と定率型で借入時の融資手数料と借入金利が異なり得る。住宅金融支援機構の説明に沿い、諸費用と毎月返済を同じ契約条件で検算する。",
    h1: "月々の返済額が低い住宅ローンは、購入時の現金も少なく済む？",
    intro: "フラット35の取扱金融機関には融資手数料の定額型・定率型があり、借入時の現金と返済期間中の条件は別です。金融機関の見積書から諸費用と返済予定表を揃え、当初月額だけで選ばないようにします。",
    systemCheck: [{ topic: "フラット35取扱商品の定額型・定率型の融資手数料と金利の違い", lastConfirmed: "2026-12-03", source: "住宅金融支援機構：金融機関と商品タイプの選択", sourceUrl: "https://www.flat35.com/loan/karikae/choice.html" }],
    conclusion: ["二方式の手数料額と支払時点を金融機関で確認します。", "同じ借入額・期間・返済方法の月額を比較します。", "手数料を自己資金と借入金の双方から二度支出しません。"],
    sections: [
      { h2: "手数料が少ない案の金利も確認", body: `住宅金融支援機構は融資手数料に定額型と定率型があり、一般的に定額型の借入時諸費用は少なく、定率型の借入金利が低い傾向と説明します。ただし実際の金利・手数料、対象費用を借入額に含められるかは金融機関・商品で異なります。諸費用の少なさや低い金利だけで総支払額を決めず、同じ前提の正式見積りを比較します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "住宅金融支援機構：融資手数料の定額型・定率型", href: "https://www.flat35.com/loan/karikae/choice.html" }] },
      { h2: "購入月と一年後の架空比較", body: "架空の同じ借入条件について、A案の契約時手数料5万円・月返済11万円、B案の契約時手数料60万円・月返済10万6,000円と仮定します。購入月に別途必要な手数料現金差は55万円、月額差は4,000円です。12か月の返済差額は4万8,000円であり、初年の現金だけならB案は手数料差のほうが大きくなります。この金額は実商品見積りではなく、借入額・総返済額・物価価値や借換え可能性まで比較した結論でもありません。" },
      { h2: "計算機の自己資金と月額を二段で", body: "上の架空A/B案の契約時手数料差55万円は購入日の現金で比較し、月返済差4,000円は金融機関の予定表の開始月以降にだけ反映します。[住宅購入の頭金](/guide/housing-down-payment-deadline)で自己資金を確定した後、手数料を借入金へ含めた案なら返済予定表に反映済みなので、同じ融資手数料を自己資金からも引く二重支出を避けます。[積立変更](/tools/contribution-changes)は固定例で返済開始月を直接入力できず、[目標金額と費用の計算](/tools/goal-cost)の拠出変更は開始から整数年後です。手数料を払う月と返済開始月の現金は別表で確認し、12か月の月返済差4万8,000円だけで契約全期間の優劣を決めません。" },
      { h2: "金利引下げ期間と比較範囲", body: "[フラット35Sの引下げ終了](/guide/flat35s-rate-discount-end-monthly-budget)が関係する契約なら、当初と終了後の両方の返済額を本人の予定表で比較します。融資手数料だけを比較して検査費用・保険料・登記費用を同額と決めつけず、金融機関の見積明細に従います。返済月額差を積立額から控除したあとに、同じ差額を運用資産の一時支出として重ねません。" },
    ],
    faqs: [{ q: "定額型なら総支払額が必ず少なくなりますか？", a: "借入時の手数料と契約金利・返済期間が異なり得ます。同じ借入条件で本人の正式見積り・返済予定表を比較してください。" }],
    relatedGuides: ["flat35s-rate-discount-end-monthly-budget", "housing-down-payment-deadline", "first-mortgage-debit-after-disbursement-cash"],
  }),
  guide({
    slug: "care-insurance-share-certificate-august-budget",
    metaTitle: "介護保険負担割合証の8月更新｜サービス費と食費を別計算",
    metaDescription: "負担割合証の有効期間と新しい割合を本人の証書で確認。8月からサービス費の自己負担が変わる場合の現金差を月別に計算する。",
    h1: "前年と同じ介護サービスなら、8月以降も同じ請求額？",
    intro: "介護保険サービスの本人負担割合は、本人の負担割合証に記載されます。新しい証書が届いたときは適用期間と割合を確認し、同じサービス内容でも請求額が変わる場合に取り崩し予算を更新します。",
    systemCheck: [{ topic: "2026年8月からの介護保険負担割合証の有効期間と記載割合（新宿区の例）", lastConfirmed: "2026-12-03", source: "新宿区：2026年度の介護保険負担割合証発送案内", sourceUrl: "https://www.city.shinjuku.lg.jp/fukushi/kaigo02_002031.html" }],
    conclusion: ["新しい証書の有効期間と負担割合を確認します。", "サービス費だけに割合を適用し、食費・居住費の別請求を残します。", "高額介護サービス費の入金見込は請求月へ先取りしません。"],
    sections: [
      { h2: "8月の切替は本人の証書が基準", body: `新宿区は令和8年8月1日から翌年7月31日までの負担割合証を案内し、介護サービス利用時の1割・2割・3割を証書に記載すると説明しています。これは区の2026年度案内であり、誰でも割合が変更されるという意味ではありません。住所地の保険者が送付する本人の証書とサービス利用明細で、適用月・割合・対象範囲を確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "新宿区：2026年度の負担割合証", href: "https://www.city.shinjuku.lg.jp/fukushi/kaigo02_002031.html" }, { label: "厚生労働省：介護サービス利用料と別請求", href: "https://www.kaigokensaku.mhlw.go.jp/commentary/fee.html" }] },
      { h2: "割合が変わった架空の二か月", body: "架空に保険適用サービス費が毎月20万円で、本人の証書が7月まで1割、8月から2割に変わったとします。高額介護サービス費などの後日調整前なら、対象サービスの本人負担は7月2万円、8月4万円です。食費・居住費が月8万円なら請求合計の単純例は7月10万円・8月12万円で、8万円にも2割を掛けません。実際の負担額、限度額、食費等は本人明細で確認します。" },
      { h2: "取り崩しの切替月", body: "架空例の7月請求はサービス費2万円＋食費・居住費8万円＝10万円、8月は4万円＋8万円＝12万円です。[取り崩し計算](/tools/withdrawal)は最初の月の取崩額を物価仮定で変えるだけで、負担割合証の8月適用や後日の給付入金を指定できません。他の収入・支出が同じなら7月まで月10万円、8月以降月12万円を別々の仮案で試し、後半の開始資産は前半に払った分を差し引いた残高とします。8月の差2万円を月額に含めたうえで同じ2万円を一時支出へ重ねず、食費・居住費8万円にも介護サービス負担割合を掛けません。実際の請求・還付は本人の証書と明細で更新します。" },
      { h2: "上限超過分の支給と混同しない", body: "[高額介護サービス費の後日支給](/guide/high-cost-long-term-care-refund-vs-monthly-cash)の適用や支払時期は本人条件と保険者の通知で確認します。負担割合証の2割を施設請求の全項目に掛けたり、還付見込を8月の支払前現金へ前倒ししたりしません。[施設費用の明細](/guide/care-facility-fee-vs-meals-housing-retirement-cash)と合わせて照合します。" },
    ],
    faqs: [{ q: "負担割合が2割なら施設の食費も2割負担ですか？", a: "負担割合証は介護保険サービスの本人負担割合を示します。食費・居住費などは別の費用として施設明細を確認してください。" }],
    relatedGuides: ["high-cost-long-term-care-refund-vs-monthly-cash", "care-facility-fee-vs-meals-housing-retirement-cash", "withdrawal-cash-buffer"],
  }),
];
