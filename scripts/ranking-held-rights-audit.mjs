import fs from "node:fs";
import Module from "node:module";
import path from "node:path";
import ts from "typescript";

const root = process.cwd();
const filename = path.join(root, "lib/ranking-cash-decision.ts");
const loadedModule = new Module(filename);
loadedModule.filename = filename;
loadedModule.paths = Module._nodeModulePaths(path.dirname(filename));
loadedModule._compile(ts.transpileModule(fs.readFileSync(filename, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, filename);
const { calculateRankingCashDecision } = loadedModule.exports;
const scenario = { cashYen: 300_000, reserveYen: 300_000, paymentYen: 1_000_000, monthsUntilPayment: 12, monthlySurplusYen: 100_000 };
const result = calculateRankingCashDecision(scenario);
if (result.paymentGapYen !== 1_000_000 || result.monthlyEarmarkYen !== 83_334 ||
    result.monthlyInvestmentCapacityYen !== 16_666 || result.monthlyUnfundedYen !== 0) {
  throw new Error("Visitor cash deadline arithmetic changed");
}
const short = calculateRankingCashDecision({ ...scenario, monthlySurplusYen: 40_000 });
if (short.monthlyInvestmentCapacityYen !== 0 || short.monthlyUnfundedYen !== 43_334) {
  throw new Error("Cash shortfall was hidden as investable balance");
}
const missingReserve = calculateRankingCashDecision({ ...scenario, cashYen: 100_000, reserveYen: 300_000, paymentYen: 0 });
if (missingReserve.paymentGapYen !== 200_000 || missingReserve.monthlyEarmarkYen !== 16_667 ||
    missingReserve.monthlyInvestmentCapacityYen !== 83_333) {
  throw new Error("Existing reserve deficit was double-counted as investable cash");
}
for (const invalid of [{ ...scenario, monthsUntilPayment: 0 }, { ...scenario, paymentYen: -1 }, { ...scenario, cashYen: NaN }]) {
  try { calculateRankingCashDecision(invalid); throw new Error("Invalid account input accepted"); }
  catch (error) { if (!(error instanceof RangeError)) throw error; }
}

const sitemap = fs.readFileSync("app/sitemap.ts", "utf8");
if (!sitemap.includes('s !== "high-return"') || sitemap.includes('url: `${BASE_URL}/ranking`')) {
  throw new Error("Held ranking routes remain in the indexable sitemap");
}
const resolveNextAsset = (url) => {
  const relativeAsset = decodeURIComponent(url.replace(/^\/_next\//, ""));
  if (!relativeAsset.startsWith("static/") || relativeAsset.split("/").includes("..")) {
    throw new Error(`Unexpected script asset path ${url}`);
  }
  return path.join(root, ".next", relativeAsset);
};
if (path.basename(resolveNextAsset("/_next/static/chunks/%5Bcategory%5D.js")) !== "[category].js") {
  throw new Error("Encoded Next route chunk name was not decoded");
}
try { resolveNextAsset("/_next/static/../server/secret.js"); throw new Error("Script path traversal was accepted"); }
catch (error) { if (!/Unexpected script asset path/.test(String(error))) throw error; }
for (const relative of ["ranking", "ranking/high-return"]) {
  const html = fs.readFileSync(path.join(root, ".next/server/app", `${relative}.html`), "utf8");
  const rsc = fs.readFileSync(path.join(root, ".next/server/app", `${relative}.rsc`), "utf8");
  if (!/<meta name="robots" content="noindex, follow"/.test(html) || /rel="canonical"/.test(html) ||
      !html.includes("予備費を守った支払準備不足") || !html.includes("過去実績順位の公開を保留") ||
      !html.includes("fund.sc.mufg.jp") || !html.includes("www.daiwa-am.co.jp") ||
      /data-ranked-|期間末評価額|monthlyReturn|observationCount|api\/og\?fund=/.test(html + rsc)) {
    throw new Error(`${relative} rendered rights boundary changed`);
  }
  for (const match of html.matchAll(/src="(\/_next\/static\/[^" ]+\.js)"/g)) {
    // Next sometimes percent-encodes bracketed route names in script URLs,
    // while the emitted file on disk retains literal brackets.
    const asset = fs.readFileSync(resolveNextAsset(match[1]), "utf8");
    if (/monthlyReturn|observationCount|sourceSeriesDefinition|adsbygoogle/.test(asset)) {
      throw new Error(`${relative} references historical-series or ad script ${match[1]}`);
    }
  }
}
console.log("PASS: two noindex ranking routes; visitor cash calculation; HTML/RSC/OG/official sources/client JS rights boundary");
