import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:3000";
const browser = await chromium.launch({ headless: true });
await mkdir("housing-purchase-cash-evidence", { recursive: true });
try {
  for (const width of [375, 390, 430, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 850 }, deviceScaleFactor: 1 });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    const response = await page.goto(`${origin}/tools/housing-purchase-cash`, { waitUntil: "networkidle" });
    assert.equal(response?.status(), 200);
    assert.match(await page.title(), /住宅購入後の手元現金と月返済/);
    assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex/);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),
      "https://tsumitate-timemachine.com/tools/housing-purchase-cash");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${width}px overflow`);
    assert.match(await page.locator("main").innerText(), /頭金と諸費用を払った直後の現金/);
    await page.getByLabel("頭金（万円）").fill("800");
    assert.match(await page.locator("main").innerText(), /借入元本：42,000,000円/);
    await page.getByLabel("頭金（万円）").fill("6000");
    assert.match(await page.locator("main p[role=alert]").innerText(), /入力範囲/);
    assert.deepEqual(errors, []);
    await page.screenshot({ path: `housing-purchase-cash-evidence/${width}.png`, fullPage: true });
    await page.close();
  }
} finally { await browser.close(); }
