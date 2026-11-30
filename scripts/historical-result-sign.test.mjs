import assert from "node:assert/strict";
import { formatSignedCurrency, formatSignedPercent } from "../lib/result-format.ts";
import { readFileSync } from "node:fs";

assert.equal(formatSignedCurrency(1_234_567), "+1,234,567円");
assert.equal(formatSignedCurrency(-12_345), "-12,345円");
assert.equal(formatSignedCurrency(0), "0円");
assert.equal(formatSignedPercent(12.34), "+12.3%");
assert.equal(formatSignedPercent(-4.56), "-4.6%");
assert.equal(formatSignedPercent(0), "0.0%");
assert.throws(() => formatSignedCurrency(Number.NaN), RangeError);

const simulation = readFileSync("app/simulate/[fund]/[year]/SimulationDetail.tsx", "utf8");
const hero = readFileSync("app/simulate/[fund]/[year]/SimulatePageClient.tsx", "utf8");
const metadata = readFileSync("app/simulate/[fund]/[year]/page.tsx", "utf8");
const verifiedSp500 = JSON.parse(readFileSync("data/verified/sp500-monthly.json", "utf8"));
const fallingMonth = verifiedSp500.observations.find(point => point.monthlyReturn < 0);
assert.ok(fallingMonth, "verified monthly series includes a loss scenario");
const oneMonthLoss = Math.round(30_000 * (1 + fallingMonth.monthlyReturn)) - 30_000;
assert.ok(oneMonthLoss < 0 && formatSignedCurrency(oneMonthLoss).startsWith("-"), "a real negative month renders as a loss");
for (const [name, source] of [["detail", simulation], ["hero", hero], ["metadata", metadata]]) {
  assert.ok(source.includes(name === "hero" ? "formatSignedCurrency(Math.round(n))" : "formatSignedCurrency(result.profit)"), `${name} has signed historical profit`);
  assert.ok(source.includes("formatSignedPercent(result.returnRate)"), `${name} has signed percentage`);
}
assert.ok(metadata.includes("CURRENT_YEAR}年${CURRENT_MONTH}月"), "metadata names data end month");
assert.ok(!simulation.includes("+{formatCurrency(result.profit)}"), "detail does not prefix loss with plus");
console.log("Historical result sign and period display: PASS");
