import { readFile } from "node:fs/promises";
import { test } from "node:test";
import assert from "node:assert/strict";

const read = async (file) => readFile(new URL(`../${file}`, import.meta.url), "utf8");

test("published guide template does not calculate third-party historical returns", async () => {
  const template = await read("app/guide/[slug]/page.tsx");
  const content = await read("lib/guide-pages.ts");
  const productionRoutes = await read("docs/business-release-route-ledger-2026-11-28.csv");
  const guideRoutes = productionRoutes.split("\n").filter((line) => /^\/guide\/[^,]+,/.test(line));
  assert.ok(guideRoutes.length >= 40, "fixed production guide family is not present in release ledger");
  assert.match(template, /page\.simRows\.map/);
  assert.match(template, /months \* row\.amount/);
  assert.match(template, /card\.monthlyAmount \* 12/);
  assert.match(template, /評価額、利益、過去の商品の運用結果は含みません/);
  assert.equal((template.match(/href="\/tools\/goal-cost"/g) ?? []).length, 3, "all three guide CTA positions should link to the fixed candidate tool");
  assert.doesNotMatch(template, /href="\/tools\/monthly-budget-options"/);
  assert.doesNotMatch(template, /\bsimulate\(|\bresult\.(profit|finalValue|returnRate)|\br\.profit\b/);
  assert.doesNotMatch(content, /\bsimulate\(|formatAnnualReturn\(|nisaMonthly10kExample|continuationOrcanExample/);
  assert.match(content, /guideMonths\(2020, 1\) \* 10000/);
  assert.match(content, /guideMonths\(2020, 1\) \* 30000/);
  // The cards render only contribution count × monthly amount. A source label
  // must not promise historical performance or price movement in that card.
  const cards = [...content.matchAll(/simRows:\s*\[([\s\S]*?)\]/g)];
  assert.ok(cards.length >= 40, "expected the guide card inventory");
  for (const card of cards) {
    for (const [, label] of card[1].matchAll(/label:\s*"([^"]+)"/g)) {
      assert.doesNotMatch(label, /実績|価格変動/, `principal-only card label: ${label}`);
    }
  }
});
