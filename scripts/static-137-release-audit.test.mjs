import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { auditStatic137Release } from "./static-137-release-audit.mjs";

function fixture() {
  const root = mkdtempSync(join(tmpdir(), "static-137-audit-"));
  const assets = join(root, "assets");
  mkdirSync(assets);
  const existingPaths = ["/", ...Array.from({ length: 97 }, (_, index) => `/old-${index}`)];
  const newPaths = Array.from({ length: 39 }, (_, index) => `/new-${index}`);
  const paths = [...existingPaths, ...newPaths];
  const manifest = join(root, "manifest.json");
  const routeMap = join(root, "routes.json");
  const wrangler = join(root, "wrangler.jsonc");
  writeFileSync(manifest, JSON.stringify({ origin: "https://tsumitate-timemachine.com", blocked: true, existingPaths, newPaths }));
  writeFileSync(routeMap, JSON.stringify(paths));
  writeFileSync(wrangler, JSON.stringify({ main: "isolated-preview-worker.mjs", assets: { directory: "./assets" } }));
  writeFileSync(join(root, "isolated-preview-worker.mjs"), "if (!knownStaticRoutes.has(pathname)) return new Response('', { status: 404 });\n");
  for (const path of paths) {
    const stem = path === "/" ? "index" : path.slice(1);
    for (const suffix of ["html", "rsc"]) writeFileSync(join(assets, `${stem}.${suffix}`), `route ${path}`);
  }
  writeFileSync(join(assets, "sitemap.xml"), paths.map((path) =>
    `<loc>https://tsumitate-timemachine.com${path}</loc>`).join(""));
  return { root, assets, manifest, routeMap, wrangler };
}

test("only the exact blocked 98+39 output passes artifact integrity; it never authorizes release", () => {
  const item = fixture();
  try {
    const result = auditStatic137Release(item);
    assert.equal(result.valid, true);
    assert.equal(result.releaseAllowed, false);
    assert.equal(result.fixedRoutes, 137);
  } finally { rmSync(item.root, { recursive: true, force: true }); }
});

test("an extra route, a server chunk, and historical marker bytes are rejected", () => {
  const item = fixture();
  try {
    writeFileSync(join(item.assets, "unapproved.html"), "extra");
    mkdirSync(join(item.assets, "server/chunks"), { recursive: true });
    writeFileSync(join(item.assets, "server/chunks/7116.js"), "observationCount monthlyReturn");
    const result = auditStatic137Release(item);
    assert.equal(result.valid, false);
    assert.ok(result.failures.some((failure) => failure.includes("Unlisted route")));
    assert.ok(result.failures.some((failure) => failure.includes("Server or raw ledger")));
    assert.ok(result.failures.some((failure) => failure.includes("Historical series marker")));
  } finally { rmSync(item.root, { recursive: true, force: true }); }
});

test("route map drift, unblocked manifest, and a different Worker entry fail closed", () => {
  const item = fixture();
  try {
    writeFileSync(item.routeMap, JSON.stringify(["/"]));
    const fixed = JSON.parse(readFileSync(item.manifest, "utf8"));
    fixed.blocked = false;
    writeFileSync(item.manifest, JSON.stringify(fixed));
    writeFileSync(item.wrangler, JSON.stringify({ main: ".open-next/worker.js", assets: { directory: "./assets" } }));
    const result = auditStatic137Release(item);
    assert.equal(result.valid, false);
    assert.ok(result.failures.some((failure) => failure.includes("Worker entry")));
    assert.ok(result.failures.some((failure) => failure.includes("blocked")));
    assert.ok(result.failures.some((failure) => failure.includes("route map")));
  } finally { rmSync(item.root, { recursive: true, force: true }); }
});
