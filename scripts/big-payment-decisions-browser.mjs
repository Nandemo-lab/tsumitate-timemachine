import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:3000";
const browser = await chromium.launch({ headless: true });
await mkdir("big-payment-decisions-evidence", { recursive: true });
try {
  for (const width of [375, 390, 430, 1440]) {
    for (const slug of ["tuition-payment-choice", "mortgage-refinance-cash"]) {
      const page = await browser.newPage({ viewport: { width, height: 850 }, deviceScaleFactor: 1 });
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
      const response = await page.goto(`${origin}/tools/${slug}`, { waitUntil: "networkidle" });
      assert.equal(response?.status(), 200);
      assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex/);
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),
        `https://tsumitate-timemachine.com/tools/${slug}`);
      if (slug === "tuition-payment-choice") {
        assert.match(await page.title(), /学校の一括納付と分割納付/);
        assert.match(await page.locator("main").innerText(), /分割案の総支払額との差：50,000円多い/);
        await page.getByLabel("一括案の残り納付額（万円）").fill("100");
        assert.match(await page.locator("main").innerText(), /150,000円少ない/);
        await page.getByLabel("返金額・時期が確定した預け金（未確定なら0）（万円）").fill("20");
        assert.match(await page.locator('main p[role="alert"]').innerText(), /返金は預け金以下/);
        await page.getByLabel("返金額・時期が確定した預け金（未確定なら0）（万円）").fill("0");
      } else {
        assert.match(await page.title(), /住宅ローン借換えの諸費用/);
        assert.match(await page.locator("main").innerText(), /最初の月：12か月目/);
        await page.getByLabel("借換案の月返済額（万円）").fill("13");
        assert.match(await page.locator("main").innerText(), /最初の月：期間中なし/);
        await page.getByLabel("借換案の月返済額（万円）").fill("9");
      }
      await page.locator("details").first().click();
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        `${slug} ${width}px horizontal overflow`);
      assert.deepEqual(errors, []);
      await page.screenshot({ path: `big-payment-decisions-evidence/${slug}-${width}.png`, fullPage: true });
      await page.close();
    }
  }
} finally { await browser.close(); }
