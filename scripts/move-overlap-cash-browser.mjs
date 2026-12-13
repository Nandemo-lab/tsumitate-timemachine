import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:3000";
const browser = await chromium.launch({ headless: true });
await mkdir("move-overlap-cash-evidence", { recursive: true });
try {
  for (const width of [375, 390, 430, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 850 }, deviceScaleFactor: 1 });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    const response = await page.goto(`${origin}/tools/move-overlap-cash`, { waitUntil: "networkidle" });
    assert.equal(response?.status(), 200);
    assert.match(await page.title(), /引越し前後の二重家賃と住宅ローン/);
    assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex/);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),
      "https://tsumitate-timemachine.com/tools/move-overlap-cash");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${width}px overflow`);
    assert.match(await page.locator("main").innerText(), /旧居家賃と新居住居費を同時に払う月：2か月/);
    await page.getByLabel("旧居家賃を最後に払う月（0なら支払なし）（か月目）").fill("2");
    assert.match(await page.locator("main").innerText(), /旧居家賃と新居住居費を同時に払う月：1か月/);
    await page.getByLabel("旧居家賃を最後に払う月（0なら支払なし）（か月目）").fill("3");
    await page.getByLabel("確定した敷金返金の月（か月目）").fill("3");
    assert.match(await page.locator('main p[role="alert"]').innerText(), /返金は旧家賃の最終月より後/);
    await page.getByLabel("確定した敷金返金の月（か月目）").fill("4");
    await page.locator("details").first().click();
    assert.match(await page.locator("main").innerText(), /340,000円/);
    assert.deepEqual(errors, []);
    await page.screenshot({ path: `move-overlap-cash-evidence/${width}.png`, fullPage: true });
    await page.close();
  }
} finally { await browser.close(); }
