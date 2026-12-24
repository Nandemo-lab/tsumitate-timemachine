import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = process.env.MORTGAGE_METHOD_TEST_ORIGIN || "http://127.0.0.1:3000";
const path = "/tools/mortgage-prepay-methods";
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  for (const width of [375, 390, 430, 1366]) {
    await page.setViewportSize({ width, height: 844 });
    const response = await page.goto(origin + path, { waitUntil: "domcontentloaded" });
    assert.equal(response?.status(), 200, `${width}: route`);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),
      "https://tsumitate-timemachine.com" + path);
    assert.match((await page.locator('meta[name="robots"]').getAttribute("content")) || "", /noindex/i);
    const title = await page.title();
    assert.match(title, /期間短縮型と返済額軽減型/);
    const initial = (await page.locator('section[aria-live="polite"]').textContent()) || "";
    for (const phrase of ["現金を残す", "返済額軽減型", "期間短縮型", "予備費を割る最初の月", "計算上の完済月"]) {
      assert.ok(initial.includes(phrase), `${width}: missing ${phrase}`);
    }
    const input = page.getByLabel(/今すぐ繰上返済する額/);
    await input.fill("100");
    const updated = (await page.locator('section[aria-live="polite"]').textContent()) || "";
    assert.notEqual(initial, updated, `${width}: recompute after editing`);
    assert.ok((await page.locator('a[href="https://www.jhf.go.jp/hensai/kuriage/index.html"]').count()) > 0);
    assert.ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= width + 1,
      `${width}: horizontal overflow`);
    const alerts = await page.locator('main [role="alert"]').allTextContents();
    assert.deepEqual(alerts, [], `${width}: unexpected alerts ${JSON.stringify(alerts)}`);
  }
  const old = await page.goto(origin + "/tools/mortgage-prepay-liquidity");
  assert.equal(old?.status(), 200);
  assert.ok(await page.locator(`a[href="${path}"]`).count() > 0, "incoming route from existing calculator");
  await page.getByLabel(/今すぐ繰上返済する額/).fill("0");
  const fee = page.getByLabel(/繰上返済の手数料/);
  await fee.fill("0.01");
  const oldError = page.locator('main article p[role="alert"]');
  await oldError.waitFor();
  assert.match((await oldError.textContent()) || "", /繰上返済額が0円の場合、手数料も0円/);
  await fee.fill("0");
  await page.getByRole("heading", { name: "現金を残す案と繰上返済する案" }).waitFor();
  assert.equal(await oldError.count(), 0, "zero prepayment and zero fee remains a valid reference");
  const xml = await (await page.request.get(origin + "/sitemap.xml")).text();
  assert.ok(!xml.includes(path), "new noindex tool must stay outside sitemap");
  console.log("Mortgage prepayment methods: 4 widths, real HTTP, changed input, noindex, canonical, inbound link and sitemap exclusion");
} finally {
  await browser.close();
}
