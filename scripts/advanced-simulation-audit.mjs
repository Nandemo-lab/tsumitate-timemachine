import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import ts from 'typescript'

// Exercise the actual calculation with zero-return fixtures: principal must
// equal the sum of every scheduled deposit, independent of market data.
const source = readFileSync(new URL('../lib/simulation.ts', import.meta.url), 'utf8')
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText
const exports = {}
const currencySource = readFileSync(new URL('../lib/currency-format.ts', import.meta.url), 'utf8')
const currencyCode = ts.transpileModule(currencySource, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText
const currencyExports = {}
new Function('exports', currencyCode)(currencyExports)
const mockRequire = path => {
  if (path === './currency-format') return currencyExports
  if (path === './funds') return { FUNDS: { orcan: { shortName: 'test', color: '#000' }, sp500: { shortName: 'test2', color: '#111' } }, FUND_LIST: [] }
  if (path === './return-series') return {
    VERIFIED_FUND_IDS: ['orcan', 'sp500'],
    UnverifiedReturnSeriesError: class extends Error {},
    getAvailableEndMonth: () => '2021-12',
    getCommonStartMonth: () => '2020-01',
    getMonthlyJpyReturn: () => 0,
    isReturnMonthAvailable: () => true,
    isVerifiedReturnSeries: () => true,
  }
  throw new Error(`Unexpected import: ${path}`)
}
new Function('require', 'exports', code)(mockRequire, exports)
const { simulate, simulateAdvanced, formatCurrencyFull } = exports
assert.equal(formatCurrencyFull(-12_345), '-12,345円')
assert.equal(formatCurrencyFull(0), '0円')
const historical = { fundId: 'orcan', startYear: 2020, startMonth: 1, monthlyAmount: 100 }
assert.equal(simulate({ ...historical, endYear: 2021, endMonth: 12 }).monthsElapsed, 24)
assert.throws(() => simulate({ ...historical, endYear: 2022, endMonth: 1 }), /outside the verified/,
  'an explicit future end must not silently become the last verified month')
assert.throws(() => simulate({ ...historical, endYear: Number.NaN, endMonth: 3 }), /valid calendar/,
  'a non-numeric end year must not silently fall back to the verified endpoint')
assert.throws(() => simulate({ ...historical, endMonth: 3 }), /valid calendar/,
  'a month without its year must not silently disappear')
const start = { id: 'start', type: 'start', year: 2020, month: 1, fundId: 'orcan', monthlyAmount: 30_000 }
const bonus = { id: 'bonus', type: 'bonus', year: 2020, month: 1, fundId: 'orcan', bonusAmount: 50_000, bonusMonths: [6, 12] }

const repeated = simulateAdvanced([start, bonus])
assert.equal(repeated.monthlyDataPoints.length, 24)
assert.equal(repeated.totalPrincipal, 24 * 30_000 + 4 * 50_000)
assert.equal(repeated.finalValue, repeated.totalPrincipal)
assert.equal(repeated.monthlyDataPoints.find(p => p.date === '2020/05').principal, 5 * 30_000)
assert.equal(repeated.monthlyDataPoints.find(p => p.date === '2020/06').principal, 6 * 30_000 + 50_000)
assert.throws(() => simulateAdvanced([
  bonus, { ...start, year: 2020, month: 2 },
]), /ボーナス投資より前に積立開始/, 'a bonus must not implicitly open a fund before its selected starting month')
assert.throws(() => simulateAdvanced([bonus, start]), /ボーナス投資より前に積立開始/,
  'events in the same month are applied in their entered order; a bonus before the start must be corrected')
const lumpThenBonus = simulateAdvanced([{ ...start, type: 'lump_sum', lumpAmount: 100_000 }, bonus])
assert.equal(lumpThenBonus.totalPrincipal, 100_000 + 4 * 50_000,
  'an explicit lump-sum opening still permits a subsequent scheduled bonus')
const lumpThenStart = simulateAdvanced([
  { ...start, type: 'lump_sum', lumpAmount: 100_000 },
  { ...start, id: 'start-after-lump', month: 2 },
])
assert.equal(lumpThenStart.totalPrincipal, 100_000 + 23 * 30_000,
  'a lump-sum-only holding can later begin monthly contributions')
assert.throws(() => simulateAdvanced([start, { ...start, id: 'duplicate-start', month: 2, monthlyAmount: 20_000 }]),
  /積立額変更/, 'a second start must not silently replace the active monthly amount')

const stopped = simulateAdvanced([start, bonus, { id: 'stop', type: 'stop', year: 2021, month: 1, fundId: 'orcan' }])
assert.equal(stopped.totalPrincipal, 12 * 30_000 + 2 * 50_000)
assert.equal(stopped.monthlyDataPoints.at(-1).value, stopped.totalPrincipal)
const restarted = simulateAdvanced([
  start,
  { id: 'stop-before-restart', type: 'stop', year: 2020, month: 2, fundId: 'orcan' },
  { ...start, id: 'restart', year: 2020, month: 3, monthlyAmount: 20_000 },
])
assert.equal(restarted.totalPrincipal, 30_000 + 22 * 20_000,
  'an explicit start after stopping remains a valid restart')

const changed = simulateAdvanced([start, bonus, { ...bonus, id: 'update', year: 2021, month: 1, bonusMonths: [12], bonusAmount: 80_000 }])
assert.equal(changed.totalPrincipal, 24 * 30_000 + 2 * 50_000 + 80_000)
const secondFund = { ...start, id: 'other', fundId: 'sp500', monthlyAmount: 20_000 }
const addedSecondFund = simulateAdvanced([start, { ...secondFund, type: 'add_fund', month: 2 }])
assert.equal(addedSecondFund.totalPrincipal, 24 * 30_000 + 23 * 20_000,
  'adding a different fund preserves the original monthly contribution')
assert.throws(() => simulateAdvanced([start, { ...start, id: 'duplicate', type: 'add_fund', month: 2, monthlyAmount: 20_000 }]),
  /すでに登録/, 'adding the same fund must not replace its existing monthly amount while appearing additive')
const stopOrcan = simulateAdvanced([start, secondFund, { id: 'stop-one', type: 'stop', year: 2021, month: 1, fundId: 'orcan' }])
const stopAll = simulateAdvanced([start, secondFund, { id: 'stop-all', type: 'stop', year: 2021, month: 1 }])
assert.equal(stopOrcan.totalPrincipal, 12 * 30_000 + 24 * 20_000, 'selected stop must not stop the other fund')
assert.equal(stopAll.totalPrincipal, 12 * 30_000 + 12 * 20_000, 'unselected stop must stop all funds')
assert.throws(() => simulateAdvanced([start, { id: 'wrong-fund', type: 'change_amount', year: 2020, month: 2,
  fundId: 'sp500', monthlyAmount: 90_000 }]), /開始イベント/,
  'a monthly change on an unopened fund cannot disappear while the first fund keeps investing')
assert.throws(() => simulateAdvanced([start, { id: 'wrong-stop', type: 'stop', year: 2020, month: 2,
  fundId: 'sp500' }]), /停止の対象/,
  'a stop on the wrong fund cannot appear to stop a different investment')
assert.throws(() => simulateAdvanced([{ id: 'early-stop', type: 'stop', year: 2020, month: 1 }, start]), /開始前/,
  'stop-all before a same-month start must not silently pass')
assert.throws(() => simulateAdvanced([start, { ...bonus, year: 2022, month: 1 }]), /収録済み期間/,
  'a future bonus must not disappear silently while showing an older result')
assert.throws(() => simulateAdvanced([{ ...start, year: 2022, month: 1 }]), /収録済み期間/,
  'an entirely future schedule must not return an empty successful result')
assert.throws(() => simulateAdvanced([start, { ...bonus, month: 13 }]), /収録済み期間/)
assert.throws(() => simulateAdvanced([{ ...start, monthlyAmount: -30_000 }]), /積立額/,
  'negative deposits must not reduce principal while appearing as a valid investment')
assert.throws(() => simulateAdvanced([start, { ...bonus, bonusMonths: [] }]), /ボーナス投資/,
  'clearing every selected bonus month must not create a successful but ineffective event')
assert.throws(() => simulateAdvanced([start, { ...bonus, bonusMonths: [6, 6] }]), /ボーナス投資/,
  'duplicate months must not silently collapse into one scheduled payment')
assert.throws(() => simulateAdvanced([start, { ...bonus, bonusMonths: [13] }]), /ボーナス投資/)
assert.throws(() => simulateAdvanced([start, { ...bonus, bonusAmount: 0 }]), /ボーナス投資/)
console.log('Advanced simulation: recurring bonus, stop, replacement and principal verified')
