import type { GuidePage, GuideSection } from "./guide-pages";

// Each addition uses a separate decision boundary and an invented example, not current rates or product quotes.
const additions: Record<string, GuideSection> = {
  "withdrawal-rate-fee-net": {
    h2: "減免期間が終わると長期の費用仮定も変わる",
    body: "架空に費用前年率を3％、減免中の費用を0.2％、通常費用を0.6％と置くと、単純な費用控除後の入力案は減免中2.8％、終了後2.4％です。厳密な実績計算や将来利回りではなく、二期間を混ぜないための説明です。[一時的な費用減免](/guide/temporary-fund-fee-waiver-vs-long-term-cost)の条件を目論見書で確認し、過去の費用反映済み基準価額から同じ費用をさらに引かないでください。",
    sourceLinks: [{ label: "米国SEC：Fee Waiver", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/fee-waiver" }],
  },
  "index-currency-vs-fund-currency": {
    h2: "外貨指数が横ばいでも円換算額は変わる",
    body: "架空に外貨建て指数が100から100のままで、1ドル100円から110円になれば、同じ100ドルの円換算額は1万円から1万1,000円です。実際の円建て投信は費用・配当・保有構成や為替ヘッジで異なり、指数の円換算だけと一致しません。日本取引所グループも外貨資産を対象とする円建てETFで為替変動を考慮すると説明します。[教育費の円転時期](/guide/overseas-tuition-exchange-rate-payment-calendar)と受取通貨を確認します。",
    sourceLinks: [{ label: "日本取引所グループ：ETFの為替ヘッジ指標", href: "https://www.jpx.co.jp/equities/products/etfs/indicators/07.html" }],
  },
  "school-fees-staggered-payments": {
    h2: "入学前の一回目に使えない貸与を分ける",
    body: "架空に3月の入学金40万円、5月の授業料10万円、JASSOの入学時特別増額貸与20万円の5月入金を置きます。使える手元現金が3月に30万円なら、年間の支出50万円−貸与20万円＝30万円と合計が合っても、3月の請求には10万円足りません。別資金10万円を立て替えて3月に40万円を払う案では、5月の貸与20万円から授業料10万円と立替返済10万円を払って残り0円です。同じ20万円を教育用の現在資産にも加えません。この貸与20万円は将来の返還対象であり給付金ではありません。入学時特別増額貸与は入学後の初回振込に合わせる制度なので、3月の支払に間に合うと決め付けず、実際の採用条件・振込日・納付書を確認します。[二目標の計画](/tools/two-goals)の期限入力は年単位で、3月と5月の支払差や貸与入金月を直接再現できません。",
    sourceLinks: [{ label: "JASSO：入学時特別増額貸与の振込時期", href: "https://www.jasso.go.jp/faq/shogakukin/moshikomi/yoyaku/kekka/1201260_2672.html" }],
  },
  "housing-down-payment-deadline": {
    h2: "契約時の支払と引渡し時の残額を二行で管理",
    body: "架空に住宅購入の自己資金300万円を契約月の手付金50万円と引渡し月の残額250万円へ分けます。契約直前に使用可能な現金が280万円だけなら、手付金後230万円で引渡し前に20万円不足します。20万円を別資金から補う案でも手付金50万円を引渡し時の250万円へ再加算せず、支払合計は300万円、立替返済20万円は別に記録します。現金280万円が運用資産の外にあるなら、[三計画比較](/tools/compare-plans)へ運用資産300万円と住宅の一時支出300万円を重ねて入力しません。逆に運用資産を売る案なら売却後の受渡日と使える額を契約月・引渡し月の現金表へ分けます。計算機の一時支出は一案に一回の指定月だけなので、両月の支払は別表で管理します。住宅ローン返済開始と[管理費・修繕積立金](/guide/condo-management-fee-vs-repair-reserve-budget)は購入後の月額として別に置き、実際の額・時期は売買契約と融資条件で確認します。",
    sourceLinks: [{ label: "国土交通省：住まいの初期費用と継続費用", href: "https://www.mlit.go.jp/sumai_literacy_pf/knowledge02/0005/" }],
  },
  "retirement-pension-gap-monthly": {
    h2: "年金と別の支援給付金は銀行入金から一度だけ数える",
    body: "架空に生活費月15万円、隔月の公的年金の手取22万円と年金生活者支援給付金2万円を偶数月に別々に受けた場合、二月分の入金合計24万円に対し支出30万円で、二月ごとの不足は6万円です。偶数月の入金直前に使える現金6万円がある仮例なら、入金後30万円、偶数月の生活費後15万円、翌奇数月の生活費後0円です。次の二月にも同じ現金6万円が自動で戻るわけではありません。[取り崩し試算](/tools/withdrawal)へ月平均不足3万円を置く案は、偶数月・奇数月それぞれの口座残高や年金の支払日前の請求を再現しません。年金22万円と給付金2万円を銀行の別々の入金として確認し、合計24万円を記録した後に給付金をもう一度加えないでください。給付金の資格・実額は本人の通知で確認し、[給付金の別途振込](/guide/pension-support-benefit-separate-deposit-notice)を参照してください。",
    sourceLinks: [{ label: "日本年金機構：支援給付金の支払", href: "https://www.nenkin.go.jp/service/jukyu/seido/sonota-kyufu/shienkyufukin/20190805.html" }],
  },
  "fund-purchase-redemption-suspension-school-payment": {
    h2: "通常時から定期買戻しのファンドは別に検討",
    body: "急な売買停止だけでなく、米国のインターバルファンドは通常時から一定間隔の買戻しとなり、申込額が全部成立するとは限りません。架空に学費60万円に対し40万円の買戻ししか成立しなければ不足20万円です。[定期買戻しと学費期限](/guide/interval-fund-repurchase-window-vs-tuition-date)を確認し、保有商品の正式な換金日・申込上限を学費支払日の前に照合します。",
    sourceLinks: [{ label: "米国SEC：Interval Funds", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/investor-bulletin-interval-funds" }],
  },
  "fund-early-redemption-before-goal-date": {
    h2: "ファンド清算による予定外の売却を別の分岐へ",
    body: "投資家が目標前に自主的に売る場合と、ファンドの清算で保有分が現金化される場合は原因が異なります。架空に月3万円の積立が清算で二月間途切れれば、入金しない投資元本は6万円です。[投信清算と再投資](/guide/fund-liquidation-notice-vs-goal-cash-reinvestment)では清算金の入金日と新商品の購入日を分け、届いていない清算金を目標月の現金として確定しません。",
    sourceLinks: [{ label: "米国SEC：Fund Liquidation", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/investor-bulletin-fund-liquidation" }],
  },
  "fund-benchmark-change-historical-comparison": {
    h2: "組入れの重なりは指数名だけでは判定できない",
    body: "比較指数が変わったファンドについて、変更前の指数系列を現在の組入れ比率と同じものとして延ばしません。架空にファンドAを80万円、Bを20万円持ち、同じ銘柄が各純資産の10％と5％なら、家計でのその銘柄の間接保有は8万円＋1万円＝9万円です。ただし比率の基準日と分母を揃えます。[報告書の組入比率](/guide/fund-shareholder-report-asset-weight-denominator)と変更前後の目論見書を併せて確認します。",
    sourceLinks: [{ label: "米国SEC：運用報告書の保有比率", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated-investor-bulletin-how-read-mutual-fund-or-etf-shareholder-report" }],
  },
  "bond-fund-standardized-yield-vs-distribution-rate": {
    h2: "信用損失を含む売却額を同じ期日に置く",
    body: "架空に投資元本100万円、分配金が一年で5万円、必要日に売却できる価額が91万円なら、費用と税を省いた現金合計は96万円です。5％の分配表示だけで学費に105万円用意できるとは置きません。[レバレッジド・ローンファンド](/guide/leveraged-loan-fund-floating-rate-vs-credit-loss)も変動金利という性質と信用・流動性リスクは別です。実商品は目論見書と運用報告書で確認します。",
    sourceLinks: [{ label: "米国SEC：Leveraged Loan Funds", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/leveraged-loan-funds-investor-bulletin" }],
  },
};

export const PHASE43_IMPROVED_SLUGS = Object.keys(additions);
export function enrichPhase43(page: GuidePage): GuidePage {
  const addition = additions[page.slug];
  return addition ? { ...page, sections: [...(page.sections ?? []), addition] } : page;
}
