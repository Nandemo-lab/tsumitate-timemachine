import assert from "node:assert/strict";
import { chromium } from "playwright";

// 実ビルドのHTMLを読む。計算関数の単体テストだけでは表示の脱落を検出できない。
const origin = process.env.GUIDE_TEST_ORIGIN || "http://127.0.0.1:3000";
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const route = "/guide/kodomo-nisa-tsumitate-ikura";
  const response = await page.goto(origin + route, { waitUntil: "domcontentloaded" });
  assert.equal(response?.status(), 200);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),
    "https://tsumitate-timemachine.com" + route);

  const cases = [
    { monthly: "月1万円", principal: "216万円", values: ["285万円", "345万円", "421万円"] },
    { monthly: "月3万円", principal: "648万円", values: ["854万円", "1,036万円", "1,263万円"] },
    { monthly: "月5万円", principal: "1,080万円", values: ["1,424万円", "1,726万円", "2,105万円"] },
  ];
  const rows = page.locator(".tm-guide-point-details details");
  assert.equal(await rows.count(), cases.length);
  for (let index = 0; index < cases.length; index++) {
    const { monthly, principal, values } = cases[index];
    const row = rows.nth(index);
    assert.equal((await row.locator("summary").textContent())?.trim(), monthly);
    const paragraph = (await row.locator("p").first().textContent()) || "";
    assert.ok(paragraph.includes("元本" + principal), paragraph);
    for (let r = 0; r < values.length; r++) {
      assert.ok(paragraph.includes(`年${[3, 5, 7][r]}%なら約${values[r]}`), paragraph);
    }
  }
  const body = await page.locator("body").textContent();
  assert.ok(body?.includes("月率は (1+年率/100) の12乗根−1で換算"));
  assert.ok(body?.includes("将来予測ではありません"));
  assert.ok(body?.includes("未成年者向け枠"));
  console.log("guide actual HTML: 9/9 values, 3/3 principal, hypothesis and limits caveat");
} finally {
  await browser.close();
}
