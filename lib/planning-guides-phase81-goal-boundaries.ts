import type { GuidePage, GuideSection } from "./guide-pages";

// The examples below are arithmetic checks, not recommended budgets or return forecasts.
const FSA_BASIC = {
  label: "金融庁：資産形成の基本",
  href: "https://www.fsa.go.jp/policy/nisa2/invest/",
};
const JASSO_PAYMENT = {
  label: "日本学生支援機構：給付奨学金の採用後の手続き・振込み",
  href: "https://www.jasso.go.jp/shogakukin/saiyochu/kyufu/tuuti.html",
};
const MLIT_HOUSING = {
  label: "国土交通省：住まいの購入にかかる費用",
  href: "https://www.mlit.go.jp/sumai_literacy_pf/knowledge02/0005/",
};
const CPI = {
  label: "総務省統計局：消費者物価指数",
  href: "https://www.stat.go.jp/data/cpi/index.htm",
};
const JITA_COST = {
  label: "投資信託協会：投資信託にかかる費用",
  href: "https://www.toushin.or.jp/investmenttrust/costtax/cost/",
};
const PENSION_PAYMENT = {
  label: "日本年金機構：年金の支払月",
  href: "https://www.nenkin.go.jp/section/faq/jukyu/uketori/uketori/shiharaiduki/20140421-01.html",
};

const additions: Record<string, GuideSection> = {
  "education-retirement-budget-allocation": {
    h2: "現在資産・月予算・物価を別々に配分する",
    body: "架空に世帯の運用資産240万円を教育80万円、老後160万円へ分け、毎月7万円を教育4万円、老後3万円へ配分するなら、[二つの目標](/tools/two-goals)へ各金額を一度だけ入れます。両方へ現在資産240万円、月額7万円を入れると、資産と新規元本を二重計上します。現在価格200万円の教育費を5年後へ年2%の物価仮定で置く算数は200万円×1.02^5≒220.8万円ですが、2%は将来の学費上昇を保証する値ではありません。名目220.8万円を目標へ置いた後に同じ5年分の物価を別途もう一度上乗せしません。奨学金も採用予定額ではなく、支払期限前に実際に受け取れる額だけを現金へ反映します。運用益は将来仮定、元本は実際の入金累計、費用は商品資料で確認する控除として分けます。",
    sourceLinks: [JASSO_PAYMENT, CPI, FSA_BASIC],
  },
  "temporary-expense-investment-plan": {
    h2: "請求額から投資で賄う額だけを切り出す",
    body: "投資から賄う一時支出＝請求額−支払日に使える確保済み現金−支払日前に入金済みの給付、で照合します。架空に住宅修繕150万円、確保済み現金90万円、給付は申請中で未入金なら、[3計画比較](/tools/compare-plans)の一時支出は60万円です。後日20万円の給付が見込まれても、支払日前に未入金なら40万円へ先に減らしません。反対に現金90万円を計算機の現在資産にも含めたうえで一時支出60万円だけを引くと、現金を運用資産として重ねます。60万円の売却注文がそのまま手取り60万円になるとも限らないため、税・売却時費用は実際の商品・口座資料で確認し、信託報酬を同じ期間へ二重控除しません。",
    sourceLinks: [MLIT_HOUSING, JITA_COST],
  },
  "housing-move-after-purchase": {
    h2: "購入時費用・購入後費用・物価仮定を三列にする",
    body: "購入後の投資余力＝購入前の投資余力−購入後に増える継続費用、という家計上の差を先に確認します。架空に購入前の投資余力が月5万円、ローン以外も含む継続費用の純増が月3万円なら、[3計画比較](/tools/compare-plans)の購入後月額は2万円です。引っ越し等の一時費用40万円を月3万円へ混ぜず、投資から払う部分だけを支払月の一時支出へ置きます。5年後の費用を現在価格から物価仮定で名目化した場合、その名目額へ同じ物価上昇を再び掛けません。物価指数は家計ごとの住宅費上昇率や将来予測ではなく、計算条件の根拠と実際の通知額を区別します。購入時の諸費用、継続費用、売却時の費用は発生時点が違うため、運用元本や運用益へまとめません。",
    sourceLinks: [MLIT_HOUSING, CPI],
  },
  "withdrawal-transition-check": {
    h2: "積立終了額から取り崩し開始額への橋を一本にする",
    body: "取り崩し開始時の運用資産＝積立終了時の名目運用資産−開始前に現金へ分けた額−開始前に実際に支払った費用、で受け渡します。架空に積立終了額1,500万円から生活用現金120万円を別口座へ移し、売却時費用3万円を実際に支払ったなら、[取り崩し計算](/tools/withdrawal)の運用開始額は1,377万円です。現金120万円は家計資産として別に残りますが、運用開始額1,377万円へ足し戻しません。積立終了額に含まれる評価益も別の資産として加えません。毎月の取り崩し額は生活費−支払月に受取済みの定期収入で確認し、年金の月平均を支払日前へ前倒ししません。費用3万円は架空例で、実額は商品・口座資料から確認します。",
    sourceLinks: [PENSION_PAYMENT, JITA_COST],
  },
  "withdrawal-balance-vs-cumulative-spending": {
    h2: "残っている資産と使った累計を同じ合計にしない",
    body: "現在使える金融資産＝現在の投資残高＋まだ使っていない現金です。架空に開始資産1,000万円、投資からの累計引出し200万円、そのうち支出済み180万円・現金残20万円、現在の投資残高900万円なら、現在使える金融資産は900万円＋20万円＝920万円です。支出済み180万円を足した1,100万円は現在資産ではありません。新規拠出・税・費用がない単純な照合に限れば、投資残高900万円＋累計引出し200万円−開始資産1,000万円＝100万円が価格変化等を含む差ですが、実口座の確定運用益や手取りとは呼びません。[取り崩し計算](/tools/withdrawal)の累計額、現金台帳、口座の元本・費用を分け、物価調整後の購買力を名目残高へ足しません。",
    sourceLinks: [JITA_COST, FSA_BASIC],
  },
};

export function enrichPhase81GoalBoundaries(page: GuidePage): GuidePage {
  const section = additions[page.slug];
  if (!section) return page;
  return { ...page, sections: [...(page.sections ?? []), section] };
}
