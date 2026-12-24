import type { GuidePage } from "./guide-pages";
import { NISA_SYSTEM_DISCLAIMER } from "./nisa";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "本人の通知で確認すること", recommendFor: draft.conclusion });

// Dates and figures are fictitious cash-flow inputs, not statutory benefit
// amounts, local tax estimates, pension awards, or return projections.
export const PHASE63_INVOICE_VS_BENEFIT_GUIDES: GuidePage[] = [
  guide({
    slug: "high-school-tuition-support-school-offset-vs-refund",
    metaTitle: "高校の就学支援金｜学校の授業料相殺と後日還付の現金差",
    metaDescription: "令和8年度の文科省資料で就学支援金の授業料充当を確認。学校の先引き・先払い後還付を区別し、授業料以外の費用を月別に計画する。",
    h1: "高校の就学支援金は、保護者の口座に毎月入金される？",
    intro: "高校の就学支援金は授業料に充てられる制度です。学校が就学支援金相当額を差し引いて請求するか、授業料を先に徴収し後で還付するかで、保護者の支払月の現金が変わります。学校の請求・認定通知を優先します。",
    systemCheck: [{ topic: "2026年度の高校就学支援金の授業料充当と還付方式", lastConfirmed: "2026-12-03", source: "文部科学省：令和8年改正法施行に関する通知", sourceUrl: "https://www.mext.go.jp/a_menu/shotou/career/05010502/1408866_00004.htm" }],
    conclusion: ["学校が先引きか後日還付か請求書で確認します。", "授業料以外の学校費用は別の支払として記録します。", "就学支援金を家計の現金入金と授業料減額に二重計上しません。"],
    sections: [
      { h2: "制度の支払先と学校の請求方法", body: `文部科学省の令和8年改正法施行通知では、就学支援金を授業料債権に充て、相当額を先に差し引いて徴収することを基本とし、学校が授業料徴収後に相当額を還付する方式も想定しています。制度対象・認定額や具体的な徴収・還付時期は学校と都道府県で確認します。就学支援金を保護者の毎月の自由現金と決めつけません。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "文部科学省：2026年度就学支援金の相殺・還付方式", href: "https://www.mext.go.jp/a_menu/shotou/career/05010502/1408866_00004.htm" }, { label: "文部科学省：就学支援金Q&A", href: "https://www.mext.go.jp/a_menu/shotou/mushouka/1342600.htm" }] },
      { h2: "先引きと後日還付の架空比較", body: "架空に4月の授業料請求が12万円で本人の支援認定相当額が9万円なら、先引き方式では4月の授業料現金は3万円です。一方、学校が4月に12万円全額を徴収し7月に9万円を還付する方式なら、4月に12万円の現金を用意し7月の入金が9万円です。どちらも授業料の最終的な本人負担は3万円という仮定ですが、4月の必要現金は9万円違います。実際の額・還付日は学校通知で確認します。" },
      { h2: "生活費に使う入金と学校での充当を区別", body: "先引きの9万円は保護者が受け取る預金9万円ではありません。先引きなら4月に3万円を支払い、後日還付なら4月に12万円を払い7月の9万円を入金確認後に一度だけ現金へ戻す、と月別に記録します。4月に支援分9万円を家計収入へ加えたり、後日還付の7月入金を4月へ前倒ししたりしません。[教育費の複数支払月](/guide/school-fees-staggered-payments)で学校の請求日を確認します。[二つの期限](/tools/education-two-deadlines)は10年後・16年後の固定例で暦日の入力欄はないため、4月と7月の現金は別の家計表で管理します。" },
      { h2: "授業料以外をゼロにしない", body: "教材、通学、制服、学校行事等は学校の別の請求に従います。上の架空例で4月の授業料が先引き3万円、同月の教材費が仮に2万円なら必要現金は計5万円です。後日還付方式なら4月は授業料12万円＋教材費2万円で14万円、7月の還付9万円を4月の現金へ先取りしません。[教育資金の逆算](/tools/education)は学費月を直接入力する画面ではないため、各月の支払は別の現金表で確認し、将来の不足分を試す場合は現在価値で一度ずつ入力します。大学のJASSO給付や入学前の併願校費用は別制度・別時期で、同じ学校の支援決定額を別制度の入金へ流用しません。" },
    ],
    faqs: [{ q: "就学支援金は授業料以外の支払にも自動で使えますか？", a: "就学支援金は授業料に充てられます。授業料以外の学校費用と学校の請求方式を別に確認してください。" }],
    relatedGuides: ["school-fees-staggered-payments", "tuition-before-grant-reimbursement", "exam-fees-two-schools-before-scholarship"],
  }),
  guide({
    slug: "property-tax-january-owner-vs-sale-settlement-cash",
    metaTitle: "固定資産税の1月1日所有者と売買精算｜通知先と現金を分ける",
    metaDescription: "年途中の住宅取得後に届く固定資産税通知の年度と、売買契約での当事者間精算を区別。翌年度の納税と投資余力を月別に確認する。",
    h1: "年の途中で家を買えば、その年の固定資産税通知が買主へ届く？",
    intro: "固定資産税の納税義務者は年初の所有者で判定されますが、売買契約で引渡し日に当事者間の清算金をやりとりする場合があります。税の通知先と契約上の清算金は別の現金です。",
    systemCheck: [{ topic: "固定資産税の1月1日所有者と年度内取得時の通知（東京都の例）", lastConfirmed: "2026-12-03", source: "東京都主税局：固定資産税・都市計画税Q&A", sourceUrl: "https://www.tax.metro.tokyo.lg.jp/shitsumon/real_estate/o" }],
    conclusion: ["納税通知の名義・課税年度を自治体で確認します。", "売買契約の精算金と税務上の納付を別の欄に置きます。", "翌年の税額・納期限は本人通知で更新します。"],
    sections: [
      { h2: "1月1日の所有者への課税", body: `東京都主税局のQ&Aは、1月1日に課税台帳へ所有者として登録されている人を当該年度の納税義務者とし、1月2日以降の取得ならその年度の納税通知は買主へ送付しないと説明しています。売主と買主の売買契約上の清算金は、都税への納付とは別の取決めです。所在地の自治体と契約書を確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "東京都主税局：1月1日所有者と年度内取得", href: "https://www.tax.metro.tokyo.lg.jp/shitsumon/real_estate/o" }] },
      { h2: "売買月と翌年の架空の現金表", body: "架空に7月に中古住宅を買い、契約の当事者間清算金として買主が売主へ6万円を決済で支払い、翌年度の納税通知で仮に年12万円の税が確定したとします。7月の6万円は売主への契約上の支出、翌年度の12万円は本人宛ての納税です。7月に6万円払ったから翌年分の税が6万円減るとは扱いません。いずれも実物件の税額ではありません。" },
      { h2: "月次予算と通知の支払月", body: "翌年度の税12万円を毎月1万円ずつ現金で準備する仮案なら、投資へ回す月額は家計の余力から1万円を差し引きます。納付月には準備済み預金から支払い、投資資産の一時支出にも同じ12万円を載せません。[積立変更](/tools/contribution-changes)は固定例の説明で本人の納期や月額を直接入力できず、[目標金額と費用の計算](/tools/goal-cost)の月額変更は開始から整数年後です。7月の売主への清算金6万円と翌年度の税12万円も別の支出なので、納付月は通知書を見て月別の現金表で確かめます。[住宅の年払い費用](/guide/annual-housing-cost-vs-monthly-plan)でも同じ原則です。" },
      { h2: "別の取得税・売却代金とも混ぜない", body: "[不動産取得税](/guide/property-acquisition-tax-after-home-purchase-cash)は一回の取得に係る別の税です。契約時の清算金、当年度の通知、翌年度の納税予定を三つの列に分けます。売却する側も税務上の納税義務と売買契約の清算金を同じ入金として二重に数えず、契約書・自治体通知で確認します。" },
    ],
    faqs: [{ q: "買主が売主へ精算金を払うと税務上の納税義務者が変わりますか？", a: "当事者間の契約清算と1月1日現在の課税台帳による納税義務は別です。所在地の自治体と売買契約で確認してください。" }],
    relatedGuides: ["property-acquisition-tax-after-home-purchase-cash", "annual-housing-cost-vs-monthly-plan", "housing-down-payment-deadline"],
  }),
  guide({
    slug: "working-pension-annual-revision-october-vs-december-deposit",
    metaTitle: "在職定時改定の10月分と12月入金｜老後収入を先取りしない",
    metaDescription: "65歳以降に厚生年金へ加入して働く場合の在職定時改定を、対象条件・10月分改定・12月受取で整理。本人の通知額で月次取り崩し不足を更新する。",
    h1: "働いて年金額が改定されるなら、9月の生活費もすぐ増える？",
    intro: "老齢厚生年金を受けながら一定条件で厚生年金へ加入して働く人の在職定時改定は、対象月の年金額と口座への入金月が異なります。給与、在職老齢年金による支給停止、税等控除もあるため、改定の仕組みだけで手取り増を決めません。",
    systemCheck: [{ topic: "在職定時改定の対象者、10月分改定と12月受取", lastConfirmed: "2026-12-03", source: "日本年金機構：60歳以降も勤める場合の年金FAQ", sourceUrl: "https://www.nenkin.go.jp/section/faq/jukyu/seido/rourei/rourei-kousei/zenpan/20140421-09.html" }],
    conclusion: ["対象となる加入状況と本人の改定通知を確認します。", "10月分の改定と12月の実振込を異なる月に置きます。", "増額見込みを税控除後の手取りや支給停止額と混同しません。"],
    sections: [
      { h2: "改定対象と入金月は別", body: `日本年金機構は、9月1日の基準日に厚生年金保険に加入する65歳以上70歳未満の老齢厚生年金受給者について、前年9月から当年8月の加入期間を反映した在職定時改定を説明します。改定は10月分から、受取は通常12月分からです。加入・受給条件や9月1日前後の例外は本人の年金記録で確認し、将来の増額をここで推定しません。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "日本年金機構：在職定時改定の対象と入金月", href: "https://www.nenkin.go.jp/section/faq/jukyu/seido/rourei/rourei-kousei/zenpan/20140421-09.html" }] },
      { h2: "9月から12月までの架空例", body: "架空に月の生活費不足が8万円で、本人の改定後の実振込増分が仮に月5,000円と通知で確定した場合を考えます。9月・10月・11月に新しい5,000円が口座へ入金済みとはしません。12月の偶数月振込で対象月分が反映される場合、振込明細に示された実額を確認し、その月の現金表で扱います。5,000円は年金制度の計算結果でも本人の受給額でもありません。" },
      { h2: "取り崩し計算の二つの区間", body: "[取り崩し計算](/tools/withdrawal)は一つの「最初の月の取崩額」を入力し、年金の隔月入金や12月からの改定を自動で切り替えません。改定前の不足8万円と、通知後に手取りの月平均が仮に5,000円増え他の条件が同じ場合の不足7万5,000円を別々の開始月額で試します。後半の開始資産は前半に取崩した残りへ置き換え、12月にまとめて振り込まれた年金を毎月の収入と初期資産の双方へ満額計上しません。11月の生活費を12月入金へ前倒しせず、実際の振込日と口座残高は別の現金表で確認します。" },
      { h2: "在職老齢年金と二重に計上しない", body: "給与と老齢厚生年金の関係で[在職老齢年金](/guide/working-pension-earnings-adjustment-cashflow)の支給停止が生じ得ます。在職定時改定の増額分を、年金振込通知に既に反映された実入金へもう一度加えません。[偶数月の年金入金](/guide/pension-bimonthly-cashflow-vs-monthly-withdrawal)では平均月額と実際の現金を分けます。" },
    ],
    faqs: [{ q: "在職定時改定の10月分は10月に銀行入金されますか？", a: "日本年金機構は10月分からの改定、通常12月受取分からの反映を説明しています。本人の振込通知で実額と日付を確認してください。" }],
    relatedGuides: ["working-pension-earnings-adjustment-cashflow", "pension-bimonthly-cashflow-vs-monthly-withdrawal", "retirement-income-start-gap"],
  }),
];
