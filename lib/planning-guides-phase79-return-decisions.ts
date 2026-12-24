import type { GuidePage, GuideSection } from "./guide-pages";

// All figures in this file are hypothetical arithmetic examples. They do not
// use third-party return series and must not be presented as forecasts.
const FSA_BASIC = {
  label: "金融庁：資産形成の基本",
  href: "https://www.fsa.go.jp/policy/nisa2/invest/",
};
const SEC_PERFORMANCE = {
  label: "Investor.gov：投資成績表示を読むためのInvestor Bulletin",
  href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-47",
};

export const PHASE79_RETURN_DECISION_GUIDES: GuidePage[] = [
  {
    slug: "arithmetic-average-return-vs-compound-cagr",
    metaTitle: "年次リターンの単純平均とCAGRの違い｜複利で検算",
    metaDescription: "年ごとの騰落率を足して年数で割る単純平均と、開始値から終了値までを複利で年率換算するCAGRを分離。架空の2年で検算。",
    h1: "年次リターンを平均すれば、複利の年率になる？",
    intro: "各年のリターンの算術平均と、開始時点から終了時点までの複利年率は別の指標です。プラスとマイナスを足してゼロでも、資産額が開始値へ戻るとは限りません。",
    lastUpdated: "2026年12月",
    conclusion: ["年ごとの率は倍率へ直して連乗します。", "単純平均とCAGRの名称・期間を分けます。", "積立の個人口座リターンへそのまま置き換えません。"],
    points: [], fundCards: [], simRows: [],
    sections: [
      { h2: "2年の架空例", body: "100万円が1年目に50％上がると150万円、2年目に50％下がると75万円です。年次率の単純平均は（50％−50％）÷2＝0％ですが、2年の累積は−25％です。複利年率は0.75の平方根−1で約−13.4％となります。税・費用・入出金を省いた式の例で、商品実績ではありません。" },
      { h2: "表示期間と費用条件を確認", body: "Investor.govは投資成績を比較するとき、期間、費用、指数との条件を確認するよう案内しています。暦年リターンの平均、累積リターン、年率換算値を同じ列名にせず、開始月・終了月と費用反映の有無を残します。", sourceLinks: [SEC_PERFORMANCE] },
      { h2: "端末内の月次計算", body: "[手元データの計算](/tools/own-data)は、権利を確認した本人の月次率を月順に連乗します。年次率の算術平均を月次率として入力せず、欠損月を0％で補いません。表示される累積変化を将来の仮定年率へ自動転用しません。" },
      { h2: "積立結果とは分ける", body: "毎月積立では各拠出の運用期間が違います。単位投資のCAGRが同じでも入金順序で期末残高は変わるため、[年率と毎月積立](/guide/fund-annual-return-vs-monthly-savings-result)で元本と利益を別に確認します。" },
    ],
    faqs: [{ q: "プラス50％の翌年にマイナス50％なら元に戻りますか？", a: "戻りません。1.5×0.5＝0.75なので、入出金を省いた資産は開始時の75％です。" }],
    relatedGuides: ["fund-annual-return-vs-monthly-savings-result", "same-annual-return-monthly-order-savings", "monthly-return-order-and-savings"],
    recommendHeading: "リターン表示の三点", recommendFor: ["対象期間", "算術平均か複利か", "費用と入出金の扱い"],
  },
  {
    slug: "fund-time-return-vs-personal-cashflow-return",
    metaTitle: "ファンドの期間リターンと個人口座の損益｜入出金を分離",
    metaDescription: "一括保有した商品の期間リターンと、途中で積立・売却した個人の元本・損益を分ける。追加投資を運用益にしない検算例。",
    h1: "ファンドが10％上昇なら、自分の口座も10％増えた？",
    intro: "商品の期間リターンは、同じ単位を期間中保有した値動きを表します。個人口座には途中の積立、売却、分配、費用があるため、残高の増加率をそのまま運用リターンとは呼びません。",
    lastUpdated: "2026年12月",
    conclusion: ["商品の値動きと本人の入出金を別表にします。", "追加元本を利益へ含めません。", "口座損益の計算期間と評価日を固定します。"],
    points: [], fundCards: [], simRows: [],
    sections: [
      { h2: "残高増加の架空例", body: "期首100万円、期中の追加拠出40万円、期末154万円なら、残高は期首から54％増えています。しかし54万円全部が利益ではありません。税・費用を省いた単純な元本差は154−100−40＝14万円です。40万円の入金日を無視して14÷140＝10％を厳密な個人口座年率とも呼びません。" },
      { h2: "同じ商品でも購入日は異なる", body: "金融庁は積立投資を、一定金額を定期的に購入する方法として説明しています。各回の資金が市場にいた期間は異なるため、商品の一括保有リターンと積立口座の損益率は一致しません。", sourceLinks: [FSA_BASIC] },
      { h2: "三列の台帳", body: "評価額、累計拠出、累計売却手取を別列にします。分配を再投資したか現金受取したか、税・費用をどこへ反映したかも記録します。売却済み現金を現在評価額へ残さず、追加元本を運用益へ含めません。" },
      { h2: "計算機への接続", body: "[手元データの計算](/tools/own-data)は共通の月次率で仮想の定額積立を比較する道具です。実口座の不規則な入出金から資金加重収益率を算出する画面ではありません。実際の取引明細を外部送信せず、端末内の表で日付と円額を照合します。" },
    ],
    faqs: [{ q: "期首から残高が倍なら利益も100％ですか？", a: "途中入金があればそうとは限りません。期首残高、各入出金、期末評価額を分けて確認します。" }],
    relatedGuides: ["fund-annual-return-vs-monthly-savings-result", "partial-withdrawal-principal-vs-profit", "existing-assets-and-new-deposits"],
    recommendHeading: "本人の台帳", recommendFor: ["評価額", "拠出と売却", "税・費用・分配"],
  },
  {
    slug: "percentage-return-vs-yen-profit-goal-gap",
    metaTitle: "利益率と利益額・目標不足の違い｜元本をそろえて比較",
    metaDescription: "高い利益率の商品が家計の利益額や目標到達でも上とは限らない。異なる元本の架空2案を円額へ戻して検算。",
    h1: "利益率が高い案なら、利益額も目標残高も大きい？",
    intro: "率を比較するときは、その率を掛ける元本を確認します。小さい元本の高い利益率と、大きい元本の低い利益率では、利益額と期末残高の順位が異なる場合があります。",
    lastUpdated: "2026年12月",
    conclusion: ["利益率へ対応する元本を併記します。", "利益額と期末残高を円で比較します。", "家計目標との差は別に計算します。"],
    points: [], fundCards: [], simRows: [],
    sections: [
      { h2: "二案の架空例", body: "Aは元本20万円で20％上昇なら利益4万円、期末24万円です。Bは元本100万円で8％上昇なら利益8万円、期末108万円です。Aの利益率は高くても利益額はBより小さくなります。率と元本は説明用で、商品実績や推奨ではありません。" },
      { h2: "目標との差は率でなく円額", body: "同じ例で目標が110万円なら、Aの不足は86万円、Bの不足は2万円です。高い過去利益率だけで目標に近いとは判断せず、追加拠出、期限、現在資産をそろえます。[3計画比較](/tools/compare-plans)では目標不足と拠出元本を同時に確認できます。" },
      { h2: "比較条件をそろえる", body: "Investor.govは過去の成績が将来を予測しないことや、費用がリターンへ影響することを案内しています。率の期間、通貨、分配、費用、税をそろえ、異なる開始額の残高差を商品性能だけの差にしません。", sourceLinks: [SEC_PERFORMANCE] },
      { h2: "過去窓の勝率とも分ける", body: "過去の共通開始月でAがBを上回った回数は、本人の目標到達率ではありません。[商品差と目標不足](/guide/paired-fund-win-but-goal-shortfall)で、同額元本の対比較と家計の必要額を分けます。" },
    ],
    faqs: [{ q: "過去利益率が高い商品へ替えれば不足額は埋まりますか？", a: "保証されません。元本、追加拠出、期限、費用、値下がりを別条件として確認します。" }],
    relatedGuides: ["paired-fund-win-but-goal-shortfall", "goal-gap-monthly-budget", "rolling-window-same-principal-vs-payment"],
    recommendHeading: "率を円へ戻す", recommendFor: ["対応する元本", "利益額と期末額", "目標不足額"],
  },
  {
    slug: "loss-percent-vs-required-recovery-gain",
    metaTitle: "下落率と元に戻る上昇率は同じ？回復率を検算",
    metaDescription: "50％下落後に50％上昇しても開始額へ戻らない理由を倍率で確認。高値回復、積立元本回復、支払期限を区別。",
    h1: "50％下落した後、50％上がれば元に戻る？",
    intro: "下落率は下落前の大きい金額、回復率は下落後の小さい金額を分母にします。率の絶対値が同じでも、資産額は開始値へ戻りません。",
    lastUpdated: "2026年12月",
    conclusion: ["下落と回復を倍率でつなぎます。", "高値回復と積立元本回復を分けます。", "必要月の現金を回復待ちにしません。"],
    points: [], fundCards: [], simRows: [],
    sections: [
      { h2: "50％下落の架空例", body: "100万円が50％下がると50万円です。そこから50％上がっても75万円で、開始額より25万円少ないままです。50万円から100万円へ戻るには、50万円増える必要があるため上昇率は100％です。費用・税・追加拠出を省いた算数です。" },
      { h2: "下落幅ごとの式", body: "下落後倍率を1−下落率とすると、開始値へ戻るための上昇率は1÷（1−下落率）−1です。20％下落なら25％、40％下落なら約66.7％が必要です。実際に回復する時期や上昇率を予測する式ではありません。" },
      { h2: "投資には元本割れがある", body: "金融庁は投資商品には元本割れのおそれがあると説明しています。過去の回復例を支払期限までの回復保証にせず、近い教育費・住宅費・生活費は支払日に使える現金と分けます。", sourceLinks: [FSA_BASIC] },
      { h2: "二つの回復基準", body: "指数や単位投資が以前の高値へ戻ることと、毎月積立口座が累計元本を上回ることは別です。[高値回復と積立元本回復](/guide/index-recovery-vs-savings-breakeven)で観測基準を固定し、[手元データ](/tools/own-data)の月末結果を日中価格へ読み替えません。" },
    ],
    faqs: [{ q: "20％下落後に20％上がればほぼ元通りですか？", a: "80に20％を掛けると96なので開始値100には戻りません。開始値へは25％の上昇が必要です。" }],
    relatedGuides: ["index-recovery-vs-savings-breakeven", "drawdown-index-vs-savings", "tuition-due-before-market-recovery"],
    recommendHeading: "回復の分母", recommendFor: ["下落前の高値", "下落後の残高", "元本と支払期限"],
  },
];

