import type { GuidePage } from "./guide-pages";
import { NISA_SYSTEM_DISCLAIMER } from "./nisa";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "実際の通知・振込で更新", recommendFor: draft.conclusion });

// All household figures are invented, not approvals, pension awards, or
// insurance premium rates. Official sources are paraphrased with citations.
export const PHASE68_FUNDING_BRIDGES_GUIDES: GuidePage[] = [
  guide({
    slug: "national-education-loan-admission-before-disbursement",
    metaTitle: "国の教育ローンの申込と入学金納付｜振込前の現金を確保",
    metaDescription: "日本政策金融公庫の国の教育ローンは合格発表前に申込み可能。審査・融資振込と入学金期限を月別に照合し、融資未決定の額を手元資金に先取りしない。",
    h1: "国の教育ローンを申し込めば、入学金の納期限に必ず間に合う？",
    intro: "国の教育ローンは入学時の費用について合格発表前に申込みできますが、申込、審査、契約、融資の口座入金は別です。学校の短い納期限と公庫の審査期間を照合し、入金前の支払原資を別に確保します。",
    systemCheck: [{ topic: "国の教育ローンの合格発表前申込みと審査・振込の目安", lastConfirmed: "2026-12-03", source: "日本政策金融公庫：国の教育ローンFAQ", sourceUrl: "https://www.jfc.go.jp/n/faq/kyoqa_m.html" }],
    conclusion: ["学校の入学金の支払日から逆算して早めに申込みます。", "審査の通常期間を融資承認や納期限への確約と扱いません。", "入金まで使える現金と融資後の返済予定を別に管理します。"],
    sections: [
      { h2: "申込みの目安と実際の入金", body: `日本政策金融公庫は入学資金を合格発表前に申込み可能とし、必要時期の2〜3か月前を目安と案内します。通常は申込完了から審査結果まで10日前後、その後の融資金振込までさらに10日前後ですが、10〜3月の繁忙期は長くなる場合があります。これは承認率や本人の入金日を保証するものではありません。学校側の支払期限を公庫の申込日と取り違えず、審査結果と着金を確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "日本政策金融公庫：入学前申込みと審査・振込の目安", href: "https://www.jfc.go.jp/n/faq/kyoqa_m.html" }] },
      { h2: "期限と着金がずれる架空例", body: "架空に12月15日の入学金納付が30万円、12月1日に国の教育ローンへ20万円を申し込み、手元の教育資金が15万円とします。申込時点で20万円を口座残高へ足すと35万円に見えますが、12月15日の確実な現金は15万円で15万円不足します。審査・振込の一般的な日数を当てはめても繁忙期や個別審査で着金が遅れる可能性があり、借入が決まること自体も未確定です。例の額は公庫の融資上限や学校の納付額ではありません。" },
      { h2: "二期限の計算に入れる順序", body: "12月15日の必要額30万円−当日に使える現金15万円＝不足15万円を日付付きの家計表でまず確認します。[二つの教育期限](/tools/education-two-deadlines)は10年後・16年後の固定した例で、12月15日の請求を入力する画面ではありません。家族が別に使える現金や学校の納付条件を調べ、未承認の融資20万円を当日の確定資産へ先取りしません。承認・着金後は入金月の現金を一回だけ増やし、翌月以降の返済を支出側に別記します。借入金を将来の投資元本にも教育費を払った後の手元現金にも満額残さず、[教育ローンの親の債務](/guide/education-loan-parent-vs-student-scholarship-debt)で奨学金との借主も区別します。" },
      { h2: "支援制度の減免額と融資対象を重ねない", body: "公庫のFAQでは、高等教育の修学支援新制度で減免される入学金・授業料は原則として融資対象になりません。本人の学校請求残、減免決定と融資対象を照合し、減免前の請求額を借入必要額にも補助後の支出にも重複して入れません。[学費納付と還付](/guide/tuition-before-grant-reimbursement)との時系列も確認します。" },
    ],
    faqs: [{ q: "合格発表後に申し込めば納期限へ確実に間に合いますか？", a: "審査と振込には時間がかかり、繁忙期は通常より長くなる場合があります。学校の期限から逆算し、公庫と学校の個別案内を確認してください。" }],
    relatedGuides: ["education-loan-parent-vs-student-scholarship-debt", "tuition-before-grant-reimbursement", "exam-fees-two-schools-before-scholarship"],
  }),
  guide({
    slug: "age75-health-premium-before-pension-deduction",
    metaTitle: "75歳の後期高齢者医療保険料｜年金天引き前の納付を確認",
    metaDescription: "75歳到達後の新しい保険料は年金天引きがすぐ始まるとは限らない。自治体の納入通知、普通徴収と特別徴収の切替を月別の老後現金に反映する。",
    h1: "75歳になった月から医療保険料は自動で年金から引かれる？",
    intro: "75歳で後期高齢者医療制度に移ると保険料の算定と納付方法が変わります。年金からの特別徴収の開始まで普通徴収の納付書や口座振替が必要な期間があり、年金振込額だけを見て保険料が支払済みと決めつけません。",
    systemCheck: [{ topic: "後期高齢者医療保険料の75歳加入と普通徴収・特別徴収", lastConfirmed: "2026-12-03", source: "横浜市：後期高齢者医療保険料について（2026年10月更新）", sourceUrl: "https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/kouki/hokenryo/hokenryonitsuite.html" }],
    conclusion: ["本人の自治体が発行する保険料額決定と納入通知を確認します。", "年金天引き開始までは普通徴収の支払月を別に残します。", "年金の手取り額から引かれた保険料を生活費へ二重に足しません。"],
    sections: [
      { h2: "制度加入月と徴収開始月は別", body: `横浜市は後期高齢者医療保険料を被保険者となった月から月割りで算定し、年度途中に75歳になった人へ誕生月の翌月または翌々月に通知を送ると案内します。年金天引きの特別徴収は開始まで時間がかかり、その間は普通徴収です。開始時期は誕生月や年金裁定の状況などにより変わります。横浜市の開始月目安を他の自治体へ一律に適用せず、本人の自治体の納入通知書を確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "横浜市：75歳到達時の保険料通知と納付方法", href: "https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/kouki/hokenryo/hokenryonitsuite.html" }] },
      { h2: "納付書と年金入金の架空例", body: "架空に9月に75歳となり、10月の年金二か月分の振込が32万円、後期高齢者医療保険料の普通徴収の納期限が11月に1万2,000円、生活費は10月・11月それぞれ月18万円とします。10月の入金32万円から二か月の生活費36万円と11月の保険料1万2,000円を引くと、他の現金がなければ5万2,000円不足します。保険料1万2,000円と時期は架空で、横浜市や他の自治体の料率・納期ではありません。" },
      { h2: "取り崩し額を納付方法で切り替える", body: "上の架空例の10月入金32万円を10月・11月の生活費36万円へ充てると4万円不足し、11月の普通徴収1万2,000円を別に払えば二か月の不足は計5万2,000円です。普通徴収の納付月と、特別徴収開始後に年金から差し引かれた月を家計表で分けます。[取り崩し計算](/tools/withdrawal)は一定の開始月額と年目初月の一時支出を入力する長期試算で、10月と11月の隔月入金・11月だけの納期・徴収方法の切替を自動再現しません。年金二か月分を月割りして試すときも実際の10月入金前の支払原資は別に確保し、後半の試算は前半の取崩し後残高から始めます。手取り年金を使うなら天引き済みの同じ保険料を生活費に再度足さず、[年金の額面と振込](/guide/pension-notice-gross-vs-bank-deposit-net)と照合します。" },
      { h2: "旧保険と新保険の重複を確認", body: "加入前の国保・被用者保険の保険料と新しい保険料は対象期間・請求者が異なります。旧制度の精算や家族の保険料通知も確認し、請求の重なる月に費用が必ず二重と断定せず対象期間を突き合わせます。自治体・年度によって保険料率や徴収方法が変わるため、将来の年金天引き開始月は手元の通知が出るまで仮置きにします。" },
    ],
    faqs: [{ q: "年金振込額が減らなければ保険料はかかりませんか？", a: "年金天引き前は納付書や口座振替で別に納める期間があります。本人の自治体が送る保険料額決定・納入通知で確認してください。" }],
    relatedGuides: ["pension-notice-gross-vs-bank-deposit-net", "retirement-health-insurance-first-premium-due-date", "care-insurance-share-certificate-august-budget"],
  }),
  guide({
    slug: "unpaid-pension-deceased-vs-survivor-new-benefit",
    metaTitle: "未支給年金と遺族年金｜死亡後の振込を生活費へ数える前に",
    metaDescription: "亡くなった人の未支給年金は遺族年金とは別の請求。死亡月までの対象分と死亡後の過払分を区別し、相続後の家計へ確定前入金を先取りしない。",
    h1: "亡くなった人の口座に年金が入ったら、遺族の生活費に全額使える？",
    intro: "年金受給者が亡くなったとき、亡くなった月分まででまだ受け取っていない年金を、生計を同じくしていた一定の遺族が未支給年金として請求できる場合があります。一方、亡くなった月の後の分や遺族自身の遺族年金は別に確認します。振込を見ただけで使える額を決めません。",
    systemCheck: [{ topic: "年金受給者死亡時の未支給年金と遺族の請求", lastConfirmed: "2026-12-03", source: "日本年金機構：死亡届兼未支給年金請求の案内", sourceUrl: "https://www.nenkin.go.jp/tokusetsu/seikeidouitsu.html" }],
    conclusion: ["死亡月までの未支給分と死亡月後の振込を分けます。", "未支給年金と新たな遺族年金の請求・入金を別行に記録します。", "使途未確定の振込は返納の可能性を確認するまで支出に充てません。"],
    sections: [
      { h2: "未支給分は本人死亡までの対象月", body: `日本年金機構は亡くなった月分まで年金が支払われるとし、まだ振り込まれていない年金や死亡後に振り込まれた年金のうち亡くなった月分までについて、一定の遺族が未支給年金を請求できると案内します。死亡後の振込額全体が遺族へ帰属する意味ではなく、死亡月より後の分は返納が必要となる可能性があります。請求資格、書類、実際の支給・返納額は日本年金機構の通知で確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "日本年金機構：死亡届兼未支給年金請求", href: "https://www.nenkin.go.jp/tokusetsu/seikeidouitsu.html" }, { label: "日本年金機構：未支給年金の対象", href: "https://www.nenkin.go.jp/service/jukyu/tetsuduki/kyotsu/jukyu/20140731-01.html" }] },
      { h2: "通帳の振込と使える額の架空例", body: "架空に年金の二か月分32万円が亡くなった人の口座へ死亡後に振り込まれ、家計の当月生活費が20万円とします。この32万円の対象月・死亡月後の分の有無を確認する前に、32万円全額から20万円を使って残り12万円と見込むのは危険です。仮に後日16万円の返納が必要と決まれば、20万円の生活費を既に払った後には返納原資が不足します。32万円・16万円は制度上の支給額ではなく、通帳だけでは判断できない例です。" },
      { h2: "遺族年金と一度ずつ計上", body: "未支給年金は亡くなった人の過去分の請求で、[遺族年金の初回入金](/guide/survivor-pension-first-deposit-bridge-cash)は遺族に新たに認められる給付の手続きです。申請中はどちらも確定現金として数えず、支給・返納通知が出た後の入金月・支払月に一度ずつ記録します。同じ32万円を未支給年金と遺族年金の双方へ足しません。" },
      { h2: "生活費の空白を確定資金で埋める", body: "[取り崩し計算](/tools/withdrawal)には使えることが確定した預金と継続収入で不足月を試し、未支給年金の審査や返納がある案も別に作ります。返納が不要かどうかを銀行残高から推測せず、年金事務所の個別案内を確認します。死亡の事実と生活費の支払月が重なる家計でも、教育費や住宅費用の現金を同じ生活費に二重に使いません。" },
    ],
    faqs: [{ q: "死亡後に振り込まれた年金は必ず返すのですか？", a: "亡くなった月分までの未支給年金として一定の遺族が請求できる部分があります。死亡月後の分の扱いを含め、個別の支給・返納通知で確認してください。" }],
    relatedGuides: ["survivor-pension-first-deposit-bridge-cash", "pension-bimonthly-cashflow-vs-monthly-withdrawal", "pension-notice-gross-vs-bank-deposit-net"],
  }),
];
