import type { GuidePage, GuideSection } from "./guide-pages";

type Case = { slug: string; title: string; description: string; question: string; intro: string;
  sections: [GuideSection, GuideSection, GuideSection]; faq: { q: string; a: string }; related: string[]; checks: string[] };
const fsa = { label: "金融庁：資産形成の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" };
const sec = { label: "米国SEC：計画と値動きの注意", href: "https://www.investor.gov/additional-resources/spotlight/formerdirectorlorischock-directors-take/dont-panic-plan-it" };
const fees = { label: "米国SEC：投信・ETFの費用", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/mutual-fund-and-etf-fees-and-expenses-investor-bulletin" };

// Rates, account values, charges and cash needs are hypothetical arithmetic;
// actual tax and fees must be checked on the investor's own account documents.
const cases: Case[] = [
  {
    slug: "withdrawal-essential-vs-flexible-spend", title: "老後の必須支出と調整可能な支出で資産寿命を比較",
    description: "毎月の不足を必須支出と追加支出へ分け、全額を固定した場合と追加支出を抑える場合の取り崩し元本差を比較。",
    question: "老後の毎月15万円を、すべて固定支出として試算する？",
    intro: "支払日が決まった住居・生活費と、時期や金額を調整できる追加支出は計画上の性質が異なります。支出を削れると決めつけず、両案で何が変わるかを示します。",
    sections: [
      { h2: "支出を二つの用途に分ける", body: "毎月の家計不足が必須12万円と調整可能な追加3万円という架空例なら、全額を一年続けた引出元本は15×12＝180万円、追加分が全く発生しない案は12×12＝144万円で、差は36万円です。追加3万円を全月削れる保証ではなく、生活上の必要性は本人の支出明細で判断します。", sourceLinks: [fsa] },
      { h2: "元本差と運用差を分けて読む", body: "[取り崩し試算](/tools/withdrawal)に同じ開始残高・費用控除後年率・物価条件で初月額15万円と12万円を入れ、最初の不足月を比較します。物価率0％で両方を12か月全額払えた単純例では、初年の引出元本差は(15−12)×12＝36万円です。物価率や残高不足を変えれば実際に引ける総額の差も変わるため、資産寿命の差をすべて運用益や常に36万円の差と読みません。税と個別の支出開始月はこの一定月額モデルに含まれません。" },
      { h2: "支払日が動かせない分は現金へ", body: "必須支出の当月現金を先に確認し、追加支出を使った月だけ別の家計表に記録します。現金予備を投資の初期資産から切り出す案では、[積立計画](/tools/compare-plans)から渡した残高をそのまま満額投資へも残しません。" },
    ], faq: { q: "追加支出をゼロにした試算が安全な生活費ですか？", a: "個人の必要支出をサイトでは判断できません。二案は条件への感度で、実際の支出と税・物価を確認します。" },
    related: ["withdrawal-inflation-spending-path", "withdrawal-cash-buffer", "quarterly-expense-withdrawal-cash-date"], checks: ["固定の請求日", "調整可能額の根拠", "同じ開始資産で比較"],
  },
  {
    slug: "mortgage-payoff-withdrawal-step-change", title: "老後に住宅ローン返済が終わる月の取り崩し額",
    description: "住宅返済の終了前後で毎月不足が段階的に変わる家計を、一定支出の取り崩し計算機と区別。",
    question: "返済が終わるまでの高い支出を、老後全期間に続ける？",
    intro: "住宅返済の最終月が明確なら、その前後で毎月の家計不足を分けます。返済以外の管理費・税・修繕まで同時に消えるとは仮定しません。",
    sections: [
      { h2: "終了する支払いだけを引く", body: "退職後の投資からの不足額が月18万円で、そのうちローン返済5万円が12か月後に終わる架空例では、他の支出が同じなら初めの一年の引出元本は216万円、13か月目以降は月13万円です。住居費すべてがゼロになるのでなく、終了が確定した5万円だけを引きます。契約上の残債と終了月は本人資料で確認します。", sourceLinks: [fsa] },
      { h2: "二期間の開始残高をつなぐ", body: "[取り崩し試算](/tools/withdrawal)へ月18万円を全期間入力すると、返済後も高い支出が続く案になります。仮に退職時の運用資産500万円から12か月に18万円ずつ、損益・物価・税を0として全額払えば、13か月目の開始残高は284万円です。後半はこの284万円と月13万円を別条件へ置き、500万円を再入力しません。実際の年末評価額は毎月の価格と税・支払で変わり、12か月目の最終返済や管理費の終了を自動判定する欄もありません。返済の支払月と年末残高を本人の契約・資産明細で確認します。" },
      { h2: "残る住宅費と一時支出", body: "管理費や修繕などが続くなら後半の月13万円へ含めたかを家計表で確認します。別の一時費用を毎月の住宅返済へ平均して永久に入れず、近い支払月の現金と一定年率の資産寿命を別に読みます。" },
    ], faq: { q: "ローン完済後は住居費をゼロにできますか？", a: "他に継続する管理・維持費等があれば残ります。終了する契約上の支払だけを分けます。" },
    related: ["retirement-two-phase-spending", "housing-loan-payment-change-investment-budget", "withdrawal-inflation-spending-path"], checks: ["返済の最終月", "残る住居費", "前半支払後の開始残高"],
  },
  {
    slug: "withdrawal-reforecast-from-actual-balance", title: "取り崩し計画を実際の現在残高から更新する方法",
    description: "前年の計画上残高と実際の評価額が違ったとき、過去の仮定額を積み増さず新しい開始残高と家計不足で再試算。",
    question: "去年の資産寿命試算が外れたら、今年はどの残高から始める？",
    intro: "一定年率の計画は実際の値動きを予測しません。時点が進んだら前年の予測残高ではなく、同じ評価日で確認した現金と投資残高を一度だけ新しい入力へ使います。",
    sections: [
      { h2: "予測と実測を足さない", body: "前年に今年末の計画残高を900万円と試算しても、実際に同日評価した金融資産が800万円なら、再計算の出発点は確認済みの800万円です。900万円と800万円を足した1,700万円でも、差100万円を必ず運用損失と決めるものでもありません。支出・入金・価格・費用の変化を分けて照合します。", sourceLinks: [fsa, sec] },
      { h2: "現金と投資額の配分を一度だけ", body: "800万円のうち生活費用現金100万円を別に残す案なら、[取り崩し試算](/tools/withdrawal)で運用する開始額は700万円です。現金100万円は期限付きの支払へ使う月を台帳に書き、運用資産700万円と合わせて家計全体800万円に一致させます。架空に税・物価・値動きを0とし、現金から1月と2月の不足各8万円を払えば、2月末の現金84万円、投資700万円、計784万円です。3月から投資を売る案ならその時点の実際の評価額と手元現金を別に確認し、使った16万円を投資からも再度引かず、前年の予測900万円を足し戻しません。" },
      { h2: "条件変更の理由を記録する", body: "今年の支出や年金入金額、実商品費用を本人資料で更新し、前年の想定年率を実績に合わせて『将来も必ず続く値』へ変更しません。新しい資産寿命はその仮定に対する結果で、昨年の試算との差を実際の評価損益と呼ぶこともできません。" },
    ], faq: { q: "前年の予測900万円と実測800万円の差100万円は損失？", a: "支出・拠出・価格・費用などが混ざり得ます。同じ期間の元本と出入金を照合してから判断します。" },
    related: ["withdrawal-balance-vs-cumulative-spending", "withdrawal-transition-check", "cash-buffer-replenishment-after-spending"], checks: ["同じ評価日の実資産", "現金と運用額の内訳", "変更した家計条件"],
  },
  {
    slug: "retirement-sale-gross-vs-net-bill", title: "老後の予定支払に必要な売却額と手取り現金",
    description: "投資の売却予定額をそのまま請求額の現金とみなさず、個別の費用・税がある場合の手取り不足を確認。",
    question: "50万円を売れば、50万円の請求をその日に払える？",
    intro: "売却注文額と口座で実際に使える手取り額、受渡日は異なる場合があります。費用や税が発生するかは口座・商品・損益によるため、一般的な控除率を決め打ちしません。",
    sections: [
      { h2: "手取りと請求額を比較する", body: "架空の取引で売却額が50万円、実際に確認した費用や税等の差引後の入金が48万円なら、同月の請求50万円に対して2万円足りません。2万円の差はこの例の取引条件であり、どの商品にも適用する税率や手数料ではありません。入金日が請求日より遅ければ48万円も当日の現金に含めません。", sourceLinks: [fees, fsa] },
      { h2: "不足を別の資産へ二重請求しない", body: "差額2万円を既存の現金5万円から補う仮の案では、請求50万円を払った後の現金は3万円で、48万円の売却入金と2万円の手持ち現金が同じ請求を賄います。売却した投資口数は減り、手持ち現金の2万円も減ります。[取り崩し試算](/tools/withdrawal)の初期資産へ支払済みの50万円や使用済みの現金2万円を再度含めません。50万円の売却と48万円の入金を二つの外部収入として足さず、支払日が受渡日前なら別途その日の現金を用意します。" },
      { h2: "モデルの表示と実取引を分ける", body: "計算機の月末残高と資産寿命は一定年率・費用後の仮定で、個別の売却税や証券会社の受渡日を自動判定しません。請求に使う金額は自分の取引予定と口座明細で確認し、過去の投信基準価額の騰落率から税額を推測しません。" },
    ], faq: { q: "50万円を売って48万円入ったら、差2万円は固定の税率？", a: "いいえ。ここだけの仮定です。実際の費用・税・受渡は商品、口座、取引明細で確かめます。" },
    related: ["withdrawal-cash-buffer", "withdrawal-sale-settlement-before-rent", "partial-withdrawal-principal-vs-profit"], checks: ["売却額と手取り", "受渡日と請求日", "口座・商品ごとの条件"],
  },
];

export const PHASE19_NEW_WITHDRAWAL_B_GUIDES: GuidePage[] = cases.map((item) => ({
  slug: item.slug, metaTitle: item.title, metaDescription: item.description,
  h1: item.question, intro: item.intro, lastUpdated: "2026年12月",
  conclusion: item.sections.map((section) => section.h2), points: [], sections: item.sections,
  fundCards: [], simRows: [], faqs: [item.faq], relatedGuides: item.related,
  recommendHeading: "試算を更新する条件", recommendFor: item.checks,
}));
