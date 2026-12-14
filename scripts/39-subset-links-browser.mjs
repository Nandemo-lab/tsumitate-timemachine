import { chromium } from "playwright";
import { readFileSync } from "node:fs";

if (process.env.NEXT_PUBLIC_RIGHTS_SAFE_CANDIDATE !== "1" || process.env.NEXT_PUBLIC_RIGHTS_SAFE_SUBSET !== "1") {
  throw new Error("Both candidate and subset build flags are required for this browser test");
}
const origin = process.argv[2] ?? "http://127.0.0.1:4179";
const manifest = JSON.parse(readFileSync("docs/operations/tsumitate-137-migration-manifest.json", "utf8"));
const subset = ["/tools/goal-cost", "/tools/fee-impact", "/tools/nisa-budget"];
const allowed = new Set([...manifest.existingPaths, ...subset]);
const browser = await chromium.launch({ headless: true });
let observed = 0;
try {
  for (const width of [375, 390, 430]) {
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    try {
      for (const path of subset) {
        const response = await page.goto(`${origin}${path}/`, { waitUntil: "networkidle" });
        if (response?.status() !== 200) throw new Error(`${path} HTTP ${response?.status()}`);
        const head = await page.evaluate(() => ({
          canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
          robots: document.querySelector('meta[name="robots"]')?.getAttribute("content"),
        }));
        if (head.canonical !== `https://tsumitate-timemachine.com${path}/` || !head.robots?.includes("noindex")) {
          throw new Error(`${path}: source metadata changed before same-origin release review`);
        }
        if (path === "/tools/goal-cost") {
          await page.getByRole("button", { name: "必要な月額を比較する" }).click();
          await page.getByRole("heading", { name: "同じ目標額まで積み立てる場合" }).waitFor();
          if (await page.getByRole("link", { name: /3計画比較|取り崩しを試す/ }).count()) {
            throw new Error("Calculator displayed an unbundled handoff after interaction");
          }
          await page.getByRole("link", { name: "取り崩し方の考え方を読む" }).waitFor();
        }
        const links = await page.locator('a[href^="/"]').evaluateAll(anchors => anchors.map(anchor => anchor.getAttribute("href") ?? ""));
        const unbundled = links.map(href => href.split(/[?#]/)[0].replace(/\/+$/, "") || "/")
          .filter(pathname => !allowed.has(pathname));
        if (unbundled.length) throw new Error(`${path} at ${width}px: unbundled links ${[...new Set(unbundled)].join(",")}`);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        if (overflow > 1) throw new Error(`${path} at ${width}px: horizontal overflow ${overflow}px`);
        observed++;
      }
      const guide = await page.request.get(`${origin}/guide/`);
      await Promise.all([page.waitForURL(/\/guide\/?$/), page.getByRole("link", { name: "投資ガイド一覧へ" }).click()]);
      if (guide.status() !== 200 || new URL(page.url()).pathname.replace(/\/+$/, "") !== "/guide") {
        throw new Error(`Existing guide destination failed at ${width}px`);
      }
    } finally { await page.close(); }
  }
} finally { await browser.close(); }
console.log(JSON.stringify({ observed, widths: [375, 390, 430], subset, releaseAllowed: false }));
