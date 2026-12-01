import type { GuidePage, GuideSection } from "./guide-pages";

type Case = { slug: string; title: string; description: string; question: string; intro: string;
  sections: [GuideSection, GuideSection, GuideSection]; faq: { q: string; a: string }; related: string[]; checks: string[] };
const fsa = { label: "金融庁：資産形成の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" };
const cpi = { label: "総務省統計局：消費者物価指数", href: "https://www.stat.go.jp/data/cpi/index.htm" };
const housing = { label: "国土交通省：住まいの費用", href: "https://www.mlit.go.jp/sumai_literacy_pf/knowledge02/0005/" };

// All yen amounts and months in these cases are hypothetical household
// arithmetic; they are not eligibility, official tuition or product forecasts.
const cases: Case[] = [
  {
    slug: "salary-raise-after-tuition-deadline", title: "学費の支払後に昇給する場合｜増額を前倒ししない",
    description: "入学金の期限より後に予定する昇給を先取りせず、支払前の現金と昇給後の積立増額を二段階で確認。",
    question: "入学金の支払後に昇給するなら、先に積立を増やせる？",
    intro: "昇給後の家計余力は、昇給前の支払月には使えません。現状の手取りで必要な現金を確保する期間と、収入変更後の積立期間を分けます。",
    sections: [
      { h2: "支払月と収入変更月を置く", body: "4月に入学金50万円が必要で、7月から月2万円の手取り増を見込む架空例なら、7〜12月の追加拠出元本は増額が実現した場合でも12万円です。4月の50万円をこの12万円で前倒しして払ったことにはできません。昇給が未確定なら実現しない案も残します。", sourceLinks: [fsa] },
      { h2: "現状案と変更後案を別に比べる", body: "支払直前の確定現金が40万円なら、4月に10万円不足します。予定昇給より前に現金を用意できるかを家計で確認し、[三計画比較](/tools/compare-plans)の変更月には実際の家計変更後だけを反映します。増額による元本12万円を運用益12万円と呼びません。" },
      { h2: "老後の余力も同じ予算から", body: "学費が済んだ後に積立を増やすとしても、教育費の後続納付や生活費を引いてから月額を決めます。[教育と老後の予算](/tools/two-goals)には同じ昇給見込みを二目標へ満額ずつ配分せず、共有予算の一回の増額として扱います。" },
    ], faq: { q: "昇給後の積立増額で支払前の不足を帳消しにできますか？", a: "支払月の現金不足は消えません。昇給が確定した後の予算と別に確認します。" },
    related: ["salary-rise-plan-revision-not-guaranteed", "tuition-before-grant-reimbursement", "school-fees-staggered-payments"], checks: ["入学金の納付月", "昇給の確定時期", "共有積立予算"],
  },
  {
    slug: "childcare-end-mortgage-start-budget", title: "保育料が終わる月と住宅返済が始まる月の積立予算",
    description: "保育費の終了と住宅ローン返済の開始がずれる家計で、一時的な余力と恒常的な支出を月順に計算。",
    question: "保育料が終わった分は、すべて住宅と投資へ回せる？",
    intro: "固定費が減る月と新しい返済が始まる月が同じとは限りません。二つの変化を年平均の一回の差額にまとめると、途中の現金余力を取り違えます。",
    sections: [
      { h2: "二つの変更月を別に記録", body: "保育料が6月で終わり月3万円の支出がなくなる一方、住宅返済が9月に始まり月5万円かかる架空例です。他条件が同じなら7〜8月の余力は月3万円増え、9月以降は元の家計より月2万円減ります。7月の予算を一年中の月額へ延ばしません。", sourceLinks: [housing, fsa] },
      { h2: "間の二か月を期限付き資金に充てる", body: "7〜8月に浮く合計6万円を住宅契約の現金へ残す案なら、同額を老後投資にも拠出したことにはできません。住宅頭金と購入後の返済は別の支出です。[三計画比較](/tools/compare-plans)の一回の月額変更だけでは二つの境界を厳密に表せないので、期間ごとの家計表と併記します。" },
      { h2: "新しい長期予算で二目標を再配分", body: "9月からは保育料終了と返済開始の差額を反映した共有積立上限を設定します。[二目標の予算](/tools/two-goals)で教育費と老後へ割り当てる合計がその上限を超えないか確認し、住宅の確定費用だけを家計へ一度計上します。" },
    ], faq: { q: "保育料がなくなる月から返済額をずっと差し引く？", a: "返済開始前の月まで遡って差し引きません。二つの支出の実際の開始・終了月を分けます。" },
    related: ["childcare-work-return-net-budget", "housing-repayment-start-vs-retirement-budget", "three-goals-budget-cut-before-tuition"], checks: ["保育費の最終月", "返済の初回月", "途中の現金の用途"],
  },
  {
    slug: "home-contract-old-rent-overlap-cash", title: "住宅の契約金と旧居家賃が重なる月の現金",
    description: "住宅手付金という一度の支払と旧居・新居の費用が重なる月を分け、頭金の二重計上を防ぐ。",
    question: "手付金を払う月にも旧居家賃が必要なら、いくら現金が要る？",
    intro: "家を買う月には頭金の一部、旧居の最後の家賃、新居の継続費用が重なる場合があります。年末の資産合計だけでは当月の現金不足が見えません。",
    sections: [
      { h2: "契約月の別明細を足す", body: "契約月の手付金50万円、旧居家賃10万円、新居の支払12万円という架空例なら、その月の現金必要額は72万円です。翌月以降の旧居家賃が続くかは実際の契約で確認し、72万円を毎月の固定費として続けません。手付金が引渡時の頭金へ充当されるなら、引渡時に同じ50万円をもう一度支払う計画へはしません。", sourceLinks: [housing] },
      { h2: "頭金と重複家賃を分けて試す", body: "手付金を投資の売却で払う場合、[三計画比較](/tools/compare-plans)の一時支出へ売却額を一回だけ入れます。家賃22万円を現金から払うなら投資残高へ重ねて入力しません。引渡時に必要な残りの頭金と、旧居が終わるまでの現金を別の日付に並べます。" },
      { h2: "教育費にも同じ預金を割り当てない", body: "契約月の預金72万円を全額使う案では、翌月の学費に同額の確定現金が残っているとはみなせません。[二目標の予算](/tools/two-goals)では住宅と教育の現在資産を合計して実際の預金残高以下に保ちます。物件価格や期限は契約書で確認します。" },
    ], faq: { q: "手付金を頭金に含めた後、支払月にも全額を追加する？", a: "同じ手付金なら二重支出です。契約月の支払と引渡時の残額を分けます。" },
    related: ["housing-down-payment-deadline", "moving-double-housing-cost", "one-time-expense-goal-ledger-choice"], checks: ["手付金の充当条件", "旧居と新居の請求月", "教育用現金の残額"],
  },
  {
    slug: "two-goal-same-month-cash-reserve", title: "教育費と住宅頭金が同月に来るときの予備現金",
    description: "同月の二つの支払いを合算し、家計の緊急用現金を残したうえで不足を判定する方法。",
    question: "同月に学費と頭金を払うなら、預金を二目標へ満額入力できる？",
    intro: "早い目標が二つ同時に来た場合、同じ銀行残高で両方を払う計画は成立しません。支払後に必要な予備現金も、支払前の資産から分けます。",
    sections: [
      { h2: "同月の合計と予備現金を照合", body: "学費80万円と頭金150万円を同月に払う架空例では合計230万円です。さらに現金予備費30万円を支払後に残すなら、同月に自由に使える現金は計260万円が必要です。預金200万円だけなら、予備費を取り崩さない条件では60万円不足します。これらの額は推奨予備費ではなく計算手順の例です。", sourceLinks: [fsa, housing] },
      { h2: "先に売却する資産を一つだけ指定", body: "不足60万円を投資資産の売却で補う案なら、住宅と教育へ同じ60万円をそれぞれ売却済みとして入れません。[二目標の計画](/tools/two-goals)へ預金や投資資産を目標別に一回ずつ配分し、売却代金が当日の支払に間に合うか現金台帳で確認します。" },
      { h2: "期限を動かせる案との違い", body: "住宅の引渡が一か月ずれる案は同月必要額を変えますが、契約や学校の納付日を勝手に延ばせるものではありません。実際の書面で期限を確認してから別案とし、[三計画比較](/tools/compare-plans)で同じ運用益を二回使う予算は作りません。" },
    ], faq: { q: "支払後の予備費を現在資産にも入れてよい？", a: "予備費を運用資産へ配分すると、支払後に同額の現金が残る前提と重複します。" },
    related: ["two-deadlines-cash-boundary", "initial-assets-three-goals-ledger", "emergency-reserve-before-plan"], checks: ["二つの支払日の一致", "支払後に残す現金", "売却受渡日の確認"],
  },
  {
    slug: "irregular-income-tax-bill-before-tuition", title: "収入が不規則な家計の年払い支出と学費期限",
    description: "高収入月の余力を毎月使えるとみなさず、年払いの確定支出と入学金が重なる月の現金を先に確保。",
    question: "収入が多い月の積立額を、学費と年払い支出の前にも使える？",
    intro: "不規則な手取りの家計では年間平均に余裕があっても、支払いが集中する月には現金が必要です。投資する前に支払日と一度限りの請求を月ごとに置きます。",
    sections: [
      { h2: "確定した請求を先に並べる", body: "架空の家計で、ある月の利用可能現金が60万円、同月の学費40万円と年払いの確定請求30万円があれば、合計70万円に対して10万円不足します。年払い支出は税・保険等の実際の通知で内容を確認し、将来の収入見込みをその月に先取りしません。税額や納期限をこの例から一般化しません。", sourceLinks: [fsa] },
      { h2: "年平均の余力と月次資金を別にする", body: "翌月に手取りが30万円増える見込みでも、支払月の不足10万円を解消するには別の現金が必要です。投資の月額を上げる案は受取後に変更し、[三計画比較](/tools/compare-plans)で支払前の月額へ遡って上乗せしません。年払いを毎月の準備額に含めたなら、支払月に同じ額を投資残高から再度引きません。" },
      { h2: "教育と老後の予算は同じ家計上限", body: "高収入月に使える額が確定した後で[二目標の予算](/tools/two-goals)へ教育と老後の配分を分けます。学費に使う預金と年払い用の現金を老後の初期資産へも全額入力しないことが必要です。" },
    ], faq: { q: "一年の手取り総額で足りるなら支払月も問題ない？", a: "入金が支払より後なら、その月の現金不足は年合計だけでは分かりません。" },
    related: ["irregular-income-monthly-budget-envelope", "annual-housing-cost-vs-monthly-plan", "school-fees-staggered-payments"], checks: ["確定請求の支払月", "収入の実際の入金月", "月次の現金不足"],
  },
  {
    slug: "early-goal-leftover-asset-transfer", title: "早い目標の余りを老後資金へ移すときの計上",
    description: "教育費の支払後に残った資産だけを長期目標へ移す条件と、月予算の振替とは別の資金移動を整理。",
    question: "教育費の目標に余りが出たら、老後の初期資産へ自動で足せる？",
    intro: "早い目標の支払後に余った額は、その時点の評価額と追加費用で変わります。毎月の予算を振り替えることと、保有資産を別目標へ移すことは別の操作です。",
    sections: [
      { h2: "支払後の残額だけを測る", body: "教育用の現金が支払月に120万円、確定学費が100万円という架空例なら、同じ月の追加支出がなければ残り20万円です。教育用120万円を老後の初期額へそのまま加えれば、既に払った100万円を二重に持つ計算になります。投信を売る場合の手取り額は別の確認が必要です。", sourceLinks: [fsa] },
      { h2: "計算機が移すのは月予算か資産か", body: "[二目標の計画](/tools/two-goals)には早い期限の後に月額予算を遅い目標へ向ける計算がありますが、教育資産の残り20万円を自動で老後残高へ移す扱いとは区別します。比較するなら、支払後の評価日を新しい開始時点とし、残額だけを明示して別計算します。" },
      { h2: "現金予備を残した後で判断する", body: "残り20万円の一部を後続の学費や緊急費へ置くなら、全額を長期投資へも配分しません。[三計画比較](/tools/compare-plans)では同じ現在資産と変更後の月額を揃え、過去の期末中央値を移した残額に加えません。" },
    ], faq: { q: "早い目標を達成した残高は遅い目標へ自動移動しますか？", a: "毎月予算の再配分と、支払い後の資産移動は別です。残額と用途を家計で確認します。" },
    related: ["first-goal-finished-reallocation", "two-goals-with-existing-balances", "school-fees-staggered-payments"], checks: ["最後の支払日", "支払後の現金額", "月予算と資産の移動の違い"],
  },
  {
    slug: "two-tuition-years-one-inflation-conversion", title: "二回の学費支払と物価仮定｜現在価値を一度ずつ換算",
    description: "異なる年に納付する教育費を現在価値から名目額へ各期限まで換算し、二重の物価調整と学費固有の上昇率の断定を避ける。",
    question: "二年後と四年後の学費に同じ物価係数を掛ける？",
    intro: "今日の購買力で見積もった二回の支出は、実際に支払う年が違います。一般物価の仮定と学校から示された将来の請求額も混ぜずに名目額へ直します。",
    sections: [
      { h2: "支払年ごとに一回だけ換算", body: "今日の購買力で各100万円を2年後と4年後に必要とし、一般物価を年2％と仮定した算数では、前者は100×1.02の2乗＝約104.0万円、後者は100×1.02の4乗＝約108.2万円です。二額へ一律の4年係数を掛けず、すでに将来名目の請求額なら再度掛けません。一般CPIは実際の学費上昇を予測するものではありません。", sourceLinks: [cpi] },
      { h2: "最初の納付後に残す資金", body: "2年後の104.0万円を払い、その時点で4年後の108.2万円が確定現金で残っているとは限りません。[三計画比較](/tools/compare-plans)で早い一時支出を試した後、次の支払へ必要な家計余力を別の期間で確認します。同じ学費を最初の目標額と一時支出に二回入れないようにします。" },
      { h2: "老後目標の物価と別に記録", body: "[二目標の予算](/tools/two-goals)で教育と老後を並べるとき、現在価値で入力する欄と将来名目の請求を手で見積もった欄を混ぜません。入力した利回りと物価は将来仮定で、過去のCPI上昇率をそのまま保証値としないことが必要です。" },
    ], faq: { q: "学校の将来請求額を確認した場合もCPIを追加？", a: "その額がすでに将来名目の見積もりなら、同じ期間の物価率を再度掛けると二重になります。" },
    related: ["school-fees-staggered-payments", "nominal-target-real-plan-single-conversion", "historical-balance-nominal-vs-real"], checks: ["各納付年", "現在価値か将来名目か", "教育と老後の入力基準"],
  },
  {
    slug: "home-sale-receipt-after-school-payment", title: "住宅売却代金が学費の支払後に入る家計",
    description: "旧居の決済代金の受取日と学校への納付日を分け、住み替え資金を教育費へ先取りしない方法。",
    question: "住宅売却が決まれば、先に来る学費へ代金を使える？",
    intro: "売却代金の見込みと手元の現金は違います。売却契約後でも、実際の入金が学費の期限より後ならその間の支払原資が必要です。",
    sections: [
      { h2: "二つの日付と売却手取りを置く", body: "架空の家計で、4月の学費80万円に対し現金50万円、旧居の売却手取り見込みが6月に100万円なら、4月の不足は30万円です。6月の100万円を4月の預金へ先取りしません。手取りは売却価格から実際の残債・費用を差し引いた額で、成約前は見込みとして別案にします。", sourceLinks: [housing, fsa] },
      { h2: "住宅目標との二重配分を避ける", body: "同じ6月の100万円を新居頭金へ全額使うなら、教育費の不足30万円の返済にも全額使えるとは限りません。二つの用途へ割り当てる合計を100万円以内にし、立替資金の出所も記録します。[二目標の予算](/tools/two-goals)に売却手取りを現在資産として前倒し入力しません。" },
      { h2: "受取後の積立変更を別案へ", body: "売却が確定した後で余剰が残る案だけ、[三計画比較](/tools/compare-plans)の変更後月額や新しい初期額を検討します。過去に入力した投信の実績を売却代金へ無断で加えず、学費の支払済み額も二回計上しません。" },
    ], faq: { q: "売却契約を結べば受取前でも家計の現金残高を増やせますか？", a: "入金予定と口座に使える現金は別です。学費の納付日までの不足を確認してください。" },
    related: ["home-sale-proceeds-uncertain", "tuition-before-grant-reimbursement", "two-deadlines-cash-boundary"], checks: ["学費納付日", "売却決済と手取り", "頭金との用途分け"],
  },
];

export const PHASE19_NEW_HOUSEHOLD_A_GUIDES: GuidePage[] = cases.map((item) => ({
  slug: item.slug, metaTitle: item.title, metaDescription: item.description,
  h1: item.question, intro: item.intro, lastUpdated: "2026年12月",
  conclusion: item.sections.map((section) => section.h2), points: [], sections: item.sections,
  fundCards: [], simRows: [], faqs: [item.faq], relatedGuides: item.related,
  recommendHeading: "家計で確認する日付", recommendFor: item.checks,
}));
