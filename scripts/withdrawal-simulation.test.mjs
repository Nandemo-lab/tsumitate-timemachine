import assert from "node:assert/strict";
import { build } from "esbuild";

const built = await build({ entryPoints: ["lib/withdrawal-simulation.ts"], bundle: true, format: "esm", platform: "node", write: false });
const { compareWithdrawalShockTiming, projectWithdrawal, sustainableMonthlyWithdrawal } = await import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString("base64")}`);

const base = { initialYen: 1_200_000, monthlyYen: 100_000, years: 1, annualReturnPercent: 0, annualInflationPercent: 0 };
assert.deepEqual(projectWithdrawal(base).shortfallMonth, null);
assert.equal(projectWithdrawal(base).endingBalance, 0);
assert.equal(projectWithdrawal(base).totalWithdrawn, 1_200_000);
assert.equal(projectWithdrawal({ ...base, monthlyYen: 100_001 }).shortfallMonth, 12);
assert.equal(sustainableMonthlyWithdrawal(base), 100_000);
assert.equal(projectWithdrawal({ ...base, annualInflationPercent: 2 }).shortfallMonth, 12);
assert.equal(projectWithdrawal({ ...base, initialYen: 0, monthlyYen: 1 }).shortfallMonth, 1);
assert.equal(projectWithdrawal({ ...base, annualReturnPercent: -10 }).shortfallMonth, 12);
assert.throws(() => projectWithdrawal({ ...base, years: 0 }), RangeError);
assert.throws(() => projectWithdrawal({ ...base, annualReturnPercent: Number.NaN }), RangeError);
const stressInputs = { ...base, initialYen: 2_000_000, monthlyYen: 30_000, years: 3, annualReturnPercent: 8 };
const stress = compareWithdrawalShockTiming(stressInputs);
assert.ok(stress.early.endingBalance < stress.late.endingBalance, "same returns ordered early/late differ during withdrawals");
assert.deepEqual(compareWithdrawalShockTiming(stressInputs, 8).early, projectWithdrawal(stressInputs));
assert.deepEqual(compareWithdrawalShockTiming(stressInputs, 8).late, projectWithdrawal(stressInputs));
assert.throws(() => compareWithdrawalShockTiming(base), RangeError);
assert.throws(() => compareWithdrawalShockTiming(stressInputs, Number.NaN), RangeError);
console.log("withdrawal-simulation: 14 checks passed");
