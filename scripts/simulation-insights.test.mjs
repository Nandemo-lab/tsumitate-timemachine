import assert from "node:assert/strict";
import { build } from "esbuild";

const bundle = await build({ entryPoints: ["lib/simulation-insights.ts"], bundle: true, format: "esm", platform: "node", write: false });
const { analyzeSimulationPath } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString("base64")}`);

const result = analyzeSimulationPath([
  { date: "2025-01", principal: 100, value: 80 },
  { date: "2025-02", principal: 200, value: 170 },
  { date: "2025-03", principal: 300, value: 310 },
]);
assert.equal(result.worstShortfall, -30);
assert.equal(result.worstShortfallMonth, "2025-02");
assert.equal(result.rateAtWorstShortfall, -15);
assert.equal(result.worstShortfallRate, -20, "the steepest percentage loss occurs in a different month");
assert.equal(result.worstShortfallRateMonth, "2025-01");
assert.equal(result.longestBelowPrincipalStreak, 2);

const noLoss = analyzeSimulationPath([{ date: "2025-01", principal: 100, value: 101 }]);
assert.equal(noLoss.worstShortfallRate, 0);
assert.equal(noLoss.worstShortfallRateMonth, null);
console.log("simulation path: absolute-yen and percentage shortfalls are independent");
