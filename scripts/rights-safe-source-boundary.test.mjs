import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { auditRightsSafeSources } from "./rights-safe-source-boundary.mjs";

test("reviewed route rejects a transitive historical ledger, but allows type-only dependencies", () => {
  const root = mkdtempSync(join(tmpdir(), "rights-boundary-"));
  const put = (name, text) => {
    mkdirSync(join(root, name, ".."), { recursive: true });
    writeFileSync(join(root, name), text);
  };
  try {
    put("app/tools/plan/page.tsx", 'import type { Metadata } from "@/lib/return-series";\nimport { calculate } from "@/lib/calculator";\n');
    put("lib/return-series.ts", "export type Metadata = string;\n");
    put("lib/calculator.ts", "export const calculate = () => 1;\n");
    assert.equal(auditRightsSafeSources(root, ["plan"]).historicalDependencyCount, 0);
    put("lib/calculator.ts", 'export { calculate } from "@/lib/return-series";\n');
    const blocked = auditRightsSafeSources(root, ["plan"]);
    assert.equal(blocked.historicalDependencyCount, 1);
    assert.deepEqual(blocked.leaks[0], ["app/tools/plan/page.tsx", "lib/calculator.ts", "lib/return-series.ts"]);
    put("lib/calculator.ts", 'export const calculate = () => import("@/data/verified/vt-monthly.json");\n');
    put("data/verified/vt-monthly.json", "{}\n");
    assert.equal(auditRightsSafeSources(root, ["plan"]).historicalDependencyCount, 1);
    put("lib/calculator.ts", "export const calculate = (name) => import(name);\n");
    assert.throws(() => auditRightsSafeSources(root, ["plan"]), /Nonliteral module load/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
