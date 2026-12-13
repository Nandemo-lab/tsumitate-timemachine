import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = process.env.GUIDE_TEST_ORIGIN || "http://127.0.0.1:3000";
const route = "/guide/nisa-tsumitate-vs-seicho";
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const response = await page.goto(origin + route, { waitUntil: "domcontentloaded" });
  assert.equal(response?.status(), 200);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),
    "https://tsumitate-timemachine.com" + route);
  assert.equal(await page.locator('meta[name="robots"][content*="noindex"]').count(), 0);
  const text = await page.locator(".tm-editorial-page").textContent() || "";
  assert.ok(text.includes("国内籍の投資信託・ETF等は資産運用業協会の対象一覧"));
  assert.ok(text.includes("米国上場ETFを含む個別商品の購入可否は利用する証券会社"));
  for (const href of [
    "https://www.fsa.go.jp/policy/nisa2/products/",
    "https://www.imaj.or.jp/find/nisa_growth_productslist/",
  ]) assert.ok(await page.locator(`a[href="${href}"]`).count(), href);
  const faq = await page.locator('script[type="application/ld+json"]').evaluateAll(
    scripts => scripts.map(script => JSON.parse(script.textContent || "{}")).find(data => data["@type"] === "FAQPage"),
  );
  const answer = faq?.mainEntity?.find(item => item.name.includes("オルカンやS&P500はどちらの枠"))?.acceptedAnswer?.text || "";
  for (const phrase of ["金融庁の届出一覧", "資産運用業協会の対象商品一覧", "証券会社で両枠の取扱い"]) {
    assert.ok(answer.includes(phrase), `FAQ missing ${phrase}`);
  }
  console.log("NISA two-frame official source split verified in actual HTML and FAQ JSON-LD");
} finally {
  await browser.close();
}
