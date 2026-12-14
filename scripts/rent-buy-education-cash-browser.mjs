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
    const response = await page.goto(`${origin}/tools/rent-buy-education-cash`, { waitUntil: "networkidle" });
    assert.equal(response?.status(), 200);
    assert.match(await page.title(), /教育費が重なる時期/);
    assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex/);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),
      "https://tsumitate-timemachine.com/tools/rent-buy-education-cash");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${width}px overflow`);
    assert.equal(await page.locator("details").count(), 24);
    await page.getByLabel("教育費1の支払月").fill("1");
    await page.locator("details").first().locator("summary").getByText(/教育費 1,200,000円/).waitFor();
    await page.getByLabel("教育費1の支払月").fill("61");
    assert.match(await page.locator('[role="alert"]').innerText(), /期間1〜60か月/);
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally { await browser.close(); }
