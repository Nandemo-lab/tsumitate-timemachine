import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { auditStatic137Release, historicalDerivedClaim } from "./static-137-release-audit.mjs";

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

test("derived historical figures block release even when no raw ledger markers are bundled", () => {
  const item = fixture();
  try {
    writeFileSync(join(item.assets, "old-1.html"),
      "<h2>積立シミュレーション比較</h2><p>評価額 504万円</p><p>利益 +261万円</p>");
    writeFileSync(join(item.assets, "old-2.html"),
      "<dt>共通期間の年率リターン（CAGR）</dt><dd>+12.34%</dd>");
    writeFileSync(join(item.assets, "old-3.html"),
      "<h2>元本割れ月数</h2><p>5か月</p>");
    writeFileSync(join(item.assets, "old-4.html"),
      "<p>分配金再投資基準価額が13,288から13,641へ変化</p>");
    writeFileSync(join(item.assets, "old-5.html"),
      "<h2>過去の積立シミュレーションで比較</h2><p>元本 243万円</p><p>評価額 504万円</p>");
    writeFileSync(join(item.assets, "old-6.html"),
      "<h2>もし2020年から積み立てていたら？</h2><p>利益 +229万円</p><p>期間末評価額 472万円</p>");
    writeFileSync(join(item.assets, "old-7.html"),
      "<p>積立タイムマシン実績データ 利益 +261万円（+107.7%）元本243万円 評価額504万円</p>");
    const report = auditStatic137Release(item);
    assert.equal(report.valid, false);
    assert.equal(report.failures.filter(failure => failure.includes("Uncleared historical derivative")).length, 7);
    assert.equal(report.releaseAllowed, false);
    assert.equal(historicalDerivedClaim("想定年率4%の評価額は利用者が入力した条件による"), null);
  } finally { rmSync(item.root, { recursive: true, force: true }); }
});

test("a historical derivative hidden only in Flight/RSC fails the same release gate", () => {
  const item = fixture();
  try {
    // Synthetic claims only. Do not copy actual third-party observations into
    // a fixture, CI artifact, or newly served route.
    writeFileSync(join(item.assets, "old-1.rsc"),
      JSON.stringify("過去の積立シミュレーションで比較 元本 200万円 評価額 230万円"));
    writeFileSync(join(item.assets, "old-2.rsc"),
      `1:["${[..."元本割れ月数"].map(char => `\\u${char.charCodeAt(0).toString(16)}`).join("")}", "5か月"]`);
    const report = auditStatic137Release(item);
    assert.equal(report.valid, false);
    assert.equal(report.releaseAllowed, false);
    assert.equal(report.failures.filter(failure => failure.includes("Uncleared historical derivative")).length, 2);
    assert.equal(historicalDerivedClaim('1:["想定年率4%の評価額 230万円"]'), null);
  } finally { rmSync(item.root, { recursive: true, force: true }); }
});
