import type { GuidePage } from "./guide-pages";

// All amounts, exchange rates and dates in examples are hypothetical, not actual benefits or quotes.
type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "本人の資料で確認", recommendFor: draft.conclusion });

export const PHASE47_JAPAN_GUIDES: GuidePage[] = [
  guide({
    slug: "jasso-october-grant-reclassification-budget",
    metaTitle: "給付奨学金の10月支援区分見直し｜教育費の月予算",
    metaDescription: "JASSO給付奨学金の支援区分見直しで10月以降の振込が変わり得る。前年度の月額を卒業まで固定しない。",
    h1: "給付奨学金の月額は、採用時の額が卒業まで続く？",
    intro: "JASSOの給付奨学金は家計の適格認定などで支援区分が見直され、10月以降の振込額が変わることがあります。本人の支援区分と通知を確認する前に採用時の額を卒業まで延長せず、学費・生活費の必要月を再計算します。",
    systemCheck: [{ topic: "JASSO給付奨学金の支援区分見直しと10月以降の支給", lastConfirmed: "2026-12-02", source: "JASSO：給付奨学生の支援区分見直し", sourceUrl: "https://www.jasso.go.jp/shogakukin/saiyochu/kyufu/tekikaku_kakei/shienkubun.html" }],
    conclusion: ["本人の区分見直し結果・処置通知を確認します。", "10月以降の実振込に家計表を切り替えます。", "学費の不足と貸与の返還を別に考えます。"],
    sections: [
      { h2: "同じ学年でも月額は変わり得る", body: "JASSOは毎年の家計認定で支援区分が変わると、10月以降の給付月額が変わり、対象外なら振込がないことも案内します。どの区分になるかを本人の所得だけで推測せず、通知やスカラネット・パーソナルで確認します。年度ごとの制度変更も公式案内を優先します。", sourceLinks: [{ label: "JASSO：支援区分見直し", href: "https://www.jasso.go.jp/shogakukin/saiyochu/kyufu/tekikaku_kakei/shienkubun.html" }] },
      { h2: "家計余力の架空差額", body: "架空に9月までの月振込4万円が10月から2万円になり、その状態が続くなら、他の家計条件が同じ場合の余力は10月から月2万円減ります。10月〜翌3月の六か月で12万円、翌9月まで十二か月なら24万円の差です。10月の学費納付が仮に5万円で、見直し前の受取4万円を当て込んで別現金1万円を用意していた家計は、見直し後の受取2万円では別現金3万円が必要です。10月分の不足2万円を翌月の給付に先送りしても、支払日には使えません。実際には本人の通知で開始月と月額を確かめ、これらを制度上の区分額とは扱いません。" },
      { h2: "目標までの支払を更新", body: "[給付と貸与の違い](/guide/scholarship-grant-vs-loan-budget)と[学費の分割支払](/guide/school-fees-staggered-payments)を参照します。[教育計画](/tools/education)と[積立変更](/tools/contribution-changes)は月別の給付振込額を入力する画面ではありません。[三計画比較](/tools/compare-plans)の月額変更も開始から整数年後の指定で、10月の変更を正確に入力できません。本人の実振込と学費請求を月別表で照合したうえで、計算機には年単位で表せる代替条件だけを置きます。" },
    ],
    faqs: [{ q: "採用時の給付月額を卒業まで確定収入にできますか？", a: "家計認定等で変わり得ます。本人の10月以降の通知を確認してください。" }],
    relatedGuides: ["scholarship-grant-vs-loan-budget", "school-fees-staggered-payments", "jasso-enrollment-special-loan-after-admission-fee"],
  }),
  guide({
    slug: "jasso-off-campus-proof-vs-rent-cash-start",
    metaTitle: "給付奨学金の自宅外月額｜家賃開始と承認後振込",
    metaDescription: "自宅外通学の証明審査前は自宅月額で振り込まれる。家賃開始月と増額が実際に入る月を分けて予算化。",
    h1: "自宅を出て家賃を払い始めれば、奨学金もその月から増える？",
    intro: "JASSOの給付奨学金で自宅外通学の月額を受けるには、証明書類の提出と審査が必要です。家賃の開始月と、本人の口座へ自宅外月額が振り込まれる月を同じと決めず、審査中の現金不足を用意します。",
    systemCheck: [{ topic: "給付奨学金自宅外通学の申請・審査後の月額反映", lastConfirmed: "2026-12-02", source: "JASSO：自宅外通学の取扱い", sourceUrl: "https://www.jasso.go.jp/shogakukin/about/kyufu/zitakugai.html" }],
    conclusion: ["賃貸借契約と自宅外証明の提出を確認します。", "審査中の実振込額で家賃を払う計画にします。", "差額の振込は通知・実入金で確認します。"],
    sections: [
      { h2: "家賃支払と審査終了は別", body: "JASSOは自宅外月額には申請書類・賃貸借契約書等の提出と審査が必要で、審査完了までは自宅月額を支給すると案内します。遡及差額が出る場合もいつ振り込まれるかを先に確定とせず、本人の通知を確認します。", sourceLinks: [{ label: "JASSO：自宅外通学の取扱い", href: "https://www.jasso.go.jp/shogakukin/about/kyufu/zitakugai.html" }, { label: "JASSO：採用通知・振込開始", href: "https://www.jasso.go.jp/shogakukin/saiyochu/kyufu/tuuti.html" }] },
      { h2: "家賃が先の架空例", body: "架空に4月から家賃6万円、自宅月額の給付2万円、自宅外月額の見込み4万円なら、審査前の4月と5月は家賃との差を各4万円ずつ別資金から用意します。自宅外月額を受け取る前提で各月2万円だけを用意していた案との差は二か月で4万円です。後日、4・5月分の差額計4万円が実際に振り込まれると確認できた場合だけ、その入金月に立替元へ返す等の用途を一回配分します。差額の認定月・実振込月は本人の通知で確認し、4月の家賃へ前倒ししません。数字は実際の区分額ではありません。" },
      { h2: "教育と住居の二つの予算", body: "[入学前の貸与振込](/guide/jasso-enrollment-special-loan-after-admission-fee)と[給付と貸与の違い](/guide/scholarship-grant-vs-loan-budget)を参照します。[教育計画](/tools/education)は学費・家賃の支払月を入力できる画面ではないため、賃貸契約の引落日と学校の納付日を別の月別現金表に置き、目標額の年単位試算と区別します。" },
    ],
    faqs: [{ q: "家賃を払い始めた月に自宅外月額が振り込まれますか？", a: "証明と審査が必要です。本人の振込と審査状況を確認してください。" }],
    relatedGuides: ["jasso-enrollment-special-loan-after-admission-fee", "scholarship-grant-vs-loan-budget", "school-fees-staggered-payments"],
  }),
  guide({
    slug: "jasso-grant-first-loan-combined-adjustment-cash",
    metaTitle: "給付奨学金と第一種貸与の併給調整｜合計振込額",
    metaDescription: "給付採用後の第一種貸与は併給調整で減額・停止され得る。希望額を単純合算せず本人の月別通知で家計を計算。",
    h1: "給付奨学金と第一種の希望月額は、そのまま足して受け取れる？",
    intro: "JASSOの給付奨学金と第一種貸与奨学金を併せて使う場合は、貸与額に併給調整がかかります。給付と借入の希望月額をそのまま合計して家計予算に入れず、本人の区分・通学形態・振込通知で実額を確認します。",
    systemCheck: [{ topic: "給付奨学金と第一種奨学金の併給調整", lastConfirmed: "2026-12-02", source: "JASSO：給付奨学金と併せて利用する第一種", sourceUrl: "https://www.jasso.go.jp/shogakukin/about/taiyo/taiyo_1shu/heikyutyosei/index.html" }],
    conclusion: ["給付と第一種それぞれの実振込額を確認します。", "貸与希望額に併給調整を反映します。", "貸与分だけ将来の返還を別表に置きます。"],
    sections: [
      { h2: "貸与は希望額から変わる", body: "JASSOは給付奨学金と第一種貸与奨学金を併用すると第一種の月額を調整し、ゼロになる場合もあると説明します。採用・自宅外承認時にも入金が変わり得ます。第二種の条件まで同じと推定せず、本人の採用通知・併給調整後の月額を確認します。", sourceLinks: [{ label: "JASSO：併給調整", href: "https://www.jasso.go.jp/shogakukin/about/taiyo/taiyo_1shu/heikyutyosei/index.html" }] },
      { h2: "希望額と実振込の架空差", body: "架空に給付の見込み3万円、第一種の希望4万円でも、本人通知で第一種が併給調整後1万円なら、実振込合計は4万円です。4月の学費6万円をこの入金だけで払う例では別現金2万円が必要で、希望額を足した7万円との差3万円を支払日の現金として数えません。入金が4月の請求日より後なら、その日の必要別現金は6万円です。また第一種の1万円は給付ではなく将来返還する貸与です。数字は制度上の実区分額ではありません。" },
      { h2: "学費と返還を別に", body: "[第一種と第二種の貸与比較](/guide/jasso-first-vs-second-loan-budget)と[給付と貸与の家計差](/guide/scholarship-grant-vs-loan-budget)を参照します。[教育計画](/tools/education)は振込月や併給調整後の額を入力する画面ではありません。本人の給付・貸与それぞれの実振込見込みを請求日と並べた現金表で確認し、貸与の返還開始は将来の支出へ別に置きます。" },
    ],
    faqs: [{ q: "給付と第一種の希望月額を合算してよいですか？", a: "第一種に併給調整があります。本人の決定通知で実振込額を確認してください。" }],
    relatedGuides: ["jasso-first-vs-second-loan-budget", "scholarship-grant-vs-loan-budget", "jasso-october-grant-reclassification-budget"],
  }),
  guide({
    slug: "housing-savings-payroll-vs-down-payment-cash",
    metaTitle: "財形住宅貯蓄と住宅頭金｜給与天引きと払出し日",
    metaDescription: "財形住宅貯蓄の給与天引きと住宅購入目的の払出条件を確認。頭金・手付金の支払月に利用可能な現金と区別。",
    h1: "給与天引きの財形住宅貯蓄は、手付金を払う日に自由に引き出せる？",
    intro: "財形住宅貯蓄は住宅の取得や増改築等を目的とする給与天引きの貯蓄です。一般の普通預金と同じ払出手続きや目的外の取扱いではありません。売買契約の手付金日と財形の払出条件・資金の入金日を照らします。",
    systemCheck: [{ topic: "財形住宅貯蓄の目的と給与天引き・目的外払出", lastConfirmed: "2026-12-02", source: "厚生労働省：財形貯蓄制度", sourceUrl: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000106564.html" }],
    conclusion: ["勤務先・契約金融機関の払出書類と日程を確認します。", "手付金と引渡し時の必要額を別にします。", "給与天引き済みの額を手取り現金から二重に引きません。"],
    sections: [
      { h2: "目的と手続きのある貯蓄", body: "厚労省は財形住宅貯蓄を住宅取得・増改築等のための制度と説明し、目的外の払出しには利子等課税の取扱いがあると案内しています。実際の払出条件・書類・入金日は財形契約と勤務先に確認し、口座評価額を契約日に現金化済みと扱いません。", sourceLinks: [{ label: "厚生労働省：財形貯蓄制度", href: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000106564.html" }] },
      { h2: "頭金と天引きの架空例", body: "架空に財形残高120万円、契約時手付金50万円、引渡し時の残額70万円なら、財形から手付金日前に払出せるかを先に確認します。本人の給与明細の手取りが財形月2万円の天引き後なら、同じ2万円を手取り予算から再度減らしません。額は住宅要件や本人契約の払出可否を示しません。" },
      { h2: "購入後の余力", body: "[頭金の支払期限](/guide/housing-down-payment-deadline)と[住居費の年払い](/guide/annual-housing-cost-vs-monthly-plan)を参照します。[三目標の計画](/tools/two-goals)では、払出可能時期を確認した財形残高を住宅に割り当てるなら、同じ額を教育・老後の初期資産にも配りません。手付金の実際の支払月に財形をまだ払出せない場合は、年単位の目標不足が0でも別の現金を家計表で確認します。" },
    ],
    faqs: [{ q: "財形住宅貯蓄を普通預金と同じ手続きでいつでも使えますか？", a: "契約の払出要件・入金日と目的外の取扱いを勤務先・金融機関に確認してください。" }],
    relatedGuides: ["housing-down-payment-deadline", "annual-housing-cost-vs-monthly-plan", "two-deadlines-cash-boundary"],
  }),
  guide({
    slug: "broker-segregated-assets-vs-investment-loss-protection",
    metaTitle: "証券会社の分別管理と投資者保護基金｜値下がりは補償？",
    metaDescription: "証券会社破綻時の資産返還と市場価格の損失は別。分別管理と投資者保護基金を預金保険とも区別して確認。",
    h1: "証券会社が分別管理していれば、買った投信の値下がりも補償される？",
    intro: "証券会社の分別管理は顧客の預かり資産を証券会社の自己資産と分ける仕組みです。返還できない例外時には投資者保護基金の補償がありますが、投資信託や株価の市場損失を元本に戻す仕組みではありません。銀行で買った商品には取扱いの違いもあります。",
    systemCheck: [{ topic: "証券会社の分別管理と投資者保護基金の範囲", lastConfirmed: "2026-12-02", source: "日本投資者保護基金：Q&A", sourceUrl: "https://jipf.or.jp/qa/" }],
    conclusion: ["購入先が基金の会員証券会社か確認します。", "分別管理と返還不能時の補償を分けます。", "投資商品の時価下落は資産計画で別に試します。"],
    sections: [
      { h2: "業者破綻と商品値下がりは別", body: "日本投資者保護基金は証券会社の分別管理と、破綻等で顧客資産が返還されない場合の補償を説明し、投資商品の市場損失や発行体の債務不履行を補償する制度ではないと明記します。銀行で購入した投信の取扱いも異なるため、本人の購入先を確認します。", sourceLinks: [{ label: "日本投資者保護基金：Q&A", href: "https://jipf.or.jp/qa/" }, { label: "金融庁：証券会社破綻時の保護", href: "https://www.fsa.go.jp/receipt/soudansitu/advice03.html" }] },
      { h2: "取得額と現在時価の架空例", body: "架空に投信を100万円で買い、価格下落で現在時価が80万円なら、証券会社が適切に分別管理していても市場の損失20万円は消えません。返還すべき資産の時価と購入額を分けます。80万円を学費に使う場合は売却・受渡日も確認します。これらは実商品の価格ではありません。" },
      { h2: "預金保険とも分ける", body: "[預金保護の合算](/guide/deposit-protection-aggregation-education-reserve)と[銀行預金と個人向け国債](/guide/bank-deposit-vs-personal-jgb-cash-access)を参照します。[教育計画](/tools/education)へは購入元本でなく必要日の換金手取を試します。" },
    ],
    faqs: [{ q: "証券会社の基金が投資損失を元本まで補いますか？", a: "市場価格の下落を補う制度ではありません。購入先と商品時価を分けて確認してください。" }],
    relatedGuides: ["deposit-protection-aggregation-education-reserve", "bank-deposit-vs-personal-jgb-cash-access", "bond-fund-vs-individual-bond-maturity"],
  }),
  guide({
    slug: "foreign-currency-bank-deposit-vs-yen-savings-protection",
    metaTitle: "外貨預金と円預金｜預金保険・円の学費手取",
    metaDescription: "日本の外貨預金は預金保険の対象外。外貨元本が同じでも為替と円転費用で教育費に使える円額が変わる。",
    h1: "銀行の外貨預金なら、円預金と同じ保護で学費を用意できる？",
    intro: "日本の外貨預金は銀行の商品ですが、預金保険の対象外です。外貨建ての元本表示が変わらなくても、円で払う学費へ使うときは為替・円転費用によって現金額が変わります。円預金と外貨預金の保護と支払通貨を別に確認します。",
    systemCheck: [{ topic: "国内外貨預金の預金保険対象外と為替リスク", lastConfirmed: "2026-12-02", source: "金融庁：外貨定期預金の利用上の注意", sourceUrl: "https://www.fsa.go.jp/receipt/soudansitu/20070131.html" }],
    conclusion: ["銀行の外貨預金と円預金の保護を区別します。", "円転時の為替・手数料と受取日を確認します。", "学費支払日は円の手取で不足を試します。"],
    sections: [
      { h2: "銀行の商品でも保護は同じでない", body: "金融庁は外貨預金が預金保険の対象外であり、円高で円換算額が減る可能性を説明します。利息付き円普通預金や定期預金の保護の取扱いを外貨預金へ持ち込まず、本人の預入銀行の契約・円転相場を確認します。", sourceLinks: [{ label: "金融庁：外貨預金の留意点", href: "https://www.fsa.go.jp/receipt/soudansitu/20070131.html" }, { label: "金融庁：預金保険制度", href: "https://www.fsa.go.jp/policy/payoff/" }] },
      { h2: "外貨元本と円の手取差", body: "架空に1,000ドルを1ドル150円で預け、学費の円転時が1ドル140円なら、為替のみの円換算は15万円から14万円へ一万円減ります。金利・為替手数料・税を省いた例であり、実際の為替相場や将来受取ではありません。円で15万円必要なら差を別現金で用意します。" },
      { h2: "円の期限を優先", body: "[海外学費の為替と支払日](/guide/overseas-tuition-exchange-rate-payment-calendar)と[円の頭金と外貨資産](/guide/housing-down-payment-investment-currency-risk)を参照します。[教育計画](/tools/education)にはドル額をそのまま円額として入力しません。" },
    ],
    faqs: [{ q: "外貨定期預金は銀行にあるので預金保険の対象ですか？", a: "国内の外貨預金は預金保険の対象外です。銀行の説明と円転時の条件を確認してください。" }],
    relatedGuides: ["overseas-tuition-exchange-rate-payment-calendar", "housing-down-payment-investment-currency-risk", "deposit-protection-aggregation-education-reserve"],
  }),
];
