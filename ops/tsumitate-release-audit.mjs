import { readFileSync } from 'node:fs';

const manifest = JSON.parse(readFileSync('rights-safe-public-candidate/manifest.json', 'utf8'));
const origin = 'https://tsumitate-plan.nandemomail24.workers.dev';
const expectedSha = '7b8ff2f7dcd396604867fed44a540f309a7e6573';
if (manifest.origin !== origin || manifest.sourceSha !== expectedSha ||
    manifest.noHistoricalSeries !== true || manifest.routes?.length !== 39 ||
    new Set(manifest.routes).size !== 39) throw new Error('Unexpected immutable release manifest');

async function get(path) {
  const response = await fetch(origin + path, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
  return { response, body: await response.text() };
}

const robots = await get('/robots.txt');
if (robots.response.status !== 200 || !/^User-agent: \*\s+Allow: \/\s*$/m.test(robots.body)) {
  throw new Error('Public robots policy mismatch');
}
const sitemap = await get('/sitemap.xml');
const locs = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(row => row[1]);
if (sitemap.response.status !== 200 ||
    JSON.stringify(locs) !== JSON.stringify(manifest.routes.map(path => origin + path))) {
  throw new Error('Public sitemap mismatch');
}

const forbidden = /adsbygoogle|monthlyPrices|monthlyReturns|verified\/|orukan|nasdaq100|fang\+|vti/i;
for (const path of manifest.routes) {
  const { response, body } = await get(path);
  if (response.status !== 200 || forbidden.test(body) ||
      !body.includes(`rel="canonical" href="${origin}${path}"`) ||
      !/<meta\s+name="robots"\s+content="index,follow"\s*\/?\s*>/i.test(body) ||
      /noindex/i.test(response.headers.get('x-robots-tag') ?? '')) {
    throw new Error(`Public route mismatch: ${path}`);
  }
}
for (const path of ['/orukan/', '/tools/not-reviewed/', '/guide/not-reviewed/']) {
  const { response } = await get(path);
  if (response.status !== 404) throw new Error(`Unreviewed path leaked: ${path}`);
}
console.log(`Public audit passed: ${manifest.routes.length} routes; sitemap ${locs.length}; no indexing request made.`);
