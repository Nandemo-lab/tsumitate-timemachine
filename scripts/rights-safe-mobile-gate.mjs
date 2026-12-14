import { createRequire } from "node:module";
import { rightsSafeRoutes } from "./rights-safe-routes.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const origin = process.argv[2] ?? "http://127.0.0.1:4178";
const expectedOrigin = process.argv[3] ?? "https://plan.tsumitate-timemachine.com";
const browser = await chromium.launch({ headless: true });
const failures = [];
let observed = 0;
try {
  const page = await browser.newPage();
  let errors = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const width of [375, 390, 430]) {
    await page.setViewportSize({ width, height: 844 });
    for (const route of rightsSafeRoutes) {
      const path = `/tools/${route}/`;
      errors = [];
      try {
        const response = await page.goto(origin + path, { waitUntil: "load", timeout: 20000 });
        await page.waitForTimeout(80);
        const state = await page.evaluate(() => ({
          documentWidth: document.documentElement.scrollWidth,
          viewport: window.innerWidth,
          canonical: document.querySelector('link[rel="canonical"]')?.href,
          brokenImages: [...document.images].filter(image => !image.complete || image.naturalWidth === 0).map(image => image.src),
          robots: document.querySelector('meta[name="robots"]')?.content,
        }));
        if (response?.status() !== 200) failures.push(`${width} ${path}: HTTP ${response?.status()}`);
        if (state.documentWidth > state.viewport + 1) failures.push(`${width} ${path}: horizontal overflow ${state.documentWidth}`);
        if (state.canonical !== expectedOrigin + path) failures.push(`${width} ${path}: canonical ${state.canonical}`);
        if (state.robots !== "index,follow") failures.push(`${width} ${path}: robots ${state.robots}`);
        if (state.brokenImages.length) failures.push(`${width} ${path}: ${state.brokenImages.length} broken images`);
        if (route === "plan" || route === "nisa-budget") {
          const nisaText = await page.locator(route === "plan" ? "section[aria-labelledby=\"nisa\"]" : "article").innerText();
          for (const phrase of ["1月1日時点で18歳以上", "2027年1月", "0〜17歳", "年60万円", "600万円", "成長投資枠はありません"]) {
            if (!nisaText.includes(phrase)) failures.push(`${width} ${path}: NISA age boundary missing ${phrase}`);
          }
        }
        if (route === "education-two-deadlines") {
          await page.getByRole("spinbutton", { name: "先の支払までの年数" }).fill("3");
          await page.getByRole("spinbutton", { name: "後の支払までの年数" }).fill("4");
          await page.getByRole("spinbutton", { name: "先に使う現金（円）" }).fill("1030301");
          await page.getByRole("spinbutton", { name: /最初の期限まで毎月確保できる合計額/ }).fill("0");
          await page.getByRole("spinbutton", { name: /仮の物価上昇率・年率/ }).fill("1");
          const scenarioText = await page.getByRole("heading", { name: "物価上昇1%" }).locator("..").innerText();
          if (!scenarioText.includes("先の期限：将来額 1,030,301円、必要月額 0円") || scenarioText.includes("1,030,302円")) {
            failures.push(`${width} ${path}: inflation floating-point overcharge reached displayed cash goal`);
          }
        }
        if (route === "goal-cost") {
          await page.getByRole("button", { name: "必要な月額を比較する" }).click();
          await page.getByRole("heading", { name: "同じ目標額まで積み立てる場合" }).waitFor();
          const nisaText = await page.getByRole("complementary", { name: "NISA枠との照合" }).innerText();
          for (const phrase of ["1月1日時点で18歳以上", "年齢や口座開設資格を判定する機能ではありません", "2027年1月", "0〜17歳", "年60万円", "600万円", "成長投資枠はありません", "成人枠との判定を使わず"]) {
            if (!nisaText.includes(phrase)) failures.push(`${width} ${path}: calculated NISA age boundary missing ${phrase}`);
          }
        }
        if (route === "scenario/later-raise-plan") {
          const description = await page.locator('meta[name="description"]').getAttribute("content");
          const rows = await page.locator("main article table tbody tr").allInnerTexts();
          if (!description?.includes("月4万円を継続する案と比べて") || description.includes("同じ元本の継続案")) failures.push(`${width} ${path}: metadata promises equal principal despite different inputs`);
          if (rows.length !== 2 || !rows[0].includes("12,000,000円") || !rows[1].includes("13,800,000円")) failures.push(`${width} ${path}: 25-year actual contribution totals disagree`);
        }
        if (route === "scenario/early-retirement-handoff") {
          const articleText = await page.locator("main article").innerText();
          for (const phrase of ["15年間積み立てたときの仮定上の期末残高", "15年、今の価値で20,000,000円"]) {
            if (!articleText.includes(phrase)) failures.push(`${width} ${path}: conditional retirement balance and 15-year input disagree: ${phrase}`);
          }
          if (articleText.includes("15年後に受け取る額")) failures.push(`${width} ${path}: unsupported fixed future receipt`);
        }
        if (route === "scenario/accumulation-withdrawal-handoff") {
          const articleText = await page.locator("main article").innerText();
          for (const phrase of ["積立計画の25年後の残高", "25年、今の価値で30,000,000円"]) {
            if (!articleText.includes(phrase)) failures.push(`${width} ${path}: 25-year input and explanation disagree: ${phrase}`);
          }
          if (articleText.includes("積立計画の20年後の残高")) failures.push(`${width} ${path}: obsolete 20-year example`);
        }
        if (route === "scenario/goal-hit-before-deadline") {
          const headers = await page.locator("main article table thead").innerText();
          const articleText = await page.locator("main article").innerText();
          if (headers.includes("到達月")) failures.push(`${width} ${path}: scenario table unexpectedly promises arrival month`);
          for (const phrase of ["この比較表は期間末の金額だけを示します", "比較計算機で開き"]) {
            if (!articleText.includes(phrase)) failures.push(`${width} ${path}: actual table and arrival link disagree: ${phrase}`);
          }
        }
        if (route === "withdrawal") {
          await page.getByRole("button", { name: "取り崩しを試算する" }).click();
          await page.getByRole("heading", { name: "試算結果" }).waitFor();
        }
        if (route === "own-data") {
          await page.locator("#own-returns").fill("2025-01,2\n2025-02,-1");
          await page.getByRole("button", { name: "端末内で計算" }).click();
          await page.getByRole("heading", { name: /過去データを適用した結果/ }).waitFor();
        }
        // Check hydrated links too: calculations may reveal links absent from SSR HTML.
        const localHrefs = await page.locator('a[href^="/"]').evaluateAll(links =>
          links.map(link => link.getAttribute("href") || ""));
        const allowed = new Set(["/", ...rightsSafeRoutes.map(item => `/tools/${item}/`)]);
        for (const href of localHrefs) {
          const path = href.split(/[?#]/, 1)[0].replace(/\/$/, "") || "/";
          const destination = path === "/" ? "/" : `${path}/`;
          if (!allowed.has(destination)) failures.push(`${width} ${route}: unbundled local link ${destination}`);
        }
        if (route === "goal-cost" || route === "withdrawal") {
          const resultWidth = await page.evaluate(() => document.documentElement.scrollWidth);
          if (resultWidth > width + 1) failures.push(`${width} ${path}: result overflow ${resultWidth}`);
        }
        for (const error of errors) failures.push(`${width} ${path}: ${error}`);
        observed++;
      } catch (error) { failures.push(`${width} ${path}: ${error.message}`); }
    }
  }
} finally { await browser.close(); }
console.log(JSON.stringify({ routes: rightsSafeRoutes.length, widths: [375, 390, 430], observed, failures: failures.slice(0, 20), failureCount: failures.length }));
if (failures.length) process.exitCode = 1;