const existingAdditions: Record<string, GuideSection> = {
  "fund-annual-return-vs-monthly-savings-result": {
    h2: "暦年率の平均と複利年率を分ける",
    body: "年次率が＋50％、−50％の架空2年では単純平均0％でも、資産倍率は1.5×0.5＝0.75です。[単純平均とCAGR](/guide/arithmetic-average-return-vs-compound-cagr)で期間・分母・入出金を固定します。",
  },
  "monthly-return-order-and-savings": {
    h2: "商品リターンと本人の入出金を別表にする",
    body: "期首100万円へ期中40万円を追加し期末154万円でも、残高増加54万円を全額利益とは扱いません。[期間リターンと個人口座損益](/guide/fund-time-return-vs-personal-cashflow-return)で評価額・拠出・売却を分けます。",
  },
  "paired-fund-win-but-goal-shortfall": {
    h2: "勝った率を目標不足の円額へ戻す",
    body: "元本20万円で20％なら利益4万円、元本100万円で8％なら利益8万円です。[利益率と利益額](/guide/percentage-return-vs-yen-profit-goal-gap)で元本、期末残高、目標不足を同じ円単位にします。",
  },
  "index-recovery-vs-savings-breakeven": {
    h2: "下落率と必要上昇率は対称ではない",
    body: "100から50へ50％下落した後、50％上昇しても75です。[下落と回復の率](/guide/loss-percent-vs-required-recovery-gain)で倍率をつなぎ、高値回復と積立元本回復を分けます。",
  },
  "drawdown-index-vs-savings": {
    h2: "回復率の分母を下落後残高へ置く",
    body: "20％下落後に開始値へ戻る必要上昇率は1÷0.8−1＝25％です。回復時期を予測する式ではありません。[必要回復率の検算](/guide/loss-percent-vs-required-recovery-gain)と支払期限を別に確認します。",
  },
};

export function enrichPhase79ReturnDecision(page: GuidePage): GuidePage {
  const section = existingAdditions[page.slug];
  if (!section) return page;
  return { ...page, sections: [...(page.sections ?? []), section] };
}
