import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const phasePath = new URL("../lib/planning-guides-phase79-return-decisions.ts", import.meta.url);
const registryPath = new URL("../lib/guide-pages.ts", import.meta.url);
const guideRoutePath = new URL("../app/guide/[slug]/page.tsx", import.meta.url);
const source = await readFile(phasePath, "utf8");
const registry = await readFile(registryPath, "utf8");
const guideRoute = await readFile(guideRoutePath, "utf8");

const newSlugs = [
  "arithmetic-average-return-vs-compound-cagr",
  "fund-time-return-vs-personal-cashflow-return",
  "percentage-return-vs-yen-profit-goal-gap",
  "loss-percent-vs-required-recovery-gain",
];

test("phase 79 registers four distinct decision guides", () => {
  for (const slug of newSlugs) {
    assert.equal((source.match(new RegExp(`slug: \\"${slug}\\"`, "g")) ?? []).length, 1, slug);
  }
  assert.match(registry, /\.\.\.PHASE79_RETURN_DECISION_GUIDES/);
  assert.match(registry, /\.map\(enrichPhase79ReturnDecision\)/);
});

test("examples remain hypothetical and link to decision tools", () => {
  assert.match(source, /架空例/);
  assert.match(source, /商品実績ではありません/);
  assert.match(source, /\/tools\/own-data/);
  assert.match(source, /\/tools\/compare-plans/);
  assert.match(source, /金融庁：資産形成の基本/);
  assert.match(source, /Investor\.gov/);
});

test("five existing guides receive reciprocal decision links", () => {
  const targets = [
    "fund-annual-return-vs-monthly-savings-result",
    "monthly-return-order-and-savings",
    "paired-fund-win-but-goal-shortfall",
    "index-recovery-vs-savings-breakeven",
    "drawdown-index-vs-savings",
  ];
  for (const slug of targets) assert.match(source, new RegExp(`\\"${slug}\\": \\{`), slug);
});

test("related guide links fall back to the article h1 instead of an internal slug", () => {
  assert.match(guideRoute, /GUIDE_LABELS\[s\] \?\? relatedPage\?\.h1 \?\? s/);
  assert.doesNotMatch(guideRoute, /label: GUIDE_LABELS\[s\] \?\? s/);
});
