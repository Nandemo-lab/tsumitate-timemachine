import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:4177";
const browser = await chromium.launch({ headless: true });
await mkdir("payment-calendar-evidence", { recursive: true });
try {
  for (const width of [375, 390, 430, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 850 }, deviceScaleFactor: 1 });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    const response = await page.goto(`${origin}/tools/payment-calendar`, { waitUntil: "networkidle" });
    assert.equal(response?.status(), 200);
    assert.match(await page.title(), /支払月と現金不足/);
    assert.equal(await page.locator("link[rel=canonical]").getAttribute("href"), "https://tsumitate-timemachine.com/tools/payment-calendar");
    assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${width}px horizontal overflow`);
    assert.match(await page.locator("main").innerText(), /追加で先に必要な現金 220,000円/);
    const table = page.locator("table");
    assert.equal(await table.locator("tbody tr").count(), 12);
    if (width < 540) assert.ok(await table.evaluate(el => el.parentElement.scrollWidth > el.parentElement.clientWidth && getComputedStyle(el.parentElement).overflowX === "auto"), "table horizontal scroll");
    await page.locator("fieldset").last().getByRole("button", { name: "一件追加" }).click();
    await page.locator("fieldset").last().getByLabel("開始から何か月目").fill("6");
    await page.locator("fieldset").last().getByLabel("金額（円）").fill("250000");
    assert.match(await page.locator("main").innerText(), /未確定入金が指定月に実現した場合だけ[\s\S]*追加で先に必要な現金 0円/);
    // The first (confirmed-only) result must retain the original shortage.
    assert.match(await page.locator("main").innerText(), /確定済みの条件だけ[\s\S]*追加で先に必要な現金 220,000円/);
    await page.screenshot({ path: `payment-calendar-evidence/${width}.png`, fullPage: true });
    await page.locator("fieldset").last().getByLabel("開始から何か月目").fill("13");
    assert.match(await page.locator("main p[role=alert]").innerText(), /期間・月・金額/);
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally { await browser.close(); }
