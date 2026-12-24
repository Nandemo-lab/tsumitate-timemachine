import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:3000";
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [375, 390, 430, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 850 } });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    const response = await page.goto(`${origin}/tools/receipt-delay-stress`, { waitUntil: "networkidle" });
    assert.equal(response?.status(), 200);
    assert.match(await page.title(), /入金が遅れた場合/);
    assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex/);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://tsumitate-timemachine.com/tools/receipt-delay-stress");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${width}px overflow`);
    assert.equal(await page.locator("table tbody tr").count(), 8);
    assert.equal(await page.getByText("予備費を守るため初月に追加する現金：170,000円").count(), 1);
    await page.getByLabel("予定入金月（開始から何か月目）").fill("6");
    assert.ok(await page.getByText("予備費を守るため初月に追加する現金：180,000円").count() >= 1);
    await page.getByLabel("予定入金月（開始から何か月目）").fill("9");
    assert.match(await page.locator('main [role="alert"]').innerText(), /範囲内の整数/);
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally { await browser.close(); }
