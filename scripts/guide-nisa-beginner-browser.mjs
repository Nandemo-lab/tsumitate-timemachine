import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = process.env.GUIDE_TEST_ORIGIN || "http://127.0.0.1:3000";
const route = "/guide/nisa-beginner";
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
  const frameAnswer = faqs.mainEntity.find(item => item.name.includes("つみたて投資枠と成長投資枠の違い"))?.acceptedAnswer?.text || "";
  for (const phrase of ["成人向けNISA", "年120万円", "投資信託・ETF", "年240万円",
    "未成年者向け枠", "年60万円", "成長投資枠はありません", "金融庁の対象商品届出一覧", "資産運用業協会の対象商品一覧", "金融機関"]) {
    assert.ok(frameAnswer.includes(phrase), `FAQ missing: ${phrase}`);
  }
  const lifetime = faqs.mainEntity.find(item => item.name.includes("非課税枠はどう使えば"))?.acceptedAnswer?.text || "";
  assert.ok(lifetime.includes("成人向け"));
  assert.ok(lifetime.includes("未成年者向け枠は総額600万円"));

  const text = (await page.locator(".tm-editorial-page").textContent()) || "";
  assert.ok(text.includes("利用年1月1日時点で18歳以上"), "adult annual cap scope");
  assert.ok(text.includes("未成年者（0〜17歳）向け枠は年60万円・総額600万円"));
  assert.ok(text.includes("このページの元本例だけで運用後の評価額を比較することはできません"));
  assert.ok(text.includes("過去の利益額や順位をこのページでは表示しません"));
  for (const href of [
    "https://www.fsa.go.jp/policy/nisa2/know/index.html",
    "https://www.fsa.go.jp/policy/nisa2/products/",
    "https://www.imaj.or.jp/find/nisa_growth_productslist/",
  ]) assert.ok(await page.locator(`a[href="${href}"]`).count() > 0, href);
  assert.equal(await page.locator('a[href="https://www.fsa.go.jp/policy/nisa2/about/tsumitate/index.html"]').count(), 0);
  console.log("NISA beginner: adult/minor limits, ETF, principal-only claim, current FSA and IMAJ sources in real HTML");
} finally {
  await browser.close();
}
