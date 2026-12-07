import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:3000";
const browser = await chromium.launch({ headless: true });
try {
  for (const slug of ["parental-leave-restart", "two-education-deadlines", "early-retirement-handoff"]) {
    for (const width of [375, 390, 430, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 850 } });
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
      const response = await page.goto(`${origin}/tools/scenario/${slug}`, { waitUntil: "networkidle" });
      assert.equal(response?.status(), 200);
      assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex/);
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),
        `https://tsumitate-timemachine.com/tools/scenario/${slug}`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${slug}: ${width}px overflow`);
      const panel = page.getByRole("heading", { name: "自分の家計現金で、この二案を検算する" }).locator("..");
      assert.equal(await panel.locator("h4").count(), 2);
      await panel.getByLabel("開始時の使える現金").fill("0");
      assert.ok(await panel.getByText("開始時点", { exact: true }).count() >= 2);
      await panel.getByLabel("開始時の使える現金").fill("-1");
      assert.match(await panel.locator('[role="alert"]').innerText(), /期間1〜360か月/);
      assert.deepEqual(errors, []);
      await page.close();
    }
  }
} finally { await browser.close(); }
