import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { inventoryReleaseRoutes } from "./release-route-inventory.mjs";

test("keeps reviewed 98+39 separate from extra built routes and blocks publication", () => {
  const dir = mkdtempSync(join(tmpdir(), "release-inventory-"));
  try {
    const existingPaths = Array.from({ length: 98 }, (_, i) => `/existing-${i}`);
    const newPaths = Array.from({ length: 39 }, (_, i) => `/tools/reviewed-${i}`);
    const all = [...existingPaths, ...newPaths, "/tools/not-reviewed"];
    const routes = {};
    for (const path of all) {
      routes[path] = { routeType: "page", compute: "static" };
      const stem = path.slice(1);
      mkdirSync(dirname(join(dir, `${stem}.html`)), { recursive: true });
      writeFileSync(join(dir, `${stem}.html`), `<meta name="robots" content="${path.endsWith("not-reviewed") ? "noindex,follow" : "index,follow"}"><link rel="canonical" href="https://example.com${path}">`);
      writeFileSync(join(dir, `${stem}.rsc`), "ok");
    }
    const result = inventoryReleaseRoutes({ existingPaths, newPaths, blocked: true, releaseAllowed: false }, { routes }, dir);
    assert.deepEqual(result.errors, []);
    assert.deepEqual(result.counts, { staticRoutes: 138, existing: 98, proposed: 39, unreleased: 1, excludedIndexableOrUnspecified: 0 });
    assert.equal(result.unreleasedRoutes[0].path, "/tools/not-reviewed");
    assert.equal(result.releaseAllowed, false);
    delete routes["/tools/reviewed-0"];
    const missing = inventoryReleaseRoutes({ existingPaths, newPaths, blocked: true, releaseAllowed: false }, { routes }, dir);
    assert.match(missing.errors.join(" "), /fixed paths absent/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
