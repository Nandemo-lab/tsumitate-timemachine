import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { calculateFromYearDecision } from "../app/from/[year]/decision.ts";

const input = { startYear: 2019, startMonth: 1, endYear: 2020, endMonth: 12, monthlyYen: 30_000, pausedMonths: 2,
  actualPrincipalYen: null, actualBalanceYen: null, cashYen: 200_000, paymentYen: 500_000, reserveYen: 100_000, netSaleProceedsYen: 0 };

test("visitor-owned ledger keeps hypothetical principal separate from missing actual values", () => {
  const result = calculateFromYearDecision(input);
  assert.equal(result.months, 24);
  assert.equal(result.scheduledPrincipalYen, 660_000);
  assert.equal(result.actualDifferenceYen, null);
  assert.equal(result.requiredBeforeSaleYen, 400_000);
  assert.equal(result.requiredAfterSaleYen, 400_000);
});
test("verified balance and later proceeds never erase the purchase-day gap", () => {
  const result = calculateFromYearDecision({ ...input, actualPrincipalYen: 500_000, actualBalanceYen: 480_000, netSaleProceedsYen: 300_000 });
  assert.equal(result.actualDifferenceYen, -20_000);
  assert.equal(result.requiredBeforeSaleYen, 400_000);
  assert.equal(result.requiredAfterSaleYen, 100_000);
});
test("inconsistent or invented account records are rejected", () => {
  assert.throws(() => calculateFromYearDecision({ ...input, actualPrincipalYen: 500_000 }), RangeError);
  assert.throws(() => calculateFromYearDecision({ ...input, actualPrincipalYen: 500_000, actualBalanceYen: 480_000, netSaleProceedsYen: 500_000 }), RangeError);
  assert.throws(() => calculateFromYearDecision({ ...input, endYear: 2018 }), RangeError);
});
test("six rendered year pages remain held without historical rankings or OG returns", () => {
  const sitemapSource = readFileSync("app/sitemap.ts", "utf8");
  assert.doesNotMatch(sitemapSource, /fromYearPages|url: `\$\{BASE_URL\}\/from\//);
  for (let year = 2019; year <= 2024; year++) {
    const html = readFileSync(`.next/server/app/from/${year}.html`, "utf8");
    assert.match(html, /<meta name="robots" content="noindex, follow"/);
    assert.doesNotMatch(html, /rel="canonical"|data-ranked-fund-id|data-ranked-count|data-winner-fund-id|api\/og\?fund=/);
    assert.match(html, /実際の拠出元本/);
    assert.match(html, /売却入金前に予備費/);
  }
});
