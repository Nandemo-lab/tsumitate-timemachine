import assert from "node:assert/strict";
import { build } from "esbuild";

const result = await build({ entryPoints: ["lib/dual-goal-budget.ts"], bundle: true, format: "esm", platform: "node", write: false });
const { compareDualGoalBudget } = await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`);
const input = { earlyTargetToday: 1_200_000, earlyYears: 2, laterTargetToday: 2_400_000, laterYears: 4, monthlyBudgetYen: 100_000, earlyAllocationYen: 50_000, grossAnnualPercent: 0, annualFeePercent: 0, inflationAnnualPercent: 0 };
const both = compareDualGoalBudget(input);
assert.equal(both.early.projectedYen, 1_200_000);
assert.equal(both.later.projectedYen, 3_600_000); // 2y at 50k, 2y at 100k
assert.equal(both.early.shortfallYen, 0);
assert.equal(both.later.shortfallYen, 0);
const allocated = compareDualGoalBudget({ ...input, initialYen: 300_000, earlyInitialYen: 100_000 });
assert.equal(allocated.early.initialYen, 100_000);
assert.equal(allocated.later.initialYen, 200_000);
assert.equal(allocated.early.projectedYen, 1_300_000);
assert.equal(allocated.later.projectedYen, 3_800_000);
assert.equal(allocated.early.projectedYen + allocated.later.projectedYen - both.early.projectedYen - both.later.projectedYen, 300_000, "total current assets counted once");
const growing = compareDualGoalBudget({ ...input, grossAnnualPercent: 4, initialYen: 300_000, earlyInitialYen: 100_000 });
const noAssetsGrowing = compareDualGoalBudget({ ...input, grossAnnualPercent: 4 });
assert.equal(growing.early.projectedYen - noAssetsGrowing.early.projectedYen, Math.round(100_000 * 1.04 ** 2));
assert.equal(growing.later.projectedYen - noAssetsGrowing.later.projectedYen, Math.round(200_000 * 1.04 ** 4));
const shortage = compareDualGoalBudget({ ...input, monthlyBudgetYen: 50_000, earlyAllocationYen: 40_000 });
assert.equal(shortage.early.shortfallYen, 240_000);
assert.equal(shortage.later.shortfallYen, 960_000); // 2y at 10k, 2y at 50k = 1.44m
assert.throws(() => compareDualGoalBudget({ ...input, earlyAllocationYen: 110_000 }));
assert.throws(() => compareDualGoalBudget({ ...input, earlyYears: 4 }));
assert.throws(() => compareDualGoalBudget({ ...input, monthlyBudgetYen: Number.NaN }));
assert.throws(() => compareDualGoalBudget({ ...input, initialYen: 100_000, earlyInitialYen: 100_001 }));
assert.throws(() => compareDualGoalBudget({ ...input, initialYen: Number.NaN }));
console.log("Dual goal budget arithmetic: passed");
