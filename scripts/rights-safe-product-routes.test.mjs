import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const fixed = JSON.parse(read("docs/operations/tsumitate-137-migration-manifest.json"));
const live = JSON.parse(read("docs/operations/phase-r-live-98-readonly-2026-12-08.json"));

const landings = ["orukan", "sp500", "nasdaq100", "vti", "vt"];
const products = ["orukan", "sp500", "nasdaq100", "schd", "vym", "vti", "fangplus"];

test("all 12 existing and fixed-137 product routes keep their history-free renderer", () => {
  const currentPaths = new Set(live.pages.map(page => page.path));
  const fixedPaths = new Set(fixed.existingPaths);
  for (const route of [...landings.map(slug => `/${slug}`), ...products.map(slug => `/fund/${slug}`)]) {
    assert.ok(currentPaths.has(route), `${route} missing in live-98 snapshot`);
    assert.ok(fixedPaths.has(route), `${route} missing in fixed-137 existing routes`);
  }
  assert.equal(live.pages.length, 98);
  assert.equal(fixed.existingPaths.length, 98);
  assert.equal(fixed.blocked, true);
  assert.equal(fixed.releaseAllowed, false);

  const landingRoute = read("app/[slug]/page.tsx");
  const detailRoute = read("app/fund/[slug]/page.tsx");
  assert.match(landingRoute, /permanentRedirect\("\/fund\/schd"\)/);
  assert.match(landingRoute, /return <RightsSafeFundLanding slug=\{slug\} \/>/);
  assert.match(detailRoute, /return <RightsSafeProductProfile slug=\{slug\} \/>/);
  for (const source of [landingRoute, detailRoute]) {
    assert.doesNotMatch(source, /@\/lib\/(?:simulation|return-series|compare-pages)|simulate\(/);
    assert.match(source, /notFound\(\)/);
    assert.match(source, /alternates: \{ canonical: url \}/);
    assert.match(source, /api\/og\?static=1/);
  }
  assert.match(read("app/[slug]/RightsSafeFundLanding.tsx"), /<RightsSafeAssumptionClient \/>/);
  assert.match(read("app/fund/[slug]/RightsSafeProductProfile.tsx"), /href="\/tools\/goal-cost"/);
});

test("guide formatting does not import a historical calculator only to print yen", () => {
  const guide = read("lib/planning-guides-phase14-content.ts");
  assert.match(guide, /from "\.\/currency-format"/);
  assert.doesNotMatch(guide, /from "\.\/simulation"|return-series|monthlyReturn/);
  assert.match(read("lib/simulation.ts"), /export \{ formatCurrency, formatCurrencyFull \} from "\.\/currency-format"/);
  assert.match(read("components/articles/ArticleBlocks.tsx"), /import \{ formatCurrency \} from "@\/lib\/currency-format"/);
});
