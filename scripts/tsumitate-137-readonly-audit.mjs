import { readFileSync } from 'node:fs';

const manifest = JSON.parse(readFileSync(new URL('../docs/operations/tsumitate-137-migration-manifest.json', import.meta.url), 'utf8'));
const { origin, existingPaths, newPaths } = manifest;
if (origin !== 'https://tsumitate-timemachine.com' ||
    manifest.existingVercelSourceSha !== 'e3567040cb15c096d869f5c69c1fdfda5ef954b5' ||
    manifest.existingVercelDeploymentId !== 'dpl_HphcVq2gQv7qTvoax9fuApxWbxW9' ||
    manifest.isolatedCandidateSha !== '7b8ff2f7dcd396604867fed44a540f309a7e6573' ||
    manifest.blocked !== true || existingPaths.length !== 98 || newPaths.length !== 39 ||
    new Set([...existingPaths, ...newPaths]).size !== 137 ||
    [...existingPaths, ...newPaths].some(path => !path.startsWith('/') || path.includes('?') || path.includes('#'))) {
  throw new Error('137 route migration manifest must remain fixed and blocked');
}
console.log('Manifest valid: 98 current + 39 isolated = 137 unique paths; release blocked.');

if (!process.argv.includes('--live')) process.exit(0);

const req = async url => {
  const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
  return { response, body: await response.text() };
};
const sitemap = await req(origin + '/sitemap.xml');
const urls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(row => row[1]);
if (sitemap.response.status !== 200 ||
    JSON.stringify(urls) !== JSON.stringify(existingPaths.map(path => origin + (path === '/' ? '' : path)))) {
  throw new Error('98-route live sitemap no longer matches frozen manifest');
}
const assets = new Set();
for (const path of existingPaths) {
  const url = origin + (path === '/' ? '' : path);
  const { response, body } = await req(url);
  const canonical = [...body.matchAll(/<link\s+[^>]*rel="canonical"[^>]*>/gi)];
  if (response.status !== 200 || canonical.length !== 1 ||
      !canonical[0][0].includes(`href="${url}"`) ||
      /noindex/i.test(response.headers.get('x-robots-tag') ?? '') ||
      !body.includes('<h1')) throw new Error(`Current page failed preservation gate: ${path}`);
  for (const match of body.matchAll(/(?:src|href)="(\/_next\/static\/[^"?#]+)"/g)) assets.add(match[1]);
}
for (const asset of assets) {
  const response = await fetch(origin + asset, { method: 'HEAD', redirect: 'manual', signal: AbortSignal.timeout(15000) });
  if (response.status !== 200) throw new Error(`Current static asset failed: ${asset}`);
}
console.log(`Read-only live baseline passed: ${existingPaths.length} HTTP/canonical pages, ${assets.size} static assets, ${urls.length} sitemap entries.`);
