import fs from "node:fs";
import path from "node:path";
import { validateCalculateEvents } from "./check-calculate-events.mjs";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const failures = [];
const assert = (condition, message) => { if (!condition) failures.push(message); };

const guides = read("lib/guide-pages.ts");
const years = read("lib/year-pages.ts");
const shareCard = read("components/simulation/ShareCard.tsx");
const sharePage = read("app/share/page.tsx") + read("app/share/ShareClient.tsx");
const shareUrl = read("lib/utils/shareUrl.ts");
const compares = read("lib/compare-pages.ts");
const article = read("content/articles/orukan-vs-sp500.tsx");
const returnArticle = read("content/articles/sp500-vs-nasdaq100.tsx");
const schdVymArticle = read("content/articles/schd-vs-vym.tsx");
const schdSp500Article = read("content/articles/schd-vs-sp500.tsx");
const fundSeo = read("lib/fund-seo.ts");
const fundSeoPages = read("lib/fund-seo-pages.ts");
const home = read("components/views/HomeView.tsx");
const simulation = read("lib/simulation.ts");
const simulatePage = read("app/simulate/[fund]/[year]/page.tsx");
const ogRoute = read("app/api/og/route.tsx");
const sitemap = read("app/sitemap.ts");
const monthly = read("lib/monthly-pages.ts");
const dataSourcesPage = read("app/about/data-sources/page.tsx");
const returnDataSources = read("lib/return-data-sources.ts");
const timeMachine = read("components/views/TimeMachineView.tsx");
const homePage = read("app/page.tsx");
const emotional = read("lib/emotional.ts");
const animatedNumber = read("components/simulation/AnimatedNumber.tsx");
const compareView = read("components/views/CompareView.tsx");
const winnerBanner = read("components/simulation/WinnerBanner.tsx");
const resultCard = read("components/simulation/ResultCard.tsx");
const compareClient = read("app/compare/[slug]/ComparePageClient.tsx");
const analytics = read("lib/analytics.ts");
const analyticsLoader = read("components/analytics/ProductionGoogleAnalytics.tsx");
const rootLayout = read("app/layout.tsx");
const recentConditions = read("components/simulation/RecentConditions.tsx");
const fromPage = read("app/from/[year]/page.tsx");
const comparePage = read("app/compare/[slug]/page.tsx");
const rightsSafePair = read("app/compare/[slug]/RightsSafePairClient.tsx");
const rightsSafeComparison = read("app/compare/[slug]/RightsSafeComparison.tsx");
const fundDetailPage = read("app/fund/[slug]/page.tsx");
const funds = read("lib/funds.ts");
const footerLinks = read("lib/article-footer-links.ts");
const articleRegistry = read("content/articles/index.ts");

