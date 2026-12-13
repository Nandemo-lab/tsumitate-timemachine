import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = process.env.GUIDE_TEST_ORIGIN || "http://127.0.0.1:3000";
const route = "/guide/kyuu-nisa-kara-ikou";
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const response = await page.goto(origin + route, { waitUntil: "domcontentloaded" });
  assert.equal(response?.status(), 200);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),
    "https://tsumitate-timemachine.com" + route);
  const description = (await page.locator('meta[name="description"]').getAttribute("content")) || "";
  assert.ok(description.includes("ロールオーバー"));

  const visibleContent = (await page.locator(".tm-editorial-page").textContent()) || "";
  for (const expected of [
    "2024年以降のNISAへそのまま移管（ロールオーバー）できません",
    "満了前に売却するか、満了後に課税口座へ払い出す",
    "特定口座を開設済みなら原則として特定口座へ",
    "未開設なら一般口座へ",
    "移管時点の時価が課税口座での取得価額",
  ]) assert.ok(visibleContent.includes(expected), `missing: ${expected}`);
  assert.ok(!visibleContent.includes("簿価残高」で管理される方式に変わったため"));

  const faqs = await page.locator('script[type="application/ld+json"]').evaluateAll(
    scripts => scripts.map(script => JSON.parse(script.textContent || "{}")).find(item => item["@type"] === "FAQPage"),
  );
  assert.ok(faqs);
  const answer = faqs.mainEntity.find(item => item.name.includes("新NISAの非課税枠は増えますか"))?.acceptedAnswer?.text || "";
  assert.ok(answer.includes("成人向け新NISA"));
  assert.ok(answer.includes("1,800万円"));
  for (const link of [
    "https://www.fsa.go.jp/policy/nisa2/till2023/",
    "https://www.jsda.or.jp/nisa/faq/",
    "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1463.htm",
    "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1331.htm",
  ]) assert.ok(await page.locator(`a[href="${link}"]`).count() > 0, `missing: ${link}`);
  assert.equal(await page.locator('a[href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/1932.htm"]').count(), 0);
  console.log("Old NISA: official links, rollover, tax account cost basis and FAQ in actual HTML verified");
} finally {
  await browser.close();
}
