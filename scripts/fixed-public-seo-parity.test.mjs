import test from 'node:test';
import assert from 'node:assert/strict';
import { compareFixedSeoParity } from './fixed-public-seo-parity.mjs';

const origin = 'https://tsumitate-timemachine.com';
const paths = Array.from({ length: 98 }, (_, i) => `/existing-${i}`);
const live = { origin, checkedAt: '2026-12-08T00:00:00Z', sitemap: { count: 98 },
  pages: paths.map(path => ({ path, status: 200, robots: 'index, follow', canonical: [origin + path] })) };
const inventory = { releaseAllowed: false, counts: { existing: 98, proposed: 39 },
  existingRoutes: paths.map((path, i) => ({ path, htmlExists: true, rscExists: true,
    robots: i === 7 ? 'noindex, follow' : 'index, follow',
    canonical: i === 7 ? null : origin + path })),
  proposedRoutes: Array.from({ length: 39 }, (_, i) => ({ path: `/tools/test-${i}`, robots: 'noindex, nofollow', canonical: `${origin}/tools/test-${i}` })) };

test('a live indexable route held as noindex is a blocker, not a safe SEO replacement', () => {
  const report = compareFixedSeoParity(inventory, live);
  assert.equal(report.releaseAllowed, false);
  assert.equal(report.proposedNoindex, 39);
  assert.equal(report.proposedSelfCanonical, 39);
  assert.deepEqual(report.seoRegressions, [
    { path: '/existing-7', reason: 'live indexable, candidate noindex or unspecified' },
    { path: '/existing-7', reason: 'live self canonical missing or changed in candidate' },
  ]);
});

test('an unreviewed URL cannot replace any of the live 98 paths', () => {
  const changed = structuredClone(inventory);
  changed.existingRoutes[2].path = '/unexpected';
  assert.throws(() => compareFixedSeoParity(changed, live), /candidate existing paths differ/);
});

test('indexing a previously held live URL is also reported', () => {
  const held = structuredClone(live);
  held.pages[4].robots = 'noindex, follow';
  const report = compareFixedSeoParity(inventory, held);
  assert.ok(report.seoRegressions.some(item => item.path === '/existing-4' &&
    item.reason === 'live noindex, candidate indexable'));
});