const articleSlugs = [...articleRegistry.matchAll(/^  "([a-z0-9-]+)": \{\n    meta:/gm)].map(match => match[1]);
const footerSlugs = [...footerLinks.matchAll(/href: "\/articles\/([a-z0-9-]+)"/g)].map(match => match[1]);
assert(articleSlugs.length > 0 && articleSlugs.length === footerSlugs.length &&
  articleSlugs.every((slug, index) => slug === footerSlugs[index]), "フッターの静的記事リンクが公開記事一覧からずれている");

for (const snippet of [
  "同じ開始月・終了月・月額で期間末評価額だけでなく、月末時点の元本割れ月数と最大評価損も比較できます",
  "SCHDはG品質のため、当サイトでは両者の評価額・利益・元本割れ期間の優劣を数値で示しません",
  "このページのFANG+は、国内投信のiFreeNEXT FANG+インデックスです",
]) {
  assert(compares.includes(snippet), `検索流入上位Compareの短い回答が欠落しています: ${snippet}`);
}

assert(!guides.includes("評価額は約162万円"), "再現不能なNISA評価額が再混入");
assert(guides.includes("guideMonths(2020, 1) * 10000") && !guides.includes("nisaMonthly10kExample.finalValue"), "NISA月額例が拠出元本だけを示していない");
assert(!years.includes("年間リターンは約−18%"), "S&P500の旧固定リターンが再混入");
assert(!years.includes("2023年に約+26%の反発"), "S&P500の旧固定リターンが再混入");
assert(years.includes("本人の入金記録と評価額を照合") && !/formatAnnualReturn|simulate\(|getReturnSeriesDefinition/.test(years), "年次ページが本人記録を使わず第三者過去系列を表示している");
assert(!years.includes("yearFaqs"), "未使用の旧年次FAQ定義が残っている");
assert(shareCard.includes("buildShareUrl") && !shareCard.includes('const url = "https://tsumitate-timemachine.com"'), "ShareCardが条件付きURLを保持していない");
assert(shareUrl.includes("fundB?: FundId") && shareUrl.includes("endYear: number") && shareUrl.includes("endMonth: number"), "共有URLが比較商品または終了年月を保持していない");
assert(sharePage.includes("同じ条件の元本を確認") && sharePage.includes("shared.months * shared.amount") &&
  sharePage.includes("第三者過去月次系列による評価額・損益・途中経過は表示しません") &&
  !/import .*@\/lib\/(?:simulation|return-series)|parseShareParams\(/.test(sharePage),
  "共有先が本人の入金額と過去系列の結果を分離していない");
assert(shareUrl.includes('RETURN_SERIES_REGISTRY[fund].quality !== "A"'), "G品質系列が共有URLで拒否されていない");
assert(shareCard.includes("G品質の参考系列を含む結果は、共有用の評価額・損益として公開しません"), "ShareCardがG品質の数値共有を停止していない");
assert(!shareCard.includes("#新NISA"), "共有文が口座条件を確認せず#新NISAを付与している");
assert(!compares.includes('a: "全世界へ地域分散",             b: "米国大型株へ集中"'), "S&P500/NASDAQ100比較の投資範囲が誤っている");
assert(!compares.includes('a: "米国株式市場全体",            b: "10銘柄を均等加重"'), "オルカン/FANG+比較の投資範囲が誤っている");
assert(!compares.includes('b: "全世界の大型・中型株"'), "S&P500を全世界株式とする誤記が残っている");
assert(!compares.includes("過去の実績ではインド株のほうが平均リターンで上回っています"), "India/Emerging比較に表示値と矛盾する優劣主張が残っている");
assert(!compares.includes("テック企業の成長力に賭けて高いリターンを狙いたい"), "VTI/NASDAQ100比較に将来成果を示唆する助言が残っている");
assert(!compares.includes("過去20年のデータではS&P500"), "商品設定前を含む比較主張が再混入");
assert(!article.includes("過去20年以上にわたり"), "記事に商品設定前を含む主張が再混入");
assert(!fundSeoPages.includes("信託報酬は年率年"), "信託報酬の年率表記が重複している");
assert(!fundSeo.includes("残高No.1") && !fundSeo.includes("人気ランキング1位"), "根拠・基準日のないNo.1表示が商品ページに残っている");
assert(!fundSeo.includes("歴史的には回復・成長してきた実績"), "商品ページに長期保有なら回復するように読める表現が残っている");
assert(fundSeo.includes("evidenceReading"), "商品Landingに商品固有の結果解釈がない");
assert(!read("app/[slug]/page.tsx").includes("rResult.returnRate"), "異なる開始条件の商品リターンを関連リンクで横並び表示している");
assert(!fundSeoPages.includes("年300円のコストのみ"), "VTIの経費率を全費用と誤認させる表現が残っている");
assert(fundDetailPage.includes("<RightsSafeProductProfile") &&
  !/simulate\(|@\/lib\/(?:simulation|return-series|compare-pages)/.test(fundDetailPage),
  "商品詳細の描画経路に第三者過去系列の旧分岐が残っている");
assert(read("app/[slug]/page.tsx").includes("<RightsSafeFundLanding") &&
  !/simulate\(|@\/lib\/(?:simulation|return-series|compare-pages)/.test(read("app/[slug]/page.tsx")),
  "商品Landingの描画経路に第三者過去系列の旧分岐が残っている");
assert(!funds.includes("投資初心者・長期積立を始めたい人") && !funds.includes("大きな急騰は期待しにくい"), "銘柄詳細に根拠の弱い適性・将来値動き表現が残っている");
assert(!funds.includes("長期実績が豊富") && !funds.includes("成長株より値上がり益は小さい"), "銘柄詳細に検証条件のない比較表現が残っている");
assert(!read("content/articles/vti-vs-orukan.tsx").includes("業界最低水準") && !read("content/articles/vti-vs-orukan.tsx").includes("使いやすい商品"), "比較記事に根拠のない費用評価・適性表現が残っている");
assert(!article.includes("米国経済の動向をほぼそのまま反映"), "S&P500を米国経済全体と同一視する表現が残っている");
assert(home.includes("本人が選んだ目標額・期間・積立額だけ") && !/simulate\(|return-series|verified-return-series|@\/lib\/funds/.test(home), "トップの本人条件計算が第三者過去系列から分離されていない");
assert(home.includes("const principal = amount * 12 * years") && home.includes("Math.ceil(target / (12 * years))"), "トップの元本と必要月額の計算境界が欠落");
assert(home.includes("必要額を詳しく検討する") && home.indexOf("必要額を詳しく検討する") < home.indexOf("条件別の検証例"), "トップの主行動が計算結果より後ろにある");
assert(timeMachine.includes("resultSection?.focus({ preventScroll: true })") && timeMachine.includes("tabIndex={-1}"), "試算後に結果へフォーカスが移らない");
assert(fromPage.includes("本人の記録から計算") && fromPage.includes("robots: { index: false, follow: true }") &&
  !/formatAnnualReturn|simulate\(|getReturnSeriesDefinition/.test(fromPage), "Fromが過去系列表示を維持している");
assert(comparePage.includes("<RightsSafeComparison") && !/simulate\(|ComparePageClient|return-series/.test(comparePage), "静的Compareに過去系列の旧描画分岐が残っている");
assert(rightsSafeComparison.includes("外部提供元の過去月次系列を転載・加工した積立評価額を表示しません") &&
  rightsSafePair.includes("evaluateMonthlyBudget"), "静的Compareが権利境界と本人入力型の比較を保持していない");
assert(analytics.includes("trackShareSuccess") && !analytics.includes('track("compare_click", params);\n  track("compare_start", params);'), "共有成功または比較開始の計測定義がクリックと混在している");
assert(analytics.includes('mode === "compare" ? "compare_start" : "simulation_start"'), "比較開始と単一シミュレーション開始のイベントが分離されていない");
assert(validateCalculateEvents(analytics), "計算完了イベントの分離・入力値除去・固定mode制限を満たしていない");
assert(analytics.includes('window.location.hostname !== "tsumitate-timemachine.com"'), "ローカルQAのカスタムイベントがGA4へ混入する可能性がある");
assert(analyticsLoader.includes('window.location.hostname === PRODUCTION_HOST') && analyticsLoader.includes('() => false'), "Google tagが本番ホスト以外で読み込まれる可能性がある");
assert(rootLayout.includes('bg-[#263A53]') && rootLayout.includes('text-white'), "本文スキップリンクの文字と背景が同色になる可能性がある");
assert(recentConditions.includes("ttm:last-seen-date:v1") && recentConditions.includes("previous < today"), "同日内の表示を再訪として計測する可能性がある");
assert(!timeMachine.includes('text-xl font-black text-white">{formatCurrency(monthlyAmount)}') && !compareView.includes('text-xl font-black text-white">{formatCurrency(monthlyAmount)}'), "白背景の条件フォームで月額が白文字になり読めない");
assert(!analytics.includes("final_value") && !analytics.includes("profit") && !analytics.includes("return_rate"), "GA4へ評価額・損益・利益率を送信する可能性がある");
assert(timeMachine.indexOf("markSimulationStart();") < timeMachine.indexOf("trackCalculate({ mode: subMode"), "単一シミュレーションでstartより先にcompleteを送信する可能性がある");
assert(compareView.indexOf("markSimulationStart();") < compareView.indexOf('trackCalculate({ mode: "compare"'), "比較でstartより先にcompleteを送信する可能性がある");
assert(rightsSafePair.includes("min-h-11 min-w-0 w-full") && rightsSafePair.includes("sm:grid-cols-2"), "本人入力型Compareがモバイル幅で入力しづらい");
assert(!/TimeMachineView|CompareView|EncyclopediaView|verified-return-series|@\/lib\/funds/.test(homePage) && homePage.includes('href: "/compare/orukan-vs-sp500"'), "トップのタブに過去系列クライアントが再混入");
assert(!timeMachine.includes("2025 + 5 / 12") && timeMachine.includes("getAvailableEndMonth"), "期間表示が旧終端2025年6月へ固定されている");
assert(timeMachine.includes("year: startYear, month: startMonth, amount: monthlyAmount") && homePage.includes('href: "/tools/goal-cost"'), "既存計算の条件保存またはトップの本人入力計算への導線が欠落");
assert(timeMachine.includes("setStartMonth(year === effectiveStartYear ? effectiveStartMonth : 1)"), "単一試算の最初の年が公式データ開始月へ補正されない");
assert(timeMachine.includes("の公式実績が始まる") && timeMachine.includes("月から計算します"), "単一試算の開始月補正理由が利用者へ表示されない");
assert(compareView.includes("setStartMonth(year === commonStartYear ? commonStartMonth : 1)"), "比較の最初の年が共通開始月へ補正されない");
assert(compareView.includes("両商品の公式データがそろう") && compareView.includes("月から比較できます"), "比較の開始月補正理由が利用者へ表示されない");
assert(compareView.includes('id="compare-result"') && compareView.includes("tabIndex={-1}") && compareView.includes("resultSection?.focus({ preventScroll: true })"), "比較結果へフォーカスが移動しない");
assert(homePage.includes("useLayoutEffect") && homePage.includes("}, [activeTab])") && !homePage.includes('behavior: "smooth"'), "SPA画面切替のスクロールが遷移後も中間位置へ残る可能性がある");
assert(emotional.includes("Math.trunc(profit / 10_000)"), "結果カードと説明文で損益の万円丸めが一致しない");
assert(animatedNumber.includes("useState(value)") && animatedNumber.includes("useRef(value)"), "画面外の結果カードが実値ではなく0円を初期表示する可能性がある");
assert(!compareView.includes("が勝った理由") && compareView.includes("比較する商品の確認事項"), "比較結果から未検証の勝因を断定している");
assert(compareView.includes("resultA.finalValue === resultB.finalValue") && compareView.includes("この条件では期間末評価額が同額です"), "比較UIが同額時に片側だけを優位表示する可能性がある");
assert(compareView.includes("Math.abs(resultA.finalValue - resultB.finalValue)"), "比較フォームの差額が円単位の期間末評価額から算出されていない");
assert(rightsSafePair.includes("evaluateMonthlyBudget(base") && rightsSafePair.includes("evaluateMonthlyBudget({ ...base") &&
  rightsSafePair.includes("data.shortfallA"), "静的Compareが各仮定の目標不足を区別していない");
assert(shareCard.includes("Math.abs(winner.finalValue - loser.finalValue)"), "ShareCardの差額が円単位の期間末評価額から算出されていない");
assert(emotional.includes("Math.trunc(difference / 10_000)"), "比較差額のカード表示と説明文で万円丸め規則が一致していない");
assert(winnerBanner.includes("この条件で評価額が高い") && resultCard.includes("この条件で評価額が高い"), "比較UIの優位ラベルが条件限定であることを示していない");
assert(!winnerBanner.includes("🏆 WINNER") && !resultCard.includes(">WINNER<"), "比較UIに推奨と誤認されるWINNER表示が残っている");
assert(winnerBanner.includes('n >= 0 ? "+" : ""') && winnerBanner.includes('winner.returnRate >= 0 ? "+" : ""'), "比較UIが負の損益へ+記号を付ける可能性がある");
assert(winnerBanner.includes('winner.profit >= 0 ? "#10b981" : "#ef4444"'), "比較UIが負の損益を利益色で表示する可能性がある");
assert(dataSourcesPage.includes("現在の収録最終月は2026年9月です"), "Data SourcesがA品質系列の最新終端2026年9月を明示していない");
assert(dataSourcesPage.includes("9つのA系列"), "Data Sourcesが最新終端の対象をA品質9系列に限定していない");
assert(dataSourcesPage.includes("ASSUMPTION_EXAMPLE_ANNUAL_RATE") && dataSourcesPage.includes("assumptionExampleMonthlyRate") && !dataSourcesPage.includes('data/verified/sp500-monthly.json'), "Data Sourcesの1か月仮定例が第三者過去系列から分離されていない");
assert(dataSourcesPage.includes("数値の照合済みという表示は") && dataSourcesPage.includes("商用再利用できる許諾を意味しません"), "Data Sourcesが照合と再利用許諾を区別していない");
assert(returnDataSources.includes('dataThrough: verified ? definition.endMonth : "原典検証待ち（公開計算の対象外）"'), "Data SourcesがG品質系列を検証済み終端として表示する可能性がある");
assert(returnDataSources.includes('granularity: verified ? `${definition.startMonth}〜${definition.endMonth}の月次データ` : "検証済み月次系列なし"'), "Data SourcesがG品質系列を検証済み月次系列として表示する可能性がある");
for (const phrase of ["配当・分配金を含む総合リターン", "ファンド内部の運用費用控除後", "欠損値を補間せず、別系列でも補わない"]) {
  assert(returnDataSources.includes(phrase), `Data Sourcesの技術用語に読者向け日本語がない: ${phrase}`);
}
assert(returnDataSources.includes("月次の配当込み基準価額リターン") && returnDataSources.includes("欠損時は補完せず、別系列でも補わず計算停止"), "Data Sourcesの使用系列または欠損処理に内部向け英語が残る");
for (const [source, text] of [
  ["年別ページ", years],
  ["比較ページ", compares],
  ["商品Landing", fundSeo],
  ["商品詳細", fundSeoPages],
]) {
  for (const phrase of ["今すぐ始めることが最善", "積み立てを続けること」が最善", "初心者にはおすすめしません"]) {
    assert(!text.includes(phrase), `${source}に未検証の投資行動・適性断定が再混入: ${phrase}`);
  }
}
assert(!guides.includes("損失になった事例はほぼゼロ"), "ガイドに条件不明の長期損失確率が再混入");
assert(!guides.includes("変えないことが成功の鍵"), "ガイドに未検証の成功断定が再混入");
assert(!returnArticle.includes("NASDAQ100の回復力が際立つ"), "暦年リターンを回復力として説明している");
assert(!schdVymArticle.includes('simulate({ fundId: "schd"'), "SCHDのG品質系列が記事の数値シミュレーションへ再混入");
assert(!schdSp500Article.includes('simulate({ fundId: "schd"'), "SCHDのG品質系列が記事の数値シミュレーションへ再混入");
assert(!compares.includes("★★★★★") && !compares.includes("★★★★") && !compares.includes("★★★"), "尺度のないリスク星が比較表へ再混入");
assert(!fundSeoPages.includes("過去40年以上の年平均リターンは約10%"), "商品ページに指数と商品の期間を混同する長期実績が再混入");
assert(!fundSeoPages.includes("10〜20年の長期保有を前提にすれば歴史的には回復"), "商品ページに根拠不明の回復主張が再混入");
assert(simulation.includes("MAX_MONTHLY_AMOUNT = 1_000_000") && simulation.includes("Number.isSafeInteger"), "積立額の共通上限検証がない");
assert(shareUrl.includes("parseStrictInteger") && simulatePage.includes("parseStrictInteger"), "共有・直接URLが部分一致の数値を受理する可能性がある");
assert(ogRoute.includes("目標と家計の条件を整理") &&
  !/simulate\(|@\/lib\/(?:simulation|return-series|funds)|\+110万円|formatCurrency/.test(ogRoute),
  "OGP APIが本人の入力値または第三者の過去系列を画像へ載せる可能性がある");
assert(!sitemap.includes("lastModified: new Date()"), "実更新日ではないデプロイ時刻がsitemap lastmodへ再混入");
assert(!monthly.includes("5年間の評価額") && !monthly.includes("5年でいくら"), "80か月の月額ページが5年間と表示されている");
for (const currentArticle of [article, returnArticle, schdVymArticle, schdSp500Article, read("content/articles/orukan-vs-nasdaq100.tsx"), read("content/articles/vti-vs-orukan.tsx")]) {
  assert(!currentArticle.includes("2020年1月〜2025年6月"), "比較記事に旧終端2025年6月が残っている");
}

if (fs.existsSync(path.join(root, ".next/server/app/guide/nisa-tsumitate-ikura.html"))) {
  const built = read(".next/server/app/guide/nisa-tsumitate-ikura.html");
  const expectedPrincipal = `${((2026 - 2020) * 12 + 9) * 10_000}`;
  const expectedDisplay = `${Number(expectedPrincipal).toLocaleString("ja-JP")}円`;
  assert(!built.includes("約162万円"), "生成HTMLに旧評価額が残存");
  assert(built.includes(expectedDisplay) && built.includes("値動きや将来の評価額は示しません"), `生成HTMLに拠出元本（${expectedDisplay}）と権利境界が見つからない`);
}

if (fs.existsSync(path.join(root, ".next/server/app/about/data-sources.html"))) {
  const built = read(".next/server/app/about/data-sources.html");
  // Route slugs also appear in links and React's serialized payload. Check
  // readable page copy so an English word inside a related article URL cannot
  // masquerade as untranslated data-source guidance.
  const visibleCopy = built.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ").replace(/<[^>]+>/g, " ");
  assert(built.includes("現在の収録最終月は2026年9月です"), "Data Sourcesの生成HTMLにA品質系列の最新終端がない");
  assert(built.includes("G：参考データ・原典未検証") && built.includes("原典未検証の年次参考系列"), "Data Sourcesの生成HTMLでSCHDのG品質境界が不明確");
  assert(built.includes("参考系列") && built.includes("原典検証待ち（公開計算の対象外）"), "Data Sourcesの生成HTMLがSCHDの参考期間と公開計算対象外を区別していない");
  for (const phrase of [
    "reinvested",
    "total-return",
    "net of fund expenses",
    "reflected in NAV",
    "converted with BOJ month-end USD/JPY",
    "product observations only; no pre-inception backfill",
  ]) {
    assert(!visibleCopy.toLowerCase().includes(phrase.toLowerCase()), `Data Sourcesの生成HTMLに内部向け英語が残る: ${phrase}`);
  }
}

if (failures.length) {
  console.error(failures.map((message) => `ERROR: ${message}`).join("\n"));
  process.exit(1);
}
console.log("PASS: P0の数値整合、商品設定期間、データ終端と独自検証方針を確認");
