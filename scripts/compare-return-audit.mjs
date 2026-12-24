import fs from "node:fs";
import path from "node:path";
import Module, { createRequire } from "node:module";
import ts from "typescript";
import { execFileSync } from "node:child_process";

// 本番で使用するTS関数をメモリ上で読み込み、raw台帳からの独立計算と照合。
const root = process.cwd();
const require = createRequire(import.meta.url);
const originalResolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...args) {
  return originalResolve.call(this, request.startsWith("@/") ? path.join(root, request.slice(2)) : request, ...args);
};
Module._extensions[".ts"] = (module, filename) => {
  const output = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  });
  module._compile(output.outputText, filename);
};
const { getVerifiedComparisonCagr } = require(path.join(root, "lib/compare-return-metrics.ts"));
const { COMPARE_PAGES } = require(path.join(root, "lib/compare-pages.ts"));
const { FUND_PAGES } = require(path.join(root, "lib/fund-seo-pages.ts"));
const { GUIDE_PAGES } = require(path.join(root, "lib/guide-pages.ts"));
const { RANKING_PAGES } = require(path.join(root, "lib/ranking-pages.ts"));
const { YEAR_PAGES } = require(path.join(root, "lib/year-pages.ts"));
const { MONTHLY_PAGES } = require(path.join(root, "lib/monthly-pages.ts"));
const baselineModule = new Module(path.join(root, "lib/compare-pages-baseline.ts"));
baselineModule.filename = path.join(root, "lib/compare-pages-baseline.ts");
baselineModule.paths = Module._nodeModulePaths(path.join(root, "lib"));
// The archived baseline evaluated annual copy through the old metadata helper.
// Supply an audit-local placeholder only while loading it for route/FAQ structure.
const fundModule = require(path.join(root, "lib/funds.ts"));
fundModule.formatAnnualReturn = () => "archived annual value";
// Compare this phase with the last fully integrated development snapshot.
// The older afc2 baseline predates approved FAQ corrections and rejects them.
baselineModule._compile(ts.transpileModule(execFileSync("git", ["show", "7d758b34293de7a0064d4b3152104844eeb1016b:lib/compare-pages.ts"], { encoding: "utf8" }), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, baselineModule.filename);
delete fundModule.formatAnnualReturn;
for (const previous of baselineModule.exports.COMPARE_PAGES) {
  const current = COMPARE_PAGES.find((page) => page.slug === previous.slug);
  // Search Console 28-day evidence selected this page for a title/H1 rewrite.
  // Pin the exact new heading, while all other comparisons retain the baseline.
  const approvedHeading = previous.slug === "sp500-vs-nasdaq100"
    ? "S&P500とNASDAQ100の違い｜投資対象・費用・積立実績を比べる"
    : previous.h1;
  for (const key of ["slug", "h1", "fundAId", "fundBId", "simYear", "simMonth", "simAmount"]) {
    const expected = key === "h1" ? approvedHeading : previous[key];
    if (JSON.stringify(current[key]) !== JSON.stringify(expected)) throw new Error(`unexpected regression ${previous.slug} ${key}`);
  }
  const authorizedFaqs = {
    "orukan-vs-sp500": [
      "オルカンとS&P500はどっちがおすすめですか？",
      "新NISAならオルカンとS&P500どちらが人気ですか？",
      "初心者にはどちらが向いていますか？",
      "暴落時に強いのはどちらですか？",
      "長期投資に向いているのはどちらですか？",
    ],
    "sp500-vs-nasdaq100": [
      "リスクが高いのはS&P500とNASDAQ100のどちらですか？",
      "長期投資ならS&P500とNASDAQ100どちらがおすすめですか？",
      "暴落時に強いのはS&P500とNASDAQ100のどちらですか？",
      "初心者向きなのはS&P500とNASDAQ100のどちらですか？",
    ],
    "orukan-vs-nasdaq100": [
      "初心者にはオルカンとNASDAQ100のどちらが向いていますか？",
      "オルカンとNASDAQ100を両方積み立てるのはありですか？",
      "新NISAでオルカンとNASDAQ100どちらが人気ですか？",
      "オルカンとNASDAQ100、過去のリターンはどちらが高いですか？",
      "暴落時に強いのはオルカンとNASDAQ100のどちらですか？",
    ],
    "nasdaq100-vs-fangplus": [
      "NASDAQ100とFANG+の違いは何ですか？",
      "リターンが高いのはNASDAQ100とFANG+のどちらですか？",
      "リスクが高いのはNASDAQ100とFANG+のどちらですか？",
      "暴落時に強いのはNASDAQ100とFANG+のどちらですか？",
    ],
    "vti-vs-nasdaq100": ["暴落時に強いのはどちらですか？"],
    "vti-vs-orukan": [
      "VTIとオルカンの違いは何ですか？",
      "分散性が高いのはVTIとオルカンのどちらですか？",
      "初心者に向いているのはVTIとオルカンのどちらですか？",
      "新NISAならVTIとオルカンどちらが向いていますか？",
    ],
    "vt-vs-orukan": ["新NISAでVTとオルカンどちらを使うべきですか？"],
    "vti-vs-sp500": [
      "VTIとS&P500の実績に大きな差はありますか？",
      "VTIはS&P500より分散が効いていますか？",
      "VTIとS&P500、長期ではどちらが有利ですか？",
      "初心者にはVTIとS&P500どちらが向いていますか？",
    ],
    "schd-vs-vym": [
      "配当金が多いのはSCHDとVYMのどちらですか？",
      "増配率が高いのはSCHDとVYMのどちらですか？",
      "NISAで買うならSCHDとVYMのどちらがおすすめですか？",
      "長期保有に向いているのはSCHDとVYMのどちらですか？",
    ],
    "schd-vs-sp500": [
      "SCHDとS&P500はトータルリターンでどちらが高いですか？",
      "配当投資とインデックス投資はどちらが得ですか？",
      "老後の資金づくりにはSCHDとS&P500どちらが向いていますか？",
      "暴落時に強いのはSCHDとS&P500どちらですか？",
      "SCHDとS&P500を両方持つのはありですか？",
    ],
    "orukan-vs-schd": [
      "暴落時に強いのはどちらですか？",
      "オルカンとSCHDを両方持つのはありですか？",
      "配当を再投資すればオルカンと同じ効果になりますか？",
    ],
    "vt-vs-sp500": [
      "VTとS&P500はどっちがおすすめですか？",
      "初心者にはどちらが向いていますか？",
      "暴落時に強いのはどちらですか？",
    ],
    "orukan-vs-fangplus": [
      "オルカンとFANG+はどっちがおすすめですか？",
      "初心者にはどちらが向いていますか？",
      "オルカンとFANG+を両方持つのはありですか？",
      "FANG+の大きな下落から回復するまでどのくらいかかりますか？",
    ],
    "orukan-vs-vym": [
      "オルカンとVYMはどっちがおすすめですか？",
      "初心者にはどちらが向いていますか？",
      "暴落時に強いのはどちらですか？",
    ],
    "india-vs-emerging": [
      "インド株と新興国株はどっちがおすすめですか？",
      "初心者にはどちらが向いていますか？",
    ],
    "vti-vs-nasdaq100": [
      "VTIとNASDAQ100はどっちがおすすめですか？",
      "初心者にはどちらが向いていますか？",
      "暴落時に強いのはどちらですか？",
      "VTIとNASDAQ100を両方持つのはありですか？",
    ],
  };
  if (current.faqs.length !== previous.faqs.length) throw new Error(`FAQ count regression ${previous.slug}`);
  const authorizedQuestionChanges = {
    "orukan-vs-nasdaq100": new Map([
      ["新NISAでオルカンとNASDAQ100どちらが人気ですか？", "新NISAでオルカンとNASDAQ100を比べるときの確認点は？"],
    ]),
    "schd-vs-vym": new Map([
      ["NISAで買うならSCHDとVYMのどちらがおすすめですか？", "NISAでSCHDとVYMを比較するときの確認点は？"],
    ]),
  };
  for (let index = 0; index < previous.faqs.length; index++) {
    const oldFaq = previous.faqs[index];
    const newFaq = current.faqs[index];
    const expectedQuestion = authorizedQuestionChanges[previous.slug]?.get(oldFaq.q) ?? oldFaq.q;
    if (newFaq.q !== expectedQuestion) throw new Error(`FAQ question regression ${previous.slug}`);
    const approvedVtiNisaClarification = previous.slug === "vti-vs-sp500" &&
      oldFaq.q === "新NISAでVTIとS&P500はどちらが使いやすいですか？" &&
      newFaq.a === "この比較のVTIは米国上場ETF、S&P500連動商品は国内投信です。買付可能なNISA枠、注文単位、積立設定、通貨と分配金の扱いを利用する金融機関で確認してください。VTI連動の国内投信はVTI ETFそのものとは別の商品です。";
    const approvedNasdaqGeographyFaq = previous.slug === "orukan-vs-nasdaq100" &&
      oldFaq.q === "オルカンとNASDAQ100はどう選び分けますか？" &&
      oldFaq.a.includes("米国の非金融大型株への集中を許容する場合") &&
      newFaq.a === oldFaq.a.replace("米国の非金融大型株への集中を許容する場合", "Nasdaq上場の国内外の大型非金融企業への集中を許容する場合");
    if (!(authorizedFaqs[previous.slug] ?? []).includes(oldFaq.q) && !approvedVtiNisaClarification && !approvedNasdaqGeographyFaq && newFaq.a !== oldFaq.a) throw new Error(`unexpected FAQ regression ${previous.slug}`);
  }
  const authorizedMetadata = new Set(["orukan-vs-sp500", "vt-vs-sp500", "schd-vs-vym", "schd-vs-sp500", "orukan-vs-schd", "nasdaq100-vs-fangplus", "orukan-vs-fangplus"]);
  const approvedSpNasdaqTitle = previous.slug === "sp500-vs-nasdaq100" &&
    current.metaTitle === "S&P500とNASDAQ100の違い｜投資対象・費用・積立実績を比較" &&
    current.metaDescription === previous.metaDescription;
  if (!authorizedMetadata.has(previous.slug) && !approvedSpNasdaqTitle &&
      (current.metaTitle !== previous.metaTitle || current.metaDescription !== previous.metaDescription)) throw new Error(`metadata regression ${previous.slug}`);
}
console.log("PASS: all 15 compare slugs/simulation unchanged; one exact GSC-backed H1/title rewrite and authorized fact-correction FAQs; other metadata retained");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const vt = JSON.parse(read("data/verified/vt-monthly.json")).observations;
const fileKey = { india: "inda", emerging: "eem" };
const points = (fundId) => fundId === "vt" ? vt : JSON.parse(read(`data/verified/${fileKey[fundId] ?? fundId}-monthly.json`)).observations;
const slugs = ["orukan-vs-sp500", "sp500-vs-nasdaq100", "vti-vs-orukan", "nasdaq100-vs-fangplus", "orukan-vs-fangplus", "vt-vs-sp500", "vti-vs-nasdaq100", "orukan-vs-vym", "india-vs-emerging"];
const rows = [];
for (const slug of slugs) {
  const page = COMPARE_PAGES.find((entry) => entry.slug === slug);
  const result = getVerifiedComparisonCagr(page.fundAId, page.fundBId);
  const independent = (fundId) => {
    const observations = points(fundId).filter((point) => point.month >= result.startMonth && point.month <= result.endMonth);
    if (observations.length !== result.count || new Set(observations.map((point) => point.month)).size !== result.count) throw new Error(`missing/duplicate ${slug}`);
    return Math.expm1(observations.reduce((sum, point) => sum + Math.log1p(point.monthlyReturn), 0) * 12 / observations.length);
  };
  const spec = page.specs.find((entry) => entry.label.includes("CAGR"));
  const a = independent(page.fundAId);
  const b = independent(page.fundBId);
  const display = (value) => `${value >= 0 ? "+" : ""}${(value * 100).toFixed(2)}%`;
  if (Math.abs(result.a - a) > 1e-12 || Math.abs(result.b - b) > 1e-12 || spec.a !== display(a) || spec.b !== display(b)) throw new Error(`CAGR mismatch ${slug}`);
  rows.push({ slug, start: result.startMonth, end: result.endMonth, months: result.count, a: spec.a, b: spec.b, displayDifference: 0 });
}
for (const [a, b] of [["schd", "vt"], ["vt", "schd"]]) {
  let rejected = false;
  try { getVerifiedComparisonCagr(a, b); } catch { rejected = true; }
  if (!rejected) throw new Error("G series must be rejected");
}
if (read("lib/compare-pages.ts").includes("2015〜2025年平均")) throw new Error("obsolete comparison averages remain");
console.table(rows);
console.log("PASS: 9 verified common-period CAGRs; independent log-compounding matches; G rejected; no legacy averages");

const { FUNDS, FUND_CATEGORIES } = require(path.join(root, "lib/funds.ts"));
const { FUND_SEO_MAP } = require(path.join(root, "lib/fund-seo.ts"));
const { getGuidePage } = require(path.join(root, "lib/guide-pages.ts"));
const guide = getGuidePage("tsumitate-nansnen-keizoku");
const guideText = JSON.stringify(guide);
if (/約2倍|20代スタートで40年|長い期間ほど複利効果が大きい/.test(guideText)) throw new Error("unsupported age-based projection remains");
if (/最低10年|5年・10年・20年・30年の積立シミュレーション/.test(guide.metaDescription) || !guide.metaDescription.includes("拠出元本")) throw new Error("guide metadata/content mismatch");
if (/10年・20年・30年|5年・10年・20年/.test(`${guide.metaTitle} ${guide.h1}`) || !guide.metaTitle.includes("元本割れリスク") || !guide.h1.includes("入金額")) throw new Error("guide title/H1 mismatch");
const ageFaq = guide.faqs.find((faq) => faq.q === "何歳から始めると何年間積み立てられますか？");
if (!ageFaq.a.includes("20歳開始なら40年") || !ageFaq.a.includes("拠出元本") || !ageFaq.a.includes("必ず利益が増えるわけではありません")) throw new Error("age and contribution explanation mismatch");
if (/2015|オルカン.*10〜15年以上の積立期間があれば損失/.test(guideText)) throw new Error("pre-inception guide claims remain");
const independentPoints = points("orcan").filter((point) => point.month >= "2020-01" && point.month <= "2026-09");
const independentPrincipal = independentPoints.length * 30000;
const example = guide.sections.flatMap((section) => section.subsections ?? []).find((section) => section.h3.includes("2020年1月"));
if (!example.body.includes(`${independentPrincipal.toLocaleString()}円`) || !example.body.includes(`${independentPoints.length}回`) || /評価額は|利益は/.test(example.body)) throw new Error("guide principal example mismatch");
// Product metadata and indexable page copy must not carry derived third-party annual returns.
for (const fund of Object.values(FUNDS)) {
  if (Object.keys(fund.annualReturns).length) throw new Error(`historical annual returns remain in fund metadata: ${fund.id}`);
}
for (const file of ["lib/funds.ts", "lib/compare-pages.ts", "lib/fund-seo.ts", "lib/fund-seo-pages.ts", "lib/planning-guides-phase14-content.ts"]) {
  if (/formatAnnualReturn|VERIFIED_ANNUAL_JPY_RETURNS/.test(read(file))) throw new Error(`historical annual return dependency: ${file}`);
}
for (const [slug, label] of [
  ["sp500-vs-nasdaq100", "対象銘柄"], ["orukan-vs-nasdaq100", "対象地域"],
  ["nasdaq100-vs-fangplus", "対象銘柄"], ["orukan-vs-fangplus", "対象銘柄"],
  ["vti-vs-nasdaq100", "対象銘柄"],
]) {
  const page = COMPARE_PAGES.find(entry => entry.slug === slug);
  if (!page?.specs.some(spec => spec.label === label) || page.specs.some(spec => /暦年リターン/.test(spec.label))) {
    throw new Error(`product structure comparison missing or annual data remains: ${slug}`);
  }
}
const articleSource = read("content/articles/sp500-vs-nasdaq100.tsx");
if (!articleSource.includes("<PrincipalDecision") || !articleSource.includes('href="/compare/sp500-vs-nasdaq100"') || /simulate\(|formatAnnualReturn\(/.test(articleSource)) throw new Error("article principal and product decision boundary missing");
if (/最大下落幅（2022年）|約-18%|約-33%|\+53\.8%/.test(articleSource)) throw new Error("article hard-coded annual return or drawdown label remains");
const beginnerGuide = getGuidePage("nisa-beginner");
if (!beginnerGuide.sections?.some((section) => section.body.includes("入金元本は共通") && section.body.includes("過去の利益額や順位をこのページでは表示しません"))) throw new Error("beginner guide principal-only comparison missing");
const schdPage = COMPARE_PAGES.find((page) => page.slug === "schd-vs-sp500");
const schdDrawdownFaq = schdPage.faqs.find((faq) => faq.q === "暴落時に強いのはSCHDとS&P500どちらですか？");
if (!schdDrawdownFaq.a.includes("G品質") || !schdDrawdownFaq.a.includes("数値実績の順位を示しません") || /約−18%|約-18%/.test(schdDrawdownFaq.a)) throw new Error("SCHD/S&P500 quality-aware return explanation mismatch");
const orcanNasdaqArticle = read("content/articles/orukan-vs-nasdaq100.tsx");
for (const reference of [
  'formatExpenseRatio("orcan")',
  'formatExpenseRatio("nasdaq100")',
  "FUNDS.orcan.shareCount",
  "FUNDS.nasdaq100.shareCount",
  'https://www.msci.com/indexes/index/892400/msci-acwi-index',
  'https://indexes.nasdaq.com/Index/Overview/NDX',
  'href="/compare/orukan-vs-nasdaq100"',
]) {
  if (!orcanNasdaqArticle.includes(reference)) throw new Error(`orukan/NASDAQ100 decision source or comparison missing: ${reference}`);
}
if (/\+48\.8%|\+53\.8%|-33\.0%|2022年-33%|-18〜20%/.test(orcanNasdaqArticle)) throw new Error("orukan/NASDAQ100 article hard-coded return remains");
if (!orcanNasdaqArticle.includes("最大下落率や回復期間を判断できない") || !orcanNasdaqArticle.includes("将来の値動きや優劣の予測として扱いません")) throw new Error("orukan/NASDAQ100 return-type distinction missing");
const schdSpArticle = read("content/articles/schd-vs-sp500.tsx");
for (const reference of ['formatExpenseRatio("schd")', 'formatExpenseRatio("sp500")', "FUNDS.schd.shareCount", "FUNDS.sp500.shareCount"]) {
  if (!schdSpArticle.includes(reference)) throw new Error(`SCHD/S&P500 article SSOT reference missing: ${reference}`);
}
if (/約−3\.4%|約−18\.4%|S&P500の回復が速い/.test(schdSpArticle)) throw new Error("SCHD/S&P500 unverified direct comparison remains");
if (!schdSpArticle.includes("G品質（参考データ・原典未検証）") || !schdSpArticle.includes("回復速度の優劣を実績として断定しません")) throw new Error("SCHD/S&P500 quality distinction missing");

const orcanSpArticle = read("content/articles/orukan-vs-sp500.tsx");
for (const reference of ['formatExpenseRatio("orcan")', 'formatExpenseRatio("sp500")', '<PrincipalDecision', 'href="/compare/orukan-vs-sp500"']) {
  if (!orcanSpArticle.includes(reference)) throw new Error(`orcan/S&P500 product and household decision missing: ${reference}`);
}
if (/約-30%|回復速度も同水準|S&P500は約-19%|-18〜20%|下落幅はほぼ同水準/.test(orcanSpArticle)) {
  throw new Error("orcan/S&P500 unverified drawdown or recovery claim remains");
}
if (!orcanSpArticle.includes("拠出元本だけでは最大下落率や回復速度を比較できず") || !orcanSpArticle.includes("最大下落率・回復期間は未算出")) {
  throw new Error("orcan/S&P500 metric distinction missing");
}

const schdVymPage = COMPARE_PAGES.find((page) => page.slug === "schd-vs-vym");
const schdSpPage = COMPARE_PAGES.find((page) => page.slug === "schd-vs-sp500");
const orcanSchdPage = COMPARE_PAGES.find((page) => page.slug === "orukan-vs-schd");
const schdFundPage = FUND_PAGES.find((page) => page.fundId === "schd");
const schdPublicText = [
  JSON.stringify(schdVymPage),
  JSON.stringify(schdSpPage),
  JSON.stringify(schdFundPage),
  read("content/articles/schd-vs-vym.tsx"),
  schdSpArticle,
  JSON.stringify(orcanSchdPage),
].join("\n");
if (/11〜12%|6〜7%|3\.5〜4\.0%|2\.8〜3\.2%|1\.2〜1\.5%|S&P500が上回る期間が多い|資産最大化ではS&P500|SCHDが有利|SCHDには劣ります|SCHDがVYMをやや上回っている期間が多い|S&P500やNASDAQ100と比べて値動きは穏やか|値上がり益で資産を最大化するS&P500|S&P500と比べると株価の伸びは穏やか|S&P500で資産成長を狙いながら/.test(schdPublicText)) {
  throw new Error("unverified SCHD yield, dividend-growth, or superiority claim remains in scoped pages");
}
for (const required of [
  "G：参考データ・原典未検証",
  "同一条件の一次資料による増配率を確認していない",
  "トータルリターンの優劣を同じ確度で判定していません",
]) {
  if (!schdPublicText.includes(required)) throw new Error(`SCHD evidence boundary missing: ${required}`);
}
const orcanSchdText = JSON.stringify(orcanSchdPage);
if (/下げ幅が小さい傾向|値上がり局面ではオルカンに劣る|低〜中（★★）|人気の組み合わせ/.test(orcanSchdText)) {
  throw new Error("orukan/SCHD unverified downside or superiority claim remains");
}
for (const required of [
  "最大下落率・回復速度・下落耐性の優劣を同じ確度で判定していません",
  "商品設計であることだけから、将来の下落幅が小さいとは断定できません",
  "G：参考データ・原典未検証",
]) {
  if (!orcanSchdText.includes(required)) throw new Error(`orukan/SCHD evidence boundary missing: ${required}`);
}
if (orcanSchdPage.specs.some((spec) => spec.label === "2022年のリターン" || spec.label === "リスク")) {
  throw new Error("orukan/SCHD unverified return or risk grade remains in comparison specs");
}
for (const page of [schdVymPage, schdSpPage]) {
  if (page.specs.some((spec) => spec.label === "リスク" || spec.label === "リターン特性")) {
    throw new Error(`${page.slug} has an unverified risk or return grade`);
  }
}

for (const [fundId, question, expected] of [
  ["sp500", "S&P500で大きく下落した年はありますか？", "家計"],
  ["nasdaq100", "NASDAQ100のリスクはどのくらいですか？", "集中"],
  ["fangplus", "FANG+のリスクはどのくらいですか？", "重複額"],
]) {
  const faq = FUND_PAGES.find(entry => entry.fundId === fundId)?.faqs.find(entry => entry.q === question);
  if (!faq?.a.includes(expected) || /暦年リターンは.*約/.test(faq.a)) throw new Error(`rights-safe fund FAQ missing ${fundId}`);
}

const fromSource = read("app/from/[year]/page.tsx");
if (!fromSource.includes('robots: { index: false, follow: true }') ||
    !fromSource.includes('<FromYearDecision startYear={startYear} />') ||
    /formatAnnualReturn|simulate\(|getReturnSeriesDefinition/.test(fromSource)) {
  throw new Error("/from year pages must use only visitor records and remain noindex");
}
for (const obsolete of ["S&P500が年間+31%", "S&P500約−18%", "NASDAQ100約−37%", "FANG+約−44%", "NASDAQ100が年間+53%", "年間50〜70%", "最高の買い場", "最大の勝ち組", "最善策", "安定して高いリターン", "複利効果が重要", "その恩恵を受けています", "長期では高いリターンを記録する傾向"]) {
  if (fromSource.includes(obsolete)) throw new Error(`obsolete from page claim remains: ${obsolete}`);
}

const orcanGuide = getGuidePage("orukan-yameta-houga-ii");
const orcanGuideText = JSON.stringify(orcanGuide);
if (!orcanGuideText.includes("拠出元本") || !orcanGuideText.includes("利益・損失・評価額は計算しません")) {
  throw new Error("orcan guide must show principal without historical series outputs");
}
if (orcanGuideText.includes("本サイトの過去比較値はドルベースの参考系列")) throw new Error("obsolete orcan data explanation remains");
console.log(`PASS: fact corrections and return-type labels; independent guide principal = ${independentPrincipal.toLocaleString()}円; product metadata does not embed historical annual returns`);

if (process.argv.includes("--server")) {
  const server = process.argv[process.argv.indexOf("--server") + 1];
  const sitemapResponse = await fetch(`${server}/sitemap.xml`, { redirect: "manual" });
  if (sitemapResponse.status !== 200) throw new Error("sitemap HTTP error");
  const sitemap = await sitemapResponse.text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  if (urls.length !== 590 || urls.some(url => /\/from\/\d{4}$|\/ranking(?:\/high-return)?$|\/monthly\/\d+$/.test(url))) throw new Error(`sitemap rights hold count ${urls.length}`);
  const htmlByPath = new Map();
  for (let index = 0; index < urls.length; index += 8) {
    await Promise.all(urls.slice(index, index + 8).map(async (url) => {
      const pathname = new URL(url).pathname;
      const response = await fetch(`${server}${pathname}`, { redirect: "manual" });
      if (response.status !== 200) throw new Error(`${pathname} status ${response.status}`);
      const html = await response.text();
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
      const robots = html.match(/<meta name="robots" content="([^"]+)"/);
      if (!canonical || canonical[1] !== url || !robots || /noindex/.test(robots[1])) throw new Error(`${pathname} SEO error`);
      for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(match[1]);
      htmlByPath.set(pathname, html);
    }));
  }
  // Fund routes now render RightsSafeProductProfile, not the old
  // FUND_PAGES.contextualComparison text. Verify actual user-facing links.
  const links = [
    ["/fund/orukan", "/compare/orukan-vs-sp500", "全世界と米国大型株の重複を比べる"],
    ["/fund/sp500", "/compare/sp500-vs-nasdaq100", "米国大型株の重複と集中を比べる"],
    ["/fund/vti", "/compare/vti-vs-sp500", "米国全体ETFと大型株投信の違いを見る"],
    ["/fund/schd", "/compare/schd-vs-vym", "二つの米国配当ETFの指数と現金化を比べる"],
    ["/fund/nasdaq100", "/compare/sp500-vs-nasdaq100", "米国大型株との重複を比較する"],
    ["/guide/shinnisa-schd-kaeru", "/compare/orukan-vs-schd", "オルカンと米国ETF SCHDの比較"],
    ["/guide/orukan-ippon-de-ii", "/compare/vt-vs-orukan", "VTとオルカンの違い"],
  ];
  for (const [from, to, anchor] of links) {
    const html = htmlByPath.get(from);
    const anchors = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
      .filter((match) => match[1] === to && match[2].replace(/<[^>]+>/g, "") === anchor);
    if (anchors.length !== 1) throw new Error(`${from} contextual link count ${anchors.length}`);
    console.log(`OK contextual link ${from} -> ${to}: ${anchor}`);
  }
  for (const fundId of ["orcan", "sp500", "nasdaq100", "fangplus"]) {
    const response = await fetch(`${server}/simulate/${fundId}/2015`, { redirect: "manual" });
    const html = await response.text();
    if (response.status !== 200 || !/<meta name="robots" content="noindex, follow"/.test(html) || /rel="canonical"/.test(html)) throw new Error(`${fundId} simulate regression`);
  }
  for (const [fundId, years] of [["sp500", [2022, 2023]], ["nasdaq100", [2022]], ["fangplus", [2022]]]) {
    const html = htmlByPath.get(`/fund/${fundId}`);
    if (!html?.includes("商品情報と過去実績の境界") ||
        !html.includes("従来の過去実績結果は利用できなくなります") ||
        years.some(year => html.includes(`2022年の暦年リターンは約`))) {
      throw new Error(`/fund/${fundId} rights-safe performance boundary missing`);
    }
  }
  for (const [slug, officialHost] of [
    ["orukan", "fund.sc.mufg.jp"], ["sp500", "fund.sc.mufg.jp"],
    ["nasdaq100", "www.daiwa-am.co.jp"], ["fangplus", "www.daiwa-am.co.jp"],
    ["vti", "advisors.vanguard.com"], ["vym", "advisors.vanguard.com"],
    ["schd", "www.schwabassetmanagement.com"],
  ]) {
    const html = htmlByPath.get(`/fund/${slug}`);
    if (!html?.includes(officialHost) || !html.includes('href="/tools/goal-cost"') ||
        !html.includes("公式資料と比較を確認") || !html.includes("購入前に家計へ当てはめる") ||
        /data-ranked-fund-id|data-winner-fund-id|api\/og\?fund=/.test(html)) {
      throw new Error(`/fund/${slug} official source, user decision or rights boundary missing`);
    }
  }
  for (const year of [2019, 2020, 2021, 2022, 2023, 2024]) {
    const response = await fetch(`${server}/from/${year}`, { redirect: "manual" });
    const html = await response.text();
    if (response.status !== 200 || !/<meta name="robots" content="noindex, follow"/.test(html) ||
        /rel="canonical"|data-ranked-fund-id|api\/og\?fund=/.test(html) ||
        !html.includes("実際の拠出元本")) throw new Error(`/from/${year} rights-safe hold missing`);
  }
  const orcanGuideHtml = htmlByPath.get("/guide/orukan-yameta-houga-ii");
  if (!orcanGuideHtml?.includes("利益・損失・評価額は計算しません") || !orcanGuideHtml.includes("毎月の入金額と拠出元本を比較")) throw new Error("orcan guide rendered principal explanation mismatch");
  for (const route of ["/ranking", "/ranking/high-return"]) {
    const response = await fetch(`${server}${route}`, { redirect: "manual" });
    const html = await response.text();
    if (response.status !== 200 || !/<meta name="robots" content="noindex, follow"/.test(html) ||
        /rel="canonical"|data-ranked-fund-id|api\/og\?fund=/.test(html) ||
        !html.includes("予備費を守った支払準備不足") || !html.includes("過去実績順位の公開を保留")) {
      throw new Error(`${route} rights-safe hold missing`);
    }
  }
  for (const slug of ["orukan", "sp500", "nasdaq100"]) for (const amount of [10000, 30000, 50000, 100000]) {
    const route = `/${slug}/monthly/${amount}`;
    const response = await fetch(`${server}${route}`, { redirect: "manual" });
    const html = await response.text();
    if (response.status !== 200 || !/<meta name="robots" content="noindex, follow"/.test(html) ||
        /rel="canonical"|api\/og\?fund=/.test(html) ||
        !html.includes("この月額を家計から出せるか確認") ||
        !html.includes("積立元本だけを期間別に比較")) throw new Error(`${route} rights-safe monthly hold missing`);
  }
  console.log("PASS: sitemap 590 indexable routes; six /from, two /ranking and twelve /monthly separately noindex; current fund comparisons 5/5, guide links 2/2, official sources 7/7; simulate noindex preserved");
}


// SCHDの共有説明値だけでなく、実際の生成ページに評価・推奨欄がないことを検査。
for (const [field, value] of Object.entries({
  riskLevel: FUNDS.schd.riskLevel,
  beginnerScore: FUNDS.schd.encyclopedia.beginnerScore,
  volatility: FUNDS.schd.encyclopedia.volatility,
  expectedHorizon: FUNDS.schd.encyclopedia.expectedHorizon,
  forWhom: FUNDS.schd.encyclopedia.forWhom,
})) {
  if (value !== null) throw new Error(`SCHD unverified assessment restored: ${field}`);
}
const schdHtml = read(".next/server/app/fund/schd.html");
const schdBody = schdHtml.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, "");
for (const label of ["ボラティリティ", "リスクレベル", "推奨投資期間", "こんな人におすすめ", "VYMより質の高い", "高品質銘柄", "財務優良銘柄", "成長株より値上がり益が小さい"]) {
  if (schdBody.includes(label)) throw new Error(`SCHD rendered unsupported assessment: ${label}`);
}
for (const required of ["原典未検証", "従来の過去実績結果は利用できなくなります", "分配ゼロの月", "Schwab Asset Management"]) {
  if (!schdBody.includes(required)) throw new Error(`SCHD rendered boundary missing: ${required}`);
}
for (const forbidden of ["もし2020年から積み立てていたら？", "現在資産", "積立推移チャート", "SCHDでシミュレーション開始"]) {
  if (schdBody.includes(forbidden)) throw new Error(`SCHD rendered unverified result: ${forbidden}`);
}
for (const required of ["目標額・期間・利回りを自分で入力して試算", "SCHD連動投信を別の商品として確認"]) {
  if (!schdBody.includes(required)) throw new Error(`SCHD G-quality explanation missing: ${required}`);
}
const otherFundHtml = read(".next/server/app/fund/sp500.html");
for (const label of ["ボラティリティ", "リスクレベル", "推奨投資期間", "こんな人におすすめ"]) {
  if (otherFundHtml.includes(label)) throw new Error(`Subjective fund assessment restored: ${label}`);
}
for (const required of ["商品情報と過去実績の境界", "購入前に家計へ当てはめる", "公式資料と比較を確認", "https://fund.sc.mufg.jp/mumss/"]) {
  if (!otherFundHtml.includes(required)) throw new Error(`Objective fund guidance missing: ${required}`);
}
console.log("PASS: rendered assessment boundaries and objective fund guidance");

// G品質を含む比較・商品入口では、擬似月次評価額や推移を実績として表示しない。
for (const relative of [
  ".next/server/app/compare/schd-vs-vym.html",
  ".next/server/app/compare/schd-vs-sp500.html",
  ".next/server/app/compare/orukan-vs-schd.html",
]) {
  const html = read(relative).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  for (const forbidden of ["積立シミュレーション比較", "現在資産", "積立推移チャート"]) {
    if (html.includes(forbidden)) throw new Error(`G numeric output restored in ${relative}: ${forbidden}`);
  }
}
console.log("PASS: G-quality pages do not render simulated performance panels");

// 統合前のSCHD定義と共有カテゴリ説明にも、G品質から判定できない安定性・優劣・推奨を戻さない。
if (FUND_CATEGORIES.dividend.description !== "配当を重視する株式商品") {
  throw new Error("dividend category description is not neutral");
}
const legacySchd = FUND_SEO_MAP.get("schd");
const legacySchdText = JSON.stringify(legacySchd);
for (const phrase of ["比較的安定した値動き", "中級者以上の方に向いています", "VYMより増配率・トータルリターン", "10年平均で年約11〜12%", "一般的な順序"]) {
  if (legacySchdText.includes(phrase)) throw new Error(`legacy SCHD unsupported claim remains: ${phrase}`);
}
for (const phrase of ["G品質（参考データ・原典未検証）", "値動きの安定性", "適性は判定していません"]) {
  if (!legacySchdText.includes(phrase)) throw new Error(`legacy SCHD evidence boundary missing: ${phrase}`);
}
const sitemapSource = read("app/sitemap.ts");
const staticParamSource = read("app/[slug]/page.tsx");
const proxySource = read("middleware.ts");
const landingScope = staticParamSource.match(/rightsSafeSlugs = new Set<string>\(\[([^\]]+)\]\)/);
const indexedLandings = landingScope ? JSON.parse(`[${landingScope[1]}]`) : [];
if (!sitemapSource.includes('p.slug !== "schd"') ||
  indexedLandings.length !== 5 || indexedLandings.includes("schd") ||
  !staticParamSource.includes("isRightsSafeSlug(page.slug)")) {
  throw new Error("legacy /schd is still generated or included in sitemap");
}
if (!proxySource.includes('"/schd": "/fund/schd"')) throw new Error("legacy /schd permanent redirect missing");
console.log("PASS: /schd consolidation and dividend category evidence boundaries");

// VTIの現在銘柄数はSSOTから生成し、旧固定値を本文・FAQ・生成HTMLへ戻さない。
const vtiShareCount = FUNDS.vti.shareCount;
const vtiSources = JSON.stringify({
  legacy: FUND_SEO_MAP.get("vti"),
  fund: FUND_PAGES.find((page) => page.fundId === "vti"),
  compares: COMPARE_PAGES.filter((page) => page.fundAId === "vti" || page.fundBId === "vti"),
  years: YEAR_PAGES.filter((page) => page.fundId === "vti"),
  rankings: RANKING_PAGES,
});
for (const stale of ["約3,700銘柄", "約3700銘柄", "約4,000社", "約4,000", "3,700銘柄"]) {
  if (vtiSources.includes(stale)) throw new Error(`stale VTI share count remains: ${stale}`);
}
for (const file of [
  ".next/server/app/fund/vti.html",
  ".next/server/app/vti.html",
  ".next/server/app/compare/vti-vs-orukan.html",
  ".next/server/app/compare/vti-vs-sp500.html",
]) {
  const html = read(file);
  // Rights-safe product/comparison pages omit a time-sensitive count and link
  // directly to Vanguard's current product disclosure instead.
  const rightsSafePage = file !== ".next/server/app/fund/vti.html" &&
    html.includes("advisors.vanguard.com/investments/products/vti/") &&
    html.includes("目論見書");
  if (!html.includes(vtiShareCount) && !rightsSafePage) throw new Error(`VTI SSOT count or official-source guidance missing: ${file}`);
  for (const stale of ["約3,700銘柄", "約3700銘柄", "約4,000社", "約4,000"]) {
    if (html.includes(stale)) throw new Error(`stale VTI share count rendered in ${file}: ${stale}`);
  }
}
console.log(`PASS: VTI rendered share count matches SSOT (${vtiShareCount}); stale counts 0`);

// 国内投信の商品設定前を含むように読める「過去10年」実績を対象ページへ戻さない。
const periodSensitiveSources = JSON.stringify({
  guides: GUIDE_PAGES.filter((page) => ["index-investing", "orukan-yameta-houga-ii"].includes(page.slug)),
  legacyFunds: ["orukan", "sp500", "nasdaq100"].map((slug) => FUND_SEO_MAP.get(slug)),
  fundPages: FUND_PAGES.filter((page) => ["orcan", "sp500", "nasdaq100"].includes(page.fundId)),
  years: YEAR_PAGES.filter((page) => ["orcan", "sp500", "nasdaq100"].includes(page.fundId)),
  rankings: RANKING_PAGES,
});
for (const phrase of ["過去10年平均", "過去10年のリターン", "過去10年は", "過去10年で最高水準", "過去10年で最も安定", "過去10〜20年で最も安定"]) {
  if (periodSensitiveSources.includes(phrase)) throw new Error(`pre-inception performance wording remains: ${phrase}`);
}
for (const file of [
  ".next/server/app/guide/index-investing.html",
  ".next/server/app/fund/orukan.html",
  ".next/server/app/fund/sp500.html",
  ".next/server/app/fund/nasdaq100.html",
]) {
  const body = read(file).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, "");
  for (const phrase of ["過去10年平均", "過去10年のリターン", "過去10年は", "過去10年で"]) {
    if (body.includes(phrase)) throw new Error(`pre-inception performance wording rendered in ${file}: ${phrase}`);
  }
}
console.log("PASS: targeted domestic-fund pages contain no pre-inception 10-year performance claims");

