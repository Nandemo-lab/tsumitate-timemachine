import test from 'node:test';
import assert from 'node:assert/strict';
import { checkPublicHealth, protectedPublishedPaths } from './check-public-health.mjs';

const origin = 'https://tsumitate-timemachine.com';
const paths = ['/', '/orukan', '/guide/first', '/guide/second', '/guide/third'];
const site = async url => {
  const path = new URL(url).pathname;
  if (path === '/robots.txt') return new Response(`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`, { status: 200 });
  if (path === '/sitemap.xml') return new Response(`<urlset>${paths.map(item => `<loc>${origin}${item}</loc>`).join('')}</urlset>`, { status: 200 });
  if (path === '/guide/second') return new Response('missing', { status: 404 });
  return new Response(`<html><link rel="canonical" href="${origin}${path}"><meta name="robots" content="index,follow"></html>`, { status: 200 });
};

test('weekly full audit catches a broken URL the rotating daily sample did not visit', async () => {
  const date = new Date('2026-12-14T00:00:00Z');
  const daily = await checkPublicHealth(site, origin, date, [], { requiredPaths: paths });
  assert.equal(daily.errors.length, 0);
  assert.equal(daily.checkedPaths.length, 5);
  const weekly = await checkPublicHealth(site, origin, date, [], { all: true, requiredPaths: paths });
  assert.deepEqual(weekly.errors, [{ path: '/guide/second', reason: 'HTTP 404' }]);
  assert.equal(weekly.checkedPaths.length, 7);
});

test('daily audit detects a site-wide robots block independently of page checks', async () => {
  const blocked = async url => new URL(url).pathname === '/robots.txt'
    ? new Response(`User-agent: *\nDisallow: /*\nSitemap: ${origin}/sitemap.xml\n`, { status: 200 })
    : site(url);
  const result = await checkPublicHealth(blocked, origin, new Date('2026-12-14T00:00:00Z'), [],
    { requiredPaths: paths });
  assert.deepEqual(result.errors, [{ path: '/robots.txt', reason: 'robots disallows the whole site' }]);
});

test('daily audit detects a previously published URL removed from the sitemap', async () => {
  const removed = '/guide/first';
  const sitemap = async url => new URL(url).pathname === '/sitemap.xml'
    ? new Response(`<urlset>${paths.filter(item => item !== removed)
      .map(item => `<loc>${origin}${item}</loc>`).join('')}</urlset>`, { status: 200 })
    : site(url);
  const result = await checkPublicHealth(sitemap, origin, new Date('2026-12-14T00:00:00Z'), [],
    { requiredPaths: paths });
  assert.deepEqual(result.errors, [{ path: removed, reason: 'protected published URL absent from sitemap' }]);
});

test('the production protection manifest retains 98 unique published URLs', () => {
  assert.equal(protectedPublishedPaths.length, 98);
  assert.equal(new Set(protectedPublishedPaths).size, 98);
});
