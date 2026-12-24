import type { GuidePage } from "./guide-pages";

// Illustrative balances and rates only. No product returns or user data here.
type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides"> & Partial<Pick<GuidePage, "systemCheck">>;
function guide(draft: Draft): GuidePage {
  return { ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "確認する条件", recommendFor: draft.conclusion };
}

export const PHASE30_CONTENT_GUIDES: GuidePage[] = [
  guide({
    slug: "ideco-stop-contributions-keep-invested-assets", metaTitle: "iDeCo掛金の停止と運用指図者｜資産を引き出さず家計を見直す", metaDescription: "iDeCo掛金を止める手続きと保有資産の運用継続、追納不可を区別。家計の積立予算を切り替える月を架空例で示す。",
    h1: "iDeCoの掛金を止めたら、残高を現金で受け取れる？", intro: "家計が厳しい月に拠出を止める手続きと、年金資産を引き出すことは別です。加入者資格を喪失して運用指図者になる場合、今ある資産は年金口座に残ります。",
    systemCheck: [{ topic: "iDeCo掛金停止と追納", lastConfirmed: "2026-12-02", source: "iDeCo公式FAQ", sourceUrl: "https://www.ideco-koushiki.jp/faq/" }],
    conclusion: ["停止は運営管理機関への手続きで確認します。", "保有する年金資産は自由に引き出せません。", "未拠出月を後で追納した投資元本にしません。"],
    sections: [
      { h2: "拠出停止の手続きと未納月", body: "iDeCo公式FAQは、加入者資格喪失手続きで運用指図者となり掛金拠出を止められること、残高不足などで引き落とせなかった月の掛金は追納できないことを説明しています。適用月や口座管理費は本人の金融機関で確認します。", sourceLinks: [{ label: "iDeCo公式：掛金停止と追納FAQ", href: "https://www.ideco-koushiki.jp/faq/" }] },
      { h2: "現金余力と年金残高を別計算", body: "架空例で毎月のiDeCo本人掛金1万円を停止し、月の手取りから生活費を差し引いた残りが2万円なら、停止後の家計余力を最大3万円と置くのは、実際に本人の引落しが止まった月からです。すでに保有するiDeCo資産80万円をその月の使える現金へ足しません。税負担や手取りの変化は本人資料で確認します。" },
      { h2: "計算機の変更月を揃える", body: "[積立変更](/tools/contribution-changes)ではiDeCo停止後の投資可能月額を別案として入力し、[教育と年金の境界](/guide/dc-ideco-locked-assets-vs-education-cash)では拘束資産を学費の初期現金に移しません。手続き中は停止が承認・適用された月を確認してから予算へ反映します。" },
    ], faqs: [{ q: "掛金を止めた月の分を後で追納できますか？", a: "iDeCo公式は未拠出月の追納不可を案内しています。本人の資格と手続き時期を金融機関に確認してください。" }], relatedGuides: ["dc-ideco-locked-assets-vs-education-cash", "corporate-dc-auto-transfer-after-job-change", "bonus-after-pause-restart-budget"],
  }),
  guide({
    slug: "jasso-tuition-postpayment-school-vs-living-cash", metaTitle: "授業料後払い制度と生活費奨学金｜学校への振込を現金に足さない", metaDescription: "JASSO授業料後払い制度の支援対象授業料と生活費奨学金は振込先が異なる。学校への充当と本人の生活現金を分ける。",
    h1: "授業料後払いの支援額を、本人の生活費口座に全額足せる？", intro: "授業料後払い制度では、支援対象授業料が学校へ振り込まれる取扱いがあります。本人の生活費奨学金と同額の現金入金として二重に数えません。",
    systemCheck: [{ topic: "授業料後払い制度の支援対象授業料と振込先", lastConfirmed: "2026-12-02", source: "JASSO：授業料後払い制度", sourceUrl: "https://www.jasso.go.jp/shogakukin/about/taiyo/atobarai/index.html" }],
    conclusion: ["学校と本人の振込先を通知で分けます。", "生活費には実際の本人入金だけを使います。", "支援は貸与であり返還予定を確認します。"],
    sections: [
      { h2: "学校の充当通知と本人口座", body: "JASSOは支援対象授業料を貸与したものとして原則学校へ振り込み、生活費奨学金は本人に振り込むと説明します。学校の取扱いによって本人の口座へ入る例外もあるため、授業料の納付指示と本人通帳の実入金を照合します。大学院修士段階が対象で、学校と本人の制度要件を確認してください。", sourceLinks: [{ label: "JASSO：授業料後払い制度", href: "https://www.jasso.go.jp/shogakukin/about/taiyo/atobarai/index.html" }] },
      { h2: "支援総額と使える現金の差", body: "架空の月で学校への支援対象授業料50万円、本人への生活費奨学金の保証料控除後の実振込4万円とします。学校に50万円が充当され本人の口座が4万円増えたなら、本人が自由に使える現金は54万円ではなく4万円です。支援対象授業料を学校への充当額と本人の積立初期資産の両方へ加えず、返還すべき貸与額と保証料は本人の通知で確かめます。" },
      { h2: "二つの教育目標へ接続", body: "[学費と奨学金入金](/guide/tuition-before-grant-reimbursement)を参照し、[教育計画](/tools/education)では学校の残る請求額と本人の現金を別に置きます。学校の支援決定前に学費を0円としないこと、生活費貸与を将来の返還不要資産と見なさないことが大切です。" },
    ], faqs: [{ q: "学校に振り込まれた50万円は家計の預金ですか？", a: "学校へ充当された額は本人が自由に引き出せる預金ではありません。学校の通知と本人の振込明細を確認してください。" }], relatedGuides: ["tuition-before-grant-reimbursement", "jasso-guarantee-fee-net-scholarship-deposit", "scholarship-grant-vs-loan-budget"],
  }),
  guide({
    slug: "education-loan-interest-only-grace-and-principal", metaTitle: "教育ローンの元金据置｜在学中の月額と卒業後の返済", metaDescription: "日本政策金融公庫の元金据置中は利息のみの返済が可能。月額減少と元金残高を別に置く家計計算。",
    h1: "教育ローンの元金据置で在学中に払う額が減れば、借金も減る？", intro: "在学期間中に元金の返済を据え置く契約では、支払額が利息のみになる場合があります。その期間の家計余力が増えても、借入元金が返済されたことにはなりません。",
    systemCheck: [{ topic: "国の教育ローンの元金据置", lastConfirmed: "2026-12-02", source: "日本政策金融公庫：教育ローンFAQ", sourceUrl: "https://www.jfc.go.jp/n/faq/kyoqa_m.html" }],
    conclusion: ["元金据置の契約可否を公庫で確認します。", "在学中の利息と卒業後の元利返済を分けます。", "据置中の元金を返済済みとしません。"],
    sections: [
      { h2: "据置の意味を確認", body: "日本政策金融公庫は在学期間中の元金返済据置と利息のみの返済を案内し、据置期間は返済期間に含まれると説明しています。金利、返済開始日、具体的な月額は融資契約と公庫のシミュレーションで確かめます。", sourceLinks: [{ label: "日本政策金融公庫：教育ローンFAQ", href: "https://www.jfc.go.jp/n/faq/kyoqa_m.html" }, { label: "日本政策金融公庫：返済シミュレーション", href: "https://www.jfc.go.jp/n/finance/ippan/sim.html" }] },
      { h2: "利息だけ払う架空の一年", body: "仮に借入元金100万円・年率3％で、残高が一年中100万円のままとする単純条件なら、利息相当は年間3万円です。毎月均等の単純化では月2,500円ですが、実契約の利払・日割計算では異なります。この一年に3万円払っても元金100万円は残り、据置なしの返済総額や卒業後月額との差はこの計算だけでは決まりません。3％は実際の公庫金利ではありません。" },
      { h2: "卒業月で家計を切り替える", body: "[親の教育ローンと学生の貸与](/guide/education-loan-parent-vs-student-scholarship-debt)で借主を分け、[積立変更](/tools/contribution-changes)で卒業後の正式な返済予定表に従って月額を変えます。在学中の利息のみの支払いを卒業後も固定費とする計画は元金返済を見落とします。" },
    ], faqs: [{ q: "元金据置の間に利息だけ払えば元金はなくなりますか？", a: "元金は据え置かれます。契約の返済予定表で卒業後の返済と総額を確認してください。" }], relatedGuides: ["education-loan-parent-vs-student-scholarship-debt", "scholarship-repayment-and-mortgage-budget", "education-retirement-budget-allocation"],
  }),
  guide({
    slug: "old-nisa-expiry-no-new-nisa-rollover", metaTitle: "旧NISA満了と新NISA｜ロールオーバーできない資産", metaDescription: "旧NISA商品の非課税期間満了時の選択と新NISAへ直接移管不可を金融庁資料で確認。売却時の現金と新規買付を区別する。",
    h1: "旧NISAで買った投信は、満了後に新NISAへそのまま移せる？", intro: "2023年までのNISAで保有した商品は旧制度の非課税期間に従って別枠で管理されます。満了時に新制度へそのまま移管することはできません。",
    systemCheck: [{ topic: "旧NISAの非課税期間と新NISAへの移管不可", lastConfirmed: "2026-12-02", source: "金融庁：2023年までのNISA", sourceUrl: "https://www.fsa.go.jp/policy/nisa2/till2023/index.html" }],
    conclusion: ["旧制度の購入年と満了年を確認します。", "旧NISAから新NISAへの直接移管はできません。", "売却と新規買付は別の取引です。"],
    sections: [
      { h2: "旧制度の期間と満了後", body: "金融庁は旧つみたてNISAの購入時から20年間、旧一般NISAの5年間という非課税期間、2024年以降の新NISAへの移管不可を説明しています。満了前に売却するか、満了後に課税口座へ払い出すかを商品と年ごとに確認します。", sourceLinks: [{ label: "金融庁：2023年までのNISA", href: "https://www.fsa.go.jp/policy/nisa2/till2023/index.html" }] },
      { h2: "満了と新規購入を別の台帳へ", body: "架空の旧NISA保有商品が評価額70万円となり満了前に売却するなら、現金化した70万円と新NISAでの買付70万円は二つの取引です。保有商品を新制度へ無手続きで移した70万円とは数えません。課税口座へ払い出された後の取得価額と課税関係は個別口座資料で確認し、新NISA年枠を旧制度の元本と混ぜません。" },
      { h2: "購入目的と期限で判断", body: "[二目標の計画](/tools/two-goals)では学費に使うなら売却・入金日を確かめ、新NISAで再購入する案なら同じ現金を学費にも投資初期額にも使いません。旧口座を売却せず満了まで持つ案と再購入案は課税・費用・相場変動を別に比較します。" },
    ], faqs: [{ q: "旧NISAの投信は新NISAの枠に自動で入りますか？", a: "入りません。旧制度のまま期間満了まで保有でき、新制度へ直接移管はできません。" }], relatedGuides: ["nisa-beginner", "nisa-reinvested-distribution-allowance", "two-deadlines-cash-boundary"],
  }),
  guide({
    slug: "corporate-bond-call-date-reinvestment-gap", metaTitle: "繰上償還条項付き社債｜満期前に返る元本と再投資", metaDescription: "コール可能な社債は満期より前に発行体が償還する場合がある。予定利息と教育費の支払月を別にする架空計算。",
    h1: "社債の満期まで利息を受け取る計画は、繰上償還でも同じ？", intro: "発行体が満期前に償還できる条項がある社債では、当初満期まで同じ利息を受け取るとは限りません。返ってきた現金の再投資条件も変わります。",
    conclusion: ["発行体の償還条件と日付を確認します。", "満期までの利息を確定収入として先取りしません。", "繰上償還後の現金と学費期限を照らします。"],
    sections: [
      { h2: "コール条項と発行体", body: "FINRAはコール可能な債券では発行体が予定満期より前に元本を返し利払いを止められること、受取現金を同等条件で再投資できないリスクを説明します。個別社債の発行要項から繰上償還日、償還価格、信用・通貨を確認します。", sourceLinks: [{ label: "FINRA：Callable bondと再投資リスク", href: "https://syndication.finra.org/content/baby-bonds-what-know-investing" }] },
      { h2: "予定利息を前倒ししない例", body: "架空の額面100万円・年3％の社債を5年後満期と想定すると、単純な年額利息3万円を5年受け取る案は15万円です。2年後に額面で繰上償還され、その後の利払が止まる仮定では当初社債からの利息は6万円です。残り9万円を確定入金にしません。税、償還価格、実際の利払日は発行要項によります。" },
      { h2: "再投資と支払いの月を分ける", body: "[個別債券とファンド](/guide/bond-fund-vs-individual-bond-maturity)を確認し、[教育計画](/tools/education)では償還金を受け取った後に使える現金と、学費を払う月を並べます。次の債券で同じ3％が得られると決めず、手元現金に置く案とも比較します。" },
    ], faqs: [{ q: "繰上償還されても満期までの利息は受け取れますか？", a: "一般に償還後の利払いは続きません。個別の発行要項で償還日と価格を確認してください。" }], relatedGuides: ["bond-fund-vs-individual-bond-maturity", "short-vs-long-duration-bond-funds", "school-fees-staggered-payments"],
  }),
  guide({
    slug: "floating-rate-treasury-note-reset-vs-payment", metaTitle: "米国変動利付国債FRN｜利率更新と利息入金は別", metaDescription: "米国財務省のFRNは参照利率を定期更新し利息を四半期ごとに支払う。円の生活費へ毎週入金されると誤解しない。",
    h1: "米国FRNの利率が毎週更新されれば、利息も毎週受け取れる？", intro: "米国財務省の変動利付国債FRNは参照利率の更新と実際の利払い日が異なります。円で毎月払う生活費へ、まだ入金されない利息を先取りしません。",
    conclusion: ["参照利率の更新と利払日を分けます。", "円換算と外国債券の売却時価を確認します。", "利率の将来値を固定した資金計画にしません。"],
    sections: [
      { h2: "参照金利の更新と支払頻度", body: "TreasuryDirectによればFRNの指数利率は直近の13週米国財務省短期証券の入札利率に結び付き週ごとに更新されます。一方、FRNの利払いは四半期ごとです。税、販売会社の商品構造、円への換金時期は個別に確認します。", sourceLinks: [{ label: "米国財務省：Floating Rate Notes", href: "https://www.treasurydirect.gov/marketable-securities/floating-rate-notes/" }] },
      { h2: "四半期の受取と月の支出", body: "架空に米ドル建てFRNのある四半期に30ドルの利息が入る予定でも、最初の二か月に10ドルずつ実入金したとは扱いません。毎月の円生活費が3万円なら支払日は先に来ます。為替が1ドル150円と仮定した単純換算で30ドルは4,500円ですが、実際の手取、税、為替、払出日は確定しません。" },
      { h2: "月次予算へ戻す", body: "[年金の隔月入金](/guide/pension-bimonthly-cashflow-vs-monthly-withdrawal)と同様に、[取り崩し](/tools/withdrawal)の平均月額とは別に入金しない月の現金底を確認します。FRNの変動利率を円定額年金に読み替えず、外国商品・投信の費用も区別します。" },
    ], faqs: [{ q: "FRNの利率更新は毎週の現金入金ですか？", a: "いいえ。米国財務省FRNの利払いは四半期ごとです。利率更新と入金日を分けます。" }], relatedGuides: ["us-tips-vs-nominal-treasury-notes", "pension-bimonthly-cashflow-vs-monthly-withdrawal", "index-currency-vs-fund-currency"],
  }),
  guide({
    slug: "treasury-bill-discount-face-value-cash-timing", metaTitle: "米国T-Billの割引購入と満期額｜利息入金日の違い", metaDescription: "T-Billは割引購入額と満期額の差が収益。途中で毎月クーポンが振り込まれる前提を外し、学費期限との順序を確認。",
    h1: "米国T-Billの利回りを、満期前の毎月の現金収入にできる？", intro: "米国財務省短期証券T-Billは通常額面より低い価格で買い、満期に額面を受け取ります。購入額と額面の差は満期までの経過に対応し、毎月別のクーポン入金ではありません。",
    conclusion: ["購入価格と額面を分けます。", "満期前の生活費を利息の月次入金で埋めません。", "円支出には換金日と為替が加わります。"],
    sections: [
      { h2: "割引債の受取時期", body: "TreasuryDirectはT-Billを割引または額面で発行し、割引発行なら支払額と満期額面の差を利息として扱うと説明しています。個別債券を満期まで持つ場合と、途中で市場売却する場合の価格は別です。", sourceLinks: [{ label: "米国財務省：Treasury Bills", href: "https://www.treasurydirect.gov/marketable-securities/treasury-bills/" }] },
      { h2: "割引差と学費支払月", body: "架空の額面1,000ドルのT-Billを980ドルで買い、予定どおり満期に1,000ドルを受け取るなら差は20ドルです。しかし学費が満期の前月なら、この20ドルが前月の口座に現金入金済みではありません。仮に1ドル150円なら額面は15万円相当ですが、購入・売却・満期の各時点の円換算、税・費用は別です。この数字は実際の入札価格や利回りではありません。" },
      { h2: "現金化月を計画へ入れる", body: "[二つの期限の現金](/guide/two-deadlines-cash-boundary)で学費と住宅費の日付を固定し、[教育計画](/tools/education)では債券の満期・円転・着金月を確認します。T-Billを保有する投信やETFには単一の満期日がないので個別債券の額面受取をそのまま適用しません。" },
    ], faqs: [{ q: "満期までの20ドル差額は毎月振り込まれますか？", a: "通常のT-Billは満期で額面を受け取り、購入額との差が生じます。毎月のクーポン入金とは異なります。" }], relatedGuides: ["bond-fund-vs-individual-bond-maturity", "school-fees-staggered-payments", "index-currency-vs-fund-currency"],
  }),
  guide({
    slug: "etf-delisting-sale-vs-redemption-payment-date", metaTitle: "ETF上場廃止と償還｜最終売買日と現金受取を分ける", metaDescription: "JPXの上場廃止情報と運用会社通知から、最終売買日・信託終了日・償還金支払日を分けて期限付き支出を確認。",
    h1: "ETFが上場廃止なら、当日に保有額を現金で受け取れる？", intro: "上場廃止決定、取引所の最終売買日、信託の終了と償還金の受取日は同じとは限りません。期限のある支払いに使うなら実際の告知と証券口座の着金を確認します。",
    conclusion: ["対象銘柄のJPXと運用会社の告知を確認します。", "市場売却と償還の金額・日付を分けます。", "上場廃止日に学費の現金を受け取れると仮定しません。"],
    sections: [
      { h2: "銘柄固有の日程", body: "JPXはETFの上場廃止銘柄・事由を公表しています。上場廃止後の取扱い、信託終了・償還条件、償還金の支払日は対象の運用会社と取扱証券会社の正式通知で確認します。市場価格が償還額に必ず等しいとも考えません。", sourceLinks: [{ label: "JPX：ETF上場廃止銘柄", href: "https://www.jpx.co.jp/equities/products/etfs/delisting/" }, { label: "JPX：ETFの上場廃止リスク", href: "https://www.jpx.co.jp/equities/products/etfs/risk/" }] },
      { h2: "日程がずれた仮例", body: "架空のETF評価額50万円について、最終売買日を4月10日、償還金着金予定日を5月20日、学費納付を5月1日と仮定します。売らずに償還を待つ案では5月1日に50万円はまだ現金化されていません。市場で先に売る案でも約定価格・受渡日・費用を別に確認します。三つの日付と50万円は実銘柄の予定ではありません。" },
      { h2: "候補保存と支払資金", body: "[投信の繰上償還](/guide/fund-early-redemption-before-goal-date)との違いを確認し、[二目標の計画](/tools/two-goals)には支払日に入金済みの円現金だけを初期資金へ入れます。償還見込額を投資残高と預金の双方に二重計上しません。" },
    ], faqs: [{ q: "上場廃止日に自動的に同額の現金が口座に入りますか？", a: "最終売買日と償還金の支払日は別です。対象ETFの正式通知と証券会社の入金日を確認してください。" }], relatedGuides: ["fund-early-redemption-before-goal-date", "etf-market-price-vs-nav", "withdrawal-sale-settlement-before-rent"],
  }),
  guide({
    slug: "etn-issuer-credit-vs-etf-backing-assets", metaTitle: "ETNとETFの違い｜発行体信用と裏付資産の確認", metaDescription: "東証の公式資料でETNの発行体信用リスクとETFの裏付資産を区別。指数値が同じでも投資家の受取額は同じとは限らない。",
    h1: "同じ指数に連動するETNとETFなら、保有リスクも同じ？", intro: "ETNは金融機関の信用力を背景として指標連動を目指す債券であり、ETFのような裏付け資産を保有しません。指数の対象が同じでも発行体リスクを確認します。",
    conclusion: ["ETNの発行体と信用リスクを確認します。", "ETFの裏付資産・運用差と分けます。", "指標連動という名称で元本保証としません。"],
    sections: [
      { h2: "指数の外側にあるリスク", body: "JPXはETNが裏付け資産を持たず、発行金融機関の信用状況悪化や破綻で価格が下がり無価値になり得ることを説明します。ETFも市場価格・運用・資産のリスクがあり、単にETNより常に安全と断定できません。対象商品ごとの目論見書と発行体を照合します。", sourceLinks: [{ label: "JPX：ETNの発行体信用リスク", href: "https://www.jpx.co.jp/equities/products/etns/risk/" }, { label: "JPX：ETNとETFの構造", href: "https://www.jpx.co.jp/equities/products/etns/outline/" }] },
      { h2: "同じ指数変化でも評価額は一意ではない", body: "架空の対象指標が一期間で5％上昇し、初期額各50万円の二商品を比較すると、指数だけを機械的に当てた額は各52万5,000円です。しかし、実際のETNには発行体の信用・市場価格、ETFには運用・市場価格、両者に費用があり、どちらも52万5,000円の受取を保証しません。5％は実績でも将来の予測でもありません。" },
      { h2: "家計の期限に合わせる", body: "[ETFの市場価格とNAV](/guide/etf-market-price-vs-nav)を参照し、[手元月次比較](/tools/own-data)では利用権利のある実商品月次率だけを端末内で扱います。個人系列を共有URLへ入れず、同じ指数の実績を異なる商品での購入実績に代用しません。" },
    ], faqs: [{ q: "ETNが指数に連動すれば発行体破綻の影響はありませんか？", a: "あります。ETNには発行体の信用リスクがあります。個別商品の発行体と償還条件を確認してください。" }], relatedGuides: ["etf-market-price-vs-nav", "index-fund-tracking-gap-vs-market-price-gap", "bond-fund-vs-individual-bond-maturity"],
  }),
  guide({
    slug: "bond-fund-standardized-yield-vs-distribution-rate", metaTitle: "債券ファンドのSEC利回りと分配利回り｜期間の違い", metaDescription: "債券ファンドの標準化利回りと過去の現金分配率を区別。表示率を将来の確定入金にしない計算例。",
    h1: "SEC利回りと分配利回りが違う債券ファンドは、どちらが毎月入金される？", intro: "米国商品資料の標準化利回り（SEC yield）と過去の分配額を基にした率は、計算対象と期間が異なります。どちらの表示率も次月の確定した入金額ではありません。",
    conclusion: ["表示率の名称・基準日・算出期間を確認します。", "実際の現金分配は口座通知で確認します。", "利回りを将来の受取約束へ変換しません。"],
    sections: [
      { h2: "標準化利回りと分配履歴", body: "米国SECはファンドの分配と成果を分けて読み、標準化利回り（SEC yield）を確認するよう案内しています。米国の開示資料では標準化利回りは一定の算式と対象期間の収益を使い、過去の現金分配から計算する率とは一致しません。日本の投信へ米国の表示制度を一律適用せず、商品の開示方法を確認します。", sourceLinks: [{ label: "米国SEC：ファンド分配と標準化利回り", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/fund-distributions-investor-bulletin" }, { label: "米国SEC開示書類：標準化利回りの算式と分配率", href: "https://www.sec.gov/Archives/edgar/data/1468042/000072888909001494/investmentgradebondn1a.htm" }] },
      { h2: "表示率を月次現金へ転換しない", body: "架空の商品表示で標準化利回りを年3％、直近一年の分配率を年4％、保有評価額を100万円とします。単純に掛ければ3万円と4万円ですが、いずれも翌年の確定分配額ではなく、差1万円を追加の利息入金と呼べません。期間・算式・基準価額の変動・税・費用で実際の手取は異なります。3％と4％は実商品の表示ではありません。" },
      { h2: "生活費には実入金を転記", body: "[分配と再投資](/guide/distribution-cash-vs-reinvested)と[取り崩し](/tools/withdrawal)では、利回り表示を毎月1/12ずつ確定収入として足さず、実際の分配日・手取額と残高を別に記録します。[高利回り社債と国債](/guide/high-yield-corporate-vs-government-bond-funds)で信用・金利リスクも確認します。" },
    ], faqs: [{ q: "分配率4％なら次の一年も4万円入りますか？", a: "いいえ。過去の分配率や標準化利回りは将来の現金分配を約束しません。商品資料と実際の口座入金を確認してください。" }], relatedGuides: ["distribution-cash-vs-reinvested", "high-yield-corporate-vs-government-bond-funds", "withdrawal-cash-buffer"],
  }),
];
