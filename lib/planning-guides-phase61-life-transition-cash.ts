import type { GuidePage } from "./guide-pages";
import { NISA_SYSTEM_DISCLAIMER } from "./nisa";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "通知で照合する項目", recommendFor: draft.conclusion });

// The dates and amounts are hypothetical cash-flow inputs, not benefit awards,
// financing approvals, insurance premiums, or future return assumptions.
export const PHASE61_LIFE_TRANSITION_CASH_GUIDES: GuidePage[] = [
  guide({
    slug: "scholarship-pause-after-leave-returned-deposit-cash",
    metaTitle: "休学後の奨学金振込と返金｜教育費の自由現金に算入しない",
    metaDescription: "休学中のJASSO奨学金休止と復学時の再開を正式通知で確認。休学後の誤振込を返金予定金として分け、月別の生活費不足を計算する。",
    h1: "休学後に奨学金が振り込まれたら、その月の生活費に使える？",
    intro: "休学や復学に伴う奨学金の休止・復活は、在籍校を通じた手続きと実際の振込状況で確認します。休学後に振り込まれた額があっても、返金が必要な入金を教育資金の自由現金へ加えると不足を隠します。",
    systemCheck: [{ topic: "JASSO奨学金の休学時休止・復学時復活と休学後振込分の返金", lastConfirmed: "2026-12-03", source: "JASSO：奨学金の休止・復活（休学・復学）", sourceUrl: "https://www.jasso.go.jp/shogakukin/saiyochu/todokede/kyushi.html" }],
    conclusion: ["学校の奨学金窓口で休止・復活の手続きと対象月を確認します。", "返金が必要な振込を当月の自由現金に含めません。", "復学後の入金再開は実際の通知・通帳で確認します。"],
    sections: [
      { h2: "振込があっても返金対象になり得る", body: `JASSOは休学時に学校の窓口へ連絡して奨学金の振込を止める手続きを案内し、休止手続き前に休学後の振込があった場合は学校の指示に従って速やかに返金するよう説明しています。復学時は学校を通じた復活手続きを確認します。貸与・給付の種別、対象月と実際の扱いは本人の学校・JASSOの通知を優先します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "JASSO：休止・復活の手続きと返金", href: "https://www.jasso.go.jp/shogakukin/saiyochu/todokede/kyushi.html" }] },
      { h2: "入金と使える現金を分ける架空例", body: "架空に9月休学後、手続きの遅れで10月に4万円が振り込まれ、学校から全額返金を指示されたとします。10月の家賃6万円に対し、4万円を自由現金として差し引いて不足を2万円にしてはいけません。他の現金収入がなければ10月の家賃不足は6万円です。4万円の入金と4万円の返金を別行に記録し、返金期日は学校の指示で確かめます。" },
      { h2: "復学と再開も別の月に", body: "架空に翌年4月復学、5月に振込再開が本人の明細で確認できたなら、4月の家賃6万円と別途の学費は5月の入金を引く前に現金で確保します。5月の入金が仮に4万円でも、その4万円は4月の支払日に遡って使えません。再開月と金額は本人の採用条件・手続きで異なります。[教育資金の考え方](/tools/education)と[二つの教育期限](/tools/education-two-deadlines)は静的な説明・固定例で、4月と5月の本人請求や奨学金入金を入力する画面ではありません。月別現金表で支払順を確認し、将来の不足額だけを[目標金額と費用の計算](/tools/goal-cost)で現在価値の目標として試します。返金対象の10月4万円をその目標の初期資産へ足しません。" },
      { h2: "資産・負債を二度動かさない", body: "返金対象の4万円を元手の積立と生活費の両方へ割り当てず、返金後の預金を起点にします。奨学金が貸与なら今後の返還負担は別途管理し、同じ4万円を返金と卒業後返還の両方で元本へ残しません。[下宿の初期費用と家賃](/guide/student-rental-deposit-vs-living-cost-goal)と合わせ、住居費そのものを投資資産から二度引かないよう確かめます。" },
    ],
    faqs: [{ q: "休学後に振り込まれた奨学金は自動的にそのまま受け取れますか？", a: "休止手続き前に休学後の振込があった場合、JASSOは学校の指示による返金を案内しています。本人の対象月と返金方法を学校へ確認してください。" }],
    relatedGuides: ["student-rental-deposit-vs-living-cost-goal", "scholarship-grant-vs-loan-budget", "school-fees-staggered-payments"],
  }),
  guide({
    slug: "bridge-loan-construction-progress-vs-final-mortgage-cash",
    metaTitle: "注文住宅のつなぎ融資｜着工・中間金と本融資の現金を分ける",
    metaDescription: "工事代金の支払時期とフラット35の資金受取時期を別に確認。つなぎ融資元本を本融資の受取と二重に資産計上せず、利息・手数料も契約で点検。",
    h1: "本融資が承認されれば、着工金や中間金に現金は要らない？",
    intro: "注文住宅では工事着手時や中間時点の支払が、住宅ローンの最終的な資金受取より先になる場合があります。つなぎ融資は取扱金融機関の別契約で、利用可否や利息・手数料は本人の商品条件に左右されます。",
    systemCheck: [{ topic: "フラット35の竣工後受取と、取扱金融機関によるつなぎ融資", lastConfirmed: "2026-12-03", source: "住宅金融支援機構：フラット35金融機関情報のつなぎ融資説明", sourceUrl: "https://www.simulation.jhf.go.jp/flat35/kinri/index.php/rates/view/1202/2/" }],
    conclusion: ["工事契約の着工金・中間金・残金の各期限を確認します。", "本融資とつなぎ融資の実行日・返済日を別契約で確認します。", "元本精算後の手取りと利息・手数料を別に記録します。"],
    sections: [
      { h2: "本融資の前に工事代金が発生する", body: `住宅金融支援機構のフラット35金融機関情報は、工事代金の一部精算等のため本融資の資金受取前に金融機関が提供するローンを「つなぎ融資」と説明します。フラット35の受取は住宅の竣工・物件検査合格・借入契約手続後で、つなぎ融資の取扱いや条件は金融機関ごとに異なります。承認見込みだけで中間金の現金化を確定しません。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "住宅金融支援機構：つなぎ融資の取扱いと受取時期", href: "https://www.simulation.jhf.go.jp/flat35/kinri/index.php/rates/view/1202/2/" }, { label: "フラット35：リノベの中間支払とつなぎ融資例", href: "https://www.flat35.com/loan/lineup/reno/procedure01.html" }] },
      { h2: "三つの支払月を追う架空例", body: "架空に1月に着工金400万円、3月に中間金600万円、6月に引渡し後の本融資を受ける工事契約を考えます。取扱銀行の別契約でつなぎ融資400万円と600万円が各支払日より前に実行されると正式確認できた場合、1月・3月に工事業者へ計1,000万円を支払えます。融資未承認なら不足1,000万円は解消しません。6月の本融資からつなぎ元本1,000万円を精算する案では、この1,000万円を6月の新たな自由現金にも加えません。" },
      { h2: "元本・利息・諸費用は別の行", body: "つなぎ融資の利息支払日、事務手数料、印紙等、6月の本融資から差し引かれる額は本人契約で確認します。1月・3月の1,000万円を『頭金として自己資金で払った額』と記録し、6月に同額を借入金として再び自由資産へ加えると二重です。実際に自己資金を払う場合だけ、その月の現金減少として別案を作ります。" },
      { h2: "計算機に入れるのは使える差額", body: "1月の着工金400万円と3月の中間金600万円を本人契約の実行日・業者支払日で二行に分け、つなぎ融資が支払前に実行されなければその月の不足は自己資金等で別途確保します。[二目標の計算](/tools/two-goals)は年単位の期限・積立予算を試すもので、1月・3月の融資実行や6月本融資の元本精算を月ごとに入力できません。業者への1,000万円をつなぎ融資で払った案なら[住宅購入の頭金](/guide/housing-down-payment-deadline)へ同じ1,000万円を自己資金として重複計上せず、6月の本融資から精算した後の自由現金も1,000万円増えたと扱いません。利息と手数料は本人の契約支払月へ別記し、[初回住宅ローン引落し](/guide/first-mortgage-debit-after-disbursement-cash)を本融資後の予定表で確認します。" },
    ],
    faqs: [{ q: "つなぎ融資は本融資の承認と同時に自動実行されますか？", a: "別の取扱商品・契約です。取扱いの有無、審査、実行日、精算方法、費用を金融機関で確認してください。" }],
    relatedGuides: ["housing-down-payment-deadline", "first-mortgage-debit-after-disbursement-cash", "property-acquisition-tax-after-home-purchase-cash"],
  }),
  guide({
    slug: "retirement-health-insurance-first-premium-due-date",
    metaTitle: "退職後の任意継続健康保険｜初回納付と月額予算を分ける",
    metaDescription: "協会けんぽの任意継続の申出期限・初回納付書・毎月の納期を確認。退職直後の生活費と保険料を重複なく取り崩し試算に渡す。",
    h1: "退職後の健康保険料は、最初の年金入金まで後回しにできる？",
    intro: "退職後に任意継続を選べるか、国民健康保険や家族の被扶養者との条件比較が必要です。協会けんぽの任意継続では申出期限と初回納付期限が別にあり、実際の納付書が届いた時点で月別現金計画を更新します。",
    systemCheck: [{ topic: "協会けんぽ任意継続の加入申出期限・初回保険料と月次納期限", lastConfirmed: "2026-12-03", source: "全国健康保険協会：任意継続保険料の納付方法", sourceUrl: "https://www.kyoukaikenpo.or.jp/benefit/voluntary_continuation/001/" }],
    conclusion: ["加入先と資格・申出期限を本人の保険者で確認します。", "初回納付書の期限とその後の毎月の納付を区別します。", "給与明細の控除と退職後の保険料の対象月を照合します。"],
    sections: [
      { h2: "申出と納付は別の期限", body: `協会けんぽの任意継続は、条件を満たす場合に退職日の翌日から20日以内の資格取得申出を案内しています。初回保険料は資格情報のお知らせに同封される納付書の期限で、以後は原則毎月10日が納期限です。初回を正当な理由なく期限内に納めなければ資格が取り消される旨も案内されています。これは協会けんぽの条件であり、別の保険者・国民健康保険の金額や日付へ流用しません。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "協会けんぽ：初回・毎月の納付期限", href: "https://www.kyoukaikenpo.or.jp/benefit/voluntary_continuation/001/" }, { label: "協会けんぽ：加入条件と申出期限", href: "https://www.kyoukaikenpo.or.jp/faq/voluntary_continuation/002/index.html" }] },
      { h2: "退職翌月の架空の現金表", body: "架空に3月末で退職、4月に初回の納付書額が仮に2万5,000円で期限が指定され、5月も同額を払う条件とします。生活費が月20万円で収入がないなら、4月・5月の現金支出はそれぞれ22万5,000円で二か月合計45万円です。実際の初回納付の対象月・額・期限は納付書で確認し、2万5,000円を協会けんぽの標準額としません。" },
      { h2: "取り崩し月額へ一度だけ渡す", body: "上の架空例で4月と5月の生活費20万円＋保険料2万5,000円がそれぞれ確定したなら、[取り崩し計算](/tools/withdrawal)の最初の月額22万5,000円で長期の仮案を試せます。同じ保険料を「別の一時支出」へもう一度入力しません。ただし初回納付書が二か月分の一括請求なら、4月の支払現金は例の22万5,000円とは異なるため、納付書の対象月・期限を別表で確認します。計算機の一時支出は指定年の最初の月に一度だけで、本人の初回納付書の期限を直接入力できません。退職前給与明細の控除対象月と退職後の保険料対象月も照合し、同じ月を二重の保険料と誤認しません。" },
      { h2: "加入先を決めた後に数字を入れ替える", body: "国民健康保険、家族の被扶養者、任意継続は資格と保険料が異なります。加入先が決まる前に一律の料率・将来負担を固定せず、本人の見積りと通知を優先します。[退職後の住民税](/guide/resident-tax-after-retirement-next-june-cash)は別の納付項目として、[年金開始前の不足](/guide/retirement-income-start-gap)と合わせて支払月を確認します。" },
    ],
    faqs: [{ q: "初回保険料の期限は申出から一律20日後ですか？", a: "20日は協会けんぽの加入申出期限です。初回保険料は本人に届く納付書の期限を確認してください。" }],
    relatedGuides: ["resident-tax-after-retirement-next-june-cash", "retirement-income-start-gap", "withdrawal-cash-buffer"],
  }),
];
