import fs from "node:fs";
import path from "node:path";
import Module from "node:module";
import ts from "typescript";

const root = process.cwd();
const MONTHLY_PAGES = ["orukan", "sp500", "nasdaq100"]
  .flatMap(fundSlug => [10000, 30000, 50000, 100000].map(amount => ({ fundSlug, amount })));
const source = fs.readFileSync("lib/monthly-pages.ts", "utf8");
if (!source.includes("const MONTHLY_AMOUNTS = [10000, 30000, 50000, 100000]") ||
    !["orukan:", "sp500:", "nasdaq100:"].every(slug => source.includes(slug))) {
  throw new Error("The preserved 12 monthly route inventory changed");
}
const calcFile = path.join(root, "lib/ranking-cash-decision.ts");
const loaded = new Module(calcFile);
loaded.filename = calcFile;
loaded.paths = Module._nodeModulePaths(path.dirname(calcFile));
loaded._compile(ts.transpileModule(fs.readFileSync(calcFile, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, calcFile);
const example = loaded.exports.calculateRankingCashDecision({
  cashYen: 300000, reserveYen: 300000, paymentYen: 600000, monthsUntilPayment: 12, monthlySurplusYen: 100000,
});
if (example.monthlyEarmarkYen !== 50000 || example.monthlyInvestmentCapacityYen !== 50000 ||
    100000 - example.monthlyInvestmentCapacityYen !== 50000) {
  throw new Error("Monthly affordability / payment calculation changed");
}
const sitemap = fs.readFileSync(".next/server/app/sitemap.xml.body", "utf8");
const indexPolicy = fs.readFileSync("lib/index-policy.ts", "utf8");
if (!indexPolicy.includes("new Set<string>()")) throw new Error("A held monthly path remains indexable");
const forbidden = /monthlyReturn|observationCount|sourceSeriesDefinition|api\/og\?fund=|期間末評価額(?:は|：|:)\s*[+−-]?\d|実績リターン(?:は|：|:)\s*[+−-]?\d|2020年1月から2026年9月まで積み立てた/;
const official = { orukan: "fund.sc.mufg.jp", sp500: "fund.sc.mufg.jp", nasdaq100: "www.daiwa-am.co.jp" };
const riskFocus = { orukan: "全世界株式の地域配分", sp500: "米国大型株への地域集中", nasdaq100: "米国大型非金融株の業種集中" };
const seenDescriptions = new Set();
const checkedAssets = new Set();
for (const page of MONTHLY_PAGES) {
  const relative = `${page.fundSlug}/monthly/${page.amount}`;
  const html = fs.readFileSync(path.join(root, ".next/server/app", `${relative}.html`), "utf8");
  const rsc = fs.readFileSync(path.join(root, ".next/server/app", `${relative}.rsc`), "utf8");
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  if (!description || !description.includes(riskFocus[page.fundSlug]) || seenDescriptions.has(description)) {
    throw new Error(`${relative} has missing or duplicated product-specific description`);
  }
  seenDescriptions.add(description);
  if (sitemap.includes(`/${relative}</loc>`) || !/<meta name="robots" content="noindex, follow"/.test(html) ||
      /rel="canonical"|og:image/.test(html) || forbidden.test(html + rsc) ||
      !html.includes("この月額を家計から出せるか確認") || !html.includes("毎月の積立余力") ||
      !html.includes("積立元本だけを期間別に比較") || !html.includes("内容確認：2026年12月8日") ||
      !html.includes(official[page.fundSlug]) || !html.includes("www.fsa.go.jp/policy/nisa2/know/") ||
      !html.includes("旧月次リターン系列の転載・加工による過去評価額は権利確認まで公開保留")) {
    throw new Error(`${relative} monthly rights / visitor decision boundary changed`);
  }
  for (const match of html.matchAll(/src="(\/_next\/static\/[^" ]+\.js)"/g)) {
    const relativeAsset = decodeURIComponent(match[1].replace(/^\/_next\//, ""));
    if (!relativeAsset.startsWith("static/") || relativeAsset.split("/").includes("..")) throw new Error(`Unexpected Next asset URL ${match[1]}`);
    const asset = fs.readFileSync(path.join(root, ".next", relativeAsset), "utf8");
    if (forbidden.test(asset)) throw new Error(`${relative} references third-party historical-series JS ${match[1]}`);
    checkedAssets.add(relativeAsset);
  }
}
console.log(`PASS: 12 preserved monthly routes noindex, canonical/OG chart free, user cash decisions, official source, no historical-series HTML/RSC/JS; ${checkedAssets.size} JS assets`);
