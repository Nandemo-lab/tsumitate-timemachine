import type { GuidePage, GuideSection } from "./guide-pages";

// Self-contained invented examples, not historical investment observations.
const examples: Record<string, GuideSection> = {
  "sp-global1200-vs-acwi-scope": {
    h2: "銘柄数の差を丸ごと分散額としない",
    body: "架空の一社DがS&P Global1200商品40万円の2％、MSCI ACWI商品60万円の1％に入るなら、保有額は8,000円＋6,000円＝1万4,000円です。二指数の構成企業数の違いだけで、同じ企業への持分を別会社として数えません。市場カバー率、採用地域と企業規模はそれぞれの公式方法書・商品の保有表で確認し、1％・2％を実測の構成比とは扱いません。[企業の重複確認](/guide/growth-index-overlap-with-core)で同じ日付の保有額を積み上げます。",
    sourceLinks: [{ label: "S&P DJI：Global 1200", href: "https://www.spglobal.com/spdji/en/index-family/equity/global-equity/sp-global-1200/" }, { label: "MSCI：ACWI", href: "https://www.msci.com/indexes/index/892400/msci-acwi-index" }],
  },
  "topix-core30-vs-topix-breadth": {
    h2: "上位集中の比率を家計全体で読む",
    body: "架空のTOPIX商品80万円でCore30対象企業への比率を35％、Core30商品20万円で同企業群への比率を100％と置くなら、その企業群への合計は28万円＋20万円＝48万円、全体100万円の48％です。TOPIXだけを100万円保有して同群35％という仮定との違いは13万円です。35％は指数実測値ではありません。Core30の企業だけを二商品で重複保有する狙いがあるか、構成表と費用を確認します。",
    sourceLinks: [{ label: "JPX：規模別指数の選定", href: "https://www.jpx.co.jp/english/markets/indices/line-up/files/e_mei2_12_size.pdf" }, { label: "JPX：TOPIX", href: "https://www.jpx.co.jp/markets/indices/topix/" }],
  },
  "topix-mid400-vs-core30": {
    h2: "入替えをまたぐ企業は同じ日付で数える",
    body: "説明用にTOPIX Mid400商品40万円とCore30商品60万円を保有し、ある企業Eが基準日Aでは前者の3％・後者の0％ならEへの額は1万2,000円です。後の基準日Bで前者0％・後者2％なら同じ投資額を固定した例では1万2,000円です。AとBの1万2,000円ずつを同時保有2万4,000円と足しません。実際の昇格・降格や商品追跡は決め付けず、双方の最新構成と見直し日を確認します。",
    sourceLinks: [{ label: "JPX：TOPIX規模別指数", href: "https://www.jpx.co.jp/english/markets/indices/line-up/files/e_mei2_12_size.pdf" }],
  },
  "russell1000-vs-russell2000-size": {
    h2: "小型株追加後の下落余力を測る",
    body: "仮にRussell1000連動商品75万円とRussell2000連動商品25万円を持ち、大型側が一期間5％、小型側が20％下がるストレス条件なら、合計は71万2,500円＋20万円＝91万2,500円です。元の100万円との差8万7,500円を支払月の予算で確認します。これは実際の両指数の同時下落記録や将来予測ではありません。小型株を加える理由を企業規模の分散と区別し、損失可能額と商品費用を確認します。",
    sourceLinks: [{ label: "LSEG：Russell US Indexes", href: "https://www.lseg.com/en/ftse-russell/indices/russell-us" }],
  },
  "msci-usa-imi-vs-usa-breadth": {
    h2: "小型株を含む商品内の実額を数える",
    body: "架空のMSCI USA IMI商品30万円で小型株構成比を12％、MSCI USA商品70万円を大型・中型と置けば、小型株に対応する額は3万6,000円、合計100万円の3.6％です。商品名にIMIが付くことを『小型株へ30万円投資した』と置き換えません。12％は実商品の比率ではなく、小型株をどこまで採用するか・いつ入替えるかは正式指数と商品の同日構成で確認します。",
    sourceLinks: [{ label: "MSCI：USA IMI", href: "https://www.msci.com/indexes/index/664187/msci-usa-imi-index" }, { label: "MSCI：USA", href: "https://www.msci.com/indexes/index/984000/msci-usa-index" }],
  },
  "missing-month-vs-zero-return": {
    h2: "欠測の月を0％にすると値動きを捏造する",
    body: "架空の月次率が最初の月＋10％、次の月が欠測、三月目−10％なら、二つの観測月だけを掛けた100円の仮値は100×1.10×0.90＝99円です。欠測月へ0％を入れても数値上99円のままですが、三か月連続で観測された履歴という誤った窓が生まれます。二商品比較では片方の欠測を両方の共通窓から除き、除外した開始月数を明示します。実績を補間せず、[手元月次比較](/tools/own-data)に権利ある完全な系列だけを端末内で扱います。",
    sourceLinks: [{ label: "米国SEC：投信実績の期間と開示", href: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs/mutual-funds" }],
  },
  "tuition-due-before-market-recovery": {
    h2: "回復予定より前の納付不足を計算",
    body: "架空に学費納付日が4月で80万円必要、手元の確定預金は30万円、投資商品の4月評価額が45万円なら、その日に全額売却できると仮定しても合計75万円で不足は5万円です。4月に別資金5万円を立て替え、投資45万円も売却して払う案では、4月の支払後に同じ投資は残らず、7月の値上がりを受け取れません。別案として投資を売らずに4月は預金30万円＋別資金50万円で払うなら、立替は50万円です。その保有分が7月に仮に60万円へ回復して全額売却できても、立替50万円の返済後の残りは10万円で、4月の不足が後から消えるわけではありません。二案の立替額と売却時点を混ぜません。売却の受渡日・税・費用を加えると実手取は変わります。[教育計画](/tools/education)は納付日入力のある計算機ではなく、[目標額の逆算](/tools/goal-cost)も期限を年単位で置きます。4月の請求日と売却受渡日を月別現金表で先に照合します。",
    sourceLinks: [{ label: "米国SEC：ファンドの価格変動と売却", href: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs/mutual-funds" }],
  },
  "historical-balance-nominal-vs-real": {
    h2: "別の終了月を同じ基準月の購買力に揃える",
    body: "架空に年A終了時の名目残高100万円・その月の物価指数100、年B終了時の名目残高108万円・指数108とします。両方を年Bの物価水準に直すなら、年Aの100万円×108÷100＝108万円、年Bの108万円×108÷108＝108万円です。名目で8万円増えても、この仮例の同一購買力では差がありません。指数値は実測CPIではなく、実データを使うときは総務省の対象系列と基準月を固定します。",
    sourceLinks: [{ label: "総務省統計局：消費者物価指数", href: "https://www.stat.go.jp/data/cpi/" }],
  },
  "same-end-vs-same-duration-start-months": {
    h2: "同じ終了月と同じ月数では元本と出口が変わる",
    body: "毎月1万円、値動きと費用を0とする説明用に、1月から12月まで12回積み立てれば12月末の拠出元本は12万円です。6月から同じ12月末まで7回なら7万円で、差5万円は拠出回数の差です。6月開始で12回に揃える案は翌年5月末が終了日になり、12月の学費へ翌年の5回分を前倒しできません。12月に10万円の学費を払う架空例なら、12万円案は支払後2万円、7万円案は支払前に3万円不足します。既存資産や別収入を使わない単純例であり、この差を運用成果とは呼びません。[開始時期比較](/tools/start-five-years)は固定の5年遅延で同じ20年後の期限を比べる説明画面で、6月開始を月単位で入力する欄ではありません。自分の支払月と積立回数は月別表で確認し、年単位の条件を変える場合は[目標額の逆算](/tools/goal-cost)へ進みます。",
    sourceLinks: [{ label: "米国SEC：Dollar-Cost Averagingの期間", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging" }],
  },
  "fixed-yen-vs-balance-percent-withdrawal": {
    h2: "下落後に必要生活費を満たすか比較",
    body: "架空に期首資産300万円から毎月3万円の定額支出を予定し、ある月の引出直前に資産が240万円へ下落したとします。この月に残高の1％を引く手計算の割合案は2万4,000円で、最低生活費3万円には6,000円不足します。同じ月に定額3万円を全額引けた場合の引出直後残高は237万円、割合案は237万6,000円です。差6,000円を運用益や翌月の生活費へ自動で加えず、同じ請求を現金予備から補えばその予備残高を6,000円減らします。[取り崩し](/tools/withdrawal)は一定の初月額を物価条件で調整するモデルで、毎月の残高1％を入力する欄はありません。割合案は別の月別表で計算し、計算機の『支出不足月』を割合案の結果として読み替えません。240万円への下落と一定年率は別の仮定で、数字は市場予測ではありません。",
    sourceLinks: [{ label: "金融庁：NISAの一部売却・取り崩し", href: "https://www.fsa.go.jp/policy/nisa2/example/index.html" }],
  },
};

export const PHASE30_CONTENT_IMPROVED_SLUGS = Object.keys(examples);
export function enrichPhase30Content(page: GuidePage): GuidePage {
  const example = examples[page.slug];
  return example ? { ...page, sections: [...(page.sections ?? []), example] } : page;
}
