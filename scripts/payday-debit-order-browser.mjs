import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:4178";
const browser = await chromium.launch({ headless: true });
await mkdir("payday-debit-evidence", { recursive: true });
try {
  for (const width of [375, 390, 430, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 850 }, deviceScaleFactor: 1 });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    const response = await page.goto(`${origin}/tools/payday-debit-order`, { waitUntil: "networkidle" });
    assert.equal(response?.status(), 200);
    assert.match(await page.title(), /給与日と引落日/);
    assert.equal(await page.locator("link[rel=canonical]").getAttribute("href"), "https://tsumitate-timemachine.com/tools/payday-debit-order");
    assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${width}px horizontal overflow`);
    assert.match(await page.locator("main").innerText(), /50,000円不足/);
    assert.match(await page.locator("main").innerText(), /開始時点で追加[\s\S]*150,000円/);
    assert.equal(await page.locator("table tbody tr").count(), 7);
    if (width < 520) assert.ok(await page.locator("table").evaluate(el => el.parentElement.scrollWidth > el.parentElement.clientWidth && getComputedStyle(el.parentElement).overflowX === "auto"));
    await page.screenshot({ path: `payday-debit-evidence/${width}.png`, fullPage: true });
    await page.locator("fieldset").first().getByLabel("日（1〜28）").first().fill("31");
    assert.match(await page.locator("main p[role=alert]").innerText(), /期間は12か月以内/);
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally { await browser.close(); }
