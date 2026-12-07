import { chromium } from "playwright";

const base = process.env.TEST_BASE_URL ?? "http://127.0.0.1:3000";
const routes = [
  ["/ranking", "商品を比べる前の現金期限"],
  ["/ranking/nisa", "正式商品から順に確認する"],
  ["/ranking/high-return", "商品を比べる前の現金期限"],
  ["/ranking/high-dividend", "生活費に充てる前の三つの検算"],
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
        heldNoindex: document.querySelector('meta[name="robots"]')?.getAttribute("content") === "noindex, follow" &&
          document.querySelector('link[rel="canonical"]') === null,
        personalDecision: document.body.innerText.includes("予備費を守った支払準備不足") &&
          document.body.innerText.includes("過去実績順位の公開を保留") &&
          document.querySelectorAll('input[type="number"]').length === 5 &&
          !document.body.innerText.includes("期間末評価額") &&
          [...document.querySelectorAll("a[href]")].filter(a => a.href.includes("fund.sc.mufg.jp")).length === 2 &&
          [...document.querySelectorAll("a[href]")].some(a => a.href.includes("www.daiwa-am.co.jp/funds/detail/3373/")),
      }), expected);
      const held = route === "/ranking" || route === "/ranking/high-return";
      if (response?.status() !== 200 || !result.expectedVisible || result.overflow || result.sponsoredLinks !== 0 || errors.length ||
          (held && (!result.heldNoindex || !result.personalDecision))) {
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
