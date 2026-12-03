import type { GuidePage } from "./guide-pages";

// Monetary amounts, dates, prices and rates in worked examples are invented assumptions.
type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides"> & Partial<Pick<GuidePage, "systemCheck">>;
function guide(draft: Draft): GuidePage {
  return { ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "判断前に確認", recommendFor: draft.conclusion };
}

export const PHASE32_CONTENT_GUIDES: GuidePage[] = [
  guide({
    slug: "national-pension-catchup-expiry-vs-tuition-cash", metaTitle: "国民年金追納の期限と学費｜10年内の支払順", metaDescription: "免除・猶予期間の追納期限、原則古い月からの納付、学費の現金を同じ予算で比較する。",
    h1: "免除した国民年金保険料は、学費の後でいつでも追納できる？", intro: "免除・猶予・学生納付特例の追納には期限があり、原則として古い対象月から納めます。学費や生活費と同じ現金を二重に割り当てないため、納付書の期限も確認します。",
    systemCheck: [{ topic: "国民年金免除等の追納期限と加算", lastConfirmed: "2026-12-02", source: "日本年金機構：国民年金保険料の追納制度", sourceUrl: "https://www.nenkin.go.jp/service/kokunen/menjo/20150331.html" }],
    conclusion: ["追納可能な対象月と期限をねんきんネット等で確認します。", "期限が近い古い月と学費の支払月を並べます。", "個別の年金増額や税額は本人資料で確認します。"],
    sections: [
      { h2: "追納可能な月には限りがある", body: "日本年金機構によると、追納できるのは承認された月の前10年以内の免除等期間で、原則古い期間の保険料から納めます。免除等の翌年度から数えて3年度目以降の追納には加算額が上乗せされます。単なる未納の後納と混同せず、納付対象月と実際の請求額を確認します。", sourceLinks: [{ label: "日本年金機構：追納制度", href: "https://www.nenkin.go.jp/service/kokunen/menjo/20150331.html" }] },
      { h2: "期限前の現金を分ける説明例", body: "説明用の架空条件で現金30万円、来月の学費20万円、期限が近い追納の納付書8万円なら、両方を払った残額は2万円です。追納を選ぶ判断には、この2万円で必要生活費を賄えるかを別に検討します。追納8万円を投資元本に再計上しません。8万円は実際の保険料や将来増額の表示ではありません。" },
      { h2: "追納月と学費月を別表で確認", body: "上の架空例では来月の学費20万円と追納8万円を払えば残り2万円です。[教育計画](/tools/education)は学費月の現金を入力する画面ではなく、[二目標の予算](/tools/two-goals)の通常の二目標計算にも直近の追納納付日を指定する欄はありません。学費・追納・必要生活費を納付日順に現金表へ置きます。三目標の追加条件にある一時支出月を使う場合も指定した運用資金から引く仮定で、すでに預金から払った8万円をもう一度引きません。追納による個別の年金増額、所得控除は本人の加入履歴と税務条件で変わるため、投資の確定利回りとして扱いません。" },
    ], faqs: [{ q: "10年より前の免除月も追納できますか？", a: "追納は承認月の前10年以内の免除等期間に限られます。対象月を日本年金機構の本人記録で確認してください。" }], relatedGuides: ["retirement-income-gap-bridge-vs-lifetime", "school-fees-staggered-payments", "education-retirement-budget-allocation"],
  }),
  guide({
    slug: "inflation-jgb-maturity-floor-vs-sale-price", metaTitle: "物価連動国債の償還フロア｜途中売却価格との違い", metaDescription: "2013年度以降発行の物価連動国債の償還時フロアを、購入価格・途中売却価格と区別する。",
    h1: "物価連動国債に元本保証があれば、学費前の売却も額面でできる？", intro: "財務省が示す償還時のフロアと、途中の取引価格は別です。物価変動に連動する債券でも、資金が必要な月に現金化するなら売却条件を確認します。",
    systemCheck: [{ topic: "物価連動国債の発行年別償還フロア", lastConfirmed: "2026-12-02", source: "財務省：物価連動国債の商品設計", sourceUrl: "https://www.mof.go.jp/jgbs/topics/bond/10year_inflation-indexed/syouhinsekkei.htm" }],
    conclusion: ["2013年度以降の発行か保有債券で確認します。", "フロアは償還条件であり途中売却価格ではありません。", "投信経由なら個別債券の保証を投信口数へ転用しません。"],
    sections: [
      { h2: "発行年と償還条件を確認", body: "財務省によると、2013年度以降に発行される物価連動国債には、償還時の連動係数が1を下回っても額面で償還されるフロアがあります。2008年度までの旧発行分には同じフロアがありません。購入先、発行年、額面、償還日を個別に確かめます。", sourceLinks: [{ label: "財務省：物価連動国債の商品設計", href: "https://www.mof.go.jp/jgbs/topics/bond/10year_inflation-indexed/syouhinsekkei.htm" }] },
      { h2: "売却月に必要な現金", body: "架空に額面100万円の対象債券を102万円で買い、学費が償還前に到来し、その日の売却見積りが98万円なら、売却代金の仮額は98万円です。額面償還のフロアを使って学費月の入金を100万円と記録しません。税・経過利息・手数料を省いた単純例で、実債券の価格履歴ではありません。" },
      { h2: "98万円の着金月と学費を照合", body: "[物価連動国債と個人向け国債](/guide/japan-inflation-linked-jgb-vs-personal-jgb)を確認します。[教育計画](/tools/education)は換金額を入力する画面ではありません。架空に学費100万円の納付前に売却代金98万円が着金すれば不足は2万円ですが、納付後の着金なら学費月には100万円の現金が必要です。売却見積りと受渡日は別の現金表に記し、年単位の目標試算は[目標額の逆算](/tools/goal-cost)で今の価値に直した額から行います。購入額102万円と売却額98万円を二つの保有資産として足さず、個別債の償還条件を債券ファンドの基準価額へ転用しません。" },
    ], faqs: [{ q: "2013年度以降発行の債券は途中でも額面で売れますか？", a: "額面のフロアは償還時の条件で、途中の売却価格は市場で変わります。" }], relatedGuides: ["japan-inflation-linked-jgb-vs-personal-jgb", "us-tips-vs-japan-inflation-linked-bonds-yen-goal", "bond-fund-vs-individual-bond-maturity"],
  }),
  guide({
    slug: "treasury-reopening-accrued-interest-cash", metaTitle: "米国債リオープンの経過利息｜購入支払と初回利払", metaDescription: "リオープン債購入時の経過利息を、初回利払から得る新しい収益と二重計上しない。",
    h1: "米国債の初回利払いを、全額その期間に得た収益とみなしてよい？", intro: "既発行債の追加発行では、発行日までに積み上がった経過利息を購入時に支払い、初回利払で受け戻す場合があります。投資に使う現金と受取の時点を分けます。",
    conclusion: ["購入代金の経過利息欄を確認します。", "初回利払の現金を購入時の前払分と区別します。", "米ドルの受払と円の支払条件も分けます。"],
    sections: [
      { h2: "リオープン債の経過利息", body: "米国財務省TreasuryDirectは、reopeningのTreasury note・bondでdated dateとissue dateの間に経過利息が生じる場合、購入者がこれを支払い、最初の定期利払いに含めて受け取ると説明します。実際の請求額は入札結果・取引明細で確かめます。", sourceLinks: [{ label: "TreasuryDirect：市場性国債の購入", href: "https://treasurydirect.gov/marketable-securities/buying-a-marketable-security/" }] },
      { h2: "前払を利益に数えない", body: "説明用の架空条件で債券本体の支払1,000ドル、経過利息前払12ドル、初回利払20ドルなら、購入時は1,012ドルの現金が必要です。初回20ドルのうち12ドルを前払分の戻りと整理すると、この二時点だけの利息差額は8ドルです。額面・価格差・税・為替は省略しており、実債券の利率や将来利回りではありません。" },
      { h2: "学費に使う月と為替", body: "[STRIPSの一回支払](/guide/treasury-strips-zero-coupon-before-tuition)と区別し、[海外学費の為替計画](/guide/overseas-tuition-exchange-rate-payment-calendar)に実際の購入時ドル現金と利払の予定月を別に入れます。初回20ドルを二度収入に加えません。" },
    ], faqs: [{ q: "初回の利払が多ければ純利益も同額ですか？", a: "経過利息を購入時に支払った場合はその戻りが含まれます。取引明細の受払を照合してください。" }], relatedGuides: ["treasury-strips-zero-coupon-before-tuition", "treasury-bill-discount-face-value-cash-timing", "overseas-tuition-exchange-rate-payment-calendar"],
  }),
  guide({
    slug: "us-money-market-fund-vs-bank-sweep", metaTitle: "米国MMFと銀行預金スイープ｜預金保険と評価額", metaDescription: "証券口座の未投資資金が銀行預金型かMMF型かを確認し、FDIC保護と投資信託のリスクを区別。",
    h1: "証券口座の『現金待機』は、銀行預金と同じ保護を受ける？", intro: "米国の証券口座では未投資資金の受け皿が銀行預金型のスイープかマネーマーケット・ファンドかで異なります。表示がcashでも商品種別を確認します。",
    conclusion: ["スイープ先の正式な商品種別を確認します。", "FDICの保護とファンドの価格変動を区別します。", "払出可能日・為替・口座条件を学費期日と照合します。"],
    sections: [
      { h2: "米国SECの区別", body: "米国SECのInvestor.govは、FDIC加盟銀行のmoney market deposit accountは預金保険の対象になり得る一方、money market fundは投資信託でFDIC保証の対象外と説明します。米ドル建てでも日本の預金保険を示すものではなく、証券会社のスイープ約款と金融機関を確認します。", sourceLinks: [{ label: "米国SEC：未投資現金のスイープ", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/cash-sweep-programs-uninvested-cash-your-investment-accounts-investor-bulletin" }] },
      { h2: "同じ表示額でも別の受払", body: "架空に口座で1,000ドルを待機させ、翌月の学費900ドルを払うなら見かけの差は100ドルです。ただしMMF型では払出し時の口数・NAV、銀行型では預金先と保険条件、どちらも換金日・送金日・為替を確認します。1,000ドルは実口座の残高ではなく、元本の安全や確定利息を示す数字でもありません。" },
      { h2: "現金バッファを分類", body: "[預金保護の合算](/guide/deposit-protection-aggregation-education-reserve)は日本国内の制度として分け、[学費計画](/tools/education)に入れるのは期日までに利用できる円の手元額です。MMFの分配を銀行預金利息の保証とみなしません。" },
    ], faqs: [{ q: "money market fundならFDICに守られますか？", a: "米国SECはMMFをFDIC保護の対象外と説明します。銀行のmoney market deposit accountとは区別してください。" }], relatedGuides: ["deposit-protection-aggregation-education-reserve", "bank-deposit-vs-personal-jgb-cash-access", "overseas-tuition-exchange-rate-payment-calendar"],
  }),
  guide({
    slug: "pension-notice-gross-vs-bank-deposit-net", metaTitle: "年金通知の額面と振込額｜老後計画へ入れる現金", metaDescription: "年金額改定通知・振込通知の支払額と控除後の振込額を分け、取り崩しの不足額を確認。",
    h1: "年金の支払金額をそのまま毎月の生活費に加えてよい？", intro: "年金から所得税、社会保険料、住民税等が差し引かれる場合があります。通知に書かれた年額・支払額と口座への振込額を区別します。",
    systemCheck: [{ topic: "年金額改定通知書と振込通知書の控除後振込額", lastConfirmed: "2026-12-02", source: "日本年金機構：年金額改定通知書と年金振込通知書", sourceUrl: "https://www.nenkin.go.jp/service/jukyu/tuutisyo/gakukaitei/0601-01.html" }],
    conclusion: ["通知書の支払額・控除項目・振込額を別列にします。", "月額換算と実際の隔月振込の時期を分けます。", "不足額だけを取り崩し計画へ反映します。"],
    sections: [
      { h2: "振込額は控除後", body: "日本年金機構の年金振込通知書の説明では、年金支払額から特別徴収の社会保険料、所得税・復興特別所得税、住民税・森林環境税等を差し引いた後が振込金額です。控除は本人や自治体の条件で変わるため、源泉徴収票の年額をそのまま預金入金額としません。", sourceLinks: [{ label: "日本年金機構：通知書の見方", href: "https://www.nenkin.go.jp/service/jukyu/tuutisyo/gakukaitei/0601-01.html" }] },
      { h2: "二か月分の家計入金を区別", body: "架空の二か月分の年金支払額28万円、各種控除合計3万円、振込額25万円なら、二か月の支出が合計30万円の場合に足りない現金は5万円です。28万円を入金額にすると不足を2万円と誤計算します。ここでの控除額は実際の税率・保険料ではなく説明用です。" },
      { h2: "月額と着金月", body: "[年金の隔月入金](/guide/pension-bimonthly-cashflow-vs-monthly-withdrawal)を参照し、[取り崩し](/tools/withdrawal)には実際の可処分収入と支出の差を入れます。年金額改定時や自治体の天引き変更があれば予定表を改めます。" },
    ], faqs: [{ q: "源泉徴収票の支払金額が銀行への入金額ですか？", a: "支払金額は所得税や社会保険料を控除する前の額です。年金振込通知書の振込金額を照合してください。" }], relatedGuides: ["pension-bimonthly-cashflow-vs-monthly-withdrawal", "retirement-pension-basic-employee-double-count", "retirement-income-gap-bridge-vs-lifetime"],
  }),
  guide({
    slug: "jasso-guarantee-refund-after-final-repayment", metaTitle: "奨学金繰上返還と保証料返戻｜入金時期の判断", metaDescription: "機関保証の保証料返戻は一部繰上返還の直後に確定入金しない。返還完了と通知を確認。",
    h1: "奨学金を一部繰上返還したら、保証料がすぐ戻る？", intro: "機関保証を利用していても、一部繰上返還後に返還が続く場合、保証料返戻を翌月の現金として先に計上しません。",
    systemCheck: [{ topic: "JASSOの繰上返還後の保証料返戻時期", lastConfirmed: "2026-12-02", source: "JASSO：繰上返還と保証料", sourceUrl: "https://www.jasso.go.jp/faq/shogakukin/about/hosho/1190300_2658.html" }],
    conclusion: ["機関保証の契約と返還状況を確認します。", "一部繰上返還後の返戻を直近の現金へ加えません。", "返還完了後の返戻有無・額・時期は保証機関の通知で確認します。"],
    sections: [
      { h2: "保証料が返る条件", body: "JASSOのFAQは、一部繰上返還をしても返還が続く場合、全額の返還が完了するまで保証料は返金されないと案内します。返金は保証機関が行い、繰上返還による返還期間の短縮後に一部返戻の場合があります。必ず返る額として見積もらず、本人の通知を待ちます。", sourceLinks: [{ label: "JASSO：繰上返還と保証料返戻", href: "https://www.jasso.go.jp/faq/shogakukin/about/hosho/1190300_2658.html" }, { label: "JASSO：繰上返還申込み", href: "https://www.jasso.go.jp/shogakukin/henkan/todokede/kuriage.html" }] },
      { h2: "学費前の現金を過大にしない", body: "架空に現金40万円から今月10万円を一部繰上返還し、翌月学費35万円を払う場合、返戻前の現金は30万円で不足5万円です。保証料1万円がすぐ戻ると仮定して不足を4万円と表示しません。1万円も返戻見込や実績ではない説明用の比較額です。" },
      { h2: "返還期間と入金予定の区別", body: "[一部繰上返還と翌月返還](/guide/jasso-early-repayment-period-not-monthly-relief)を確認します。[教育計画](/tools/education)は保証料返戻の見込額や入金月を入力する画面ではありません。上の架空例では今月10万円を払って翌月に残る30万円と学費35万円を月別現金表で照合し、5万円の不足を先に手当てします。返還元本が10万円減っても、同額が生活資金へ戻るわけではありません。返戻額・着金時期が本人通知で確定した後に、その月へ現金を一度だけ加えます。" },
    ], faqs: [{ q: "一部繰上返還した月に返戻金を受け取れますか？", a: "返還が続く場合は全額返還完了まで保証料は返金されないとJASSOが案内しています。" }], relatedGuides: ["jasso-early-repayment-period-not-monthly-relief", "jasso-guarantee-fee-net-scholarship-deposit", "school-fees-staggered-payments"],
  }),
  guide({
    slug: "spouse-pension-supplement-age65-step-change", metaTitle: "配偶者65歳と加給年金｜夫婦の振替加算を別計上", metaDescription: "配偶者が65歳になったときの加給年金終了と振替加算の条件を、夫婦合計の現金で確認。",
    h1: "配偶者が65歳になった後も、加給年金を夫婦の収入へ足し続けてよい？", intro: "加給年金の対象だった配偶者が65歳になると、本人側の加給年金は終了します。振替加算は対象や金額が生年月日・加入歴で異なり、同額が自動で移るとは限りません。",
    systemCheck: [{ topic: "配偶者65歳到達時の加給年金終了と振替加算", lastConfirmed: "2026-12-02", source: "日本年金機構：加給年金額と振替加算", sourceUrl: "https://www.nenkin.go.jp/service/jukyu/seido/roureinenkin/kakyu-hurikae/20150401.html" }],
    conclusion: ["加給年金の対象者と終了月を本人通知で確認します。", "振替加算の対象・額を別に確かめます。", "夫婦合計の実振込額を到達前後で比較します。"],
    sections: [
      { h2: "同額の移管ではない", body: "日本年金機構は配偶者が65歳になると対象者への加給年金が打ち切られ、要件に該当する場合は配偶者本人の老齢基礎年金に振替加算が加わると説明します。加給年金の停止条件や振替加算の対象生年月日等も確認し、家族一律の増減額は置きません。", sourceLinks: [{ label: "日本年金機構：加給年金額と振替加算", href: "https://www.nenkin.go.jp/service/jukyu/seido/roureinenkin/kakyu-hurikae/20150401.html" }] },
      { h2: "夫婦の入金段差の説明例", body: "架空の通知で本人の基礎となる月額12万円に加給分2万円、配偶者の年金8万円を受け取る家計なら、移行前は計22万円です。65歳到達後に加給分が終了し、配偶者の振替加算が仮に月5,000円と正式通知された場合、合計は20万5,000円で差1万5,000円です。これは実際の加給額や振替加算額を示しません。" },
      { h2: "移行月の計画を比較", body: "[夫婦の退職時期](/guide/spouses-staggered-retirement)と[年金の二重計上](/guide/retirement-pension-basic-employee-double-count)を参照します。上の架空例で生活費が月24万円なら、年金額面だけの差は移行前2万円、移行後3万5,000円です。ただし手取と振込日は通知で確かめ、額面のまま投資資産から引く金額にしません。[取り崩し](/tools/withdrawal)は年金収入を入力して移行月に切り替える機能がありません。前後の手取不足額を「最初の月の取崩額」にそれぞれ入れて独立に感度確認し、移行月をまたぐ実際の現金は月別の家計表で管理します。加給と振替を同じ月の確定収入へ重複加算しません。" },
    ], faqs: [{ q: "振替加算は加給年金と同額になりますか？", a: "金額・対象は本人の生年月日や加入歴などで異なります。日本年金機構の本人通知で確認してください。" }], relatedGuides: ["spouses-staggered-retirement", "retirement-pension-basic-employee-double-count", "pension-notice-gross-vs-bank-deposit-net"],
  }),
  guide({
    slug: "treasury-frn-reset-vs-quarterly-cash", metaTitle: "米国債FRNの金利変動と四半期利払い｜学費入金", metaDescription: "Treasury FRNの基準金利変動と利息の四半期支払を区別。利上げを毎月の現金入金と誤認しない。",
    h1: "米国債FRNの金利が変わったら、その月の現金も増える？", intro: "米国財務省のFloating Rate Noteは基準金利に応じて利率が変わる債券ですが、利息の受取日まで現金の入金はありません。学費の支払月と四半期の利払月を分けます。",
    conclusion: ["利率の見直しと利息の支払日を別にします。", "市場での途中売却額と満期元本を混同しません。", "ドル利息を円支出に当てる為替・費用を確認します。"],
    sections: [
      { h2: "金利の基準と支払頻度", body: "TreasuryDirectはFRNの利率が直近13週物T-Bill入札の高値落札割引率と固定スプレッドに連動し、利息は四半期ごとに支払われると説明します。見直し頻度が高いことは毎週・毎月の口座入金を意味しません。", sourceLinks: [{ label: "TreasuryDirect：Floating Rate Notes", href: "https://www.treasurydirect.gov/marketable-securities/floating-rate-notes/" }] },
      { h2: "入金前の支出は埋まらない", body: "架空に3月末の利払見込が15ドルで、2月末の授業料が100ドル、手元ドル現金が90ドルなら、2月末には10ドル不足します。3月の見込15ドルを2月の現金へ前倒しせず、利率変更後の実際の利払額も取引明細で確かめます。15ドルは実債券のクーポン実績や将来利回りではありません。" },
      { h2: "学費月の不足は年単位試算と分ける", body: "[T-Billの割引と満期](/guide/treasury-bill-discount-face-value-cash-timing)と[STRIPSの満期一括受取](/guide/treasury-strips-zero-coupon-before-tuition)は現金入金の仕組みが異なります。[教育計画](/tools/education)は2月の現金残高を入力する画面ではありません。上の架空例では2月の手元90ドルと請求100ドルの差10ドルをその月に手当てし、3月の15ドルは実着金後だけ加えます。2月に別の資金で10ドルを借りたなら、3月の返済を同じ15ドルから払う現金表を作り、15ドルを学費の入金と返済原資の二つの自由な資産として数えません。ドルから円へ替える場合は各日の為替・費用も別に確認します。" },
    ], faqs: [{ q: "FRNの基準金利が毎週動けば毎週利息が入りますか？", a: "利率の変化と現金の支払日は別です。米国財務省はFRNの利息を四半期ごとに支払うと案内しています。" }], relatedGuides: ["treasury-bill-discount-face-value-cash-timing", "treasury-strips-zero-coupon-before-tuition", "overseas-tuition-exchange-rate-payment-calendar"],
  }),
];