// 権利未確認の下落率は掲載せず、定義・一次資料への導線・本人元本計算を保つ。
// OWNER承認済みの方針に反する旧数値の復活は必ず不合格。
const heldDrawdownClaims = ["ITバブル-47.4%", "世界金融危機-55.3%", "コロナショック-33.8%", "2022年弱気相場-23.4%",
  "回復まで約7年", "回復まで約5年", "回復まで5ヶ月", "回復まで約18ヶ月", "高値からの下落率-57%", "高値から約57%下落"];
const drawdownBoundaries = ["下落率の数値を転載せず", "原資料へのリンク", "米ドル建て指数の値と円建て商品の評価額は別の指標", "回復所要期間"];
for (const slug of ["sp500-booraku-taisho", "lehman-kyuu-tsumitate-kensho"]) {
  const source = JSON.stringify(getGuidePage(slug));
  const html = read(`.next/server/app/guide/${slug}.html`);
  for (const [kind, data] of [["source", source], ["rendered", html]]) {
    for (const stale of heldDrawdownClaims) {
      if (data.includes(stale)) throw new Error(`held historical drawdown/recovery value restored: ${slug} ${kind}`);
    }
    for (const required of drawdownBoundaries) {
      if (!data.includes(required)) throw new Error(`drawdown rights boundary missing: ${slug} ${kind} ${required}`);
    }
    if (!data.includes("本人") || !data.includes("元本")) throw new Error(`personal principal alternative missing: ${slug} ${kind}`);
    if (!data.includes("research-natural-selection-tactics-and-strategy-with-equity-sectors.pdf")) {
      throw new Error(`primary drawdown source link missing: ${slug} ${kind}`);
    }
  }
}
console.log("PASS: drawdown source and definitions retained; held numerical drawdowns and unsupported recovery durations absent");

