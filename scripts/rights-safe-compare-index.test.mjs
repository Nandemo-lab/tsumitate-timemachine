import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

test("index, sitemap and guide links use exactly the rendered rights-safe comparison set", () => {
  const safe = read("lib/rights-safe-comparison-info.ts");
  const old = read("lib/compare-pages.ts");
  const slugs = [...safe.matchAll(/^  "([a-z0-9-]+)": \{/gm)].map(match => match[1]);
  const prior = [...old.matchAll(/^    slug: "([a-z0-9-]+)",/gm)].map(match => match[1]);
  assert.equal(slugs.length, 15);
  assert.deepEqual([...slugs].sort(), [...prior].sort());
  for (const file of ["app/sitemap.ts", "app/compare/page.tsx", "app/guide/[slug]/page.tsx"]) {
    const source = read(file);
    assert.match(source, /rightsSafeComparisonInfo/, file);
    assert.doesNotMatch(source, /@\/lib\/compare-pages|@\/lib\/simulation|@\/lib\/return-series/, file);
  }
  assert.doesNotMatch(safe, /monthlyReturn|observationCount|verifiedCagrSpec/);
  assert.match(read("scripts/compare-shared-series-boundary.mjs"), /lib\/rights-safe-comparison-info\.ts/);
});
