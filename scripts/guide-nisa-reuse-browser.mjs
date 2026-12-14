import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = process.env.GUIDE_TEST_ORIGIN || "http://127.0.0.1:3000";
const route = "/guide/nisa-waku-tsukaikitta-ato";
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const response = await page.goto(origin + route, { waitUntil: "domcontentloaded" });
  assert.equal(response?.status(), 200);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),
    "https://tsumitate-timemachine.com" + route);
  assert.ok((await page.locator('meta[name="description"]').getAttribute("content"))?.includes("成人向けNISA"));

  const faqs = await page.locator('script[type="application/ld+json"]').evaluateAll(
    scripts => scripts.map(script => JSON.parse(script.textContent || "{}")).find(item => item["@type"] === "FAQPage"),
  );
  assert.ok(faqs);
  const answer = faqs.mainEntity.find(item => item.name.includes("どちらに戻りますか"))?.acceptedAnswer?.text || "";
  for (const expected of [
    "成人向けNISAでは",
    "翌年以降の総枠1,800万円",
    "内数上限1,200万円",
    "つみたて投資枠での買付けにも総枠の空きを使えます",
    "売却年に利用済みの年間投資枠は当年中に戻らず",
    "年120万円・年240万円",
  ]) assert.ok(answer.includes(expected), `missing: ${expected}`);
  assert.ok(!answer.includes("売却前の保有区分がそのまま復活先"));

  const text = (await page.locator(".tm-editorial-page").textContent()) || "";
  assert.ok(text.includes("再投資先が売却前と同じ区分に固定されるわけではありません"));
  assert.ok(text.includes("2027年開始の未成年者向け枠は総額600万円"));
  assert.ok(await page.locator('a[href="https://www.jsda.or.jp/nisa/faq/"]').count() > 0);
  console.log("NISA reuse: actual meta, FAQ JSON-LD, total/growth/annual caps and primary source verified");
} finally {
  await browser.close();
}
