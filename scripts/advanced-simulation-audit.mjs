import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import ts from 'typescript'

// Exercise the actual calculation with zero-return fixtures: principal must
// equal the sum of every scheduled deposit, independent of market data.
const source = readFileSync(new URL('../lib/simulation.ts', import.meta.url), 'utf8')
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText
const exports = {}
const mockRequire = path => {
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
const { simulateAdvanced } = exports
const start = { id: 'start', type: 'start', year: 2020, month: 1, fundId: 'orcan', monthlyAmount: 30_000 }
const bonus = { id: 'bonus', type: 'bonus', year: 2020, month: 1, fundId: 'orcan', bonusAmount: 50_000, bonusMonths: [6, 12] }

const repeated = simulateAdvanced([start, bonus])
assert.equal(repeated.monthlyDataPoints.length, 24)
assert.equal(repeated.totalPrincipal, 24 * 30_000 + 4 * 50_000)
assert.equal(repeated.finalValue, repeated.totalPrincipal)
assert.equal(repeated.monthlyDataPoints.find(p => p.date === '2020/05').principal, 5 * 30_000)
assert.equal(repeated.monthlyDataPoints.find(p => p.date === '2020/06').principal, 6 * 30_000 + 50_000)

const stopped = simulateAdvanced([start, bonus, { id: 'stop', type: 'stop', year: 2021, month: 1, fundId: 'orcan' }])
assert.equal(stopped.totalPrincipal, 12 * 30_000 + 2 * 50_000)
assert.equal(stopped.monthlyDataPoints.at(-1).value, stopped.totalPrincipal)

const changed = simulateAdvanced([start, bonus, { ...bonus, id: 'update', year: 2021, month: 1, bonusMonths: [12], bonusAmount: 80_000 }])
assert.equal(changed.totalPrincipal, 24 * 30_000 + 2 * 50_000 + 80_000)
const secondFund = { ...start, id: 'other', fundId: 'sp500', monthlyAmount: 20_000 }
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
console.log('Advanced simulation: recurring bonus, stop, replacement and principal verified')
