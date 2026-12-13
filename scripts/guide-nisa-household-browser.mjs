import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = process.env.GUIDE_TEST_ORIGIN || "http://127.0.0.1:3000";
const browser = await chromium.launch({ headless: true });
try {
  for (const slug of ["nisa-tsumitate-ikura", "nisa-wariate-osusume"]) {
    const page = await browser.newPage();
    const route = "/guide/" + slug;
    const response = await page.goto(origin + route, { waitUntil: "domcontentloaded" });
    assert.equal(response?.status(), 200, route);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),
      "https://tsumitate-timemachine.com" + route);
    const meta = (await page.locator('meta[name="description"]').getAttribute("content")) || "";
    assert.ok(meta.includes("成人向け"), route);

    const text = (await page.locator(".tm-editorial-page").textContent()) || "";
    assert.ok(text.includes("2027年"), route);
    assert.ok(text.includes("未成年"), route);
    const faqs = await page.locator('script[type="application/ld+json"]').evaluateAll(
      scripts => scripts.map(script => JSON.parse(script.textContent || "{}")).find(item => item["@type"] === "FAQPage"),
    );
    assert.ok(faqs, route);
    if (slug === "nisa-tsumitate-ikura") {
      const answer = faqs.mainEntity.find(item => item.name.includes("つみたて投資枠の上限"))?.acceptedAnswer?.text || "";
      for (const value of ["成人向け枠", "年120万円", "月均等なら10万円", "未成年", "年60万円", "月均等なら5万円"]) {
        assert.ok(answer.includes(value), `${route}: ${value}`);
      }
      assert.ok(text.includes("このガイドの表示は拠出元本だけ"), route);
      assert.ok(!text.includes("検証済み月次実績を使い"), route);
      assert.ok(!text.includes("本ページの積立実績"), route);
      assert.ok(!text.includes("SBI証券・楽天証券ともに積立金額の変更・停止はいつでも無料"), route);
      assert.ok(!text.includes("評価額の差だけで商品や月額の優劣"), route);
      assert.ok(await page.locator('a[href="https://www.fsa.go.jp/policy/nisa2/know/index.html"]').count() > 0);
    } else {
      const answer = faqs.mainEntity.find(item => item.name.includes("つみたて投資枠と成長投資枠"))?.acceptedAnswer?.text || "";
      for (const value of ["成人向けNISA", "年120万円", "投資信託・ETF", "年240万円", "未成年者", "年60万円", "成長投資枠はありません"]) {
        assert.ok(answer.includes(value), `${route}: ${value}`);
      }
      assert.ok(text.includes("金融庁の最新の対象商品一覧と金融機関の正式な取扱い"), route);
      assert.ok(await page.locator('a[href="https://www.fsa.go.jp/policy/nisa2/products/"]').count() > 0);
      assert.ok(await page.locator('a[href="https://www.fsa.go.jp/policy/nisa2/know/index.html"]').count() > 0);
    }
    await page.close();
  }
  console.log("Two NISA guides: adult/minor eligibility, ETF list, actual principal-only display and FAQ verified");
} finally {
  await browser.close();
}
