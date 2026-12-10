import type { GuidePage, GuideSection } from "./guide-pages";

// The hypothetical yen examples below teach how to test an assumption; they
// are neither observed returns nor official tuition, pension, or NISA limits.
const fsa = { label: "金融庁：資産形成の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" };
const jasso = { label: "JASSO：採用通知と初回振込", href: "https://www.jasso.go.jp/shogakukin/saiyochu/kyufu/tuuti.html" };
const pension = { label: "日本年金機構：年金の支払月", href: "https://www.nenkin.go.jp/section/faq/jukyu/uketori/uketori/shiharaiduki/20140421-01.html" };

type Improvement = { lead: string; section: GuideSection };
const improvements: Record<string, Improvement> = {
  "money-not-to-invest": {
    lead: "半年以内の請求を先に並べるなら、[月別の現金計算](/tools/payment-calendar)で支払月の不足を確認できます。",
    section: { h2: "投資を始める前の現金を月ごとに取り分ける", body: "架空に預金80万円、3か月目に教育費45万円、5か月目に引越費30万円、毎月の予備現金入金2万円とします。[月別の現金計算](/tools/payment-calendar)では3か月目に41万円、5か月目に15万円が残ります。開始時に50万円を投資へ移せば現金は30万円となり、3か月目に9万円不足します。5か月目の残額だけを見て開始時の投資額を決めず、最初の請求、生活費と緊急用現金を本人の家計で追加してください。預金80万円と投資50万円を同じ初期資産に二度数えません。", sourceLinks: [fsa] },
  },
  "saving-vs-investing": {
    lead: "支払月が決まる資金は[月別の現金計算](/tools/payment-calendar)に置き、長期投資と役割を分けられます。",
    section: { h2: "同じ目標でも使う月によって保管先を分ける", body: "架空の家計で2か月後の納付30万円と8年後の目標100万円を同じ預金120万円から考えるなら、2か月後の30万円を先に確保すると、残り90万円だけが長い目標の候補です。[月別の現金計算](/tools/payment-calendar)で開始現金30万円、2か月目の支払30万円、毎月入出金0円なら支払後0円です。90万円を長期の[目標額から逆算](/tools/goal-cost)へ入力する案でも、投資の将来評価額は保証されず、支払日の30万円へ前倒しできません。金融庁も貯蓄と投資を資産状況やライフプランに応じて使い分けると説明しています。", sourceLinks: [fsa] },
  },
  "dollar-cost-averaging": {
    lead: "買付額を家計で続けられるかは[月別の現金計算](/tools/payment-calendar)で先に検算できます。",
    section: { h2: "毎月買う金額と支払期限を別の計算に置く", body: "架空に買付前の現金60万円、月3万円の積立、4か月目の学費50万円、他の入出金0円なら、積立を現金表の毎月支払3万円に置くと4か月目は2万円不足します。学費を先に確保して積立を月2万円に減らす別案では4か月目に2万円残ります。これは買付量と現金の算数であり、基準価額の値動きや将来利益の比較ではありません。[積立額の変更](/tools/contribution-changes)は資産の経路、[月別の現金計算](/tools/payment-calendar)は支払可能性として別々に読みます。購入月が増えても元本割れを防ぐ保証はありません。", sourceLinks: [fsa] },
  },
  "index-investing": {
    lead: "使う期限が近い資金を除く計算は[月別の現金計算](/tools/payment-calendar)でできます。",
    section: { h2: "指数へ連動することと学費の支払能力は別", body: "架空に現金90万円、3か月目の教育費40万円と6か月目の住宅費30万円を用意する家計です。入出金がなければ現金を70万円残す案では両方払えて20万円が残ります。一方、最初に50万円をインデックス投資へ移すと現金40万円となり、3か月目の教育費後は0円、6か月目の住宅費で30万円不足します。[月別の現金計算](/tools/payment-calendar)で請求を先に置き、投資への移動を初期現金から引きます。インデックスの分散性や費用は実際の商品資料で確認し、3か月後の売却手取を現在現金として数えません。", sourceLinks: [fsa] },
  },
  "nisa-tsumitate-ikura": {
    lead: "制度の上限より先に、[月別の現金計算](/tools/payment-calendar)で家計の支払月を確かめます。",
    section: { h2: "毎月の積立候補額を支払月に耐える額へ直す", body: "架空に現金40万円、毎月の余力4万円、3か月目に教育費35万円が必要な家計です。月4万円を全額投資し続ける案なら現金は3か月目の支払後に5万円で、4か月目の予備現金も限られます。毎月の余力のうち2万円を投資、2万円を現金に残す別案なら、3か月目の支払後は11万円です。額の差6万円は3か月分の現金取り置きで、運用利益ではありません。[月別の現金計算](/tools/payment-calendar)には現金用の毎月2万円を入力し、投資資産へも同額を拠出済みとして重ねません。制度枠を使い切ること自体を家計の目標にしないでください。", sourceLinks: [fsa] },
  },
  "tsumitate-nansnen-keizoku": {
    lead: "年数を決める前に近い支出を[月別の現金計算](/tools/payment-calendar)で確認できます。",
    section: { h2: "積立期間を延ばしても早い支払日は動かない", body: "架空に10年後の老後目標と、2年後の学費80万円があるなら、老後の投資期間だけを10年にしても2年後の請求に間に合うとは限りません。学費用の現金40万円に毎月1万円を24か月残す案では合計64万円で、運用と他の支出を0とすると16万円不足します。[月別の現金計算](/tools/payment-calendar)で24か月目へ80万円の支払を置き、追加開始現金16万円か、初月からの毎月追加額を逆算します。長期の[目標額から逆算](/tools/goal-cost)は別の残高と仮定で試し、学費用40万円を双方の初期資産へ満額入力しません。", sourceLinks: [fsa] },
  },
  "retirement-investing": {
    lead: "年金の入金月と退職直後の支出は[月別の現金計算](/tools/payment-calendar)へ分けて置けます。",
    section: { h2: "退職後の最初の現金不足を長期残高より先に確認", body: "架空に退職時の支払用現金50万円、毎月の生活費20万円、年金の初回手取30万円が3か月目の請求前に入るなら、[月別の現金計算](/tools/payment-calendar)で1か月目30万円、2か月目10万円、3か月目20万円が残ります。初回振込が4か月目に延びる案では3か月目に10万円不足します。本人の年金見込と正式な振込通知で月・額を置き換え、未確定なら別案にします。退職資産から現金50万円を確保したら、その分を[取り崩し計算](/tools/withdrawal)の投資開始残高にも満額残さないでください。", sourceLinks: [pension] },
  },
  "kodomo-nisa-tsumitate-ikura": {
    lead: "学校の納付月に必要な現金は[月別の現金計算](/tools/payment-calendar)で独立に確認します。",
    section: { h2: "教育用の毎月額と最初の納付期限を分離", body: "架空に教育用現金20万円、毎月確保できる額3万円、6か月目に入学関連費35万円が必要とします。全額を現金に置く単純案なら支払後3万円残ります。月2万円を投資へ、月1万円を現金へ置く案では6か月目の現金は26万円で、9万円不足します。投資の将来評価額を確実な支払用現金へ足さず、[月別の現金計算](/tools/payment-calendar)には実際に現金へ残す月1万円だけを入力します。JASSOの採用候補と初回振込も実際の入金月が学校納付より後なら使わず、子どもの口座制度の現在の利用条件は公式資料で確認してください。", sourceLinks: [fsa, jasso] },
  },
  "kodomo-nisa-daigaku-shikin-deguchi": {
    lead: "売却日と学校への納付月を[月別の現金計算](/tools/payment-calendar)へ並べてください。",
    section: { h2: "出口の資産額よりも最初の納付資金を先に確保", body: "架空に入学前の納付50万円、確保済み現金30万円、投資の売却手取見込み40万円が入学後の2か月目に着金するなら、納付を1か月目に置く[月別の現金計算](/tools/payment-calendar)は20万円不足します。2か月目の売却予定を1か月目へ前倒しせず、売却が成立前なら未確定入金として比較します。2か月目の40万円から立替20万円を戻す案では、残る20万円が次の学費の候補です。学校の期限、売却受渡とJASSO初回入金は別々の通知を確認し、投資資産40万円を現金30万円にも重ねません。", sourceLinks: [jasso, fsa] },
  },
  "orukan-ippon-de-ii": {
    lead: "商品を選ぶ前に用途別の現金と投資額を[二つの目標計算](/tools/two-goals)で分けられます。",
    section: { h2: "一商品へまとめても目的の期限は一つにならない", body: "架空に同じ投信を150万円保有し、教育費へ50万円、老後へ100万円を割り当てるなら、[二つの目標計算](/tools/two-goals)の初期資産合計も150万円です。商品が一種類という理由で両目標へ150万円ずつ入力すると資産が300万円に増えた計算になります。2か月後の教育費を現金で払う案はその50万円を投資から切り出し、手元現金と[月別の現金計算](/tools/payment-calendar)へ一回だけ置きます。商品一本の投資対象の分散と、家計の教育・老後という期限の分散は別の確認です。", sourceLinks: [fsa] },
  },
  "index-shippai-pattern": {
    lead: "支払用資金と拠出を重ねない確認には[月別の現金計算](/tools/payment-calendar)を使えます。",
    section: { h2: "積立の失敗を利回りと家計資金不足に分ける", body: "架空に開始現金25万円、毎月積立2万円、4か月目の確定支出30万円なら、投資用の2万円を毎月の現金支払へ置いた場合、4か月目に13万円不足します。積立を止める案でも4か月目の支払後に5万円不足し、停止した8万円だけで請求を賄えません。[月別の現金計算](/tools/payment-calendar)で不足の原因を確認し、相場の下落率や『何年続ければ回復』という未計算の結論へ置き換えません。投資へ回した8万円は現金口座と運用資産の両方に残さないでください。", sourceLinks: [fsa] },
  },
  "nisa-waku-tsukaikitta-ato": {
    lead: "追加投資を考える前に[月別の現金計算](/tools/payment-calendar)で近い支払を除きます。",
    section: { h2: "制度枠以外の資金を家計から逆算する", body: "架空に余剰と思う預金100万円、2か月目の住宅費60万円、5か月目の教育費30万円があるなら、他の入出金0円の[月別の現金計算](/tools/payment-calendar)では両方支払後10万円しか残りません。制度の投資枠を使い終えたかどうかとは無関係に、最初に50万円を別の投資へ移す案では2か月目に10万円不足します。制度枠の有無は商品選択の判断の一部ですが、課税口座の追加投資額を家計余力より先に決めないでください。投資の売却見込みを住宅費の確定現金には含めません。", sourceLinks: [fsa] },
  },
};

export function enrichPhasePLiveQuality(page: GuidePage): GuidePage {
  const improvement = improvements[page.slug];
  if (!improvement || !page.sections?.length) return page;
  const [first, ...otherSections] = page.sections;
  return { ...page, sections: [{ ...first, body: `${first.body} ${improvement.lead}` }, ...otherSections, improvement.section] };
}
