import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

// Compare user interactions without storing third-party historical results.
const hash = value => createHash('sha256').update(value).digest('hex')
const origins = ['https://tsumitate-timemachine.com', 'http://127.0.0.1:3000']
const browser = await chromium.launch({ headless: true })
const rows = []
try {
  for (const origin of origins) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
    const page = await context.newPage()
    await page.route(/pagead2\.googlesyndication\.com|googletagmanager\.com/, route => route.abort())
    const response = await page.goto(origin + '/', { waitUntil: 'domcontentloaded', timeout: 30000 })
    assert.equal(response.status(), 200)
    const panel = page.locator('section[aria-label="条件別の検証例"]')
    const value = panel.locator('.font-number')
    await value.waitFor({ state: 'visible' })
    const hashes = [hash(await value.innerText())]
    for (const monthly of ['1万円', '5万円']) {
      const prior = await value.innerText()
      await page.getByRole('button', { name: monthly, exact: true }).click()
      await page.waitForFunction(old => document.querySelector('section[aria-label="条件別の検証例"] .font-number')?.textContent !== old, prior)
      hashes.push(hash(await value.innerText()))
    }
    await page.getByRole('button', { name: 'S&P500', exact: true }).first().click()
    await page.locator('section[aria-label="条件別の検証例"]').getByText('S&P500', { exact: false }).waitFor()
    hashes.push(hash(await value.innerText()))
    rows.push({ origin: origin === origins[0] ? 'existing production' : 'localhost rebuild',
      http200: true, scenarioDigests: hashes })
    await context.close()
  }
} finally { await browser.close() }
const matches = rows[0].scenarioDigests.map((digest, index) => digest === rows[1].scenarioDigests[index])
const result = { scenarios: ['default', 'monthly 10000', 'monthly 50000', 'S&P500 monthly 50000'],
  matches, allMatch: matches.every(Boolean), fullRollbackEquivalenceProven: false }
await mkdir('rollback-evidence', { recursive: true })
await writeFile('rollback-evidence/fixed98-browser-calculation.json', JSON.stringify(result, null, 2) + '\n')
console.log(JSON.stringify({ scenarios: result.scenarios, matches, allMatch: result.allMatch,
  fullRollbackEquivalenceProven: false }, null, 2))
assert.equal(rows.length, 2)
assert.ok(result.allMatch, 'representative interactive calculation differs from current production')
