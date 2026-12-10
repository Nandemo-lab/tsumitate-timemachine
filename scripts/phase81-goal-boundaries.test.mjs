import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const phase = await readFile(new URL("../lib/planning-guides-phase81-goal-boundaries.ts", import.meta.url), "utf8");
const registry = await readFile(new URL("../lib/guide-pages.ts", import.meta.url), "utf8");

const targets = [
  "education-retirement-budget-allocation",
  "temporary-expense-investment-plan",
  "housing-move-after-purchase",
  "withdrawal-transition-check",
  "withdrawal-balance-vs-cumulative-spending",
];

test("five existing goal guides receive boundary sections", () => {
  for (const slug of targets) assert.match(phase, new RegExp(`\\"${slug}\\": \\{`), slug);
  assert.match(registry, /enrichPhase81GoalBoundaries/);
  assert.match(registry, /\.map\(enrichPhase81GoalBoundaries\)/);
});

test("examples distinguish arithmetic, cash timing, costs and inflation", () => {
  assert.equal((phase.match(/架空に/g) ?? []).length, targets.length);
  assert.match(phase, /元本/);
  assert.match(phase, /運用益/);
  assert.match(phase, /費用/);
  assert.match(phase, /物価/);
  assert.match(phase, /二重計上|二重控除|足し戻しません/);
  assert.match(phase, /\/tools\/two-goals/);
  assert.match(phase, /\/tools\/compare-plans/);
  assert.match(phase, /\/tools\/withdrawal/);
});

test("official sources are cited without future-return claims", () => {
  assert.match(phase, /金融庁/);
  assert.match(phase, /日本学生支援機構/);
  assert.match(phase, /国土交通省/);
  assert.match(phase, /総務省統計局/);
  assert.match(phase, /日本年金機構/);
  assert.match(phase, /投資信託協会/);
  assert.doesNotMatch(phase, /将来の成功確率|必ず増える|元本保証/);
});
