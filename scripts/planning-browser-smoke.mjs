import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = process.env.PLANNING_BROWSER_ORIGIN || "http://127.0.0.1:4178";
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [375, 390, 430]) {
    const page = await browser.newPage({ viewport: { width, height: 812 }, deviceScaleFactor: 1 });
    // No third-party calls or analytics events from the browser test.
    await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    await page.goto(`${origin}/tools/compare-plans/`, { waitUntil: "networkidle" });
    assert.match(await page.title(), /積立を続ける・減額・休止/);
    assert.equal(await page.locator("input[type=number]").count(), 17);
    await page.getByRole("button", { name: "同じ条件で比較する" }).click();
    await page.getByRole("heading", { name: "期間末の比較" }).waitFor();
    assert.match(await page.getByRole("status").innerText(), /積立元本/);
    assert.match(await page.getByRole("link", { name: "この数値条件の共有URLを開く" }).getAttribute("href"), /aMonthly=50000/);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert.ok(overflow <= 1, `compare page overflow ${overflow}px at ${width}px`);
    for (const route of ["scenario/equal-principal-timing", "scenario/expense-peak-pause", "scenario/negative-rate-stress"]) {
      await page.goto(`${origin}/tools/${route}/`, { waitUntil: "networkidle" });
      assert.ok((await page.locator("h1").innerText()).length > 15);
      assert.equal(await page.locator("table tbody tr").count(), 2);
      assert.ok((await page.locator("a[href*='/tools/compare-plans']").count()) > 0);
      const horizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert.ok(horizontalOverflow <= 1, `${route} overflow ${horizontalOverflow}px at ${width}px`);
    }
    await page.close();
  }
  console.log("Browser planning smoke passed: 3 phone widths, calculation/share, 3 decision guides; no external requests");
} finally { await browser.close(); }
