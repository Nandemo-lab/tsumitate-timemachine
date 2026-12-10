import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const phase = await readFile(new URL("../lib/planning-guides-phase80-enrich.ts", import.meta.url), "utf8");
const registry = await readFile(new URL("../lib/guide-pages.ts", import.meta.url), "utf8");

const targets = [
  "existing-assets-and-new-deposits",
  "emergency-reserve-before-plan",
  "goal-gap-monthly-budget",
  "withdrawal-cash-buffer",
  "nav-fee-double-count",
];

test("five existing guides receive calculation-transparency sections", () => {
  for (const slug of targets) assert.match(phase, new RegExp(`\\"${slug}\\": \\{`), slug);
  assert.match(registry, /enrichPhase80CalculationTransparency/);
  assert.match(registry, /\.map\(enrichPhase80CalculationTransparency\)/);
});

test("examples disclose boundaries and cite official sources", () => {
  assert.match(phase, /架空に/);
  assert.match(phase, /保証/);
  assert.match(phase, /二重計上/);
  assert.match(phase, /金融庁/);
  assert.match(phase, /投資信託協会/);
  assert.match(phase, /日本年金機構/);
  assert.doesNotMatch(phase, /第三者.*系列|将来の成功確率/);
});
