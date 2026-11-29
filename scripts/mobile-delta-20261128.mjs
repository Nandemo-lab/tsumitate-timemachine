import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'

const base = 'http://127.0.0.1:3000'
const paths = [
  '/compare/orukan-vs-nasdaq100',
  '/compare/orukan-vs-sp500',
  '/compare/vti-vs-sp500',
  '/compare/schd-vs-vym',
  '/tools/withdrawal',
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
      const response = await page.goto(base + path, { waitUntil: 'networkidle' })
      if (path === '/tools/withdrawal') await page.getByRole('button', { name: '取り崩しを試算する' }).click()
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
        compareCta: [...document.querySelectorAll('a')].some(a => a.textContent?.includes('同じ2商品で条件を変える')),
        unapprovedAspLinks: [...document.querySelectorAll('a[href]')].map(a => a.href).filter(href => /(?:px\.a8\.net|h\.accesstrade\.net|af\.moshimo\.com)/i.test(href)),
        withdrawalRows: document.querySelectorAll('tbody tr').length,
        withdrawalAlert: document.querySelector('[role="alert"]')?.textContent ?? null,
        inputTapTargets: [...document.querySelectorAll('main input')].every(input => input.getBoundingClientRect().height >= 44),
      }))
      const jump = page.getByRole('link', { name: '途中経過と判定条件を見る' })
      let riskJumpOpen = false
      if (await jump.count()) {
        await jump.click()
        riskJumpOpen = await page.locator('#risk-path').evaluate(element => element.open)
      }
      const slug = path.replace(/\W+/g, '-').replace(/^-|-$/g, '')
      await page.screenshot({ path: `mobile-delta-evidence/${slug}-${width}.png`, fullPage: true })
      results.push({ path, width, status: response?.status(), ...layout, riskJumpOpen, errors })
      await page.close()
    }
    await context.close()
  }
} finally { await browser.close() }
await writeFile('mobile-delta-evidence/results.json', JSON.stringify(results, null, 2))
console.log(JSON.stringify(results, null, 2))
if (results.some(r => r.status !== 200 || r.documentWidth > r.viewport + 1 || r.brokenImages.length || r.errors.length || r.unapprovedAspLinks.length || r.tables.some(t => t.width > t.containerWidth && !t.scrollable) || (r.path.startsWith('/compare/') && r.path !== '/compare/schd-vs-vym' && (!r.compareCta || !r.riskJumpOpen)) || (r.path === '/tools/withdrawal' && (r.withdrawalRows !== 30 || r.withdrawalAlert || !r.inputTapTargets)))) process.exitCode = 1
