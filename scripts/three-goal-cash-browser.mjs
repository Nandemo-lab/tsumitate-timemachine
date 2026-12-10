import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
try {
  for (const width of [375, 390, 430, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 850 }, deviceScaleFactor: 1 });
    await page.goto('http://127.0.0.1:4179/tools/three-goal-cash', { waitUntil: 'networkidle' });
    assert.ok(await page.getByRole('heading', { name: /教育費・住宅頭金・生活防衛資金を同じ現金/ }).count());
    assert.ok(await page.getByText('開始時点').count(), 'default reserve breach should be visible');
    await page.getByLabel('生活防衛資金の下限').fill('0');
    assert.ok(await page.getByText('予備資金が下限未満：期間内なし').count(), 'input must recalculate reserve result');
    const calculationAlert = page.locator('section[aria-label="三つの目標の現金入力"] [role="alert"]');
    await page.getByLabel('教育費へ').fill('80000');
    await calculationAlert.waitFor({ state: 'visible' });
    assert.ok(await calculationAlert.count(), 'overallocated monthly cash must be rejected');
    await page.getByLabel('教育費へ').fill('40000');
    await calculationAlert.waitFor({ state: 'hidden' });
    assert.equal(await calculationAlert.count(), 0);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert.equal(overflow, false, `${width}px horizontal overflow`);
    await page.close();
  }
  console.log('PASS: three-goal cash input, errors and four viewport widths');
} finally {
  await browser.close();
}
