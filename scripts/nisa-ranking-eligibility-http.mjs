import assert from "node:assert/strict";

const origin = process.argv[2];
assert.ok(origin && /^https?:\/\//.test(origin), "Pass the built site's HTTP origin");
const response = await fetch(new URL("/ranking/nisa", origin), { redirect: "manual" });
assert.equal(response.status, 200, "published-route candidate should render successfully");
const html = await response.text();
for (const [label, pattern] of [
  ["Financial Services Agency tsumitate list", /href="https:\/\/www\.fsa\.go\.jp\/policy\/nisa2\/products\/index\.html"/],
  ["IMAJ domestic fund and ETF list", /href="https:\/\/www\.imaj\.or\.jp\/find\/nisa_growth_productslist\/"/],
  ["JPX overseas ETF list", /href="https:\/\/www\.jpx\.co\.jp\/equities\/products\/etfs\/issues\/01\.html"/],
  ["visible FAQ", /よくある質問：つみたて投資枠の対象商品なら、成長投資枠でも買えますか/],
  ["separate list scope", /国内籍の投信・ETF等は資産運用業協会、東証上場の外国ETF等は日本取引所グループ/],
  ["latest reviewed date", /ページ更新日：2026-12-14/],
  ["self canonical", /<link rel="canonical" href="https:\/\/tsumitate-timemachine\.com\/ranking\/nisa"/],
]) {
  assert.match(html, pattern, label);
}
assert.doesNotMatch(html, /<meta name="robots" content="noindex/, "the already-indexable NISA route must remain indexable");
console.log("PASS: /ranking/nisa real HTTP renders separate official eligibility sources, scoped FAQ, and the existing SEO boundary");
