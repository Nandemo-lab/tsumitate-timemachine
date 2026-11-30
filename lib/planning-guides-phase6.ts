import type { GuidePage } from "./guide-pages";

// These guides explain distinct comparison decisions. No historical third-party
// returns are embedded; linked calculations use reader-supplied assumptions.
const finance = { label: "金融庁：資産形成の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" };
const sp = { label: "S&P Dow Jones Indices：S&P 500", href: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/" };
const acwi = { label: "MSCI：ACWI Index", href: "https://www.msci.com/indexes/index/892400/msci-acwi-index" };
const own = "/tools/own-data";
const plans = "/tools/compare-plans";
const goals = "/tools/two-goals";
const products = "/tools/product-check";
const withdrawal = "/tools/withdrawal";

type Decision = {
  slug: string; title: string; intro: string; intent: string;
  sections: [string, string, string, string, string, string];
  faq: [string, string]; related: [string, string]; tool: string;
  source?: typeof finance | typeof sp | typeof acwi;
};

const decisions: Decision[] = [
  {
    slug: "past-returns-same-months", title: "過去の積立実績を二商品で比べるとき、期間をどうそろえる？",
    intent: "開始月と終了月をそろえた積立結果と、設定時期の異なる商品を比べる場合の注意点を説明。",
    intro: "二つの過去実績を異なる開始月で比べると、商品差に加えて相場の異なる期間まで混ざります。月額だけでなく、比較する暦月を同じにします。",
    sections: ["比較できる共通期間を選ぶ", "一方の商品の設定が遅い場合、両方のデータがある月から始めます。長く続く系列だけ古い上昇月を含めたまま最終額を並べないでください。共通期間が短ければ、その短さも結果と一緒に記録します。", "入金の条件を固定する", `月初に同じ金額を入れる条件で[手元の月次データ比較](${own})へ二系列を入力します。月の抜けや開始月の違いはエラーになります。購入日や投資商品が公表する月次騰落率の定義が異なる場合、計算結果は実際の取引額とは一致しません。`, "結果を将来の利回りへ移さない", `同じ過去期間で最終評価額が高くても、将来の順位は分かりません。[3計画比較](${plans})には過去の実績を自動入力せず、将来の年率は別の仮定として複数案を置きます。`],
    faq: ["片方だけデータがない月を0%として補えますか？", "0%という実績が確認できない月を埋めると比較結果が変わります。両方で確認できる連続した年月だけを使ってください。"], related: ["index-currency-vs-fund-currency", "benchmark-and-fund-tracking"], tool: own, source: finance,
  },
  {
    slug: "price-return-vs-total-return", title: "指数の価格指数と配当込み指数を並べる前に",
    intent: "配当を含むかどうかが異なる指数系列を同じ投資成果として扱わないための確認手順。",
    intro: "指数名が同じでも、価格だけの系列と配当を反映した系列では数値の意味が異なります。二つのチャートを比較する前に系列の正式名称を確認します。",
    sections: ["系列名を最後まで読む", `S&P 500などの指数を確認するときは、価格指数かトータルリターン系列かを指数提供元の資料で見ます。配当の扱いを示さないまま騰落率だけを抜き出すと、比較する条件が固定できません。`, "商品実績との境界を分ける", "指数の配当込み系列は、保有する投資信託の円建て基準価額そのものではありません。商品には運用費用、為替、税、追跡差が関わるため、指数の変化を実際の手取り額と呼ばないでください。", "同条件のデータだけで試す", `両方の月次データを利用する権利が確認できた場合に限り、[端末内の二系列比較](${own})で同じ暦月を揃えます。系列の条件が揃わない場合は[商品比較](${products})で対象指数と通貨を先に整理します。`],
    faq: ["配当込み指数があれば投信の実際の損益と同じですか？", "同じとは限りません。対象商品の費用、通貨、税や分配方針を別に確認してください。"], related: ["benchmark-and-fund-tracking", "index-currency-vs-fund-currency"], tool: products, source: sp,
  },
  {
    slug: "nav-fee-double-count", title: "投信の基準価額を使った積立試算で信託報酬を二度引かない",
    intent: "基準価額の騰落率と費用控除前の指数系列を区別し、試算で費用の二重控除を防ぐ。",
    intro: "投資信託の基準価額から作った騰落率と、指数そのものの騰落率は出発点が異なります。費用を別途入力する前に、使う系列に何が反映されているか確かめます。",
    sections: ["元データの作り方を確認", "投資信託の基準価額には、信託財産から差し引かれる運用管理費用などが反映されます。一方、指数系列をそのまま入力するなら個別商品の費用や為替条件まで再現したものではありません。", "過去と将来の画面を分ける", `[手元の月次データ](${own})は入力系列をそのまま月初拠出へ適用し、別の信託報酬を引きません。[3計画比較](${plans})は費用前年率と費用率を読者が仮定する将来計算です。同じ数値を両方へ機械的に持ち込まないでください。`, "税と売却額はさらに別", "基準価額の変化を用いても、個人の購入日、売却時の税、実際の取引条件まで分かるわけではありません。受け取り可能額を確かめる際は保有商品と口座の明細を別に参照します。"],
    faq: ["基準価額の月次騰落率を使うとき、信託報酬を入力しますか？", "この端末内の過去データ計算機には費用欄がありません。基準価額へ反映済みの費用を追加で差し引く計算はしません。"], related: ["fee-gap-with-same-contributions", "price-return-vs-total-return"], tool: own, source: finance,
  },
  {
    slug: "drawdown-index-vs-savings", title: "最大下落率と積立残高の元本割れを分けて読む",
    intent: "指数単位の最大下落率と月々入金する人の損益・元本割れ月数を区別。",
    intro: "同じ期間の値動きを見ても、一度に保有した単位投資の最大下落率と、毎月買った積立残高の元本割れは異なる指標です。",
    sections: ["何を分母にする数字か", "単位投資の最大下落率は、月次騰落率を掛け合わせた指標の過去ピークからの下落です。積立では毎月新しい元本が入り、残高の増減に入金が混ざります。二つを同じ損失率として表示しません。", "月ごとの購入を含む結果を見る", `[手元の月次データ](${own})は月初拠出後に当月騰落率を適用し、評価額が追加元本を下回った月数を別に表示します。投資日が月途中なら同じ値動きでも実際の損益は変わります。`, "将来の損失幅を固定しない", "過去に観測した最大下落率は、将来の値下がりに上限を設けるものではありません。支払い期限がある計画では、必要な日に売却できる金額を別に検討します。"],
    faq: ["元本割れ月数が少ない商品なら今後も安全ですか？", "観測期間の入金日と値動きに依存します。将来の元本割れ月数や必要時点の価格は分かりません。"], related: ["past-returns-same-months", "negative-return-budget-stress"], tool: own, source: finance,
  },
  {
    slug: "two-school-ages-overlap", title: "きょうだいの教育費が重なる年を二目標でどう扱う？",
    intent: "二つの教育費の期限が近い場合に、月予算の振り替えを過大評価しない確認手順。",
    intro: "きょうだいの進学時期が近い家計では、早い支払い後に毎月予算を遅い目標へ全額振り替えられるとは限りません。支出が重なる月を先に確認します。",
    sections: ["一回限りと継続支出を分ける", "入学時の一時金と、その後の学費や生活費は支払う月が異なります。早い目標を達成した年に支払いがすべて終わると見なすと、後の積立余力を大きく見積もります。", "予算が戻る時期を確認", `[二つの目標](${goals})は早い期限の後に全月予算を遅い目標へ向ける設計です。重複する学費が残るなら、予算を増やせる時期を遅くする別案を[3計画比較](${plans})で作ります。`, "残高を二度使わない", "同じ保有資産を二人分の教育費へ全額割り当てないでください。現金として確保する支払額を先に引き、投資残高へ入れる部分と分けます。"],
    faq: ["二つの教育目標を入力すれば学費の重複年も自動計算されますか？", "いいえ。二目標計算は各期限に向けた資産を分けますが、期限後にも続く毎月の学費は別に見積もってください。"], related: ["school-fees-staggered-payments", "two-goals-with-existing-balances"], tool: goals, source: finance,
  },
  {
    slug: "housing-move-after-purchase", title: "住宅購入後の固定費増を積立計画へ反映する",
    intent: "頭金の一時支出と購入後に変わる月額支出を別々の入力へ反映。",
    intro: "住宅の頭金を支出に入れるだけでは、購入後の毎月の住宅費や維持費が積立予算へ与える影響を表せません。支払時点と継続期間を分けます。",
    sections: ["購入月の一時支出を置く", "使う予定の頭金がすでに運用資産に含まれる場合、資産から取り出す月と額を明示します。現金から支払うなら、投資残高にも支出を入力すると二重に差し引くことになります。", "毎月予算を別に変える", `[3計画比較](${plans})で購入前と後の月額を切り替えます。管理費や修繕、税など、実際の支払い時期が異なる費用は月額の固定値だけで再現できないため、家計表で別途確認します。`, "購入期限が動く場合", `引き渡しが前後するなら変更年と支出月を動かして複数案を比べます。[二つの目標](${goals})へ教育費など別期限の目標を置くときも、同じ資産を双方へ全額入れないでください。`],
    faq: ["住宅購入後の費用は頭金にまとめて入力してよい？", "毎月続く費用は一時支出と時期が異なります。毎月の積立余力の変更として別の条件へ反映します。"], related: ["housing-down-payment-deadline", "temporary-expense-investment-plan"], tool: plans, source: finance,
  },
  {
    slug: "retirement-income-start-gap", title: "退職から定期収入の開始までの支出を別に見積もる",
    intent: "退職月と年金・その他の定期収入開始月が違う期間の取り崩し額を分離。",
    intro: "退職してから定期収入が始まるまでの期間は、その後と毎月の不足額が異なることがあります。一つの月額を全期間に当てはめる前に、期間を分けます。",
    sections: ["開始月を二つ記録する", "仕事からの収入が減る月と、定期収入が入る月を同じ月として扱わないでください。住居費や税、医療費も変わるため、必要額は月ごとの家計から確認します。", "一定支出の計算範囲を知る", `[取り崩し計算](${withdrawal})は入力した初月額を物価の仮定で変化させるモデルで、途中からの収入開始や段階的な生活費減少を自動反映しません。収入前と収入後の不足月額は別に控え、過渡期の必要額を先に確保します。`, "期末残高を渡す", `[3計画比較](${plans})から渡す額は積立終了時点の名目残高です。税引き後の年金額や個人の受給日を推定しないので、実際の金額と時期を確認してから取り崩し初月額を設定します。`],
    faq: ["取り崩し計算機は途中からの年金収入を入れられますか？", "途中で自動的に月額を減らす欄はありません。開始前後の家計の不足額を分けて見積もってください。"], related: ["retirement-pension-gap-monthly", "retirement-two-phase-spending"], tool: withdrawal, source: finance,
  },
  {
    slug: "world-stock-gold-currency", title: "全世界株と金を組み合わせる前に通貨をそろえて見る",
    intent: "全世界株と金の指標・商品の通貨と費用を区別し、見かけの分散を評価。",
    intro: "全世界株と金では投資対象が異なりますが、ドル建て指標の過去実績だけを並べても、円で暮らす家計の手取り差は分かりません。",
    sections: ["投資対象と表示通貨を別々に見る", `全世界株式の参照指数がMSCI ACWIなら先進国と新興国の大型・中型株が対象です。金は株式とは異なる価格指標です。[商品比較](${products})で対象を整理してから、実際に購入する商品の通貨と為替条件を確認します。`, "同じ月次系列を用意する", `権限を確認した月次騰落率で比較するなら、[端末内計算](${own})で同じ暦月・同じ積立額にそろえます。片方がドル建て、もう片方が円建てなら、評価額差に為替の条件まで混ざります。`, "目標資金は別に判断する", `株式と金を持ち分けても、支払日直前の値下がりや円高の可能性が消えるわけではありません。近い教育費や住宅費は[二つの目標](${goals})で期限を確認し、必要な現金を別に考えます。`],
    faq: ["全世界株と金を半分ずつ持てば損失を避けられますか？", "双方の価格と為替は変動します。二つの投資対象を持つことから将来の損失幅は確定できません。"], related: ["gold-stock-role-comparison", "index-currency-vs-fund-currency"], tool: products, source: acwi,
  },
  {
    slug: "fund-change-existing-holdings", title: "積立先を変えるとき、既存保有分の試算をどう扱う？",
    intent: "今ある商品を売る場合と新規積立先だけを変える場合を分け、期首資産を二重計上しない。",
    intro: "来月から積立先を変えても、今持っている商品の保有額は自動で移りません。過去の値動きと今後の投資先を分け、試算に含む資産を確認します。",
    sections: ["売却するか継続保有かを決める", "既存保有を売らずに積立先だけ変えるなら、過去に購入した元本を新規積立へ足さないでください。売却するなら、税や売買時の価格差で移せる金額が変わります。", "試算の資産区分を揃える", `[3計画比較](${plans})の現在資産は3案に同じ額を入れ、変えるのは今後の拠出条件です。複数商品の将来の騰落経路を再現する機能ではないので、保有先の違いだけで運用結果を比較する用途には使えません。`, "商品の重なりを調べる", `[商品比較](${products})で投資対象や通貨を確認します。全世界株と米国株を組み合わせる場合、保有銘柄が重なる部分があるため、商品数を増やしただけで独立した分散が増えるとは限りません。`],
    faq: ["積立先の変更を計算機へ入力すると保有商品の入れ替えも再現されますか？", "再現されません。計画比較は単一の共通年率を仮定し、新規入金額と現在資産の経路を比べます。"], related: ["rebalancing-new-deposits", "global-us-japan-overlap"], tool: products, source: acwi,
  },
  {
    slug: "spending-before-goal-month", title: "目標到達月の前に大きな支出がある場合",
    intent: "途中で達した目標と、その後の一時支出・期末不足を別々に読み取る。",
    intro: "目標に初めて届いた月だけを見ると、その後に予定した支出で残高が減ることを見落とします。支払い後の期末残高も合わせて確認します。",
    sections: ["到達月は一回目の通過点", `[3計画比較](${plans})は各月の残高を物価で調整した目標額と比べ、初めて届いた月を表示します。以後の月も達成し続ける保証ではなく、支出を入れると再び不足することがあります。`, "一時支出の資金源を明示", "運用資産から払う支出なら、支出月と金額を入れます。支出月の残高で全額を賄えなければ、実際に払えた額と賄えなかった額が分かれます。現金から払う分を同じ投資残高から二度引かないでください。", "期限時点と取り崩しを比較", `最終的な目標不足額と名目残高を見てから[取り崩し](${withdrawal})へ渡します。最初の到達月だけを見て、将来の支払いもすべて賄える計画と解釈しないでください。`],
    faq: ["一度達成した目標は、取り崩し後も達成と表示されますか？", "表示する到達月は最初の月です。支出後に不足へ戻る場合があるため、期間末の不足額も確認してください。"], related: ["expense-withdrawal-unfunded-amount", "goal-deadline-before-return"], tool: plans, source: finance,
  },
];

export const PHASE6_PLANNING_GUIDES: GuidePage[] = decisions.map((item) => ({
  slug: item.slug,
  metaTitle: item.title,
  metaDescription: `${item.intent}${item.intro}`.slice(0, 110),
  h1: item.title,
  intro: item.intro,
  lastUpdated: "2026年11月",
  conclusion: [item.sections[0], item.sections[2], item.sections[4]],
  points: [],
  sections: [0, 2, 4].map((index) => ({
    h2: item.sections[index], body: `${item.sections[index + 1]}${index === 4 ? ` [条件を変えて確認する](${item.tool})。` : ""}`,
    sourceLinks: index === 4 ? [finance, ...(item.source && item.source.href !== finance.href ? [item.source] : [])] : undefined,
  })),
  fundCards: [], simRows: [],
  faqs: [{ q: item.faq[0], a: item.faq[1] }, { q: "過去実績から将来の結果を予測できますか？", a: "できません。過去の月次データは観測された期間だけ、計画計算機の年率は入力者が選ぶ将来の仮定です。" }],
  relatedGuides: item.related,
  recommendHeading: "確認する条件",
  recommendFor: [item.sections[0], item.sections[2], item.sections[4]],
}));
