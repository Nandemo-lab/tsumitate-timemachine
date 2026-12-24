import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { auditDns, DOMAIN } from './tsum-domain-dns-readonly.mjs';
const root = 'https://' + DOMAIN;
const manifestUrl = new URL('../docs/operations/tsumitate-137-migration-manifest.json', import.meta.url);

function safePath(raw) {
  const url = new URL(raw);
  assert.ok(url.origin === root && !url.username && !url.password && !url.search && !url.hash,
    'Unexpected sitemap origin or URL component');
  return url.pathname.replace(/\/+$/, '') || '/';
}

export function inspectSitemap(xml, expectedPaths) {
  const entries = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => safePath(match[1]));
  const expected = expectedPaths.map(p => p.replace(/\/+$/, '') || '/').sort();
  assert.equal(expected.length, 98, 'Approved existing sitemap manifest must have exactly 98 routes');
  assert.equal(new Set(expected).size, 98, 'Duplicate baseline URLs');
  assert.equal(new Set(entries).size, entries.length, 'Duplicate sitemap URL');
  assert.deepEqual(entries.sort(), expected, 'Existing sitemap paths changed');
  return entries.length;
}

export async function auditPublicHttp({ fetcher = fetch, manifest = JSON.parse(readFileSync(manifestUrl, 'utf8')) } = {}) {
  const options = { redirect: 'manual', signal: AbortSignal.timeout(20000) };
  const sitemap = await fetcher(root + '/sitemap.xml', options);
  assert.equal(sitemap.status, 200, 'Sitemap HTTP status');
  const routes = inspectSitemap(await sitemap.text(), manifest.existingPaths);
  const home = await fetcher(root + '/', {...options, signal: AbortSignal.timeout(20000)});
  assert.equal(home.status, 200, 'Existing apex HTTP status');
  await home.body?.cancel();
  const www = await fetcher('https://www.' + DOMAIN + '/', {...options, signal: AbortSignal.timeout(20000)});
  assert.equal(www.status, 308, 'Existing www redirect status');
  assert.equal(new URL(www.headers.get('location') ?? '', 'https://www.' + DOMAIN).href, root + '/',
    'Existing www redirect destination changed');
  await www.body?.cancel();
  return {sitemapRoutes: routes, https: 200, wwwRedirect: 308};
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dns = auditDns({requireCurrent: process.argv.includes('--require-current')});
  const http = await auditPublicHttp();
  console.log(JSON.stringify({...dns, ...http, releaseAllowed:false}, null, 2));
}