// 月額ページでは購入順序・万人向け配分を断定せず、確認事項を示す。
const monthlyText = JSON.stringify(MONTHLY_PAGES);
for (const stale of ["まずは月1万円から始めて", "初心者はまずオルカン一本", "最もお得です", '「まずiDeCo・新NISAを両方フル活用」が最強', "残り月5万円の枠を使って", "一部（例：3〜5万円）は"]) {
  if (monthlyText.includes(stale)) throw new Error(`prescriptive monthly-page sequence remains: ${stale}`);
}
for (const required of ["投資対象の重複", "資金を使う時期", "許容できる値動き", "年間投資枠", "NISA枠の再利用時期"]) {
  if (!monthlyText.includes(required)) throw new Error(`neutral monthly-page decision factor missing: ${required}`);
}
for (const stale of [
  "数年で回復しています",
  "今すぐ始めて長く続ける\"のが最善",
  "暴落を乗り越える継続力",
  "約8,000〜10,000万円",
  "約7,400万円",
  "約5,800万円",
  "過去10〜20年のリターンではS&P500が上回っています",
  "過去20年の年率リターンが約15%",
  "相場の下落時に売却しない",
  "ドルコスト平均法の効果を最大化する",
]) {
  if (monthlyText.includes(stale)) throw new Error(`unsupported monthly-page claim remains: ${stale}`);
}
for (const required of ["本人が入力した家計の取り分け額と拠出元本のみ", "回復時期や将来の利益は保証されません", "商品設定前を含む指数実績を商品の将来利回りとしては使用しません"]) {
  if (!monthlyText.includes(required)) throw new Error(`monthly-page limitation missing: ${required}`);
}
console.log("PASS: monthly pages use neutral decision factors instead of a purchase sequence");

// EEMの共有商品説明に、期間・比較系列が不明な「過去10年」優劣を戻さない。
if (FUNDS.emerging.encyclopedia.cons.some((item) => item.includes("過去10年") || item.includes("先進国に大きく劣後"))) {
  throw new Error("unsupported EEM 10-year comparison remains");
}
for (const required of ["地政学リスク・政治リスク", "国・通貨・政策変更の影響"]) {
  if (!FUNDS.emerging.encyclopedia.cons.some((item) => item.includes(required))) throw new Error(`EEM neutral risk factor missing: ${required}`);
}
console.log("PASS: EEM shared description has no unsupported 10-year superiority claim");
