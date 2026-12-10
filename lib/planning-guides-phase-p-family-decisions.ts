import type { GuidePage, GuideSection } from "./guide-pages";

// Yen amounts are hypothetical household inputs, not official expenses,
// promised benefit amounts, loan terms, or observed investment returns.
const fsa = { label: "金融庁：資産形成の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" };
const jasso = { label: "JASSO：貸与終了後の返還開始", href: "https://www.jasso.go.jp/shogakukin/henkan/houhou/flow/" };
const mlit = { label: "国土交通省：不動産取引と手付金", href: "https://www.mlit.go.jp/totikensangyo/const/1_6_bf_000013.html" };
const pension = { label: "日本年金機構：請求から初回支払まで", href: "https://www.nenkin.go.jp/service/jukyu/tetsuduki/rourei/seikyu/gaiyou.html" };

type Improvement = { lead: string; section: GuideSection };
const improvements: Record<string, Improvement> = {
  "scholarship-repayment-and-mortgage-budget": {
    lead: "返還開始と住宅返済開始がずれる月は、本人の通知を見てから月ごとの余力を置きます。",
    section: { h2: "二つの返済が始まる月をずらして比較", body: "架空に返済開始前の投資余力が月7万円、貸与奨学金の返還2万円が1か月目、住宅返済による追加支出3万円が3か月目から始まるとします。最初の2か月に家計から投資へ残せる額は各5万円、3〜6か月目は各2万円で、6か月の拠出上限は18万円です。両返済が1か月目から始まる案の12万円との差6万円は、住宅支払が始まる時期の差による元本であり運用益ではありません。JASSOは一般的な返還開始時期を案内しますが、本人の返還確認票・口座振替通知と住宅の返済予定表で実際の月額を置き換えます。[月別の現金計算](/tools/payment-calendar)には返済を毎月の確定支出として、住宅開始前後を別案で検算してください。", sourceLinks: [jasso, fsa] },
  },
  "unpaid-leave-housing-payment-school-fee": {
    lead: "休業が延びる案でも支払日の現金が足りるか、月別に確認できます。",
    section: { h2: "復帰が一か月遅れた場合の最初の不足月", body: "架空に手元現金40万円、休業中の住宅費10万円が毎月、2か月目の学費30万円、ほかの支出・入金0円とします。[月別の現金計算](/tools/payment-calendar)では1か月目30万円、2か月目は10万円不足です。収入が3か月目に戻る予定でも、2か月目の学校納付へ前倒しできません。休業が3か月目も続けば住宅費だけで累積不足20万円となり、生活費を加えればさらに変わります。積立休止で残す額を確保済み現金へ一度だけ加え、復帰予定の給与を既に入金したものと扱わないでください。学校の請求書、住宅の引落日、本人の勤務通知が判断資料です。", sourceLinks: [fsa] },
  },
  "home-sale-delay-after-new-repayment-start": {
    lead: "旧居売却の決済が同月でも新居の引落しより後なら、その月の現金には含めません。",
    section: { h2: "同じ月の決済日と返済日が逆なら", body: "架空に二重住居費へ充てる現金40万円、月20万円の支払が3か月続き、旧居売却の手取り100万円が3か月目に入る案です。1か月目20万円、2か月目0円で、3か月目の返済より売却決済が後なら当日は20万円不足します。決済が返済より前で額も確定していれば、同月の支払後は80万円という別案です。[月別の現金計算](/tools/payment-calendar)は月内の順番を判定しないため、後払いの入金を4か月目に置いて不足を検算します。査定額を手取り額にせず、残債・費用と実際の決済資料で置き換えてください。", sourceLinks: [mlit, fsa] },
  },
  "withdrawal-essential-vs-flexible-spend": {
    lead: "調整可能な支出が一部の月だけ発生するなら、毎月一律の取り崩し額と区別します。",
    section: { h2: "四か月だけ追加支出がある案", body: "架空に必須の月額不足12万円と、年に4か月だけの追加支出3万円があるなら、運用・税・物価を0とした一年の必要元本は12×12＋3×4＝156万円です。追加分を毎月必ず払う180万円案との差24万円は、支出回数が8回少ないためです。[取り崩し計算](/tools/withdrawal)の一定月額12万円と15万円は上下の感度として比較し、四か月の追加分を正確に入力した結果とは呼びません。追加支出の月の現金3万円は[月別の現金計算](/tools/payment-calendar)へ一時請求として置き、使わなかった月の資金を投資資産と現金の両方に残さないでください。", sourceLinks: [fsa] },
  },
  "mortgage-payoff-withdrawal-step-change": {
    lead: "ローン完済と同時に別の一時費用が来る場合は、支出減だけを先取りしません。",
    section: { h2: "完済後の最初の月に別の請求がある案", body: "架空に退職時の運用資産500万円、初めの12か月は毎月18万円の不足、13か月目からはローン返済5万円が終わり月13万円とします。運用・税・物価0なら12か月後は500−18×12＝284万円です。13か月目に別の住宅修繕30万円も必要なら、その月は13＋30＝43万円を払い、残り241万円です。ローン完済後の月13万円だけで計算し、修繕30万円を見落とさないでください。[取り崩し計算](/tools/withdrawal)は前半と後半を別試算にし、後半の開始残高は284万円にします。一時支出30万円は後半の最初の年へ一度だけ置き、実際の納付月は本人の現金表で確認します。", sourceLinks: [fsa] },
  },
  "withdrawal-reforecast-from-actual-balance": {
    lead: "手元現金から先に払う案でも、請求月に現金が尽きれば投資側からの移動が必要です。",
    section: { h2: "現金の支払と投資側の残高を同時に更新", body: "架空に同日の家計資産800万円を支払用現金100万円と投資700万円に分け、1か月目の生活不足8万円、2か月目の生活不足8万円と修繕90万円を払います。運用・税・他の入出金が0なら1か月目の現金は92万円、2か月目は6万円不足です。2か月目の支払前に投資から6万円を現金へ移せる案なら、支払後の投資は694万円、現金0円で、家計全体は694万円です。[月別の現金計算](/tools/payment-calendar)で着金月を確認し、[取り崩し計算](/tools/withdrawal)へ投資700万円をそのまま残しながら不足6万円も払ったことにしません。売却手取と受渡日は本人の明細で確認します。", sourceLinks: [fsa] },
  },
  "retirement-sale-gross-vs-net-bill": {
    lead: "売却注文の金額と、請求より前に使える銀行の現金を分けてください。",
    section: { h2: "同じ売却額でも着金順で不足が変わる", body: "架空に開始現金15万円、投資から40万円を売って実際の手取りが39万円、同月の請求が50万円とします。39万円が請求前に着金すれば支払後は15＋39−50＝4万円です。着金が請求の後なら請求時点で35万円不足し、月末の合計だけで支払可能とは言えません。[月別の現金計算](/tools/payment-calendar)では後払いの着金を翌月へ置いて早い不足を見ます。税・費用の差1万円はこの架空取引だけの設定で、一定の控除率を他の商品へ適用しません。", sourceLinks: [fsa] },
  },
  "education-two-children-payment-calendar": {
    lead: "学校の期限が前倒しされた案では、年間総額が同じでも最初の不足月が変わります。",
    section: { h2: "二人分の請求が一か月早まる場合", body: "架空に教育用現金30万円、3か月目の一人分14万円と4か月目の二人分合計22万円、他の入出金0円なら、3か月目は16万円残り、4か月目に6万円不足します。学校の正式な期限が変わり、22万円も3か月目に必要になれば、総額36万円は同じでも3か月目に6万円不足します。[月別の現金計算](/tools/payment-calendar)へ学校別の通知どおりに置き、後から受け取る奨学金を早い請求へ前倒ししません。JASSOの初回振込案内は個別の学校請求期限を保証しないため、本人の採用・入金通知と学校の請求書を別々に照合します。", sourceLinks: [{ label: "JASSO：採用通知と初回振込", href: "https://www.jasso.go.jp/shogakukin/saiyochu/kyufu/tuuti.html" }, fsa] },
  },
  "housing-repayment-start-vs-retirement-budget": {
    lead: "返済開始月の積立余力を先月と同額に置くと、直後の学費支払を見誤ります。",
    section: { h2: "住居費増加後の最初の学費月を検算", body: "架空に6月末の学費用現金5万円、7月から住居費が月4万円増え、投資へ回せる額が月5万円から1万円に減る家計です。7・8月の余力をすべて現金へ残しても、8月の学費12万円には5＋1＋1−12＝5万円不足します。旧予算の月5万円を続けられると置けば3万円残る計算ですが、住居費の増加を反映していません。[月別の現金計算](/tools/payment-calendar)へ新しい月額1万円と8月の請求を置き、老後投資にも同じ月額を拠出済みとして重ねません。返済額と引落月は本人の契約・予定表で確認してください。", sourceLinks: [fsa] },
  },
  "withdrawal-and-housing-repair-same-month": {
    lead: "修繕費を事前に現金へ取り置いた場合は、投資の開始残高からその分を差し引きます。",
    section: { h2: "修繕用現金を先に分けても資産総額は増えない", body: "架空の家計資産500万円から修繕用現金120万円を先に分けるなら、運用の開始資産は380万円です。月10万円の生活費不足を6か月すべて投資から払い、運用・税・物価を0とすれば6月末の投資は320万円、修繕用現金120万円をその月に払った後の現金は0円です。合計320万円は、資産500万円から生活費60万円と修繕120万円を一度ずつ引いた額です。[取り崩し計算](/tools/withdrawal)の開始資産を500万円のままにし、別の現金120万円も加えると架空に資産が増えます。管理組合からの請求と本人の口座残高を照合し、修繕一時金の有無を一律に決めません。", sourceLinks: [fsa] },
  },
  "retirement-start-and-last-tuition-overlap": {
    lead: "年金の初回振込が早まる案でも、先に起きた現金不足を消せるとは限りません。",
    section: { h2: "年金開始月を変えても早い請求を先取りしない", body: "架空に3月末の手元現金50万円、4月の学費30万円と4〜6月の生活不足が毎月12万円です。4月末は8万円、5月末には4万円不足します。仮に年金の初回手取り30万円が7月ではなく6月の請求前に届けば、6月末の累積残高は14万円ですが、5月の不足4万円をその時点で払えていたことにはなりません。[月別の現金計算](/tools/payment-calendar)は年金を本人通知の実際の着金月へ置き、5月までに必要な現金を別に表示します。日本年金機構の一般的な手続き期間から個人の初回入金日を確定しないでください。", sourceLinks: [pension] },
  },
  "goal-gap-monthly-budget": {
    lead: "同じ合計不足でも、早い期限が毎月の追加額を決める場合があります。",
    section: { h2: "期末不足だけで月額を逆算しない", body: "架空に支払用現金15万円、毎月2万円の確保、2か月目の手付金25万円と6か月目の別の住宅費10万円を置きます。他の入出金0円なら2か月目に6万円、6か月目に累計8万円不足します。最初に現金を8万円加える案と、初月から毎月3万円を上乗せする案は別々です。毎月の追加額を期末不足8万円÷6か月の切り上げ約1万3,334円だけで決めると、2か月目にまだ約3万3,332円不足します。[月別の現金計算](/tools/payment-calendar)は各期限までの不足から必要な月額を計算します。手付金と後の支払の契約条件は本人の資料で確認してください。", sourceLinks: [mlit, fsa] },
  },
};

export function enrichPhasePFamilyDecision(page: GuidePage): GuidePage {
  const improvement = improvements[page.slug];
  if (!improvement || !page.sections?.length) return page;
  const [first, ...rest] = page.sections;
  return { ...page, lastUpdated: "2026年12月", sections: [{ ...first, body: `${first.body} ${improvement.lead}` }, ...rest, improvement.section] };
}
