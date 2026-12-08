import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';

const source = (await build({ entryPoints: ['lib/guide-decisions-phase-u.ts'], bundle: true, platform: 'node', format: 'esm', write: false })).outputFiles[0].text;
const { enrichPhaseULiveGuideDecisions } = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
const paths = ['tsumitate-vs-ikkatu', 'nisa-tsumitate-vs-seicho', 'nisa-vs-tokutei-tax'];
const fixture = (slug) => ({ slug, intro: '', lastUpdated: '2026年7月', fundCards: [{ fundSlug: 'orukan', monthlyAmount: 30000 }], simRows: [{ fundSlug: 'orukan', year: 2020, month: 1, amount: 30000 }], sections: [{ h2: 'previous', body: 'existing guidance', simCallout: 0 }], faqs: [{ q: 'same', a: 'first' }, { q: 'same', a: 'duplicate' }] });

for (const slug of paths) {
  const result = enrichPhaseULiveGuideDecisions(fixture(slug));
  assert.equal(result.fundCards.length, 0, `${slug} must not render historical fund card`);
  assert.equal(result.simRows.length, 0, `${slug} must not render historical return calculation`);
  assert.equal(result.sections[0].simCallout, undefined, `${slug} must not retain a historical callout`);
  assert.equal(result.sections[0].body, 'existing guidance', 'original editorial context is retained');
  assert.equal(result.faqs.length, 1, 'identical FAQ must be de-duplicated');
  assert.equal(result.lastUpdated, '2026年12月');
  const section = result.sections.at(-1);
  assert.ok(section.body.length > 150 && section.sourceLinks?.length > 0);
  assert.ok(section.sourceLinks.every(({ href }) => /^https:\/\/(www\.)?(fsa\.go\.jp|nta\.go\.jp)\//.test(href)));
}

assert.equal(enrichPhaseULiveGuideDecisions(fixture('unrelated')).simRows.length, 1, 'unrelated guide must be untouched');
assert.equal(1_200_000 - 400_000 - 200_000, 100_000 * 6, 'same investable principal for lump and staged decision');
assert.equal(1_000_000 + 100_000 * 3 - 1_200_000, 100_000, 'annual tsumitate limit remaining after prior and planned purchases');
assert.equal(100_000 * 0.20315, 20_315, 'tax example multiplication');

// After the real build, check rendered indexed routes, not just the overlay.
for (const slug of paths) {
  const html = readFileSync(`.next/server/app/guide/${slug}.html`, 'utf8');
  const rsc = readFileSync(`.next/server/app/guide/${slug}.rsc`, 'utf8');
  assert.ok(html.includes('2026年12月'), `${slug} rendered update date missing`);
  for (const rendered of [html, rsc]) {
    assert.ok(!rendered.includes('過去実績シミュレーション'), `${slug} rendered historical cards`);
    assert.ok(!rendered.includes('2020年から月3万円 オルカン'), `${slug} retained historical row`);
  }
  assert.ok(html.includes(enrichPhaseULiveGuideDecisions(fixture(slug)).sections.at(-1).h2));
}

console.log('PASS: three live-equivalent guide decisions and rendered historical-series exclusion');
