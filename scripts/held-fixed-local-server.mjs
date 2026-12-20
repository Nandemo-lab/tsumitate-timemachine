import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { readFileSync, lstatSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const routePattern = /^\/(?:[a-z0-9-]+\/?)*$/;
const contentTypes = { '.html':'text/html; charset=utf-8', '.rsc':'text/x-component; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.png':'image/png', '.ico':'image/x-icon', '.webmanifest':'application/manifest+json', '.woff2':'font/woff2', '.woff':'font/woff', '.svg':'image/svg+xml', '.webp':'image/webp', '.jpg':'image/jpeg', '.jpeg':'image/jpeg' };
const security = { 'X-Robots-Tag':'noindex, nofollow', 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff', 'Referrer-Policy':'no-referrer', 'X-Frame-Options':'DENY' };

export function readHeldInventory(directory) {
  const root = resolve(directory);
  const inventory = JSON.parse(readFileSync(join(root, 'held-inventory.json'), 'utf8'));
  if (inventory.purpose !== 'private-local-only-preview' || inventory.releaseAllowed !== false ||
      inventory.routes?.length !== 176 || new Set(inventory.routes).size !== 176 || inventory.routes.some(p => !routePattern.test(p) || p.includes('//'))) throw new Error('Untrusted held inventory');
  const assets = new Map();
  for (const row of inventory.files) {
    if (!/^[\w./$@()\[\]-]+$/.test(row.name) || row.name.startsWith('/') || row.name.split('/').some(part => !part || part === '.' || part === '..') || assets.has(row.name)) throw new Error('Unsafe inventory asset');
    const path = join(root, row.name), stat = lstatSync(path);
    if (!stat.isFile() || stat.isSymbolicLink()) throw new Error('Nonregular inventory asset');
    const bytes = readFileSync(path);
    if (bytes.length !== row.bytes || sha(bytes) !== row.sha256) throw new Error(`Modified inventory asset: ${row.name}`);
    assets.set(row.name, bytes);
  }
  return { routes: new Set(inventory.routes), assets };
}

export function routeHeldRequest(request, {routes, assets}) {
  const response = (status, body, headers = {}) => ({ status, body, headers:{ ...security, ...headers } });
  const notFound = () => response(404, 'Not in held release route map', {'Content-Type':'text/plain; charset=utf-8'});
  if (!['GET','HEAD'].includes(request.method)) return response(405, 'Method not allowed', {Allow:'GET, HEAD'});
  if (!request.url?.startsWith('/') || request.url.startsWith('//') || /\\|\.{2}/.test(request.url.split('?')[0])) return notFound();
  // Next's dynamic route chunk names use percent-encoded brackets. No other
  // encoded path separators, traversal, or percent escapes are accepted.
  if (/%/.test(request.url.split('?')[0].replace(/%5[bBdD]/g, '')) || (/%/.test(request.url.split('?')[0]) && !request.url.startsWith('/_next/static/'))) return notFound();
  const url = new URL(request.url, 'http://127.0.0.1');
  const path = url.pathname === '/' ? '/' : url.pathname.replace(/\/+$/, '');
  if (path === '/robots.txt') return response(200, 'User-agent: *\nDisallow: /\n', {'Content-Type':'text/plain; charset=utf-8'});
  const isRsc = request.headers.rsc === '1' || url.searchParams.has('_rsc');
  const sendAsset = (key, type) => assets.has(key) ? response(200, assets.get(key), {'Content-Type':type ?? contentTypes[key.slice(key.lastIndexOf('.'))] ?? 'application/octet-stream'}) : notFound();
  if (routes.has(path)) {
    const stem = path === '/' ? 'index' : path.slice(1);
    if (url.pathname !== path && !isRsc) return response(308, '', {Location:path + url.search});
    if (isRsc) {
      const segment = request.headers['next-router-segment-prefetch'];
      // A full Flight document and a segment response are different formats.
      // Never silently serve the full payload for a missing segment.
      let key = `${stem}.rsc`;
      if (segment && typeof segment === 'string') {
        if (!/^\/[\w/$@().-]*$/.test(segment) || segment.includes('..')) return notFound();
        const wanted = `${stem}.segments${segment}.segment.rsc`;
        if (!assets.has(wanted)) return notFound();
        key = wanted;
      }
      const result = sendAsset(key, contentTypes['.rsc']);
      result.headers.Vary = 'RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Router-Segment-Prefetch';
      return result;
    }
    return sendAsset(`${stem}.html`, contentTypes['.html']);
  }
  if (isRsc) return notFound();
  if (path === '/api/og') return sendAsset('og-neutral.png', 'image/png');
  const key = decodeURIComponent(path.slice(1));
  if (key.startsWith('_next/static/') || ['apple-icon.png','favicon.ico','icon.png','manifest.webmanifest','icon-192.png','icon-512.png','images/illustrations/family-education-planning.png'].includes(key)) return sendAsset(key);
  // No sitemap on the held preview, no ads.txt, no direct .rsc/HTML, and no
  // access to the inventory or excluded Next/admin/server files.
  return notFound();
}

export function startHeldServer(directory, port = 0) {
  const inventory = readHeldInventory(directory);
  const server = createServer((req, res) => {
    if (!/^127\.0\.0\.1(?::\d+)?$/.test(req.headers.host ?? '')) { res.writeHead(403, security); res.end('Local only'); return; }
    const result = routeHeldRequest(req, inventory);
    res.writeHead(result.status, result.headers);
    res.end(req.method === 'HEAD' ? undefined : result.body);
  });
  return new Promise((resolve,reject) => { server.once('error', reject); server.listen(port, '127.0.0.1', () => resolve(server)); });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = await startHeldServer(process.argv[2] ?? '.held-fixed-preview', Number(process.argv[3] ?? 3117));
  console.log(`Private held preview: http://127.0.0.1:${server.address().port}`);
}
