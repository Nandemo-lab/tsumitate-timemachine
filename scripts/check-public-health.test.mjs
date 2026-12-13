import test from 'node:test';
import assert from 'node:assert/strict';
import { checkPublicHealth } from './check-public-health.mjs';

const origin = 'https://tsumitate-timemachine.com';
const paths = ['/', '/orukan', '/guide/first', '/guide/second', '/guide/third'];
const site = async url => {
  const path = new URL(url).pathname;
  if (path === '/sitemap.xml') return new Response(`<urlset>${paths.map(item => `<loc>${origin}${item}</loc>`).join('')}</urlset>`, { status: 200 });
  if (path === '/guide/second') return new Response('missing', { status: 404 });
  return new Response(`<html><link rel="canonical" href="${origin}${path}"><meta name="robots" content="index,follow"></html>`, { status: 200 });
};

test('weekly full audit catches a broken URL the rotating daily sample did not visit', async () => {
  const date = new Date('2026-12-14T00:00:00Z');
  const daily = await checkPublicHealth(site, origin, date);
  assert.equal(daily.errors.length, 0);
  assert.equal(daily.checkedPaths.length, 4);
  const weekly = await checkPublicHealth(site, origin, date, [], { all: true });
  assert.deepEqual(weekly.errors, [{ path: '/guide/second', reason: 'HTTP 404' }]);
  assert.equal(weekly.checkedPaths.length, 6);
});
