import type { GuidePage } from "./guide-pages";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "通知と手取を確認", recommendFor: draft.conclusion });

// Numerical examples are invented and exclude individual tax, fees and entitlement conditions unless stated.
export const PHASE52_CASH_DECISION_GUIDES: GuidePage[] = [
  guide({
    slug: "corporate-bond-coupon-vs-purchase-yield",
    metaTitle: "社債の表面利率と購入利回り｜額面より高く買う場合",
    metaDescription: "社債のクーポンだけでは購入価格と償還価格の差が分からない。満期までの円受取と利回りを別計算。",
    h1: "社債の表面利率が3%なら、額面より高く買っても利益は年3%？",
    intro: "表面利率は額面に対する利息の割合です。投資家が市場で額面より高い価格で買えば、満期に額面で償還されると差損が生じ得ます。利息入金と購入額・償還額を同じ家計表に並べます。途中売却では市場価格も別に確認します。",
    systemCheck: [{ topic: "社債の表面利率と最終利回り・償還差損益", lastConfirmed: "2026-12-02", source: "日本証券業協会：個人向け社債ガイド", sourceUrl: "https://www.jsda.or.jp/shiryoshitsu/toukei/saiken_keiai/files/guidebook20151102.pdf" }],
    conclusion: ["額面、購入価格、満期、利払日を確認します。", "クーポンと償還差損益を合計します。", "学費前に売る場合は実際の買取価格を確認します。"],
    sections: [
      { h2: "利率の分母と実際の購入額", body: "日本証券業協会は利率を額面に対する利息、利回りを購入額と償還差損益を含む運用益として区別します。社債に信用リスクがあり、途中売却価格も変動します。表示された利回りの条件と本人への売却提示はさらに別です。", sourceLinks: [{ label: "日本証券業協会：個人向け社債ガイド", href: "https://www.jsda.or.jp/shiryoshitsu/toukei/saiken_keiai/files/guidebook20151102.pdf#page=5" }, { label: "財務省：表面利率と利回り", href: "https://www.mof.go.jp/faq/jgbs/04ea.htm" }] },
      { h2: "満期までの架空合計", body: "架空に額面100万円・表面利率年3%の固定利付債を103万円で買い、1年後に額面100万円で償還されるとします。利息3万円と償還差損3万円の税・費用前合計は0円で、購入額に対する1年の単純利回りは0%です。これは価格・信用が確定した実商品ではありません。" },
      { h2: "目標日が満期より前なら", body: "[社債の参考気配と実売却額](/guide/corporate-bond-reference-quote-vs-executable-sale-price)と[個別債と債券ファンド](/guide/bond-fund-vs-individual-bond-maturity)を確認し、[教育計画](/tools/education)には満期前なら市場で得られる円手取だけを置きます。" },
    ],
    faqs: [{ q: "クーポンが3%なら実際の利益も必ず3%ですか？", a: "買付価格と償還・売却価格、信用状況、税・費用で異なります。額面に対する利息だけでは判断できません。" }],
    relatedGuides: ["corporate-bond-reference-quote-vs-executable-sale-price", "bond-fund-vs-individual-bond-maturity", "corporate-bond-call-date-reinvestment-gap"],
  }),
  guide({
    slug: "jreit-ffo-vs-one-off-sale-profit",
    metaTitle: "J-REITのFFOと不動産売却益｜分配の継続性を見る",
    metaDescription: "賃貸事業に由来するFFOと一度の物件売却益を分ける。分配額が増えた年を老後の恒常入金としない。",
    h1: "J-REITの分配が増えたら、来年も同じ額が続く？",
    intro: "J-REITの分配には賃貸収益のほか、不動産の売却益など一時的な要素が影響し得ます。FFOは一時的な物件売却損益を調整して賃貸事業の収益力を見る指標の一つです。過去の分配を老後の確定年金として延ばす前に原資を確認します。",
    systemCheck: [{ topic: "J-REITのFFOと物件売却損益の調整", lastConfirmed: "2026-12-02", source: "日本取引所グループ：Jリートガイドブック", sourceUrl: "https://www.jpx.co.jp/learning/tour/books-brochures/tvdivq0000003toh-att/k-jreit_guidebook.pdf" }],
    conclusion: ["同一期間のFFOと分配・物件売却を照合します。", "単発の売却益を来年以降の確定入金にしません。", "分配減額の案で取り崩しを試します。"],
    sections: [
      { h2: "賃貸と売却を分けて読む", body: "東証のJリートガイドブックはFFOを利益に減価償却費を加え、物件売却益を差し引くなどして求めると説明します。FFOは分配の保証でも直接の現金残高でもありません。各法人の決算資料にある賃貸収益、売却益、負債と分配方針を同じ期間で照合します。", sourceLinks: [{ label: "JPX：Jリートガイドブック（FFO）", href: "https://www.jpx.co.jp/learning/tour/books-brochures/tvdivq0000003toh-att/k-jreit_guidebook.pdf#page=28" }] },
      { h2: "一時的な増額の架空例", body: "架空に保有J-REITから年2万円を受け取っていた人が、物件売却益を含む年だけ3万円受け取ったとします。翌年の老後予算へ3万円を固定せず、2万円・3万円の両案と、不足1万円の売却を比べます。分配額や原因は実銘柄の実績ではありません。" },
      { h2: "借換えと物件稼働も確認", body: "[J-REITの借換え期限](/guide/jreit-debt-maturity-ladder-vs-current-distribution)と[稼働率と賃料単価](/guide/jreit-occupancy-vs-rent-per-unit-distribution)も読み、[取り崩し計算](/tools/withdrawal)で分配が減る場合を試します。" },
    ],
    faqs: [{ q: "FFOが高ければ分配金は固定されますか？", a: "FFOは収益力を見る指標の一つで、分配の保証ではありません。個別の決算と方針を確認してください。" }],
    relatedGuides: ["jreit-debt-maturity-ladder-vs-current-distribution", "jreit-occupancy-vs-rent-per-unit-distribution", "individual-jreit-vs-reit-etf-income"],
  }),
  guide({
    slug: "jreit-dscr-vs-debt-maturity-concentration",
    metaTitle: "J-REITのDSCRと借換え期限｜利払余力だけで安心しない",
    metaDescription: "DSCRは不動産収益と元利返済額の比。高くても返済期限が集中すると借換え条件の変化があるため別に確認。",
    h1: "J-REITのDSCRが高ければ、借入の満期が集中しても大丈夫？",
    intro: "DSCRは不動産が生む収益と負債の返済負担を比べる指標です。一時点の返済余力と、数年後に大きな借換えが必要なことは別です。利払余力、借入満期一覧、保有物件の収益を組み合わせて分配の変化を考えます。",
    systemCheck: [{ topic: "J-REITのDSCRと返済期限の分散", lastConfirmed: "2026-12-02", source: "日本取引所グループ：Jリートガイドブック", sourceUrl: "https://www.jpx.co.jp/learning/tour/books-brochures/tvdivq0000003toh-att/k-jreit_guidebook.pdf" }],
    conclusion: ["DSCRの分子と分母の期間を確認します。", "返済期限別の借入残高も並べます。", "借換え後の金利上昇案を分配予定に反映します。"],
    sections: [
      { h2: "比率と将来の資金繰り", body: "東証のJリートガイドブックはDSCRをNOI÷（支払利息＋元本返済額）として紹介し、安全を保証する特定の倍率はないと説明します。借換えのリスクには返済期限の分散状況の確認が別に有効です。比率だけで次の分配額を確定しません。", sourceLinks: [{ label: "JPX：Jリートガイドブック（DSCRと期限）", href: "https://www.jpx.co.jp/learning/tour/books-brochures/tvdivq0000003toh-att/k-jreit_guidebook.pdf#page=29" }] },
      { h2: "比率と期限の架空例", body: "架空に当年のNOIが1億円、支払利息・元本返済額の計が5,000万円ならDSCRは2倍です。しかし翌年に借入5億円の満期が集中する場合、その5億円を今期のDSCRだけで返せるとは言えません。借換え条件と新たな支払額を確認します。実法人の開示値ではありません。" },
      { h2: "老後の分配予算", body: "[J-REIT借換え時期と分配](/guide/jreit-debt-maturity-ladder-vs-current-distribution)と[分配の原資とFFO](/guide/jreit-ffo-vs-one-off-sale-profit)を参照し、[取り崩し計算](/tools/withdrawal)に分配減の別案を入れます。" },
    ],
    faqs: [{ q: "DSCRが2倍なら翌年の分配額も同じですか？", a: "比率は将来の借換え条件や賃料を保証しません。返済期限と個別資料を確認してください。" }],
    relatedGuides: ["jreit-debt-maturity-ladder-vs-current-distribution", "jreit-ffo-vs-one-off-sale-profit", "jreit-occupancy-vs-rent-per-unit-distribution"],
  }),
  guide({
    slug: "jasso-employer-direct-repayment-vs-payroll-cash",
    metaTitle: "企業の奨学金代理返還｜給与振込と本人返還の区別",
    metaDescription: "企業からJASSOへの直接送金は本人の給与口座への入金とは異なる。支援が終了する月の家計返還を見積もる。",
    h1: "勤務先がJASSOへ代理返還する額は、自分の給与口座にも入る？",
    intro: "勤務先の奨学金返還支援には企業がJASSOへ直接送金する方式があります。借入残高の返済が進む一方、本人の給与振込額へ同額の現金が足されるわけではありません。支援対象と期間が終了した後の本人の口座引落しも確認します。",
    systemCheck: [{ topic: "企業等によるJASSO貸与奨学金の直接代理返還", lastConfirmed: "2026-12-02", source: "JASSO：企業等の奨学金代理返還制度", sourceUrl: "https://www.jasso.go.jp/shogakukin/kigyoshien/index.html" }],
    conclusion: ["企業の直接送金と本人給与を分けます。", "支援額・対象月・終了条件を確認します。", "支援終了後の本人返還額を家計に戻します。"],
    sections: [
      { h2: "二つの口座に同時に足さない", body: "JASSOは企業等が従業員に代わって返還額の一部または全部をJASSOへ直接送金する制度を説明します。企業ごとに支援条件が違うため、制度利用の有無、送金月と本人の引落し明細を照合します。給与手当として本人へ支給される方式と同じ入金として扱いません。", sourceLinks: [{ label: "JASSO：企業等の代理返還", href: "https://www.jasso.go.jp/shogakukin/kigyoshien/index.html" }, { label: "JASSO：従業員向け制度案内", href: "https://dairihenkan-students.jasso.go.jp/" }] },
      { h2: "支援終了月の架空例", body: "架空に月の返還額1万円を勤務先が12か月間直接支援する場合、本人の口座へ毎月1万円の追加入金があるとは計上しません。13か月目以後に本人が1万円を払うなら、その月から投資予算を1万円減らす案を置きます。期間と額は特定企業の制度ではありません。" },
      { h2: "住宅返済との同時期", body: "[奨学金返還と住宅ローン](/guide/scholarship-repayment-and-mortgage-budget)と[第二種の利率見直し](/guide/jasso-second-loan-fixed-vs-reset-rate)を確認し、[積立変更](/tools/contribution-changes)に本人負担の開始月を置きます。" },
    ],
    faqs: [{ q: "企業が代理返還した額は本人の自由な預金にもなりますか？", a: "JASSOへの直接送金は本人の給与口座への振込ではありません。勤務先とJASSOの明細を確認してください。" }],
    relatedGuides: ["scholarship-repayment-and-mortgage-budget", "jasso-second-loan-fixed-vs-reset-rate", "jasso-debit-failure-next-month-double-cash"],
  }),
  guide({
    slug: "national-pension-prepay-discount-vs-cash-reserve",
    metaTitle: "国民年金保険料の前納｜割引と学費の現金残高",
    metaDescription: "国民年金保険料の前納は割引があるが、初回にまとめて現金が出る。学費月と重なる場合の積立余力を別に計算。",
    h1: "国民年金をまとめて前納した方が、毎月の投資余力も必ず増える？",
    intro: "国民年金保険料の前納は毎月納付と比べ割引される場合があります。一方で引落し月には複数月分の現金が必要です。被保険者本人の納付対象月・方法・通知を確認し、教育費に使う現金を同じ月に二度使わないようにします。",
    systemCheck: [{ topic: "国民年金保険料の前納割引と初回振替", lastConfirmed: "2026-12-02", source: "日本年金機構：保険料前納", sourceUrl: "https://www.nenkin.go.jp/service/kokunen/hokenryo/zenno.html" }],
    conclusion: ["本人の納付通知から前納額と振替月を確認します。", "割引の総額と当月の現金減少を分けます。", "学費月に足りない場合の月納案も比べます。"],
    sections: [
      { h2: "総額の割引と当月支出は別", body: "日本年金機構は国民年金保険料をまとめて前払いする前納の割引と、口座振替の開始月によって初回にまとめて引き落とす取扱いを説明します。保険料や割引額は年度と方法で変わります。示される最新額と本人の納付通知を確認します。", sourceLinks: [{ label: "日本年金機構：前納の案内", href: "https://www.nenkin.go.jp/service/kokunen/hokenryo/zenno.html" }, { label: "日本年金機構：口座振替", href: "https://www.nenkin.go.jp/service/kokunen/hokenryo/kozafurikae.html" }] },
      { h2: "学費と重なる架空月", body: "架空に学費20万円と、年金保険料の前納一括支出30万円が同月なら、必要な現金は50万円です。前納による割引を仮に数千円見込んでも、支払月に手元30万円しかなければ不足20万円です。30万円と割引は実際の納付額ではありません。" },
      { h2: "投資予算を変える月", body: "[国民年金の付加保険料と投資](/guide/supplementary-national-pension-vs-monthly-investment-budget)と[二つの期限](/guide/two-deadlines-cash-boundary)を確認し、[積立変更](/tools/contribution-changes)では前納月と以降の月納停止を分けます。" },
    ],
    faqs: [{ q: "前納割引があれば前納月の家計現金も増えますか？", a: "支払月には一括引落しが生じます。総額の割引と当月の現金残高を分けてください。" }],
    relatedGuides: ["supplementary-national-pension-vs-monthly-investment-budget", "two-deadlines-cash-boundary", "national-pension-voluntary-contribution-vs-retirement-investing"],
  }),
  guide({
    slug: "mortgage-refinance-fees-vs-monthly-payment-savings",
    metaTitle: "住宅ローン借換えの諸費用｜月額減少だけで決めない",
    metaDescription: "借換えで毎月返済が下がっても融資手数料・登記費用等がかかる。総支払額と手元現金で比較。",
    h1: "住宅ローンを借り換えて毎月返済が減れば、すぐ家計は得になる？",
    intro: "借換えで月の返済額が下がる案でも、融資手数料、抵当権の変更、税などの諸費用が必要になる場合があります。教育資金が近い家計では、月額だけでなく初月の一時支出と返済終了までの総額を並べます。",
    systemCheck: [{ topic: "住宅ローン借換え時の諸費用と総支払額比較", lastConfirmed: "2026-12-02", source: "住宅金融支援機構：住宅ローンシミュレーション", sourceUrl: "https://www.jhf.go.jp/simulation_loan/index.html" }],
    conclusion: ["借換え費用の内訳と支払日を確認します。", "返済期間を揃えて総支払額を比較します。", "教育費までの現金不足と月額減を両方試します。"],
    sections: [
      { h2: "初月費用と毎月額", body: "住宅金融支援機構は月額返済に加えて諸費用を含む総支払額の比較、借換え前後のシミュレーションを提供します。費用には融資手数料や抵当権の設定・抹消費用等があり得ます。実際の条件、融資額、期間は取引金融機関の見積りで確認します。", sourceLinks: [{ label: "住宅金融支援機構：借換え・返済プラン比較", href: "https://www.jhf.go.jp/simulation_loan/index.html" }] },
      { h2: "回収にかかる架空期間", body: "架空に借換えの初期費用24万円を現金払いし、毎月返済が4,000円下がるなら、費用の単純回収には24万円÷4,000円＝60か月かかります。期間中の金利・残高・返済年数や税を省いた目安であり、60か月後に必ず利益が出る保証ではありません。" },
      { h2: "支払予定との競合", body: "[住宅ローンの繰上返済と投資](/guide/mortgage-prepayment-vs-investment-budget)と[固定金利期間終了](/guide/fixed-rate-period-end-vs-lifetime-fixed-mortgage)を読み、[積立変更](/tools/contribution-changes)に初期費用月と借換え後月額の二段階を置きます。" },
    ],
    faqs: [{ q: "月々4,000円下がれば初年度から必ず得ですか？", a: "一時費用や期間があるため、総支払額と当月の現金を比較してください。" }],
    relatedGuides: ["mortgage-prepayment-vs-investment-budget", "fixed-rate-period-end-vs-lifetime-fixed-mortgage", "housing-repayment-start-vs-retirement-budget"],
  }),
];
