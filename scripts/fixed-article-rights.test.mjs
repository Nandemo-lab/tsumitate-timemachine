import { readFile } from "node:fs/promises";
import { test } from "node:test";
import assert from "node:assert/strict";

const read = (file) => readFile(new URL(`../${file}`, import.meta.url), "utf8");
const slugs = ["orukan-vs-sp500", "sp500-vs-nasdaq100", "vti-vs-orukan", "schd-vs-vym", "schd-vs-sp500"];

test("five fixed production articles separate principal and product decisions from historical series", async () => {
  const ledger = await read("docs/business-release-route-ledger-2026-11-28.csv");
  const component = await read("components/articles/PrincipalDecision.tsx");
  assert.match(component, /count \* monthlyYen/);
  assert.match(component, /href="\/tools\/goal-cost"/);
  assert.doesNotMatch(component, /@\/lib\/(funds|simulation|return-series)|monthlyReturn|finalValue|profit/);
  for (const slug of slugs) {
    assert.match(ledger, new RegExp(`^/articles/${slug},`, "m"), `missing fixed article ${slug}`);
    const article = await read(`content/articles/${slug}.tsx`);
    assert.doesNotMatch(article, /\bsimulate\(|<SimCard|formatAnnualReturn\(|@\/lib\/simulation/);
    assert.match(article, /href="\/compare\//, `product decision link missing ${slug}`);
    assert.match(article, /formatExpenseRatio\(/, `official fee comparison missing ${slug}`);
    assert.match(article, /<PrincipalDecision/, `first-party contribution decision missing ${slug}`);
  }
});
