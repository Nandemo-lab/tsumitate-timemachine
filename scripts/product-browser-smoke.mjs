import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = process.env.PRODUCT_BROWSER_ORIGIN || "http://127.0.0.1:4179";
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 850 } });
    // Never request a third-party URL or click an advertising/analytics link.
    await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    await page.goto(`${origin}/tools/product-check/`, { waitUntil: "networkidle" });
    assert.match(await page.title(), /全世界株/);
    assert.equal(await page.locator("table tbody tr").count(), 7);
    assert.match(await page.locator("table tbody tr").nth(4).innerText(), /Morningstar US Total Market/);
    assert.match(await page.locator("table tbody tr").nth(6).innerText(), /対象商品を未選定/);
    assert.equal(await page.locator("meta[name='robots']").getAttribute("content").then(s => s.includes("noindex")), true);
    assert.ok((await page.locator("a[href*='msci.com']").count()) > 0);
    assert.ok((await page.locator("a[href*='vanguard.com']").count()) > 0);
    assert.ok(await page.locator("a[href^='/tools/compare-plans']").count());
    assert.ok(await page.locator("a[href^='/tools/fee-impact']").count());
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 1), `product check overflow ${width}px`);
    for (const slug of ["orukan", "sp500", "nasdaq100", "fangplus", "vti"]) {
      await page.goto(`${origin}/fund/${slug}/`, { waitUntil: "networkidle" });
      await page.getByRole("heading", { name: "この商品の指数・通貨・費用を分けて読む" }).waitFor();
      assert.ok(await page.getByRole("link", { name: "運用会社の商品資料" }).count());
      assert.ok(await page.getByRole("link", { name: "実績を使わない3計画比較" }).count());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 1), `${slug} overflow ${width}px`);
      if (slug === "vti") assert.match(await page.locator("main, body").first().innerText(), /Morningstar US Total Market Index/);
    }
    await page.goto(`${origin}/guide/historical-fund-compare-common-period/`, { waitUntil: "networkidle" });
    assert.ok(await page.getByRole("heading", { name: /オルカンとS&P500の過去積立比較/ }).count());
    assert.ok(await page.locator("a[href='/tools/product-check']").count());
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 1), `historical guide overflow ${width}px`);
    await page.goto(`${origin}/simulate/sp500/2020/?amount=40000`, { waitUntil: "networkidle" });
    await page.locator("#simulation-detail").waitFor({ state: "visible" });
    assert.match(await page.locator("#simulation-detail").innerText(), /毎月4万円/);
    assert.ok(await page.getByText("収録最終月の評価額").count());
    assert.ok(await page.locator("a[href='/guide/historical-contribution-return-vs-cagr']").count());
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 1), `historical simulation overflow ${width}px`);
    await page.close();
  }
  console.log("Product browser smoke passed: 7 categories, 5 fund pages, historical guide and simulation at phone and desktop widths; no outbound requests");
} finally { await browser.close(); }
