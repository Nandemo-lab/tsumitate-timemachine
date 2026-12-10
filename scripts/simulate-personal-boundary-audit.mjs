import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import ts from 'typescript';

const root = process.cwd();
const source = readFileSync(resolve(root, 'lib/simulate-personal-boundary.ts'), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { FUND_IDENTITIES, parseStrictInteger, personalCashDecision } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);

for (const invalid of ['', '01', '1x', '-1', '1.5', '9999999999999999999999']) {
  assert.equal(parseStrictInteger(invalid), null, `invalid numeric input ${invalid}`);
}
const input = { startYear: 2024, nowYear: 2026, nowMonth: 12,
  plannedMonthlyYen: 50_000, monthlySurplusYen: 30_000,
  reserveShortfallYen: 120_000, scheduledExpenseYen: 120_000 };
assert.deepEqual(personalCashDecision(input), {
  elapsedMonths: 36, illustrationPrincipalYen: 1_800_000,
  availableForInvestmentYen: 10_000, monthlyGapYen: 40_000,
  personalDifferenceYen: null,
});
assert.equal(personalCashDecision({ ...input, actualPaidYen: 100_000, actualBalanceYen: 80_000 }).personalDifferenceYen, -20_000);
assert.equal(personalCashDecision({ ...input, actualPaidYen: 100_000 }).personalDifferenceYen, null);
assert.throws(() => personalCashDecision({ ...input, scheduledExpenseYen: -1 }), RangeError);
assert.throws(() => personalCashDecision({ ...input, actualPaidYen: 100_000, actualBalanceYen: -1 }), RangeError);

const routeSource = ['app/simulate/[fund]/[year]/page.tsx',
  'app/simulate/[fund]/[year]/PersonalScenarioClient.tsx'].map(file => readFileSync(resolve(root, file), 'utf8')).join('\n');
assert(!/simulate\(|return-series|@\/lib\/funds|SimulatePageClient/.test(routeSource), 'no historical-series import or old result view');
assert(routeSource.includes('robots: { index: false, follow: true }') && routeSource.includes('alternates: { canonical: null }'));
let checked = 0;
for (const fund of Object.keys(FUND_IDENTITIES)) {
  for (let year = 2015; year <= 2024; year++) {
    const file = resolve(root, `.next/server/app/simulate/${fund}/${year}.html`);
    assert(existsSync(file), `missing generated route ${fund}/${year}`);
    const html = readFileSync(file, 'utf8');
    assert(html.includes('name="robots" content="noindex, follow"'), `${fund}/${year} robots`);
    assert(!html.includes('rel="canonical"'), `${fund}/${year} canonical`);
    assert(html.includes('外部提供元の過去月次系列'), `${fund}/${year} rights notice`);
    assert(!html.includes('期間全体の損益') && !html.includes('現在評価額は') && !html.includes('資産推移グラフ'), `${fund}/${year} legacy results`);
    checked++;
  }
}
assert.equal(checked, 100);
console.log(`PASS: ${checked} held routes, personal arithmetic, no historical result or self-canonical`);
