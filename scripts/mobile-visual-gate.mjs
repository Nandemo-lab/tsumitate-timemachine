import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'

const base = 'http://127.0.0.1:3000'
const pages = [
  '/', '/compare/orukan-vs-sp500', '/compare/orukan-vs-nasdaq100',
  '/compare/schd-vs-sp500',
  '/compare/vti-vs-sp500', '/simulate/orcan/2024',
  '/simulate/orcan/2024?amount=50000',
  '/share?f=orcan&y=2024&m=1&ey=2026&em=9&a=50000',
  '/share?f=orcan&y=2024&m=1&ey=2026&em=9&a=10000',
  '/share?f=orcan&y=2024&m=1&ey=2026&em=9&a=30000',
  '/share?f=orcan&y=2024&m=1&ey=2026&em=9&a=100000',
  '/share?f=orcan&fb=sp500&y=2024&m=1&ey=2026&em=9&a=50000',
  '/share?f=orcan&y=2024&m=1&ey=2026&em=9&a=0',
  '/guide/orukan-ippon-de-ii',
  '/guide/dollar-cost-averaging',
  '/guide/education-two-children-payment-calendar',
  '/guide/housing-savings-payroll-vs-down-payment-cash',
  '/guide/pension-bimonthly-cashflow-vs-monthly-withdrawal',
  '/orukan', '/sp500', '/nasdaq100', '/vti', '/fund/fangplus',
  '/tools/own-data',
  '/tools/goal-cost',
  '/tools/goal-cash-allocation',
  '/tools/receipt-delay-stress',
  '/tools/mortgage-reset-buffer',
  '/tools/plan',
  '/tools/withdrawal',
  '/plan/education-cashflow',
  '/tools/nisa-year-room',
  '/tools/nisa-sale-next-year',
]
const widths = [375, 390, 430, 1440]
const results = []
await mkdir('mobile-evidence', { recursive: true })
const browser = await chromium.launch({
  headless: true,
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE }
    : {}),
})
try {
  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true })
    // Desktop screenshot focuses on the adopted home layout; the rest of the
    // mobile suite remains at its original three viewports.
    for (const path of width === 1440 ? ['/'] : pages) {
      const page = await context.newPage()
      // Keep the layout gate deterministic; third-party AdSense is not part of this visual test.
      await page.route('https://pagead2.googlesyndication.com/**', route => route.fulfill({ status: 200, contentType: 'application/javascript', body: '' }))
      await page.addInitScript(() => {
        window.__mobileVitals = { lcpMs: null, cls: 0 }
        new PerformanceObserver(list => { for (const entry of list.getEntries()) window.__mobileVitals.lcpMs = Math.round(entry.startTime) }).observe({ type: 'largest-contentful-paint', buffered: true })
        new PerformanceObserver(list => { for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__mobileVitals.cls += entry.value }).observe({ type: 'layout-shift', buffered: true })
      })
      const errors = []
      page.on('pageerror', error => errors.push(error.message))
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
      const response = await page.goto(base + path, { waitUntil: 'networkidle' })
      // Trigger lazy-loaded images before asserting that visible assets work.
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
          scrollTo(0, y)
          await new Promise(resolve => setTimeout(resolve, 30))
        }
        scrollTo(0, 0)
      })
      await page.waitForLoadState('networkidle')
      if (path === '/tools/own-data') {
        await page.locator('#own-returns').fill('2025-01,10\n2025-02,-10')
        await page.getByRole('button', { name: '端末内で計算' }).click()
      }
      if (['/orukan', '/sp500', '/nasdaq100', '/vti'].includes(path)) {
        const form = page.locator('section[aria-labelledby="assumption-title"]')
        if (await form.getByRole('spinbutton', { name: '毎月の積立額' }).inputValue() !== '') {
          throw new Error(`${path} at ${width}px: product page prefilled a financial assumption`)
        }
        await form.getByRole('button', { name: '0%の入力例を入れる' }).click()
        if (await form.getByRole('spinbutton', { name: '費用控除前の仮定年率' }).inputValue() !== '0') {
          throw new Error(`${path} at ${width}px: neutral example did not fill zero return`)
        }
        await form.getByRole('button', { name: '入力条件で計算する' }).click()
        if (await form.getByText('12,000,000円', { exact: true }).count() !== 2) {
          throw new Error(`${path} at ${width}px: neutral example disagrees with total contributions`)
        }
        await form.getByRole('spinbutton', { name: '毎月の積立額' }).fill('30000')
        if (await form.getByRole('heading', { name: '同じ入力条件での計算結果' }).count()) {
          throw new Error(`${path} at ${width}px: result stayed visible after changing an input`)
        }
        await form.getByRole('button', { name: '入力条件で計算する' }).click()
        if (await form.getByText('7,200,000円', { exact: true }).count() !== 2) {
          throw new Error(`${path} at ${width}px: edited example did not recalculate`)
        }
      }
      if (path.startsWith('/compare/')) {
        const form = page.locator('section[aria-labelledby="pair-assumption-title"]')
        if (await form.getByRole('spinbutton', { name: '毎月の共通予算' }).inputValue() !== '') {
          throw new Error(`${path} at ${width}px: comparison prefilled a financial assumption`)
        }
        await form.getByRole('button', { name: '共通0%の入力例を入れる' }).click()
        if (await form.getByRole('spinbutton', { name: '毎月の共通予算' }).inputValue() !== '50000' ||
            await form.getByRole('spinbutton').nth(6).inputValue() !== '0') {
          throw new Error(`${path} at ${width}px: neutral comparison example did not fill both plans`)
        }
        await form.getByRole('button', { name: '入力条件で比較する' }).click()
        if (await form.getByText('仮定した期末残高：12,000,000円').count() !== 2) {
          throw new Error(`${path} at ${width}px: identical zero-return assumptions did not agree`)
        }
        await form.getByRole('spinbutton').nth(6).fill('2')
        if (await form.getByRole('heading', { name: /への入力仮定/ }).count()) {
          throw new Error(`${path} at ${width}px: old comparison stayed visible after editing`)
        }
        await form.getByRole('button', { name: '入力条件で比較する' }).click()
        if (await form.getByRole('heading', { name: /への入力仮定/ }).count() !== 2 ||
            await form.getByText('仮定した期末残高：12,000,000円').count() !== 1) {
          throw new Error(`${path} at ${width}px: edited rate did not recalculate the second plan`)
        }
      }
      if (path === '/tools/goal-cost') await page.getByRole('button', { name: '必要な月額を比較する' }).click()
      if (path === '/plan/education-cashflow') {
        const inputError = page.locator('section[aria-labelledby="calculator-heading"] p[role="alert"]')
        const monthlyInput = page.getByRole('spinbutton', { name: '毎月の現金積立額（円）' })
        await monthlyInput.fill('')
        await inputError.waitFor({ state: 'visible' })
        if (await page.getByText('すべての支払い時点で残高を0円以上にする現金積立額：').count()) {
          throw new Error(`${path} at ${width}px: empty monthly input was treated as zero`)
        }
        await monthlyInput.fill('10000')
        await inputError.waitFor({ state: 'hidden' })
        const firstPayment = page.getByRole('spinbutton', { name: '支払額（万円）' }).first()
        await firstPayment.fill('')
        await inputError.waitFor({ state: 'visible' })
        await firstPayment.fill('30')
        await inputError.waitFor({ state: 'hidden' })
        if (!await page.getByText('180,000円 不足').count()) {
          throw new Error(`${path} at ${width}px: intermediate shortfall was not calculated`)
        }
        await page.getByRole('button', { name: 'この月額を入力欄に反映' }).click()
        if (await page.getByRole('spinbutton', { name: '毎月の現金積立額（円）' }).inputValue() !== '16667') {
          throw new Error(`${path} at ${width}px: required monthly amount was not applied`)
        }
      }
      if (path === '/tools/nisa-year-room') {
        const sitemap = await page.request.get(`${base}/sitemap.xml`)
        if (sitemap.status() !== 200 || (await sitemap.text()).includes('/tools/nisa-year-room')) {
          throw new Error(`${path} at ${width}px: unreleased NISA tool appeared in the sitemap`)
        }
        await page.getByRole('spinbutton', { name: '現在保有中の新NISA商品の取得価額：合計（円）' }).fill('17900000')
        await page.getByRole('spinbutton', { name: '今年売却した新NISA商品の取得価額：合計（円）' }).fill('100000')
        const outsideRoom = page.locator('section[aria-labelledby="nisa-room-heading"] section p')
          .filter({ hasText: 'この入力条件では枠に入らない予定額' })
        if (await outsideRoom.count() !== 1 || !(await outsideRoom.innerText()).includes('1,800,000円')) {
          throw new Error(`${path} at ${width}px: current-year sale incorrectly restored room`)
        }
        const purchasedGrowth = page.getByRole('spinbutton', { name: '今年すでに買った額：成長投資枠（円）' })
        const nisaInputError = page.locator('section[aria-labelledby="nisa-room-heading"] p[role="alert"]')
        await purchasedGrowth.fill('2400000')
        await nisaInputError.waitFor({ state: 'visible' })
        if (await outsideRoom.count()) {
          throw new Error(`${path} at ${width}px: inconsistent acquisition values still displayed as available NISA room`)
        }
        await purchasedGrowth.fill('0')
        await nisaInputError.waitFor({ state: 'hidden' })
        if (await outsideRoom.count() !== 1 || !(await outsideRoom.innerText()).includes('1,800,000円')) {
          throw new Error(`${path} at ${width}px: valid input did not restore the NISA result`)
        }
      }
      if (path === '/tools/nisa-sale-next-year') {
        const sitemap = await page.request.get(`${base}/sitemap.xml`)
        if (sitemap.status() !== 200 || (await sitemap.text()).includes(path)) {
          throw new Error(`${path} at ${width}px: unreleased NISA tool appeared in sitemap`)
        }
        const summary = page.locator('section[aria-labelledby="reuse-input-heading"] section')
        if (!(await summary.nth(0).innerText()).includes('400,000円') ||
            !(await summary.nth(1).innerText()).includes('1,400,000円')) {
          throw new Error(`${path} at ${width}px: next-year book cost release did not change usable room`)
        }
        const sale = page.getByRole('spinbutton', { name: '今年売る商品の取得価額・成長投資枠（円）' })
        await sale.fill('0')
        if (!(await summary.nth(1).innerText()).includes('1,100,000円')) {
          throw new Error(`${path} at ${width}px: changing a sale did not recalculate next-year room`)
        }
        await sale.fill('12000000')
        const nisaSaleError = page.locator('section[aria-labelledby="reuse-input-heading"] p[role="alert"]')
        await nisaSaleError.waitFor({ state: 'visible' })
        if (await summary.count()) throw new Error(`${path} at ${width}px: invalid sale retained results`)
        await sale.fill('300000')
        await nisaSaleError.waitFor({ state: 'hidden' })
      }
      if (path === '/tools/goal-cash-allocation') {
        if (!await page.getByText('3か月目から発生').count() || !await page.getByText('初月に別途必要な現金 0万円').count()) {
          throw new Error(`${path} at ${width}px: default allocation result missing`)
        }
        await page.getByLabel('教育用に毎月残す現金（万円）').fill('4')
        if (!await page.getByText('6か月目から発生').count()) {
          throw new Error(`${path} at ${width}px: edited allocation did not recalculate`)
        }
      }
      if (path === '/tools/receipt-delay-stress') {
        if (!await page.getByText('予備費を守るため初月に追加する現金：170,000円').count()) {
          throw new Error(`${path} at ${width}px: delayed receipt result missing`)
        }
        await page.getByLabel('予定入金月（開始から何か月目）').fill('6')
        if (!await page.getByText('予備費を守るため初月に追加する現金：180,000円').count()) {
          throw new Error(`${path} at ${width}px: delay recalculation missing`)
        }
      }
      if (path === '/tools/withdrawal') {
        // Exercise the delayed fixed-income path added to the withdrawal planner,
        // rather than accepting a result produced only from the legacy defaults.
        await page.getByLabel('開始時の資産').fill('1200')
        await page.getByLabel('最初の月の定期支出（収入を引く前）').fill('100')
        await page.getByLabel('取り崩す期間').fill('3')
        await page.getByLabel('費用控除後の想定年率').fill('0')
        await page.getByLabel('取崩額に反映する物価上昇率').fill('0')
        await page.getByLabel('定額収入の開始年（0ならなし）').fill('2')
        await page.getByLabel('定額収入の終了年（0なら期間末まで）').fill('2')
        await page.getByLabel('開始後の月額収入（将来の名目額）').fill('100')
        await page.getByRole('button', { name: '取り崩しを試算する' }).click()
      }
      if (path.includes('/guide/') && path !== '/guide/orukan-ippon-de-ii') {
        // The article template keeps later sections inside collapsed details.
        // Keep one immediate entry visible, then open the detailed example.
        if (await page.getByRole('link', { name: '月別の現金計算' }).count() !== 1) {
          throw new Error(`${path} at ${width}px: first-section cash calculation entry missing`)
        }
        await page.locator('.tm-guide-section').last().locator('summary').click()
      }
      const layout = await page.evaluate(async currentPath => ({
        viewport: innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        labVitals: window.__mobileVitals,
        brokenImages: (await Promise.all([...new Set([...document.images].map(image => image.currentSrc).filter(Boolean))].map(src => new Promise(resolve => {
          const image = new Image()
          image.onload = () => resolve(null)
          image.onerror = () => resolve(src)
          image.src = src
        })))).filter(Boolean),
        tables: [...document.querySelectorAll('table')].map(table => ({ width: Math.round(table.getBoundingClientRect().width), parentWidth: Math.round(table.parentElement.getBoundingClientRect().width), scrollable: table.parentElement.scrollWidth > table.parentElement.clientWidth })),
        buttons: [...document.querySelectorAll('a, button')].filter(element => element.getBoundingClientRect().width > 0).length,
        text: document.body.innerText,
        ogDescription: document.querySelector('meta[property="og:description"]')?.content || '',
        inputValues: [...document.querySelectorAll('input')].map(input => input.value),
        robots: document.querySelector('meta[name="robots"]')?.content || '',
        bytes: performance.getEntriesByType('resource').reduce((n, r) => n + (r.transferSize || 0), 0),
        homeStructure: currentPath === '/' ? {
          hero: !!document.querySelector('.tm-home-hero'),
          illustration: !!document.querySelector('.tm-editorial-illustration img'),
          calculator: !!document.querySelector('.tm-simulator-panel'),
          nav: !!document.querySelector('nav[aria-label="主要メニュー"]'),
          navFixed: (() => { const nav = document.querySelector('nav[aria-label="主要メニュー"]'); return nav ? getComputedStyle(nav).position === 'fixed' && Math.abs(nav.getBoundingClientRect().bottom - innerHeight) <= 1 : false })(),
        } : null,
      }), path)
      if (path === '/' && (
        !layout.homeStructure.hero || !layout.homeStructure.illustration ||
        !layout.homeStructure.calculator || (width < 768 && !layout.homeStructure.navFixed) ||
        !layout.text.includes('以下は入金額だけの計算です') ||
        layout.text.includes('もし2020年から積み立てていたら？')
      )) throw new Error(`home at ${width}px: adopted structure or rights-safe copy missing`)
      if (path === '/compare/schd-vs-sp500' &&
          (!layout.text.includes('外部提供元の過去月次系列を転載・加工した積立評価額を表示しません') ||
           !layout.text.includes('従来の過去積立結果は利用できなくなります') ||
           await page.getByRole('heading', { name: '過去実績と仮定の区別' }).count() !== 1 ||
           // The visible unit (%) is inside each label's accessible name.
           await page.getByRole('spinbutton', { name: /^SCHDに仮定する年率\s*%$/ }).count() !== 1 ||
           await page.getByRole('spinbutton', { name: /^S&P500に仮定する年率\s*%$/ }).count() !== 1 ||
           await page.getByRole('button', { name: '入力条件で比較する' }).count() !== 1)) {
        throw new Error(`${path} at ${width}px: rights boundary or independent assumption inputs missing`)
      }
      if (path.includes('/guide/') && path !== '/guide/orukan-ippon-de-ii') {
        const cashLinks = await page.getByRole('link', { name: '月別の現金計算' }).count()
        if (!layout.text.includes('月別の現金計算') || cashLinks === 0) {
          throw new Error(`${path} at ${width}px: expanded guide cash calculation link missing`)
        }
      }
      const slug = path === '/' ? 'home' : path.replace(/\W+/g, '-').replace(/^-|-$/g, '')
      await page.screenshot({ path: `mobile-evidence/${slug}-${width}.png`, fullPage: true })
      const amountChecks = new Map([
        ['10000', ['毎月10,000円', '330,000円']],
        ['30000', ['毎月30,000円', '990,000円']],
        ['50000', ['毎月50,000円', '1,650,000円']],
        ['100000', ['毎月100,000円', '3,300,000円']],
      ])
      const shareAmount = path.startsWith('/share') && amountChecks.get(new URLSearchParams(path.split('?')[1]).get('a'))
      // The result table gained separate unpaid-regular and one-off columns.
      // Check its accessible caption and headers instead of a stale caption literal.
      const withdrawalTable = path === '/tools/withdrawal' ? page.getByRole('table', { name: /年末残高.*累計/ }) : null
      const withdrawalColumnsVisible = withdrawalTable !== null &&
        await withdrawalTable.count() === 1 &&
        await withdrawalTable.getByRole('columnheader', { name: '定期支出の不足' }).count() === 1 &&
        await withdrawalTable.getByRole('columnheader', { name: '別の一時支出の不足' }).count() === 1
      const resultVisible = path === '/tools/own-data'
        ? layout.text.includes('60,000円') && layout.text.includes('56,700円') && layout.text.includes('元本割れ月数')
        : path === '/tools/mortgage-reset-buffer'
        ? layout.text.includes('金利が変わらない案と変わる案') &&
          layout.text.includes('期間中に最も少ない現金') &&
          layout.text.includes('比較期間の月別現金と借入残高を確認') &&
          layout.inputValues.includes('200') && layout.inputValues.includes('80')
        : path === '/tools/plan'
        ? layout.text.includes('目標額から積立額を逆算') && layout.text.includes('取り崩しと資金不足の時期を確認')
        : path === '/tools/goal-cost'
        ? layout.text.includes('同じ目標額まで積み立てる場合') &&
          (layout.text.includes('必要月額が、費用') || layout.text.includes('AとBの必要月額は同じです')) &&
          layout.text.includes('1円単位で切り上げ')
        : path === '/plan/education-cashflow'
        ? layout.text.includes('月 16,667円') && layout.text.includes('すべての支払い後に残高が0円以上') && layout.robots.includes('noindex')
        : path === '/tools/nisa-year-room'
        ? layout.text.includes('この入力条件では枠に入らない予定額：1,800,000円') && layout.robots.includes('noindex')
        : path === '/tools/nisa-sale-next-year'
        ? layout.text.includes('売却した場合') && layout.text.includes('1,400,000円') && layout.robots.includes('noindex')
        : path === '/tools/withdrawal'
        ? layout.text.includes('定額収入：2年目から2年目まで月100円') &&
          layout.text.includes('期間中に定期支出へ充てた総額は1,200円') &&
          layout.text.includes('資金不足：3年目の1か月目') &&
          layout.text.includes('通常の月額は3年目1か月目、別の一時支出は設定なし') &&
          layout.text.includes('年末残高の推移') && withdrawalColumnsVisible
        : path.includes('amount=50000')
        ? layout.inputValues.includes('50000') &&
          layout.text.includes('毎月同額を入れた場合の入金元本') &&
          layout.text.includes('防衛資金と予定支出を12分割して残る月額') &&
          !layout.text.includes('165万円') && !layout.text.includes('221万円') &&
          layout.robots.includes('noindex')
        : path.includes('a=0') ? layout.text.includes('共有条件を確認できません')
          : shareAmount ? layout.text.includes(shareAmount[0]) && layout.text.includes(shareAmount[1]) && layout.text.includes('積立元本') && layout.text.includes('過去月次系列による評価額・損益・途中経過は表示しません') && (!path.includes('fb=sp500') || layout.text.includes('S&P500'))
            : true
      const ogAccurate = !path.startsWith('/share') || (!layout.ogDescription.includes('3万円') && !layout.ogDescription.includes('30000'))
      const { text, ...metrics } = layout
      void text
      results.push({ path, width, status: response?.status(), ...metrics, resultVisible, ogAccurate, errors })
      await page.close()
    }
    await context.close()
  }
} finally { await browser.close() }
await writeFile('mobile-evidence/results.json', JSON.stringify(results, null, 2))
console.log(JSON.stringify(results, null, 2))
if (results.some(result => result.status !== 200 || result.documentWidth > result.viewport + 1 || result.brokenImages.length || result.errors.length || !result.resultVisible || !result.ogAccurate)) process.exitCode = 1
