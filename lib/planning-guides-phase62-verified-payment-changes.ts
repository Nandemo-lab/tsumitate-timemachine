import type { GuidePage } from "./guide-pages";
import { NISA_SYSTEM_DISCLAIMER } from "./nisa";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "正式通知で確認する項目", recommendFor: draft.conclusion });

// Figures are hypothetical cash-flow inputs, not benefit entitlements,
// contractual repayment schedules, insurance caps, or return projections.
export const PHASE62_VERIFIED_PAYMENT_CHANGE_GUIDES: GuidePage[] = [
  guide({
    slug: "grant-scholarship-enrollment-report-missed-deposit",
    metaTitle: "給付奨学金の在籍報告未提出｜振込停止中の学費と家賃",
    metaDescription: "JASSO在籍報告の未提出による振込停止を、休学の休止や一時的な入金遅れと区別。本人通知を確認し、月別の学費・住居費を計画する。",
    h1: "在籍報告が遅れた月の給付奨学金を後で必ず受け取れる？",
    intro: "給付奨学金の在籍報告が期限までに提出されないと、振込が止まる場合があります。後から報告して再開しても、停止していた月が予定の総支給月数から減ることがあるため、確定していない追加入金を家賃へ先に充てません。",
    systemCheck: [{ topic: "給付奨学金在籍報告未提出時の振込停止と総支給月数", lastConfirmed: "2026-12-03", source: "JASSO：在籍報告", sourceUrl: "https://www.jasso.go.jp/shogakukin/saiyochu/kyufu/zaisekihoukoku.html" }],
    conclusion: ["本人の在籍報告期限・提出状態を学校とJASSOで確認します。", "停止月の給付を遡及確定の現金にしません。", "休学による休止とは異なる通知区分を確認します。"],
    sections: [
      { h2: "未提出による停止と休学の休止は異なる", body: `JASSOは在籍報告を期限までに提出しない場合に給付奨学金の振込を止め、追って提出して再開しても停止期間が予定の総月数から減る場合があると案内します。休学時の休止とは取扱いが異なります。本人に適用された停止期間・再開時期は学校窓口と通知で確かめ、未提出分が一括で戻ると決めつけません。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "JASSO：在籍報告未提出と支給月数", href: "https://www.jasso.go.jp/shogakukin/saiyochu/kyufu/zaisekihoukoku.html" }, { label: "JASSO：未提出時のFAQ", href: "https://www.jasso.go.jp/faq/shogakukin/saiyochu/zaisekihokoku/1216283_5232.html" }] },
      { h2: "停止した月を埋める架空の現金表", body: "架空に4月の在籍報告を失念し、5月の給付3万円が停止、家賃7万円・学費2万円が同月に必要なら、5月の支出9万円から未入金の3万円を差し引きません。他の入金がなければ5月に9万円の現金が要ります。6月に報告し7月から3万円が再開すると本人通知で確認できた案でも、5月分の3万円を7月に加算するかどうかは通知なしに決められません。" },
      { h2: "計算機へ渡す不足分", body: "5月の家賃7万円＋学費2万円＝9万円を本人の支払日へ置き、停止中の未入金3万円を差し引きません。7月に再開の通知と実入金3万円が確認できても、その3万円で既に払った5月の9万円が当日に減ったことにはしません。[二つの教育期限](/tools/education-two-deadlines)は10年後・16年後の固定例で5月や7月の本人請求・振込を入力できず、[教育資金の考え方](/tools/education)も説明ページです。月別の現金表を先に作り、将来不足の逆算だけを[目標金額と費用の計算](/tools/goal-cost)へ現在価値と年数で渡します。止まった月の給付を確定収入として初期資産へ足しません。" },
      { h2: "休学の返金案と分けて記録", body: "[休学後に振り込まれた奨学金](/guide/scholarship-pause-after-leave-returned-deposit-cash)は返金が必要になる可能性を扱います。在籍報告未提出は停止中の未入金と総支給月数の扱いが論点です。二つを同時に『後日必ず入る給付』として重ねたり、同じ家賃を現金支出と運用資産の一時引出しへ二重に置いたりしません。" },
    ],
    faqs: [{ q: "後日報告すれば停止中の全月分が必ず追給されますか？", a: "JASSOは停止期間が支給予定総月数から減る場合があると案内しています。本人の通知と学校で対象月を確認してください。" }],
    relatedGuides: ["scholarship-pause-after-leave-returned-deposit-cash", "student-rental-deposit-vs-living-cost-goal", "scholarship-grant-vs-loan-budget"],
  }),
  guide({
    slug: "flat35s-rate-discount-end-monthly-budget",
    metaTitle: "フラット35S金利引下げ終了｜返済予定表の切替月と積立余力",
    metaDescription: "期間限定の金利引下げ終了後の返済月額を当初月額と分ける。住宅金融支援機構の制度資料と本人の返済予定表で積立可能額を更新する。",
    h1: "フラット35Sの当初返済額を、老後まで同じ月額としてよい？",
    intro: "フラット35Sの金利引下げは対象住宅と契約条件に基づく一定期間の制度です。引下げが終わる月以降の返済予定を当初月額から独立して読み、教育費など同時期の支出と家計余力を比較します。",
    systemCheck: [{ topic: "フラット35Sの期間限定の金利引下げと終了後返済例", lastConfirmed: "2026-12-03", source: "住宅金融支援機構：フラット35S", sourceUrl: "https://www.flat35.com/loan/lineup/flat35s/" }],
    conclusion: ["契約で適用された金利引下げ期間を確認します。", "期間終了後の月額は本人の返済予定表で確認します。", "増分は支払開始月から投資予算へ一度だけ反映します。"],
    sections: [
      { h2: "制度の金利期間と本人の返済額", body: `住宅金融支援機構のフラット35S案内は、省エネルギー性等の要件に応じて当初一定期間の金利引下げを設け、終了後の返済額を分けて例示しています。制度メニュー、併用の有無、開始時期で本人の期間と金額は変わります。サイトの掲載例の金利や返済額を自分の借入条件として使わず、金融機関の返済予定表を優先します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "住宅金融支援機構：フラット35Sと期間別返済額", href: "https://www.flat35.com/loan/lineup/flat35s/" }] },
      { h2: "切替前後の架空の月別余力", body: "架空に本人の予定表で60回目までの返済が月10万円、61回目から月11万2,000円、住宅以外の支出を払った後の余力が月5万円とします。60回目までの投資余力は5万円でも、61回目以降は差額1万2,000円を引いた月3万8,000円です。金利や返済額は実際のフラット35S商品条件を表していません。61回目の支払日も本人の予定表で確認します。" },
      { h2: "積立変更は支払月に合わせる", body: "架空例の61回目が積立開始から61か月目にも当たるなら、[積立額の変更試算](/tools/goal-cost)で変更前月5万円、開始から5年後に変更、変更後月3万8,000円と置けます。返済開始と積立開始がずれているなら月番号を混同せず、本人の予定表と月別家計表で実際の変更時点を確かめます。[積立変更の説明](/tools/contribution-changes)には任意の支払月を直接入力できません。返済差額1万2,000円を積立額から引いたうえで、同じ額を投資残高の一時支出へ再度控除しません。[教育と住宅の二目標](/tools/two-goals)の期限は年単位なので、学費の納付月の現金も別に点検します。" },
      { h2: "管理費や保険更新とは独立", body: "住宅ローンが60回目まで月10万円、61回目から11万2,000円という架空例では、61回目の月だけに増分1万2,000円を一度引き、その後の各月も同じ月額差として継続します。例えば同月に修繕積立金が別途5,000円増える本人通知もあるなら、投資余力は5万円−1万2,000円−5,000円＝3万3,000円です。既に住宅費へ修繕増額を含む家計余力なら5,000円を再度引かず、保険更新や固定資産税の年払いも別の請求月へ置きます。金利切替分に管理費や税を含んだと決めず明細を照合し、[住宅の年払い費用](/guide/annual-housing-cost-vs-monthly-plan)と[住宅ローン初回引落し](/guide/first-mortgage-debit-after-disbursement-cash)の時点も分けます。" },
    ],
    faqs: [{ q: "フラット35Sの金利引下げは返済終了まで続きますか？", a: "フラット35Sは一定期間の金利引下げです。本人の契約メニューと返済予定表で終了月・その後の返済額を確認してください。" }],
    relatedGuides: ["annual-housing-cost-vs-monthly-plan", "first-mortgage-debit-after-disbursement-cash", "housing-repayment-start-vs-retirement-budget"],
  }),
  guide({
    slug: "high-cost-long-term-care-refund-vs-monthly-cash",
    metaTitle: "高額介護サービス費の払い戻し｜利用月の窓口現金と別に管理",
    metaDescription: "介護サービス自己負担が上限を超えた場合の支給を、利用月に入金済みの現金と混同しない。食費・居住費の対象外も確認して取り崩し額を計算。",
    h1: "高額介護サービス費の上限を超える請求は、利用月に現金不要？",
    intro: "介護サービスの自己負担が一定の上限を超えた場合に支給を受けられる制度でも、利用月の請求と後の支給決定・入金は別です。食費や居住費を対象のサービス自己負担へ混ぜず、本人の自治体・施設の明細で支払順序を確認します。",
    systemCheck: [{ topic: "高額介護サービス費の対象となる自己負担と所得区分による上限", lastConfirmed: "2026-12-03", source: "厚生労働省・介護サービス情報公表システム：サービス利用料", sourceUrl: "https://www.kaigokensaku.mhlw.go.jp/commentary/fee.html" }],
    conclusion: ["利用月のサービス自己負担・食費・居住費を請求書で分けます。", "支給額と入金月は自治体の通知で確認します。", "還付見込を先月の現金へ前倒しせず、二重計上を防ぎます。"],
    sections: [
      { h2: "サービス費と食費・居住費は計算範囲が違う", body: `厚生労働省の介護サービス情報公表システムは、介護サービス費の自己負担が所得に応じた上限を超えた場合の高額介護サービス費を案内し、施設では別に居住費・食費等の負担があると説明しています。限度額と対象額を「施設の請求総額」の上限と読み替えません。支給方法・申請・入金月は本人の市区町村と保険者の通知で確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "厚生労働省：介護サービス利用料と高額介護サービス費", href: "https://www.kaigokensaku.mhlw.go.jp/commentary/fee.html" }] },
      { h2: "請求と支給の架空の二か月", body: "架空に8月の介護サービス自己負担が7万円、食費・居住費が別に9万円、本人が後から受ける高額介護サービス費が2万円と通知で確認でき、入金は10月だったとします。8月に実際16万円を払う方式なら、その月の現金支出は16万円、10月の入金は2万円です。差引14万円を8月の窓口現金としません。2万円も上限額や給付の実例ではありません。" },
      { h2: "取り崩しの月額と入金後の残高", body: "架空例で8月にサービス費7万円＋食費・居住費9万円の16万円を払うなら、10月の還付2万円が確定していても8月の支払前現金は16万円必要です。[取り崩し計算](/tools/withdrawal)は一定の開始月額と指定年の初月の一時支出しか入力できず、8月の請求と10月の入金を暦月で自動反映しません。8月を運用資産から賄ったならその分を残高から引き、10月の実入金後に使える預金・運用残高を見て後半の別案を作ります。同じ16万円を預金と運用資産の双方から引かず、還付2万円を8月の投資元本や10月の継続月額へ二度加えません。制度の対象月や所得区分は本人通知で確認します。" },
      { h2: "別の医療制度や施設前払金とも混ぜない", body: "高額療養費は医療保険、高額介護サービス費は介護保険の別の制度です。別途の合算制度の適否も個別確認が必要で、2種類の上限額を足して全請求が自動で払い戻されるとは推測しません。[施設の月額費用](/guide/care-facility-fee-vs-meals-housing-retirement-cash)と[入居前払金](/guide/care-home-upfront-payment-vs-refund-cash)を分け、食費・居住費と前払金を二度引かないようにします。" },
    ],
    faqs: [{ q: "施設の食費と居住費も高額介護サービス費の上限に含まれますか？", a: "高額介護サービス費の対象はサービス費の自己負担です。食費・居住費の負担や別の軽減制度は本人の施設明細・市区町村で確認してください。" }],
    relatedGuides: ["care-facility-fee-vs-meals-housing-retirement-cash", "care-home-upfront-payment-vs-refund-cash", "withdrawal-cash-buffer"],
  }),
];
