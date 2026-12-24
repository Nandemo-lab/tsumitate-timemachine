import type { GuidePage } from "./guide-pages";
import { NISA_SYSTEM_DISCLAIMER } from "./nisa";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "本人の資料で確認すること", recommendFor: draft.conclusion });

// All figures and months are hypothetical household inputs. They are neither
// official payment amounts nor forecasts of grants, taxes, or investment returns.
export const PHASE60_GOAL_CASH_INPUT_GUIDES: GuidePage[] = [
  guide({
    slug: "student-rental-deposit-vs-living-cost-goal",
    metaTitle: "進学時の下宿初期費用と毎月の家賃｜教育目標を二つの時点に分ける",
    metaDescription: "敷金・礼金などの入居時支出と家賃・共益費の継続支出を別の月へ置く。JASSOの分類を参照し、教育資金計算への二重入力を防ぐ。",
    h1: "下宿の敷金と入居後の家賃を同じ月額に含めてよい？",
    intro: "進学先が決まる前から下宿を想定する場合、賃貸契約時の一時支出と入居後の継続費用は支払月が違います。学費と生活費も別に記録し、契約で決まる額・時期だけを確定費用として扱います。",
    systemCheck: [{ topic: "学生の家賃・共益費と敷金礼金の支出分類", lastConfirmed: "2026-12-03", source: "JASSO：奨学金継続願の収入・支出入力FAQ", sourceUrl: "https://www.jasso.go.jp/faq/shogakukin/saiyochu/keizoku_negai/1204530_2704.html" }],
    conclusion: ["賃貸契約時の一時支出と入居後の家賃を月別に記録します。", "共益費を家賃と別の継続支出として二度足さないよう契約を照合します。", "敷金の将来返還を入居時の現金へ先取りしません。"],
    sections: [
      { h2: "JASSOの分類は家計簿の出発点", body: `JASSOの奨学金継続願FAQは、家族と同居しない学生の家賃に共益費等を含め、敷金・礼金などの特別支出は別の「その他」と案内します。これは継続願の入力区分であり、各物件の料金表や将来の標準支出額ではありません。賃貸契約書に書かれた家賃、共益費、敷金、礼金、初回支払日へ置き換えます。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "JASSO：家賃と敷金・礼金の入力分類", href: "https://www.jasso.go.jp/faq/shogakukin/saiyochu/keizoku_negai/1204530_2704.html" }, { label: "国土交通省：賃貸住宅標準契約書", href: "https://www.mlit.go.jp/jutakukentiku/house/torikumi/keiyaku/kei01.html" }] },
      { h2: "入居月と翌月を分けた架空例", body: "架空に3月に敷金8万円・礼金8万円・引越費6万円、4月から家賃と共益費を合わせて月9万円払うとします。3月の一時支出は22万円、4月以降の継続費用は月9万円です。3月にも初月家賃の支払が契約で定められれば、その分を3月の現金表に一度だけ追加します。ここでの金額と支払月は物件の実額ではありません。" },
      { h2: "二つの教育期限に渡す金額", body: "架空の3月契約時22万円と4月からの家賃・共益費月9万円は、支払時点の違う資金です。4〜翌3月の12か月を家計から払う案なら継続支出は計108万円で、3月の22万円と合計130万円です。3月に前払い家賃が契約で請求される場合はその月へ移し、4月にも同じ9万円を再計上しません。[二つの教育期限](/tools/education-two-deadlines)は10年後・16年後の固定例で3月契約金や毎月の家賃を入力できないため、月別現金表で必要額を先に確認します。将来の不足分を[目標金額と費用の計算](/tools/goal-cost)で逆算する際は現在価値を入れ、物価仮定を上乗せした額を重ねません。現金予算から家賃を払うなら同じ月の運用資産取崩しにも載せません。" },
      { h2: "敷金と奨学金の入金月も確認", body: "敷金は契約終了後に返還額が決まる可能性があり、入居時に家賃へ充当されるとは限りません。退去時の精算条件は契約書で確認します。奨学金の採用見込みを3月の契約金を払える現金へ前倒しせず、本人の正式通知と入金記録で別案を作ります。[併願校の入学前費用](/guide/exam-fees-two-schools-before-scholarship)と重なる支払月も照合します。" },
    ],
    faqs: [{ q: "共益費と敷金を毎月の家賃へ足してよいですか？", a: "共益費が家賃欄に含まれるか契約を確かめてください。敷金は一時支出として支払月へ置き、月々の家賃へ毎回重ねません。" }],
    relatedGuides: ["school-fees-staggered-payments", "exam-fees-two-schools-before-scholarship", "moving-double-housing-cost"],
  }),
  guide({
    slug: "property-acquisition-tax-after-home-purchase-cash",
    metaTitle: "住宅購入後の不動産取得税｜引渡し後の納税通知と現金予算",
    metaDescription: "住宅の引渡費用と、取得後に通知される不動産取得税を別の時点へ置く。軽減の可否を推測せず、通知額と納期限で計画を更新する。",
    h1: "住宅の引渡し費用を払えば、その後の取得税の現金準備は不要？",
    intro: "不動産取得税は、住宅購入時の手付金・諸費用や毎年の固定資産税とは別の項目です。課税・軽減と納税時期は物件と所在地の制度で異なります。契約決済時に全て払済みとみなさず、通知の有無を確認して現金余力を残します。",
    systemCheck: [{ topic: "不動産取得税の納付通知と住宅・敷地の軽減制度（東京都の例）", lastConfirmed: "2026-12-03", source: "東京都主税局：不動産取得税", sourceUrl: "https://www.tax.metro.tokyo.lg.jp/kazei/real_estate/fudosan" }],
    conclusion: ["所在地の課税主体へ軽減要件と手続きを確認します。", "取得税を引渡し月と毎年の固定資産税から区別します。", "通知額・納期限が判明したら投資可能月額を再計算します。"],
    sections: [
      { h2: "課税額と支払日は物件の通知で確定", body: `東京都主税局は不動産取得税の納税通知書に記載された納期限までの納付を案内し、住宅とその敷地には要件を満たす場合の軽減制度を示しています。東京都での通知時期を他の都道府県へ一律に当てはめません。軽減前の概算税額を確定請求としたり、適用前に税額ゼロと決めたりせず、所在地の窓口と本人の通知を確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "東京都主税局：不動産取得税と軽減", href: "https://www.tax.metro.tokyo.lg.jp/kazei/real_estate/fudosan" }] },
      { h2: "引渡し後の現金を残す架空例", body: "架空に8月の引渡し時に頭金300万円と諸費用40万円を現金で払い、10月に取得税の通知額が仮に12万円で納期限も10月、毎月の住宅返済が11万円とします。8月は340万円、10月は返済11万円と別途12万円で合計23万円の支出です。12万円は実際の税率や課税額の推定ではなく、通知を受けたと仮定した家計入力です。" },
      { h2: "計算機の初期資産と積立余力", body: "[住宅購入の頭金](/guide/housing-down-payment-deadline)と[二目標の計算](/tools/two-goals)では、8月に支払った340万円を購入後の初期資産へ残しません。架空例の10月に取得税12万円を払うなら、8〜10月の家計表へ納税分の現金を別枠で残します。「月1万円を12か月準備して12万円」とする案は、その12か月の積立開始が納期限より前だった場合だけ成立し、8月に準備を始めたのに同じ年の10月までに12万円あるとは扱いません。二目標の計算は年単位の到達時点を試すもので納付月の預金残高を保証しません。現金積立へ振り向けた分を投資可能予算から引き、納付時に同じ税12万円を運用資産から二重に引かないようにします。" },
      { h2: "別の税・還付と相殺しない", body: "固定資産税は毎年の通知で管理し、一回の取得税と混ぜません。住宅ローン控除は要件と本人の税額で変わり、申告や年末調整前の還付見込みを10月の納税現金へ加えません。[住宅ローン控除の入金時期](/guide/mortgage-tax-credit-refund-vs-monthly-payment)と[住宅の年払い費用](/guide/annual-housing-cost-vs-monthly-plan)を別列にして確認します。" },
    ],
    faqs: [{ q: "不動産取得税は住宅を買った全員に同額がかかりますか？", a: "課税価格や住宅・敷地の軽減要件で異なります。所在地の課税主体と本人の納税通知書で確かめてください。" }],
    relatedGuides: ["housing-down-payment-deadline", "annual-housing-cost-vs-monthly-plan", "mortgage-tax-credit-refund-vs-monthly-payment"],
  }),
  guide({
    slug: "resident-tax-after-retirement-next-june-cash",
    metaTitle: "退職後の住民税｜最後の給与での精算と翌年6月の通知を分ける",
    metaDescription: "退職時の未徴収分と翌年に前年所得で課される住民税を別の期間の支出として確認。取り崩し計算へ実際の納付月と手取り不足を渡す。",
    h1: "退職時に住民税を一括精算したら、翌年の納付はゼロ？",
    intro: "退職月の給与から住民税の残額を精算しても、退職した年の給与に対応する翌年度の住民税が別に発生し得ます。年金受給開始時期と実際の納税月も異なるため、月平均だけで生活費を設計しません。",
    systemCheck: [{ topic: "退職後の住民税：退職時の残額と翌年度の前年所得課税", lastConfirmed: "2026-12-03", source: "横浜市：退職後の住民税は…", sourceUrl: "https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/zeikin/faq/answer3.html" }],
    conclusion: ["退職時の給与明細で未徴収分の精算を確認します。", "翌年度の住民税は本人の自治体通知で別に確認します。", "税を控除した後の不足額だけを取り崩し月額へ渡します。"],
    sections: [
      { h2: "同じ税の二重請求と決めつけない", body: `横浜市の説明では、給与からの特別徴収は前年所得をもとにした年税額を翌年6月から翌々年5月まで分割して納めます。退職時にこの未徴収分を一括精算しても、退職した年の所得に対して翌年度に納税通知が届く場合があります。退職月による徴収方法の違い、次年度の所得・控除と課税の有無は本人の自治体・勤務先の通知を確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "横浜市：退職後の住民税と翌年度の課税", href: "https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/zeikin/faq/answer3.html" }, { label: "横浜市：退職時の徴収方法", href: "https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/zeikin/y-shizei/kojin-shiminzei-kenminzei/kojin-shiminzei-shosai/shinkokunouzei.html" }] },
      { h2: "退職月と翌年6月の架空例", body: "架空に11月退職時の給与から既存年度の住民税残額6万円を精算し、翌年6月に前年所得をもとにした新たな通知で年12万円が課されたとします。11月の6万円と翌年の12万円は対象年度が違うため、退職時に6万円払ったことを理由に翌年12万円を消しません。翌年の分を月1万円ずつ現金で準備する案でも、実際の納期限と納付額は本人の通知に従います。数字は税額の予測ではありません。" },
      { h2: "資産取り崩しへ渡す月額", body: "生活費20万円−税以外の確定収入14万円＋翌年度税の現金準備1万円＝月7万円の不足という架空例は、準備を12か月続けられる場合の平均です。[取り崩し計算](/tools/withdrawal)の最初の月額に7万円を入れたなら、その12万円を一時支出へ再度入力せず、準備済み現金から納付します。ただし退職した11月から翌年6月まで8か月しか準備できない案なら月1万円で計8万円にとどまり、6月に12万円全額の納期なら差4万円の現金が別途必要です。実際の分割納期・額は本人通知に置き換え、計算機の一時支出は指定年の初月にのみ発生するため、6月の納期限をそのまま指定できません。年金収入を使う場合は税・保険料控除前後を支出側と揃えます。" },
      { h2: "納付書の月と隔月入金", body: "実際の普通徴収の納期限や特別徴収への切替は自治体・本人条件で異なります。年12万円を月平均1万円に直しても、納付書の月に使える預金があるとは限りません。[退職後の収入空白](/guide/retirement-income-start-gap)と[年金の偶数月入金](/guide/pension-bimonthly-cashflow-vs-monthly-withdrawal)を並べ、支払月の現金底を確認します。" },
    ],
    faqs: [{ q: "退職時の一括精算と翌年の通知は同じ住民税ですか？", a: "通常は対象となる所得年・徴収年度が異なります。給与明細と自治体の年度別納税通知を照合してください。" }],
    relatedGuides: ["retirement-income-start-gap", "withdrawal-cash-buffer", "pension-bimonthly-cashflow-vs-monthly-withdrawal"],
  }),
];
