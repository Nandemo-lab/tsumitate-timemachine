import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = process.env.PLANNING_BROWSER_ORIGIN || "http://127.0.0.1:4178";
const browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } : {}) });
try {
  for (const width of [375, 390, 430]) {
    const page = await browser.newPage({ viewport: { width, height: 812 }, deviceScaleFactor: 1 });
    // No third-party calls or analytics events from the browser test.
    await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    await page.goto(`${origin}/tools/compare-plans/`, { waitUntil: "networkidle" });
    assert.match(await page.title(), /3計画で比較/);
    assert.equal(await page.locator("input[type=number]").count(), 30);
    await page.getByLabel("現在の運用資産（共通）").fill("100000");
    await page.getByRole("button", { name: "この端末に条件を保存" }).click();
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("tsumitate:compare-plans:v1") ?? "{}").initialYen), "100000");
    await page.getByLabel("現在の運用資産（共通）").fill("0");
    await page.getByRole("button", { name: "保存した条件を読み込む" }).click();
    assert.equal(await page.getByLabel("現在の運用資産（共通）").inputValue(), "100000");
    await page.locator("fieldset").nth(2).getByLabel("一時支出の月（0なら支出なし）").fill("1");
    await page.locator("fieldset").nth(2).getByLabel("一時支出額（投資残高から取り出す）").fill("100000");
    await page.getByRole("button", { name: "同じ条件で比較する" }).click();
    await page.getByRole("heading", { name: "期間末の比較" }).waitFor();
    assert.match(await page.getByRole("status").last().innerText(), /追加元本/);
    assert.doesNotMatch(await page.getByRole("status").last().innerText(), /残高不足 50,000円/);
    assert.match(await page.getByRole("link", { name: "この数値条件の共有URLを開く" }).getAttribute("href"), /aMonthly=50000/);
    assert.match(await page.getByRole("link", { name: "この数値条件の共有URLを開く" }).getAttribute("href"), /cMonthly=30000/);
    const twoGoalHandoff = await page.getByRole("link", { name: "月予算と長期目標を二つの目標へ渡す" }).getAttribute("href");
    assert.match(twoGoalHandoff, /monthlyBudgetYen=50000/);
    assert.match(twoGoalHandoff, /initialYen=100000&earlyInitialYen=0/);
    assert.equal(await page.locator("table tbody tr").count(), 3);
    const handoff = await page.getByRole("link", { name: "期末残高を渡す" }).first().getAttribute("href");
    assert.match(handoff, /^\/tools\/withdrawal\?initialYen=\d+/);
    const ownDataHandoff = await page.getByRole("link", { name: "計画Aの月額で手元の過去データを検証" }).getAttribute("href");
    assert.match(ownDataHandoff, /monthlyAmount=50000/);
    await page.goto(`${origin}${ownDataHandoff}`, { waitUntil: "networkidle" });
    assert.equal(await page.getByLabel("毎月の積立額（円）").inputValue(), "50000");
    await page.getByLabel(/月次騰落率（%）/).fill("2025-01,10\n2025-02,-10");
    await page.getByLabel(/比較する2系列目/).fill("2025-01,0\n2025-02,0");
    await page.getByRole("button", { name: "端末内で計算" }).click();
    assert.match(await page.getByRole("heading", { name: "同じ年月・同じ積立額で比較" }).innerText(), /同じ年月/);
    assert.match(await page.locator("main").innerText(), /-5,500円/);
    assert.match(await page.getByRole("link", { name: "同じ毎月額を将来の3計画比較へ渡す" }).getAttribute("href"), /aMonthly=50000/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 1), `own-data overflow ${width}px`);
    await page.getByLabel(/比較する2系列目/).fill("2025-02,0\n2025-03,0");
    assert.equal(await page.getByRole("heading", { name: "同じ年月・同じ積立額で比較" }).count(), 0);
    await page.getByRole("button", { name: "端末内で計算" }).click();
    assert.match(await page.locator("main [role='alert']").innerText(), /同じ月/);
    await page.goto(`${origin}${handoff}`, { waitUntil: "networkidle" });
    await page.getByRole("heading", { name: "試算結果" }).waitFor();
    assert.equal(await page.locator("input[type=number]").first().inputValue(), new URL(handoff, origin).searchParams.get("initialYen"));
    await page.goto(`${origin}/tools/compare-plans/`, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert.ok(overflow <= 1, `compare page overflow ${overflow}px at ${width}px`);
    await page.goto(`${origin}/tools/two-goals/`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "二つの期限で計算する" }).click();
    await page.getByRole("heading", { name: "二つの目標の不足額" }).waitFor();
    assert.equal(await page.locator("table tbody tr").count(), 2);
    assert.match(await page.getByRole("link", { name: "数値条件の共有URLを開く" }).getAttribute("href"), /earlyAllocationYen=20000/);
    await page.goto(`${origin}${twoGoalHandoff}`, { waitUntil: "networkidle" });
    await page.getByRole("heading", { name: "二つの目標の不足額" }).waitFor();
    assert.equal(await page.getByLabel("現在の運用資産（合計）").inputValue(), "100000");
    assert.equal(await page.getByLabel("現在資産のうち早い目標へ配分").inputValue(), "0");
    assert.match(await page.locator("table").innerText(), /100,000円/);
    await page.getByLabel("現在資産のうち早い目標へ配分").fill("100001");
    await page.getByRole("button", { name: "二つの期限で計算する" }).click();
    await page.locator("p[role='alert']").waitFor();
    assert.match(await page.locator("p[role='alert']").innerText(), /総額以内/);
    const twoGoalOverflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert.ok(twoGoalOverflow <= 1, `two-goal page overflow ${twoGoalOverflow}px at ${width}px`);
    for (const route of ["scenario/equal-principal-timing", "scenario/expense-peak-pause", "scenario/negative-rate-stress", "scenario/two-education-deadlines"]) {
      await page.goto(`${origin}/tools/${route}/`, { waitUntil: "networkidle" });
      assert.ok((await page.locator("h1").innerText()).length > 15);
      assert.equal(await page.locator("table tbody tr").count(), 2);
      assert.ok((await page.locator("a[href*='/tools/compare-plans']").count()) > 0);
      const horizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert.ok(horizontalOverflow <= 1, `${route} overflow ${horizontalOverflow}px at ${width}px`);
    }
    await page.close();
  }
  console.log("Browser planning smoke passed: 3 phone widths, three-plan/share/withdrawal handoff, dual-goal allocation, decision guides; no external requests");
} finally { await browser.close(); }
