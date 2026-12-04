import { chromium } from "playwright";

const base = process.env.TEST_BASE_URL ?? "http://127.0.0.1:3000";
const routes = [
  ["/ranking", "順位を購入判断へ使う前の3段階"],
  ["/ranking/nisa", "制度と商品を混ぜない確認順序"],
  ["/ranking/high-return", "期間末順位より先に確認する集中リスク"],
  ["/ranking/high-dividend", "分配額だけで決めない確認順序"],
  ["/ad-policy", "紹介リンクを有効にする条件"],
];
const widths = [375, 390, 430];
const failures = [];
const browser = await chromium.launch({ headless: true });

try {
  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true });
    for (const [route, expected] of routes) {
      const page = await context.newPage();
      await page.route("https://pagead2.googlesyndication.com/**", (request) => request.fulfill({ status: 200, body: "" }));
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      const response = await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
      const result = await page.evaluate((expectedText) => ({
        expectedVisible: document.body.innerText.includes(expectedText),
        overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
        sponsoredLinks: document.querySelectorAll('a[rel~="sponsored"]').length,
      }), expected);
      if (response?.status() !== 200 || !result.expectedVisible || result.overflow || result.sponsoredLinks !== 0 || errors.length) {
        failures.push({ route, width, status: response?.status(), errors, ...result });
      }
      await page.close();
    }
    await context.close();
  }
} finally {
  await browser.close();
}

if (failures.length) {
  console.error(JSON.stringify(failures, null, 2));
  process.exit(1);
}
console.log(`RANKING/ADSENSE PHASE M BROWSER: PASS (${routes.length} routes x ${widths.length} widths, sponsored links 0)`);
