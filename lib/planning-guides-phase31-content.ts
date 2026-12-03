import type { GuidePage } from "./guide-pages";

// All example holdings, rates and cash flows are invented, not market history.
type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides"> & Partial<Pick<GuidePage, "systemCheck">>;
function guide(draft: Draft): GuidePage {
  return { ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "判断前に確認", recommendFor: draft.conclusion };
}

export const PHASE31_CONTENT_GUIDES: GuidePage[] = [
  guide({
    slug: "ideco-contribution-fee-rule-change-2027", metaTitle: "iDeCo掛金手数料の2027年変更｜拠出額と実投資額", metaDescription: "国民年金基金連合会のiDeCo加入中手数料が2027年1月に変わる。拠出額・控除手数料・商品費用を別列で確認。",
    h1: "iDeCoの掛金を月5,000円にしたら、全額を商品へ投資できる？", intro: "iDeCoには拠出時の制度手数料のほか運営管理機関・商品ごとの費用があります。さらに2027年1月の引落し分から加入中手数料の取扱いが変わる予定です。",
    systemCheck: [{ topic: "iDeCo加入中手数料の2027年1月変更", lastConfirmed: "2026-12-02", source: "iDeCo公式：2027年1月改定案内", sourceUrl: "https://www.ideco-koushiki.jp/library/pdf/leaflet202604.pdf" }],
    conclusion: ["拠出予定月と手数料の適用時期を確認します。", "掛金総額と実際の商品購入額を分けます。", "運営管理機関・商品費用も別に確認します。"],
    sections: [
      { h2: "公式の改定時期を確認", body: "iDeCo公式は2027年1月26日の引落し分から加入中手数料を従来の掛金拠出時105円から月額120円へ変更すると案内しています。年単位拠出でも拠出対象月数に応じた手数料が適用されます。運営管理機関・事務委託先・商品費用は別の資料で確認し、過去の105円を将来に固定しません。", sourceLinks: [{ label: "iDeCo公式：加入中手数料見直し", href: "https://www.ideco-koushiki.jp/library/pdf/leaflet202604.pdf" }, { label: "iDeCo公式：手数料一覧", href: "https://www.ideco-koushiki.jp/library/" }] },
      { h2: "掛金と制度控除の単純比較", body: "架空に月5,000円を12か月拠出すると掛金計は6万円です。105円が毎回控除される旧条件では制度手数料計1,260円、120円が毎月適用される新条件では1,440円で、差180円です。他の手数料や運用成果を省いた比較で、どちらの年にも全額6万円が商品へ回るとは表示しません。制度の実適用月は本人明細で確認します。" },
      { h2: "計画へ入れる数字", body: "[iDeCo停止](/guide/ideco-stop-contributions-keep-invested-assets)の手続きと混同せず、[費用感度](/tools/fee-impact)の年率費用には一回あたりの制度手数料をそのまま年率として入れません。[資産計画](/tools/plan)では家計からの拠出額と、口座残高に反映された実投資額を別に記録します。" },
    ], faqs: [{ q: "2027年以降も毎回105円ですか？", a: "iDeCo公式は2027年1月の引落し分から月額120円への見直しを案内しています。実際の明細と他の費用を確認してください。" }], relatedGuides: ["ideco-stop-contributions-keep-invested-assets", "fund-total-expense-ratio-reporting-period", "dc-ideco-locked-assets-vs-education-cash"],
  }),
  guide({
    slug: "jasso-early-repayment-period-not-monthly-relief", metaTitle: "奨学金の一部繰上返還｜翌月返還額と現金残高", metaDescription: "JASSO一部繰上返還は返還期間を短縮し、翌月返還額は通常どおり。教育・住宅の現金と二重に使わない。",
    h1: "奨学金を繰上返還したら、翌月の引落額も減る？", intro: "JASSOの一部繰上返還は返還期間を短くする取扱いです。翌月からの通常返還を止められると決めず、現金の一時支出と期間の変化を分けます。",
    systemCheck: [{ topic: "JASSO一部繰上返還の返還期間と翌月返還", lastConfirmed: "2026-12-02", source: "JASSO：繰上返還申込み", sourceUrl: "https://www.jasso.go.jp/shogakukin/henkan/todokede/kuriage.html" }],
    conclusion: ["一部繰上返還は返還期間を短縮します。", "翌月の通常返還は継続します。", "手元現金と学費の納付額を先に照合します。"],
    sections: [
      { h2: "期間短縮と月額軽減を区別", body: "JASSOは一部繰上返還で繰り上げた分の返還期間を短縮し、翌月の返還は通常どおりと説明しています。返還通知を確認し、第二種の利息や機関保証の返戻等は本人の契約条件で確かめます。", sourceLinks: [{ label: "JASSO：繰上返還申込み", href: "https://www.jasso.go.jp/shogakukin/henkan/todokede/kuriage.html" }] },
      { h2: "一時支出後も月額を残す", body: "架空に手元現金80万円、学費の支払が翌月50万円、奨学金の通常返還が月1万円で、今月20万円を繰上返還する案なら、学費前の現金は60万円です。翌月の学費と通常返還の合計51万円を払えば9万円残ります。繰上返還後の翌月返還を0円として10万円と数えません。実際の返還残高と利息は通知で確認します。" },
      { h2: "別案を比較", body: "[減額返還と猶予](/guide/jasso-repayment-reduction-vs-deferral-budget)は要件と手続きが異なります。[二目標の計画](/tools/two-goals)で繰上返還あり・なしの現金と学費期限を比較し、返還へ使った20万円を投資の初期額へ再び入れません。" },
    ], faqs: [{ q: "一部繰上返還なら翌月の返還を休めますか？", a: "JASSOは翌月からの通常返還が続くと案内しています。本人の返還通知で月額と期間を確認してください。" }], relatedGuides: ["jasso-repayment-reduction-vs-deferral-budget", "scholarship-repayment-and-mortgage-budget", "school-fees-staggered-payments"],
  }),
  guide({
    slug: "fund-of-funds-look-through-expense-two-layers", metaTitle: "ファンド・オブ・ファンズの実質費用｜二層の信託報酬", metaDescription: "投資先ファンド費用を含む実質負担率を目論見書で確認。表示済み費用を基準価額から二重に引かない。",
    h1: "ファンド・オブ・ファンズの信託報酬は、親ファンドの表示だけで足りる？", intro: "他のファンドへ投資する構造では、投資先の運用管理費用も実質的な負担に含まれます。資料の表示が親だけか合算済みかを先に確かめます。",
    conclusion: ["親と投資先の費用範囲を確認します。", "実質負担率が合算済みなら再加算しません。", "過去の基準価額から同じ費用を引き直しません。"],
    sections: [
      { h2: "投資先費用を含む開示", body: "金融庁の監督指針はファンド・オブ・ファンズについて投資先ファンドの運用管理費用を含めた実質的な負担率の分かりやすい明示を求めています。目論見書の内訳と対象期間を確認し、年率以外の購入・解約時の費用を別に見ます。", sourceLinks: [{ label: "金融庁：投資運用業の費用開示", href: "https://www.fsa.go.jp/common/law/guide/kinyushohin/06.html" }] },
      { h2: "二層の料率を一度だけ計算", body: "説明用に親ファンド年0.10％、投資先ファンド年0.15％へ全額を投資する単純構造なら、費用前残高100万円が一年間変わらない仮定の合計感度は年0.25％、約2,500円です。実商品の投資比率、日々の残高、費用対象は異なります。目論見書に実質年0.25％と既に表示されていれば0.10％と0.15％をさらに足して0.50％にしません。" },
      { h2: "費用感度と過去実績を分ける", body: "[総経費率の報告期間](/guide/fund-total-expense-ratio-reporting-period)を参照し、[費用感度](/tools/fee-impact)では費用控除前の仮定年率から一度だけ実質費用を反映します。[手元実績](/tools/own-data)の費用反映済み基準価額には再び同額を控除しません。" },
    ], faqs: [{ q: "実質負担率0.25％の表示に投資先0.15％を追加しますか？", a: "実質負担率に投資先費用が含まれるか目論見書で確認し、含まれる費用を二重に足さないでください。" }], relatedGuides: ["fund-total-expense-ratio-reporting-period", "expense-ratio-not-all-costs", "fund-redemption-reserve-vs-annual-fee"],
  }),
  guide({
    slug: "leveraged-etf-daily-two-day-path", metaTitle: "レバレッジETFの2日間｜日々2倍と累積2倍は違う", metaDescription: "JPX公式のレバレッジ型指数を基に、上下を繰り返す二日の架空計算で長期の単純2倍との違いを確認。",
    h1: "2倍レバレッジETFなら、2日間の指数損益の2倍になる？", intro: "レバレッジ型の指標は原指標の日々の変化率へ倍率を掛けます。二日以上の累積変化率を常に同じ倍率にするものではありません。",
    conclusion: ["日々の倍率と複数日の累積を分けます。", "下落後の必要資金を日付で確認します。", "指数と実ETFの費用・価格差も別に見ます。"],
    sections: [
      { h2: "日次倍率の公式説明", body: "JPXはTOPIXレバレッジ型指標を例に、日々の変動率を2倍にしても二営業日以上の累積変化率は複利効果で原指数の単純2倍と異なり得ると説明します。実ETFには運用費用・市場価格と基準価額の差が加わります。", sourceLinks: [{ label: "JPX：レバレッジ型指標", href: "https://www.jpx.co.jp/equities/products/etfs/indicators/05.html" }] },
      { h2: "上げ下げの二日を掛け算", body: "架空の原指数100が一日目＋10％で110、二日目−10％で99なら二日間は−1％です。日次2倍を単純に当てた仮の指標100は一日目120、二日目は120×0.80＝96で−4％です。原指数の二日損失−1％を2倍して−2％とはなりません。これは実ETFの価格履歴や予測ではありません。" },
      { h2: "月次積立への代入に注意", body: "[ETFの市場価格とNAV](/guide/etf-market-price-vs-nav)を確認し、[手元月次比較](/tools/own-data)へ原指数の月次率を機械的に2倍した値を実商品系列として入力しません。利用権利のある実ETFの月次率のみを端末内で用い、学費を払う月の円額を別に確認します。" },
    ], faqs: [{ q: "原指数が二日で元の水準へ戻れば2倍ETFも戻りますか？", a: "日々の変化率を掛けるため同じ水準へ戻るとは限りません。実商品の価格・費用は別に確認します。" }], relatedGuides: ["etf-market-price-vs-nav", "monthly-return-vs-buy-date", "tuition-due-before-market-recovery"],
  }),
  guide({
    slug: "jreit-ex-rights-date-vs-distribution-payment", metaTitle: "J-REITの権利落ちと分配金支払日｜家計の入金月", metaDescription: "決算期末・権利落ち・実際の分配金支払は同じ日ではない。家賃や教育費の支払月に使える円現金を整理。",
    h1: "J-REITの権利確定日に、分配金は口座へ入る？", intro: "分配金を受け取る権利の基準日と、発行体が実際に支払う日は異なります。近い家賃や学費を払う現金として、まだ入っていない分配を先取りしません。",
    conclusion: ["権利日と発行体の支払予定日を分けます。", "受取手取と分配後の証券評価額を確認します。", "確定前の分配見込を家計入金へ先取りしません。"],
    sections: [
      { h2: "権利と入金の公表資料", body: "JPXは配当落・権利落情報を公表し、上場REITの発行体は決算短信などに分配金支払開始予定日を示します。権利落ちの市場価格は分配額だけで機械的に決まらないため、支払予定を価格の保証と混同しません。個別REITの最新の決算・通知で確定額と日付を確認します。", sourceLinks: [{ label: "JPX：配当落・権利落等情報", href: "https://www.jpx.co.jp/listing/others/ex-rights/" }, { label: "JPX：上場REITの開示例", href: "https://www2.jpx.co.jp/disc/34810/140120261019552928.pdf" }] },
      { h2: "権利月と支払月の架空例", body: "架空に6月末が分配の権利基準日、実際の現金入金が8月で受取手取5,000円、7月の家賃が10万円なら、7月の家賃へまだ入金していない5,000円を足せません。必要な7月現金は10万円のままです。税や分配額、価格変化は銘柄・口座ごとに異なり、例示の日程は実銘柄の予定ではありません。" },
      { h2: "資産と現金の二列", body: "[J-REITとTOPIX](/guide/jreit-vs-topix-stock)で価格・分配の違いを確認し、[取り崩し](/tools/withdrawal)には入金済み現金と売却後残高を別に記録します。受取5,000円を使った後に同額を投資残高へ再び追加しません。" },
    ], faqs: [{ q: "権利が確定した月に分配金を引き出せますか？", a: "権利確定と支払開始日は異なります。対象REITの決算・口座通知で実際の入金を確かめます。" }], relatedGuides: ["jreit-vs-topix-stock", "distribution-cash-vs-reinvested", "pension-bimonthly-cashflow-vs-monthly-withdrawal"],
  }),
  guide({
    slug: "treasury-strips-zero-coupon-before-tuition", metaTitle: "米国STRIPS債｜利払いなしと満期の一回受取", metaDescription: "米国財務省STRIPSのゼロクーポン構造を確認。T-Billや利付債と違う満期と学費の納付月を架空例で比較。",
    h1: "米国債STRIPSを持てば、半年ごとの利息で学費を払える？", intro: "STRIPSは利付債の元本と各利払部分を別々の証券に分け、一つひとつが満期の一回支払になる仕組みです。保有中の定期的な利息入金を生活費に見込みません。",
    conclusion: ["保有するSTRIPSの満期日を一つずつ確認します。", "途中の定期現金入金を予定しません。", "米ドル額と円の納付額を別に見ます。"],
    sections: [
      { h2: "元の利付債と異なる支払", body: "TreasuryDirectはSTRIPSを元本部分と各利払部分に分離して取引するゼロクーポン証券と説明し、個々には満期の一回だけ支払われると案内しています。購入・保有は取り扱う金融機関を通じて行い、税務や価格の扱いは所在国・口座条件で確認します。", sourceLinks: [{ label: "米国財務省：STRIPS", href: "https://www.treasurydirect.gov/marketable-securities/strips/" }] },
      { h2: "満期前の現金不足", body: "架空のSTRIPS購入額950ドル、満期額1,000ドル、満期が翌年6月で、学費500ドルの納付が同年3月なら、満期まで保有する案の3月の利払いは0ドルです。50ドルの差額を3月までに受け取った利息とは呼びません。途中売却なら価格が変わり、円の納付には為替・費用が加わります。数字は実債券の価格ではありません。" },
      { h2: "利付債とT-Billから区別", body: "[T-Billの割引と満期](/guide/treasury-bill-discount-face-value-cash-timing)と[個別債とファンド](/guide/bond-fund-vs-individual-bond-maturity)を参照し、[教育計画](/tools/education)では個々の満期と学費請求を照合します。STRIPSの米ドル満期額を円建て投信の任意売却時の保証額へ転用しません。" },
    ], faqs: [{ q: "元の米国債が半年利払いならSTRIPSも半年ごとに現金が入りますか？", a: "いいえ。分離された各STRIPSは個別の満期に一度支払われます。保有証券の満期を確認してください。" }], relatedGuides: ["treasury-bill-discount-face-value-cash-timing", "us-tips-vs-nominal-treasury-notes", "school-fees-staggered-payments"],
  }),
  guide({
    slug: "working-pension-earnings-adjustment-cashflow", metaTitle: "在職老齢年金と給与｜2026年度の支給停止を家計へ反映", metaDescription: "日本年金機構の2026年度65万円基準と老齢厚生年金の調整を確認。老齢基礎年金と給与賞与を二重計上しない。",
    h1: "働きながら受ける年金を、見込額の全額で老後計画に入れてよい？", intro: "厚生年金に加入しながら老齢厚生年金を受ける場合、賃金・賞与と年金の額によって支給停止が生じ得ます。老齢基礎年金はこの支給停止の対象ではありません。",
    systemCheck: [{ topic: "2026年度在職老齢年金の支給停止調整額", lastConfirmed: "2026-12-02", source: "日本年金機構：在職老齢年金制度改正", sourceUrl: "https://www.nenkin.go.jp/tokusetsu/zairoukaisei.html" }],
    conclusion: ["給与・賞与を含む総報酬月額相当額を確認します。", "2026年度の基準額は毎年度改定され得ます。", "老齢厚生年金と基礎年金を分けて入金額を記録します。"],
    sections: [
      { h2: "2026年度基準の対象", body: "日本年金機構は2026年度の支給停止調整額を月65万円とし、老齢厚生年金の基本月額と総報酬月額相当額の合計で判定すると説明します。総報酬には標準賞与額の年額を12で割った額も含み、老齢基礎年金は停止対象外です。基準額は毎年度改定されるため、将来年へ固定しません。", sourceLinks: [{ label: "日本年金機構：在職老齢年金の2026年改正と算式", href: "https://www.nenkin.go.jp/tokusetsu/zairoukaisei.html" }] },
      { h2: "支給停止の架空例", body: "2026年度の算式だけを使う説明用に、老齢厚生年金の基本月額12万円、総報酬月額相当額60万円なら合計72万円です。65万円を超える7万円の半額3万5,000円が停止相当で、調整後の老齢厚生年金は8万5,000円です。老齢基礎年金はこの計算へ足さず別に確認し、賃金60万円をそのまま手取りとも呼びません。個別通知を優先します。" },
      { h2: "積立から取り崩しの切替", body: "[年金内訳の二重計上](/guide/retirement-pension-basic-employee-double-count)を確認します。月の生活費が30万円、給与と調整後の年金の実際の手取合計が仮に26万円なら、差額4万円がその月に必要な取崩額です。上の60万円は総報酬月額相当額であり手取26万円の根拠ではありません。[取り崩し](/tools/withdrawal)の「最初の月の取崩額」へ不足額を一つだけ入力し、年金・給与を同計算機の収入欄へ入力できると考えません。給与や支給停止が変わる月は、家計表で月別に手取を更新してから別条件で再試算します。支給停止前12万円と調整後8万5,000円を同時に収入へ足さず、年金の実振込月も別に確認します。" },
    ], faqs: [{ q: "65万円は毎年同じ基準額ですか？", a: "2026年度の額で、毎年度改定され得ます。本人の年金通知と最新の日本年金機構資料で確認してください。" }], relatedGuides: ["retirement-pension-basic-employee-double-count", "retirement-income-gap-bridge-vs-lifetime", "pension-bimonthly-cashflow-vs-monthly-withdrawal"],
  }),
  guide({
    slug: "jasso-income-linked-repayment-start-year-transition", metaTitle: "所得連動返還の初年度と翌年｜定額返還との月額切替", metaDescription: "JASSO第一種の所得連動返還は初年度と翌年以降で月額算出が異なる。家計の返還予定を通知の月から切り替える。",
    h1: "所得連動返還を選べば、返還開始月から直近の所得に応じた額になる？", intro: "JASSOの所得連動返還方式では返還初年度と二年目以降で返還月額の決まり方が異なります。返還期間・月額を一つの固定額としません。",
    systemCheck: [{ topic: "所得連動返還の初年度と2年目以降", lastConfirmed: "2026-12-02", source: "JASSO：返還月額の算出", sourceUrl: "https://www.jasso.go.jp/shogakukin/henkan/houhou/henkan_hoshiki/shotokurendo/santei.html" }],
    conclusion: ["対象となる貸与・方式を本人書面で確認します。", "返還開始後の9月までと翌10月以降を分けます。", "所得連動も返還元本の免除ではありません。"],
    sections: [
      { h2: "月額が切り替わる時点", body: "JASSOは所得連動返還の返還初年度は定額返還方式で計算した額の半分を基本とし、返還開始後の翌10月以降は前年の課税対象所得等に応じた算定に切り替わると案内しています。採用年度、複数貸与、子どもの数、最低額等で異なるため、本人の返還予定表で確認します。", sourceLinks: [{ label: "JASSO：所得連動返還月額の算出", href: "https://www.jasso.go.jp/shogakukin/henkan/houhou/henkan_hoshiki/shotokurendo/santei.html" }, { label: "JASSO：返還2年目への切替", href: "https://www.jasso.go.jp/faq/shogakukin/henkan/shotokurendo/1190588_2716.html" }] },
      { h2: "二段階の家計予算", body: "説明用に本人通知で初年度の月額6,000円、翌10月以降の正式通知で月額9,000円と確定した場合、変更後の家計余力は月3,000円減ります。先の12か月を6,000円で固定すれば、切替後12か月で最大3万6,000円を過大に投資へ回す計画になります。この数字は所得からの返還額を推計したものではなく、通知された二額を比較する架空例です。" },
      { h2: "猶予制度と別に扱う", body: "[減額返還と猶予](/guide/jasso-repayment-reduction-vs-deferral-budget)とは制度が異なります。[積立変更](/tools/contribution-changes)には正式通知が適用される月を設定し、収入変化だけで返還額の見込を自動決定しません。返還額が低い月の余力を将来の確定資産へも重複計上しません。" },
    ], faqs: [{ q: "所得連動なら返還初月から前年所得の額ですか？", a: "初年度の算出と返還2年目以降の算出は異なります。本人通知の適用月・額を確かめてください。" }], relatedGuides: ["jasso-repayment-reduction-vs-deferral-budget", "scholarship-repayment-and-mortgage-budget", "jasso-first-vs-second-loan-budget"],
  }),
];
