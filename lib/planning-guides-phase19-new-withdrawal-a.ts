import type { GuidePage, GuideSection } from "./guide-pages";

type Case = { slug: string; title: string; description: string; question: string; intro: string;
  sections: [GuideSection, GuideSection, GuideSection]; faq: { q: string; a: string }; related: string[]; checks: string[] };
const fsa = { label: "金融庁：資産形成の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" };
const sec = { label: "米国SEC：計画と下落時の売却", href: "https://www.investor.gov/additional-resources/spotlight/formerdirectorlorischock-directors-take/dont-panic-plan-it" };
const cpi = { label: "総務省統計局：消費者物価指数", href: "https://www.stat.go.jp/data/cpi/index.htm" };
const costs = { label: "米国SEC：投信・ETFの費用", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/mutual-fund-and-etf-fees-and-expenses-investor-bulletin" };

// All cash flows, rates and dates are hypothetical illustrations. The site's
// deterministic withdrawal tool does not forecast prices, taxes or benefits.
const cases: Case[] = [
  {
    slug: "quarterly-expense-withdrawal-cash-date", title: "老後の四半期払いと毎月の取り崩し｜請求月の現金",
    description: "毎月の生活費に四半期払いが重なる月の現金不足を計算し、平均月額だけで資産寿命を判断しない。",
    question: "三か月分の請求を月平均にすれば、支払月も足りる？",
    intro: "老後の予算に四半期払いがある場合、三か月の総額と請求月の現金必要額は別です。平均化した毎月額だけでは払う日の残高が足りるか分かりません。",
    sections: [
      { h2: "請求が重なる月の額を求める", body: "毎月の生活費10万円に、3か月目の確定請求6万円が重なる架空例では、その月の現金支出は16万円です。三か月の支出合計36万円を月平均12万円と表せても、3か月目の支払前現金が15万円なら1万円不足します。請求が税や保険なら実額と期限は個別通知で確認し、この例から制度上の支払月を推測しません。", sourceLinks: [fsa] },
      { h2: "現金準備と投資売却を分ける", body: "各月2万円を別の現金として積み立てて6万円へ充てる案なら、同じ6万円を投資残高からもう一度一時支出にしません。月次の家計表で支払前残高を確認し、投資を売って足す案では実際の受渡日も確認します。[取り崩し試算](/tools/withdrawal)の一定初月額は請求月だけの段差を自動再現しません。" },
      { h2: "資産寿命の比較条件", body: "現金準備を投資資産から切り出したなら、計算機へ渡す初期残高もその分減らします。同じ初期額で月12万円を全期間引く案と、10万円＋三か月ごと6万円の現実の現金表を同一の支払可能計画と呼ばず、不足月を別に比較します。" },
    ], faq: { q: "月平均12万円を入力すれば四半期の支払日も再現できますか？", a: "年の合計は揃っても請求月の現金残高は再現しません。月別の支払表を併用してください。" },
    related: ["withdrawal-cash-buffer", "annual-housing-cost-vs-monthly-plan", "pension-bimonthly-cashflow-vs-monthly-withdrawal"], checks: ["請求月と支払前現金", "取り分けた資産の出所", "月平均と現金時系列"],
  },
  {
    slug: "first-year-shock-before-repair-payment", title: "退職初年の下落と修繕費｜支出順で残高が変わる",
    description: "同じ一時費用と相場下落でも売却時期で期末の投資残高が異なる算数を示し、資産寿命の確定値と誤認しない。",
    question: "退職初年に下落と修繕が重なると、支払順は関係する？",
    intro: "相場の下落前に売るか後に売るかで、同じ円額を引き出した後の投資残高は変わります。年率一つへ丸めると支払順が見えません。",
    sections: [
      { h2: "同じ支出でも順番を固定", body: "投資残高100万円から生活費10万円と修繕費20万円を払う架空の一年で、支払後に20％下落すると残額は(100−10−20)×0.8＝56万円です。先に20％下落し、その後で同じ30万円を売って払うなら100×0.8−30＝50万円です。差6万円は金額を変えたためでなく、価格変化前後で売った順番の違いです。", sourceLinks: [sec, fsa] },
      { h2: "現金で払う案は初期投資額を直す", body: "別の現金30万円から先に払う案なら、投資残高100万円に加えて同じ現金30万円が最初から必要です。家計全体の初期資産を揃える比較では、現金を投資へ残したかも併記します。既に現金から払った修繕費を投資の一時支出に二重に入れません。" },
      { h2: "一度の仮定と実際の資産寿命", body: "[取り崩し試算](/tools/withdrawal)で初年のショックを置く場合も、この例の20％は将来予測や発生確率ではありません。月次価格や売却税を再現しないため、支払月の最低現金と試算の不足月を別に確認します。" },
    ], faq: { q: "下落が後なら常に売却が有利？", a: "この算数の順番だけの結果です。実際の価格や支払時期は選べるとは限らず、資産寿命は保証されません。" },
    related: ["withdrawal-return-order-risk", "withdrawal-and-housing-repair-same-month", "withdrawal-month-start-vs-end-order"], checks: ["売却と下落の月順", "修繕費の資金源", "投資と現金の初期合計"],
  },
  {
    slug: "cash-buffer-replenishment-after-spending", title: "老後の現金予備を使い切った後の補充と資産寿命",
    description: "現金予備を最初に切り出し、生活費に使った後の売却で補充する際に、運用資産と現金を二重に数えない。",
    question: "現金予備から生活費を払ったら、投資残高は変わらない？",
    intro: "現金予備で払う間は投資を売らなくても、現金は減ります。後から同じ額を売って補充するなら、その時点で投資の口数も減ります。",
    sections: [
      { h2: "初めに二つの残高を分ける", body: "金融資産200万円を現金予備30万円、投資170万円に分ける架空例です。月10万円ずつ三か月、現金から生活費を払えば現金は0万円、投資は価格変化を除いて170万円のままです。『投資200万円＋現金30万円』として[取り崩し試算](/tools/withdrawal)へ入力すると初期資産を30万円水増しします。", sourceLinks: [fsa, sec] },
      { h2: "補充を行う月の売却を記録", body: "四か月目に現金30万円を補充するなら、その月の実際の価格で投資を売ります。価格変動や税・費用を無視した算数でも投資残高は170万円から140万円、現金は30万円となり、合計170万円です。現金30万円を補充しても家計の総資産が200万円へ戻るわけではありません。" },
      { h2: "将来年率の条件とは分ける", body: "上の架空例で最初の三か月を現金30万円から払う間、投資170万円を売っていません。四か月目に30万円を投資から現金へ補充した後は投資140万円・現金30万円で、家計合計170万円です。[取り崩し試算](/tools/withdrawal)へ補充後の投資140万円を開始額にするなら、現金30万円も運用開始額に足したり、支払済みの初めの30万円を一時支出として再入力したりしません。投資開始170万円と200万円を同じ予備現金を含む二案として並べず、一定年率も実際の売却価格とは呼びません。" },
    ], faq: { q: "現金予備を後で補充しても最初の総資産へ戻りますか？", a: "補充は投資から現金への移動です。すでに使った生活費を取り戻す入金ではありません。" },
    related: ["withdrawal-cash-buffer", "withdrawal-balance-vs-cumulative-spending", "withdrawal-return-order-risk"], checks: ["現金と投資の初期合計", "補充の売却月", "支払済み生活費"],
  },
  {
    slug: "spouse-income-ends-withdrawal-step", title: "配偶者の収入終了で取り崩し月額が変わる場合",
    description: "一人が先に退職し、配偶者の収入が一年後に終わる家計で、二段階の不足額を一定月額の資産寿命と区別。",
    question: "配偶者の収入が残る一年と、その後を同じ取り崩し額にする？",
    intro: "世帯の仕事収入が二段階で終わるなら、投資から賄う不足額も時点で変わります。最初の一年の余裕をずっと続く収入として扱わないようにします。",
    sections: [
      { h2: "二人目の退職月で不足額を切る", body: "月25万円の生活費に対し、最初の12か月は配偶者の手取りなどで月20万円を賄え、13か月目からは月10万円しか賄えない架空例です。投資から必要な額は最初の一年は月5万円で計60万円、その後は月15万円です。全期間を平均月10万円で見積もると初期の現金と後半の資産寿命を同時に再現しません。", sourceLinks: [fsa] },
      { h2: "二段階目の開始残高を置き直す", body: "最初の12か月に使った60万円とその間の価格変化を反映した残高だけを、13か月目からの[取り崩し試算](/tools/withdrawal)へ渡します。最初の資産額をもう一度満額入れると前半の支払いを消したことになります。収入の額と開始月は本人の資料で確認します。" },
      { h2: "積立終了と生活費開始を分ける", body: "[三計画比較](/tools/compare-plans)から渡すのは選んだ積立終了時点の名目残高です。配偶者がまだ働く一年に新規積立を続ける案と、生活費を取り崩す案を同じ入金元本に含めず、実際の家計の月別収支を確認します。" },
    ], faq: { q: "取り崩し計算機に途中から月15万円へ変える欄がありますか？", a: "一定の初月支出と物価仮定のモデルです。収入変更前後の家計を分け、後半の開始残高を置き直します。" },
    related: ["spouses-staggered-retirement", "retirement-income-start-gap", "retirement-two-phase-spending"], checks: ["二人の収入終了月", "前半の支払後残高", "後半の不足月額"],
  },
  {
    slug: "retirement-bridge-expense-before-pension", title: "年金開始前の一時支出と毎月生活費を同時に賄う",
    description: "年金がまだ入らない過渡期に一回の支出がある家計で、開始後の平均不足を前半へ当てはめず現金必要額を計算。",
    question: "年金開始前の半年に一時支出もあると、現金はいくら必要？",
    intro: "収入開始前の生活費とその間の予定支出は、年金開始後の不足月額へ平均して消すことができません。必要月の現金と開始時点の投資残高を別に確認します。",
    sections: [
      { h2: "前半の毎月額と一度の額を合算", body: "年金収入が始まるまで6か月、毎月の生活費不足15万円、3か月目に別の確定支出30万円という架空例なら、6か月の現金需要は15×6＋30＝120万円です。年金が始まる7か月目の予定収入を3か月目の現金として繰り上げません。個別の受給開始と初回入金は本人通知で確認します。", sourceLinks: [fsa] },
      { h2: "一時支出を毎月額へ永久に足さない", body: "30万円を6か月へ割った月5万円は前半の総額の整理には使えますが、後半も毎月20万円の生活費が続くという意味ではありません。[取り崩し試算](/tools/withdrawal)の一定月額へ一時費用を永久に混ぜず、現金台帳で3か月目の請求を記録します。" },
      { h2: "開始後は残額と不足額で再計算", body: "7か月目の開始資産は前半の120万円を払った後の仮定額です。年金入金後に足りない月額を本人の手取り基準で求め、同じ資産を前半と後半へ満額ずつ割り当てません。過去積立の期末中央値を年金の代わりの確定現金として使わないでください。" },
    ], faq: { q: "一時費用30万円を取り崩し月額へ上乗せしてよい？", a: "一回の支出なら後半へ継続しません。請求月の現金と前半の総額を別に確認します。" },
    related: ["retirement-income-gap-bridge-vs-lifetime", "retirement-income-start-gap", "withdrawal-and-housing-repair-same-month"], checks: ["年金の初回入金", "一時支出の月", "後半に渡す残額"],
  },
  {
    slug: "withdrawal-fee-change-after-fund-switch", title: "取り崩し中に保有商品の費用が変わったとき",
    description: "費用率が異なる商品へ移る場合の費用後年率を仮の算数で比較し、過去基準価額の二重控除と一定年率の限界を確認。",
    question: "取り崩し途中で商品を替えたら、費用後年率は通期で同じ？",
    intro: "取り崩し中に保有商品の費用が変われば、同じ費用前年率を仮定しても費用後の算数は変わります。過去に観測した基準価額を費用前と誤認しないことも必要です。",
    sections: [
      { h2: "二つの費用率を別の期間へ置く", body: "説明用に費用前年率を両期間4％、初めの商品の年率費用を0.2％、切替後を0.6％と仮定すると、単純モデルの費用後年率は前半(1.04×0.998−1)＝3.792％、後半(1.04×0.994−1)＝3.376％です。差0.416ポイントはこの仮定の算数で、将来リターンや実商品の費用額ではありません。", sourceLinks: [costs] },
      { h2: "一度の入力では段階変更を再現しない", body: "[取り崩し試算](/tools/withdrawal)の一定年率へ前半3.792％を通期で入れると、後半の費用変更は反映されません。切替時点の残高と支出を別に控え、後半を新しい条件で再計算します。税や売却費用、実際の価格変動も別です。" },
      { h2: "過去系列と二重に引かない", body: "基準価額から作った過去の月次率には通常その商品内での費用が反映されています。権利のある実商品系列を[端末内比較](/tools/own-data)で調べる場合、同じ費用をもう一回差し引かず、商品変更の時点と共通比較月を記録します。" },
    ], faq: { q: "費用が変わった年率を一つの平均へまとめれば資産寿命も正確？", a: "費用が変わる時点の残高と支出が影響します。一律平均では月ごとの経路を再現できません。" },
    related: ["withdrawal-rate-fee-net", "fee-rate-change-over-time", "nav-fee-double-count"], checks: ["切替時点", "前半・後半の費用定義", "費用反映済み系列との区別"],
  },
  {
    slug: "retirement-inflation-plus-one-off-repair", title: "老後生活費の物価増と一回の修繕費を分ける",
    description: "一定物価率で変わる月々の生活費と、指定月だけの修繕費を同じ年率へ混ぜず現金と資産寿命を整理。",
    question: "修繕費30万円を生活費の物価率で表せる？",
    intro: "物価率による毎月の支出増と、一回限りの大きな支払は時間軸が違います。修繕費を物価率へ押し込むと、その後も増額分が続く計算になります。",
    sections: [
      { h2: "継続支出と一時費用を別にする", body: "退職初月の生活費不足10万円、物価仮定を年2％、13か月目に一回だけ修繕費30万円とする架空例です。単純な年単位の整理なら次年の通常月額は約10.2万円で、13か月目の現金必要額はこれに30万円を足した約40.2万円です。翌月以降まで40.2万円が続くという意味ではありません。", sourceLinks: [cpi, fsa] },
      { h2: "二重に物価を掛けない", body: "初月10万円をすでに退職時点の名目額として見積もったなら、退職前の物価係数を同じ10万円へもう一度掛けません。[取り崩し試算](/tools/withdrawal)の物価率は開始後の毎月額を動かす仮定です。上の13か月目の修繕費30万円は「2年目の一時支出」として年初月に一度だけ置けますが、例えば15か月目の実支払へ自動的にずらす入力欄はありません。支払前の現金30万円と通常生活費を月別に確かめ、修繕費を初月額にも一時支出にも二重入力しません。" },
      { h2: "修繕月の現金と運用資産", body: "修繕費を事前の現金から払う案では、その現金を投資の開始残高から切り出します。投資を売る案では売却時の受渡日と価格が必要です。二案の家計の初期資産を同じにし、将来のCPIや実際の資産寿命をこの仮定から予測しません。" },
    ], faq: { q: "修繕費を物価率へ上乗せすれば一回の支出になりますか？", a: "なりません。継続する支出率と支払月だけの費用は別の家計条件です。" },
    related: ["withdrawal-inflation-spending-path", "withdrawal-and-housing-repair-same-month", "nominal-target-real-plan-single-conversion"], checks: ["初月額の名目基準", "一時費用の請求月", "現金と運用資産の配分"],
  },
  {
    slug: "withdrawal-sale-settlement-before-rent", title: "投資売却の受渡日が家賃の支払後になる場合",
    description: "資産の評価額と支払日に口座で使える現金を分け、売却代金が間に合わない月の不足を確認。",
    question: "投信を売れば、翌月初めの家賃は必ず払える？",
    intro: "投資資産の評価額があっても、売却注文日と受渡日によって必要日に現金が届くかは変わります。取り崩しの月額を設定する前に請求日を確認します。",
    sections: [
      { h2: "受渡予定より前の現金不足", body: "家賃10万円が月初に必要で、その時点の預金が5万円、売却代金20万円は数日後に入るという架空例なら、家賃の支払時点では5万円不足します。後日の20万円を月初の現金へ先取りして残高15万円としません。実際の受渡予定は金融機関と商品の取引明細で確認します。", sourceLinks: [fsa] },
      { h2: "予備費と売却額の用途を分ける", body: "別の現金5万円でつなぐ案なら、その5万円を予備費として保有した時点で投資の初期残高から二重に数えません。後日入った20万円を家賃の補填、次月の生活費、再投資へ同時に全額配分することもできません。[取り崩し試算](/tools/withdrawal)の期末残高は受渡日を表す数字ではありません。" },
      { h2: "資産寿命と支払可能性を別に読む", body: "一定年率の計算で何年か資産が残る案でも、月初の家賃を払えるかは別です。家計表に支払日・注文日・受渡見込みを置き、[積立から取り崩しへの接続](/guide/withdrawal-transition-check)で開始資産が現金と投資のどちらなのか確認します。" },
    ], faq: { q: "計算機で残高がプラスなら毎月の家賃支払も可能？", a: "計算機は受渡日を扱いません。支払日時点に口座で使える現金を別に確認してください。" },
    related: ["withdrawal-cash-buffer", "quarterly-expense-withdrawal-cash-date", "retirement-income-start-gap"], checks: ["家賃の引落日", "商品の受渡予定", "口座で使える現金"],
  },
];

export const PHASE19_NEW_WITHDRAWAL_A_GUIDES: GuidePage[] = cases.map((item) => ({
  slug: item.slug, metaTitle: item.title, metaDescription: item.description,
  h1: item.question, intro: item.intro, lastUpdated: "2026年12月",
  conclusion: item.sections.map((section) => section.h2), points: [], sections: item.sections,
  fundCards: [], simRows: [], faqs: [item.faq], relatedGuides: item.related,
  recommendHeading: "取り崩し前の条件", recommendFor: item.checks,
}));
