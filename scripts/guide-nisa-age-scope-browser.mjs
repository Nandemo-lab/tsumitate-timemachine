import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = process.env.GUIDE_TEST_ORIGIN || "http://127.0.0.1:3000";
const route = "/guide/nisa-tsumitate-vs-seicho";
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const response = await page.goto(origin + route, { waitUntil: "domcontentloaded" });
  assert.equal(response?.status(), 200);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),
    "https://tsumitate-timemachine.com" + route);

  const description = await page.locator('meta[name="description"]').getAttribute("content");
  assert.ok(description?.includes("成人向け新NISA"));
  assert.ok(description?.includes("未成年者向け枠"));
  const intro = (await page.locator(".tm-editorial-page").textContent()) || "";
  for (const text of [
    "利用する年の1月1日時点で18歳以上",
    "年間120万円・240万円",
    "2027年から利用できる0〜17歳向け",
    "年60万円・非課税保有限度額600万円",
    "成長投資枠は使えません",
    "成人向け新NISAでは、つみたて投資枠と成長投資枠を同時に併用できます",
    "未成年者向けの口座では成長投資枠は利用できません",
  ]) assert.ok(intro.includes(text), `missing: ${text}`);

  const faqs = await page.locator('script[type="application/ld+json"]').evaluateAll(
    scripts => scripts.map(script => JSON.parse(script.textContent || "{}")).find(item => item["@type"] === "FAQPage"),
  );
  assert.ok(faqs);
  const adultAnswer = faqs.mainEntity.find(item => item.name.includes("つみたて投資枠と成長投資枠の違い"))?.acceptedAnswer?.text;
  assert.ok(adultAnswer?.includes("成人向け"));
  assert.ok(adultAnswer?.includes("未成年者向け枠"));
  const lifetimeAnswer = faqs.mainEntity.find(item => item.name.includes("非課税枠を使い切れますか"))?.acceptedAnswer?.text;
  assert.ok(lifetimeAnswer?.includes("成人向け枠"));
  assert.ok(lifetimeAnswer?.includes("未成年者向け枠の上限は別に600万円"));
  assert.equal(await page.locator('a[href="https://www.fsa.go.jp/policy/nisa2/know/index.html"]').count() > 0, true);
  console.log("NISA guide adult/minor scope: actual meta, body, FAQ JSON-LD and official source verified");
} finally {
  await browser.close();
}
