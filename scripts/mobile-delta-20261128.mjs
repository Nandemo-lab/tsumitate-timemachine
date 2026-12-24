import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'

const base = 'http://127.0.0.1:3000'
const paths = [
  '/compare/orukan-vs-nasdaq100',
  '/compare/orukan-vs-sp500',
  '/compare/vti-vs-sp500',
  '/compare/schd-vs-vym',
  '/tools/withdrawal',
  '/simulate/orcan/2020',
  '/simulate/orcan/2020?amount=42000',
]
const widths = [375, 390, 430]
const results = []
await mkdir('mobile-delta-evidence', { recursive: true })
const browser = await chromium.launch({ headless: true })
try {
  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true })
    for (const path of paths) {
      const page = await context.newPage()
      // Third-party AdSense iframe reports a CSP warning intermittently;
      // keep this isolated layout check focused on our own application.
      await page.route('https://pagead2.googlesyndication.com/**', route => route.fulfill({ status: 200, contentType: 'application/javascript', body: '' }))
      const errors = []
      page.on('pageerror', error => errors.push(error.message))
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
      if (path.startsWith('/simulate/')) await page.clock.setFixedTime(new Date('2026-12-15T12:00:00Z'))
      const response = await page.goto(base + path, { waitUntil: 'networkidle' })
      if (path === '/tools/withdrawal') await page.getByRole('button', { name: '取り崩しを試算する' }).click()
      let comparison = null
      if (path.startsWith('/compare/')) {
        // The OWNER-approved rights-safe calculator replaced the historical
        // comparison CTA and historical risk-path details. Check the actual
        // replacement operation, not just the presence of new labels.
        const panel = page.locator('section[aria-labelledby="pair-assumption-title"]')
        const inputs = panel.locator('form input[type=number]')
        const empty = await inputs.count() === 8 && (await inputs.evaluateAll(nodes => nodes.every(node => node.value === '')))
        const boundary = await page.locator('section[aria-labelledby="rights-boundary"]').innerText()
        const sourceLinks = page.locator('section[aria-labelledby="official-sources"] a[href^="https://"]')
        const rightsBoundary = boundary.includes('過去月次系列を転載・加工した積立評価額を表示しません') && boundary.includes('商品の実績や将来の優劣を示しません')
        await panel.getByRole('button', { name: '共通0%の入力例を入れる' }).click()
        await panel.getByRole('button', { name: '入力条件で比較する' }).click()
        const output = panel.locator('[aria-live=polite]')
        await output.waitFor({ state: 'visible' })
        const equalExample = (await output.getByText('仮定した期末残高：12,000,000円', { exact: true }).count()) === 2 &&
          (await output.getByText('目標との差額（不足時）：0円', { exact: true }).count()) === 2 &&
          (await output.innerText()).includes('共通の積立元本：12,000,000円')
        await panel.getByLabel('毎月の共通予算').fill('60000')
        await output.waitFor({ state: 'detached' })
        const cleared = await output.count() === 0
        await panel.getByRole('button', { name: '入力条件で比較する' }).click()
        await output.waitFor({ state: 'visible' })
        const updated = (await output.getByText('仮定した期末残高：14,400,000円', { exact: true }).count()) === 2 &&
          (await output.innerText()).includes('共通の積立元本：14,400,000円')
        comparison = { empty, rightsBoundary, officialSources: await sourceLinks.count() >= 2, equalExample, cleared, updated }
      }
      let personal = null
      if (path.startsWith('/simulate/')) {
        const panel = page.locator('section[aria-labelledby="personal-cash-heading"]')
        const field = panel.getByLabel('仮の毎月入金額（円）')
        const initial = path.includes('?amount=') ? '42000' : '30000'
        const principal = panel.locator('p').filter({ hasText: '毎月同額を入れた場合の入金元本：' }).locator('strong')
        const initialYen = initial === '42000' ? '3,528,000円' : '2,520,000円'
        await panel.getByText(initialYen, { exact: true }).waitFor({ state: 'visible' })
        const hydrated = await field.inputValue() === initial && await principal.textContent() === initialYen
        await field.fill('43000')
        await panel.getByText('3,612,000円', { exact: true }).waitFor({ state: 'visible' })
        personal = { hydrated, manuallyUpdated: await field.inputValue() === '43000' && await principal.textContent() === '3,612,000円' }
      }
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
          scrollTo(0, y)
          await new Promise(resolve => setTimeout(resolve, 30))
        }
        scrollTo(0, 0)
      })
      await page.waitForLoadState('networkidle')
      const layout = await page.evaluate(async () => ({
        viewport: innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        brokenImages: (await Promise.all([...new Set([...document.images].map(image => image.currentSrc).filter(Boolean))].map(src => new Promise(resolve => {
          const image = new Image()
          image.onload = () => resolve(null)
          image.onerror = () => resolve(src)
          image.src = src
        })))).filter(Boolean),
        tables: [...document.querySelectorAll('table')].map(table => ({
          width: Math.round(table.getBoundingClientRect().width),
          containerWidth: Math.round(table.parentElement.getBoundingClientRect().width),
          scrollable: table.parentElement.scrollWidth > table.parentElement.clientWidth,
        })),
        
        unapprovedAspLinks: [...document.querySelectorAll('a[href]')].map(a => a.href).filter(href => /(?:px\.a8\.net|h\.accesstrade\.net|af\.moshimo\.com)/i.test(href)),
        withdrawalRows: [...document.querySelectorAll('table')].find(table => table.caption?.textContent?.includes('年末残高・実際の取崩額・収入充当額・支払えなかった額の累計'))?.querySelectorAll('tbody tr').length ?? 0,
        withdrawalShockRows: [...document.querySelectorAll('table')].find(table => table.caption?.textContent?.includes('毎月初めに同額を取り崩し、物価による月額変更も共通'))?.querySelectorAll('tbody tr').length ?? 0,
        withdrawalAlert: document.querySelector('[role="alert"]')?.textContent ?? null,
        inputTapTargets: [...document.querySelectorAll('main input')].every(input => input.getBoundingClientRect().height >= 44),
      }))
      const slug = path.replace(/\W+/g, '-').replace(/^-|-$/g, '')
      await page.screenshot({ path: `mobile-delta-evidence/${slug}-${width}.png`, fullPage: true })
      results.push({ path, width, status: response?.status(), ...layout, comparison, personal, errors })
      await page.close()
    }
    await context.close()
  }
} finally { await browser.close() }
await writeFile('mobile-delta-evidence/results.json', JSON.stringify(results, null, 2))
console.log(JSON.stringify(results, null, 2))
if (results.some(r => r.status !== 200 || r.documentWidth > r.viewport + 1 || r.brokenImages.length || r.errors.length || r.unapprovedAspLinks.length || r.tables.some(t => t.width > t.containerWidth && !t.scrollable) || (r.path.startsWith('/compare/') && (!r.comparison || Object.values(r.comparison).some(value => value !== true) || !r.inputTapTargets)) || (r.path.startsWith('/simulate/') && (!r.personal || Object.values(r.personal).some(value => value !== true) || !r.inputTapTargets)) || (r.path === '/tools/withdrawal' && (r.withdrawalRows !== 30 || r.withdrawalShockRows !== 2 || r.withdrawalAlert || !r.inputTapTargets)))) process.exitCode = 1
