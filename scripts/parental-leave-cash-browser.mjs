import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:3000";
const browser = await chromium.launch({ headless: true });
await mkdir("parental-leave-cash-evidence", { recursive: true });
try {
  for (const width of [375, 390, 430, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 850 }, deviceScaleFactor: 1 });
    const pageErrors = [];
    page.on("pageerror", error => pageErrors.push(error.message));
    await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    const response = await page.goto(`${origin}/tools/parental-leave-cash`, { waitUntil: "networkidle" });
    assert.equal(response?.status(), 200);
    assert.match(await page.title(), /育休中の収入減と積立維持・減額・休止を比較/);
    assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex/);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),
      "https://tsumitate-timemachine.com/tools/parental-leave-cash");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${width}px horizontal overflow`);
    assert.match(await page.locator("main").innerText(), /全期間で同じ額を積み立てる場合/);
    assert.match(await page.locator("main").innerText(), /積立を維持・減額・休止する三案/);
    await page.getByLabel("収入減少中の積立額（減額案・万円）").fill("2");
    await page.locator("details").nth(1).click();
    assert.match(await page.locator("main").innerText(), /減額案 20,000円/);
    await page.getByLabel("収入減少中の積立額（減額案・万円）").fill("0");
    await page.getByLabel("普段の毎月積立額（万円）").fill("0");
    assert.match(await page.locator("main").innerText(), /期間中に差し引く積立額：0円/);
    await page.getByLabel("収入減少の開始月").first().fill("13");
    assert.match(await page.locator("main p[role=alert]").innerText(), /休業期間と一時項目/);
    assert.deepEqual(pageErrors, []);
    await page.screenshot({ path: `parental-leave-cash-evidence/${width}.png`, fullPage: true });
    await page.close();
  }
} finally { await browser.close(); }
