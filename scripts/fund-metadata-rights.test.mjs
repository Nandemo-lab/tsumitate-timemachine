import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

test("product metadata cannot import or expose monthly ledgers as annual values", () => {
  const source = read("lib/funds.ts");
  assert.doesNotMatch(source, /verified-return-series|VERIFIED_ANNUAL_JPY_RETURNS|formatAnnualReturn/);
  assert.equal((source.match(/annualReturns:\s*\{\}/g) ?? []).length, 10);
  assert.doesNotMatch(read("lib/data/provider.ts"), /verified-return-series|return-series/);
});

test("comparison, product FAQs and planning guide use product decisions instead of annual figures", () => {
  for (const file of [
    "lib/compare-pages.ts", "lib/fund-seo.ts", "lib/fund-seo-pages.ts",
    "lib/planning-guides-phase14-content.ts", "scripts/new-article.mjs",
  ]) {
    assert.doesNotMatch(read(file), /formatAnnualReturn|VERIFIED_ANNUAL_JPY_RETURNS/, file);
  }
  assert.match(read("lib/compare-pages.ts"), /同日付の組入表/);
  assert.match(read("lib/planning-guides-phase14-content.ts"), /本人の各入金日/);
});
