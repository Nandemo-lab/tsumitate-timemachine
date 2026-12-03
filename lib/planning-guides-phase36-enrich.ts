import type { GuidePage, GuideSection } from "./guide-pages";

// Each calculation below is an invented counterexample, not an observed return
// or a forecast. It adds a distinct decision check to the existing guides.
const examples: Record<string, GuideSection> = {
  "ideco-stop-contributions-keep-invested-assets": {
    h2: "停止月のずれを生活費の現金で検算",
    body: "説明用に掛金1万円の引落停止を4月に申し込んでも、本人の通知で停止が6月引落し分からなら、4月と5月の計2万円はまだ必要です。4月から家計の現金余力を月1万円増やす計画は、二か月間で2万円の過大計上になります。実際の締切・反映月は運営管理機関の通知を使い、保有する年金資産を学費の現金不足に足しません。",
  },
  "jasso-tuition-postpayment-school-vs-living-cash": {
    h2: "支援決定と既に払った学費を混ぜない",
    body: "架空に学校から今月40万円の請求があり、支援対象授業料30万円の学校充当が確認できた場合、当月の未納分は単純化すると10万円です。本人の生活費奨学金4万円が別に振り込まれたとしても、学校充当30万円と実入金4万円を合わせて手元現金34万円と書きません。既に学校へ40万円を納付した場合の精算方法は学校の正式な案内を待ち、同じ30万円を返金予定と充当済みの両方へ置きません。",
  },
  "education-loan-interest-only-grace-and-principal": {
    h2: "据置終了前後の投資予算を別案に",
    body: "架空の予定表で、在学中の利息のみ月2,500円から卒業後の元利返済月2万円へ変わるなら、その月の固定支出の増分は1万7,500円です。在学中に投資へ回せた月3万円をそのまま続けるには、他の収入・支出に同額の余裕が必要です。卒業後の具体的な返済額をこの例から推測せず、本人の返済予定表の適用月を使います。",
  },
  "old-nisa-expiry-no-new-nisa-rollover": {
    h2: "売却と再購入の間の価格差を残す",
    body: "架空に旧NISAの商品を70万円で売却して受渡し後に新NISAで同じ商品を買うとき、再購入日の購入見積りが72万円なら差額2万円が必要です。売却と購入を『資産70万円の口座移動』と記録すると、この不足を見落とします。値下がりなら買付口数は逆に変わり、税・売買費用・年間投資枠・銀行への着金日も各口座の条件で確かめます。",
  },
  "corporate-bond-call-date-reinvestment-gap": {
    h2: "繰上償還金を教育費へ使う順序",
    body: "説明用に繰上償還の元本100万円が6月末に入金し、授業料80万円を7月上旬に払うなら、再投資できる元本は差額20万円です。償還元本100万円を新しい債券に全額再投資しながら、同じ100万円を授業料の原資にもする計画は成立しません。実際の償還価格、着金日、税・費用は個別通知で確認します。",
  },
  "fund-of-funds-look-through-expense-two-layers": {
    h2: "投資先が一部だけの場合の重みを確認",
    body: "架空に親ファンドの年率費用0.10％、資産の半分だけを保有する投資先の年率費用0.20％、残りは費用0％と仮定すると、単純な費用感度は0.10％＋0.5×0.20％＝0.20％です。投資先費用0.20％を全資産へ機械的に足して0.30％にせず、実際の投資比率と目論見書の合算済みの実質負担率を照合します。これは具体的な商品の料率ではありません。",
  },
  "leveraged-etf-daily-two-day-path": {
    h2: "先に下がる二日も別の結果になる",
    body: "原指数100が一日目−10％で90、二日目＋10％で99なら二日通算−1％です。架空の日次2倍の指標は100→80→96で二日通算−4％になります。上げてから下がる例と同じ終点でも、いずれも『原指数の−1％を2倍した−2％』にはなりません。実ETFでは費用・約定価格も加わり、原指数の月次率を2倍した合成値を過去実績として入力しません。",
  },
  "jreit-ex-rights-date-vs-distribution-payment": {
    h2: "一回の分配を毎月の収入に置き換えない",
    body: "架空に8月の一回だけ分配手取1万2,000円が入金するなら、年間の単純平均は月1,000円でも、7月の家賃引落しに利用できる現金はこの分配からは0円です。9月以降の生活費も同額が毎月確実に入ると記録しません。本人の口座入金、次回の決算予定、市場売却額をそれぞれ別の列で確認します。",
  },
};

export const PHASE36_CONTENT_IMPROVED_SLUGS = Object.keys(examples);
export function enrichPhase36Content(page: GuidePage): GuidePage {
  const section = examples[page.slug];
  return section ? { ...page, sections: [...(page.sections ?? []), section] } : page;
}
