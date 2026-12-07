import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:3000";
const browser = await chromium.launch({ headless: true });
await mkdir("withdrawal-cash-bucket-evidence", { recursive: true });
try {
  for (const width of [375, 390, 430, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 850 }, deviceScaleFactor: 1 });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    const response = await page.goto(`${origin}/tools/withdrawal-cash-bucket`, { waitUntil: "networkidle" });
    assert.equal(response?.status(), 200);
    assert.match(await page.title(), /取り崩しの売却入金月と生活費/);
    assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex/);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),
      "https://tsumitate-timemachine.com/tools/withdrawal-cash-bucket");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${width}px overflow`);
    assert.match(await page.locator("main").innerText(), /下落なしと仮の下落を比較/);
    await page.getByLabel("売却代金が使える月（0なら売却なし）").fill("1");
    await page.locator("details").first().locator("summary").click();
    assert.match(await page.locator("details").first().innerText(), /売却から現金へ移した額：通常 2,000,000円/);
    await page.getByLabel("売却予定額（万円）").fill("0");
    assert.match(await page.locator("main p[role=alert]").innerText(), /月と金額の組/);
    assert.deepEqual(errors, []);
    await page.screenshot({ path: `withdrawal-cash-bucket-evidence/${width}.png`, fullPage: true });
    await page.close();
  }
} finally { await browser.close(); }
