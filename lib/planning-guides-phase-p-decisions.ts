import type { GuidePage, GuideSection } from "./guide-pages";

// These amounts are deliberately hypothetical household inputs. They are not
// observed returns, official living costs, or an estimate of future benefits.
const fsa = { label: "金融庁：資産形成の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" };
const jasso = { label: "JASSO：採用通知と初回振込", href: "https://www.jasso.go.jp/shogakukin/saiyochu/kyufu/tuuti.html" };

type Improvement = { lead: string; section: GuideSection };
const improvements: Record<string, Improvement> = {
  "nisa-beginner": {
    lead: "商品候補の前に[月別の現金計算](/tools/payment-calendar)で近い請求を差し引くと、投資に回せる額を確かめられます。",
    section: { h2: "商品比較の前に家計の現金を一度だけ割り当てる", body: "架空に預金60万円、2か月目に授業料30万円、4か月目に引越し費20万円、他の入出金0円なら、支払後に残るのは10万円です。最初に30万円をNISAで投資する案は2か月目には授業料を払えても、4か月目に20万円不足します。[月別の現金計算](/tools/payment-calendar)へ請求月を入れ、投資へ移した30万円を開始現金から引いて比較してください。オルカン、S&P500、NASDAQ100のどれを選ぶかで支払期限は延びません。金融庁の資産形成案内も生活設計と商品特性の確認を勧めています。", sourceLinks: [fsa] },
  },
  "how-to-start": {
    lead: "口座開設後の買付額は[月別の現金計算](/tools/payment-calendar)で先に支払余力を確認できます。",
    section: { h2: "積立開始月と最初の大きな請求を合わせる", body: "架空に手元現金45万円、毎月の手取り余力4万円、3か月目の確定支出40万円がある家計です。余力を毎月全額投資する案なら3か月目の現金は5万円、毎月2万円を現金に残す案なら11万円です。金額の差6万円は3か月の取り置きで、投資利益ではありません。[月別の現金計算](/tools/payment-calendar)では現金へ残す毎月2万円だけを入金欄に置き、買付2万円を同じ現金にも足しません。本人の生活費と緊急用資金を加え、無理のない月額から始めます。", sourceLinks: [fsa] },
  },
  "tsumitate-vs-ikkatu": {
    lead: "一括の候補資金を支払日まで残せるかは[月別の現金計算](/tools/payment-calendar)でも確かめられます。",
    section: { h2: "同じ投資元本でも最初の請求を払えるかを分ける", body: "架空に預金100万円、3か月目に住宅費60万円、5か月目に教育費25万円、他の入出金0円とします。最初に40万円を一括投資すると3か月目の支払後0円で、5か月目は25万円不足します。月8万円を5回積み立てる案でも、3か月目までに24万円投資していれば住宅費後16万円、5か月目には投資累計40万円となり現金は25万円不足します。[月別の現金計算](/tools/payment-calendar)へ投資を現金からの支出として各月に置き、資産側の[3計画比較](/tools/compare-plans)では投資元本と運用仮定を別に確認します。将来リターンの優劣をこの現金算数から推論しません。", sourceLinks: [fsa] },
  },
  "tsumitate-torikuzushi": {
    lead: "取り崩しを始める前の支払用現金は[月別の現金計算](/tools/payment-calendar)で確認できます。",
    section: { h2: "毎月の取り崩し額と直近の請求を二つの残高に置く", body: "架空に投資資産500万円と別の支払用現金30万円、生活費不足が毎月15万円、2か月目に一時費用20万円とします。現金だけを使い、他の入出金0円なら1か月目15万円、2か月目は20万円不足します。[月別の現金計算](/tools/payment-calendar)で投資の売却・着金が2か月目の請求より先に確定している別案だけを入金に加えます。[取り崩し計算](/tools/withdrawal)には資産500万円を置きますが、現金30万円を投資初期額にも再計上しません。売却額と手取り、受渡日は本人の口座で確認します。", sourceLinks: [fsa] },
  },
  "nisa-wariate-osusume": {
    lead: "資産配分の比率より先に、[二つの目標計算](/tools/two-goals)で使う期限を分けます。",
    section: { h2: "資産比率と目的別の現金は別の配分", body: "架空に投資可能資産180万円、2年後の教育費用60万円と20年後の老後用120万円へ割り当てる家計なら、[二つの目標計算](/tools/two-goals)の初期額の合計は180万円です。教育・老後のそれぞれへ180万円ずつ入れると360万円に膨らみます。仮に投資商品を株式80％・その他20％と決めても、2年後の学校への支払60万円が価格変動を受けてよいかは別の判断です。期限が近い分を現金に移す場合はその分だけ投資の開始残高を下げ、請求月を[月別の現金計算](/tools/payment-calendar)へ一度だけ置きます。", sourceLinks: [fsa] },
  },
  "kodomo-nisa-vs-gakushi-hoken": {
    lead: "保障の有無を比べる前に、[月別の現金計算](/tools/payment-calendar)で入学時に使える額を確かめます。",
    section: { h2: "保険の満期日と学校の納付日を同じ月に置かない", body: "架空に入学前の3か月目に30万円の納付があり、学資保険の満期金50万円の入金が4か月目、今ある教育用現金20万円とします。他の入出金がなければ3か月目に10万円不足し、満期金を後から受け取れても当日の請求は払えません。[月別の現金計算](/tools/payment-calendar)で納付と満期入金を別月に置きます。投資の売却見込みも着金前なら確定入金としません。実際の契約の満期日、保険料払込、保障、解約返戻金と学校の期限を照合し、両商品の将来成果を一律に断定しません。", sourceLinks: [fsa] },
  },
  "kodomo-nisa-hikidashi": {
    lead: "制度上の払出し条件と、学校に払う月の現金は[月別の現金計算](/tools/payment-calendar)で分けて確認します。",
    section: { h2: "払出し可能日と売却代金の着金を分ける", body: "架空に学校納付が1か月目40万円、現金25万円、投資売却の手取見込み20万円が2か月目に着金するとします。1か月目は15万円不足します。投資の売却操作が制度上できても、学校の期日までに現金が使えるかは別です。[月別の現金計算](/tools/payment-calendar)で2か月目の未確定入金として比較し、投資資産20万円を最初の現金25万円に重ねません。制度の最新の払出し条件、約定・受渡日、本人確認や学校の請求日は公式・契約資料を確認してください。", sourceLinks: [fsa, jasso] },
  },
  "kodomo-nisa-nansai-kara": {
    lead: "始める年齢だけでなく、[教育費の二つの期限](/tools/education-two-deadlines)で支払月を分けられます。",
    section: { h2: "積立可能な月数と入学前の請求を切り分ける", body: "架空に10歳から18歳まで月2万円を96回積み立てるなら、拠出元本は192万円です。ただし17歳時に入学関連費30万円を使う案なら、18歳までの期末額だけを見ても17歳の現金不足は分かりません。[教育費の二つの期限](/tools/education-two-deadlines)に早い請求と後の目標を置き、近い30万円を[月別の現金計算](/tools/payment-calendar)で別に検算します。運用益を0とした元本の計算と将来の評価額を区別し、192万円すべてを投資と現金に重複させません。", sourceLinks: [fsa] },
  },
  "kodomo-nisa-oya-nisa-tsukaiwake": {
    lead: "親と子の口座へ同じ資金を二度配分しないよう、[二つの目標計算](/tools/two-goals)で初期額を照合します。",
    section: { h2: "親の老後と子の教育へ同じ預金を使わない", body: "架空に共有預金100万円、親の老後へ60万円、子の教育へ40万円と決めたなら、[二つの目標計算](/tools/two-goals)の二つの初期額の合計は100万円です。それぞれ100万円ずつとすると現実の預金の二倍になります。教育費40万円のうち半年後に30万円必要なら、その支払用現金を確保し、長期の投資初期額へも30万円を入れません。[月別の現金計算](/tools/payment-calendar)には学校の正式な納付月を置き、制度の名義や移管条件は公式資料で確認します。", sourceLinks: [fsa] },
  },
  "booraku-tsumitate-yameru": {
    lead: "相場に関係なく請求月の現金が足りるかは[月別の現金計算](/tools/payment-calendar)で確認できます。",
    section: { h2: "値下がりへの対応と家計の資金不足を別に判断", body: "架空に現金25万円、毎月の積立2万円、3か月目の確定支払30万円があるとします。他の入出金がなければ3か月の積立を続ける案は11万円不足、最初から止める案でも5万円不足します。[月別の現金計算](/tools/payment-calendar)で近い請求を見て、停止で浮く6万円と請求不足の11万円を区別します。価格が下がったから必ず売却する、積立を続ければ必ず回復する、という結論はこの算数から出ません。予定支出、緊急資金、家計余力に応じて投資額を検討します。", sourceLinks: [fsa] },
  },
  "shinnisa-booraku-dousuru": {
    lead: "非課税枠を使う判断より先に、[月別の現金計算](/tools/payment-calendar)で確定支払を残します。",
    section: { h2: "追加買付と住宅の支払用現金を重ねない", body: "架空に現金70万円、2か月目に手付金40万円、4か月目に引越し費20万円、他の入出金0円なら、支払後は10万円残ります。下落時に最初の50万円を追加投資する案は2か月目の手付金で20万円不足します。[月別の現金計算](/tools/payment-calendar)で二つの支払を先に並べ、追加買付額は開始現金から差し引いてください。非課税枠の空きと現金の余力は異なる量で、下落後の反発や買付時期の利益は保証されません。", sourceLinks: [fsa] },
  },
  "bonus-variable-investing": {
    lead: "賞与の予定額を確定現金へ入れる前に、[月別の現金計算](/tools/payment-calendar)で受取前の請求を確認できます。",
    section: { h2: "賞与の着金前にある請求を先に払えるか", body: "架空に支払用現金15万円、2か月目の住民税等の請求20万円、3か月目の賞与予定50万円とします。賞与が予定どおり着金しても2か月目には5万円不足します。[月別の現金計算](/tools/payment-calendar)で賞与は確定前の別案にし、確定後も3か月目の入金とします。賞与50万円を初期現金へ前倒ししながら3か月目にも入金すると二重計上です。[3計画比較](/tools/compare-plans)の追加投資案は、先に支払うべき金額を除いた後で検討してください。税額や賞与額は個人の通知で置き換えます。", sourceLinks: [fsa] },
  },
};

export function enrichPhasePDecisions(page: GuidePage): GuidePage {
  const improvement = improvements[page.slug];
  if (!improvement || !page.sections?.length) return page;
  const [first, ...otherSections] = page.sections;
  return { ...page, sections: [{ ...first, body: `${first.body} ${improvement.lead}` }, ...otherSections, improvement.section] };
}
