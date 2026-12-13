import test from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";

const bundle = await build({ entryPoints: ["lib/nisa-next-year-reuse.ts"], bundle: true,
  platform: "node", format: "esm", write: false });
const { calculateNisaNextYearReuse } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString("base64")}`);
const limits = { tsumitateAnnual: 1_200_000, growthAnnual: 2_400_000,
  lifetimeTotal: 18_000_000, lifetimeGrowthOnly: 12_000_000 };
const input = { openingHeldTotalYen: 17_000_000, openingHeldGrowthYen: 11_000_000,
  firstYearBuyTsumitateYen: 500_000, firstYearBuyGrowthYen: 100_000,
  firstYearSellTsumitateBookYen: 700_000, firstYearSellGrowthBookYen: 300_000,
  nextYearMonthlyTsumitateYen: 100_000, nextYearMonthlyGrowthYen: 100_000,
  nextYearPurchaseMonths: 12 };

// Independent month-by-month ledger, intentionally not using the product's
// annual allocation function or its output for expected values.
function oracle(totalAtStart, growthAtStart, monthlyT, monthlyG, months, growthFirst) {
  let total = totalAtStart, growth = growthAtStart, boughtT = 0, boughtG = 0;
  const rows = [];
  for (let month = 1; month <= months; month++) {
    let t = 0, g = 0;
    const buyT = () => { t = Math.min(monthlyT, limits.tsumitateAnnual - boughtT, limits.lifetimeTotal - total); total += t; boughtT += t; };
    const buyG = () => { g = Math.min(monthlyG, limits.growthAnnual - boughtG,
      limits.lifetimeGrowthOnly - growth, limits.lifetimeTotal - total); total += g; growth += g; boughtG += g; };
    if (growthFirst) { buyG(); buyT(); } else { buyT(); buyG(); }
    rows.push({ month, tsumitateYen: t, growthYen: g, outsideRoomYen: monthlyT + monthlyG - t - g });
  }
  return { months: rows, acceptedTsumitateYen: boughtT, acceptedGrowthYen: boughtG,
    outsideRoomYen: rows.reduce((sum, row) => sum + row.outsideRoomYen, 0) };
}

test("sale restores book-cost room next year, capped separately by annual limits", () => {
  const result = calculateNisaNextYearReuse(input, limits);
  assert.equal(result.beforeSaleTotalYen, 17_600_000);
  assert.equal(result.yearEndHeldTotalYen, 16_600_000);
  assert.equal(result.yearEndHeldGrowthYen, 10_800_000);
  for (const [name, startTotal, startGrowth] of [
    ["withoutSale", 17_600_000, 11_100_000], ["withSale", 16_600_000, 10_800_000],
  ]) {
    for (const [priority, first] of [["tsumitateFirst", false], ["growthFirst", true]]) {
      assert.deepEqual(result[name][priority], oracle(startTotal, startGrowth, 100_000, 100_000, 12, first));
    }
  }
  assert.equal(result.withSale.tsumitateFirst.acceptedTsumitateYen + result.withSale.tsumitateFirst.acceptedGrowthYen, 1_400_000);
  assert.equal(result.withoutSale.tsumitateFirst.acceptedTsumitateYen + result.withoutSale.tsumitateFirst.acceptedGrowthYen, 400_000);
});

test("a sale cannot enable a buy before the next calendar year", () => {
  assert.throws(() => calculateNisaNextYearReuse({ ...input, openingHeldTotalYen: 18_000_000,
    firstYearBuyTsumitateYen: 1, firstYearBuyGrowthYen: 0,
    firstYearSellTsumitateBookYen: 1_000_000, firstYearSellGrowthBookYen: 0 }, limits), RangeError);
});

test("same-year sold book cost restores only lifetime room, not next-year annual room", () => {
  const result = calculateNisaNextYearReuse({ ...input,
    openingHeldTotalYen: 18_000_000, openingHeldGrowthYen: 12_000_000,
    firstYearBuyTsumitateYen: 0, firstYearBuyGrowthYen: 0,
    firstYearSellTsumitateBookYen: 0, firstYearSellGrowthBookYen: 4_000_000,
    nextYearMonthlyTsumitateYen: 0, nextYearMonthlyGrowthYen: 400_000 }, limits);
  assert.equal(result.withSale.tsumitateFirst.acceptedGrowthYen, 2_400_000);
  assert.equal(result.withSale.tsumitateFirst.outsideRoomYen, 2_400_000);
});

test("one-yen release and inconsistent category sales", () => {
  const result = calculateNisaNextYearReuse({ ...input,
    openingHeldTotalYen: 18_000_000, openingHeldGrowthYen: 12_000_000,
    firstYearBuyTsumitateYen: 0, firstYearBuyGrowthYen: 0,
    firstYearSellTsumitateBookYen: 1, firstYearSellGrowthBookYen: 0,
    nextYearMonthlyTsumitateYen: 1, nextYearMonthlyGrowthYen: 0,
    nextYearPurchaseMonths: 1 }, limits);
  assert.equal(result.withoutSale.tsumitateFirst.acceptedTsumitateYen, 0);
  assert.equal(result.withSale.tsumitateFirst.acceptedTsumitateYen, 1);
  assert.throws(() => calculateNisaNextYearReuse({ ...input,
    firstYearSellTsumitateBookYen: 7_000_000 }, limits), RangeError);
  assert.throws(() => calculateNisaNextYearReuse({ ...input,
    nextYearPurchaseMonths: 13 }, limits), RangeError);
});
