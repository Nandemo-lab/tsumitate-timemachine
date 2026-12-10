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
    assert.equal(await page.locator("table tbody tr").count(), 8);
    assert.match(await page.locator("table tbody tr").nth(4).innerText(), /Morningstar US Total Market/);
    assert.match(await page.locator("table tbody tr").nth(5).innerText(), /SCHD.*原典未検証/s);
    assert.match(await page.locator("table tbody tr").nth(6).innerText(), /対象商品を未選定/);
    assert.equal(await page.locator("meta[name='robots']").getAttribute("content").then(s => s.includes("noindex")), true);
    assert.ok((await page.locator("a[href*='msci.com']").count()) > 0);
    assert.ok((await page.locator("a[href*='vanguard.com']").count()) > 0);
    assert.ok(await page.locator("a[href^='/tools/compare-plans']").count());
    assert.ok(await page.locator("a[href^='/tools/fee-impact']").count());
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 1), `product check overflow ${width}px`);
    for (const slug of ["orukan", "sp500", "nasdaq100", "vym", "fangplus", "vti", "schd"]) {
      await page.goto(`${origin}/fund/${slug}/`, { waitUntil: "networkidle" });
      const rewrittenHeading = {
        fangplus: "FANG+の集中度と家計の支払期限を分ける",
        vym: "VYMの分配金を家計に組み込む前に確認すること",
        orukan: "オルカンの世界分散を家計の複数目標に当てはめる",
        sp500: "S&P500投信を買う前に米国集中と円の出口を確認",
        schd: "SCHDの分配を生活費に使う前に現金不足を検算",
        nasdaq100: "NASDAQ100投信の集中度と支払期限を別々に確認",
        vti: "VTIの米国市場全体とETFの円支払条件を読む",
      }[slug];
      if (rewrittenHeading) {
        await page.getByRole("heading", { name: rewrittenHeading }).waitFor();
        assert.ok(await page.locator("section[aria-labelledby='source-check'] a").count());
        assert.ok(await page.getByRole("link", { name: "目標額・期間・利回りを自分で入力して試算" }).count());
        assert.match(await page.locator("main").innerText(), /従来の過去実績結果は利用できなくなります/);
      } else {
        await page.getByRole("heading", { name: "この商品の指数・通貨・費用を分けて読む" }).waitFor();
        assert.ok(await page.getByRole("link", { name: "運用会社の商品資料" }).count());
        assert.ok(await page.getByRole("link", { name: "実績を使わない3計画比較" }).count());
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 1), `${slug} overflow ${width}px`);
      if (slug === "vti") assert.match(await page.locator("main, body").first().innerText(), /Morningstar US Total Market Index/);
      if (slug === "schd") assert.match(await page.locator("main, body").first().innerText(), /月次系列は原典未検証/);
    }
    for (const [slug, subject] of [
      ["orukan-vs-schd", "全世界投信と米国配当ETF"],
      ["vt-vs-orukan", "全世界ETFと国内投信"],
      ["vti-vs-nasdaq100", "米国市場全体と大型非金融株"],
      ["schd-vs-sp500", "米国配当株と大型株指数"],
      ["orukan-vs-nasdaq100", "世界分散に米国大型株を足す意味"],
      ["sp500-vs-nasdaq100", "米国大型株の重複と集中"],
      ["nasdaq100-vs-fangplus", "大型株と少数銘柄への集中"],
      ["schd-vs-vym", "米国配当ETFの指数ルールと現金収入"],
      ["orukan-vs-vym", "世界株の蓄積と米国配当の現金化"],
      ["orukan-vs-fangplus", "世界分散への少数企業の上乗せ"],
      ["vti-vs-sp500", "米国全体ETFと大型株投信の使い分け"],
      ["vt-vs-sp500", "世界株ETFと米国大型株投信の違い"],
      ["india-vs-emerging", "国の重複と為替を分ける"],
    ]) {
      await page.goto(`${origin}/compare/${slug}/`, { waitUntil: "networkidle" });
      assert.match(await page.locator("main").innerText(), new RegExp(subject));
      assert.ok(await page.getByText("入力条件で比較する").count());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 1), `${slug} overflow ${width}px`);
    }
    await page.close();
  }
  console.log("Product browser smoke passed: 8 categories, 7 funds and 13 comparison pages at phone and desktop widths; no outbound requests");
} finally { await browser.close(); }
