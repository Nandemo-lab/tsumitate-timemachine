import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, lstatSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { historicalDerivedClaim } from './static-137-release-audit.mjs';

const origin = 'https://tsumitate-timemachine.com';
export const normalize = path => path === '/' ? '/' : path.replace(/\/+$/, '');
const routePattern = /^\/(?:[a-z0-9-]+\/?)*$/;
const staticPattern = /(?:\/_next\/)?(static\/(?:[\w./\[\]-]|%5[bBdD])+\.(?:js|css|woff2?|png|svg|webp|ico|jpe?g))/g;
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const rawMarker = bytes => (bytes.includes('observationCount') && bytes.includes('monthlyReturn')) || /monthlyPrices|monthlyReturns|(?:data\/)?verified\/[\w.-]+\.json|2018-01.{0,120}2018-02.{0,120}2018-03/i.test(bytes.toString('utf8'));

export function fixedHeldScope(manifest, legacy, snapshot) {
  const old = manifest.existingPaths.map(normalize), added = manifest.newPaths.map(normalize);
  const support = legacy.map(normalize);
  const historical = snapshot.internalLinks.outsideSitemap.map(row => normalize(row.path));
  const all = [...old, ...added, ...support];
  if (manifest.origin !== origin || manifest.blocked !== true || manifest.releaseAllowed !== false ||
      old.length !== 98 || added.length !== 39 || support.length !== 39 ||
      new Set(all).size !== 176 || all.some(path => !routePattern.test(path) || path.includes('//')) ||
      snapshot.pages.length !== 98 || new Set(snapshot.pages.map(row => normalize(row.path))).size !== 98 || snapshot.pages.some(row => row.status !== 200 || !old.includes(normalize(row.path))) ||
      historical.length !== 39 || new Set(historical).size !== 39 || historical.some(path => !support.includes(path)) ||
      snapshot.internalLinks.outsideSitemap.some(row => row.status !== 200)) throw new Error('Fixed held route boundary changed');
  return { old, added, support, all };
}

export function inspectHeldBuild({ scope, nextRoot = '.next', publicRoot = 'public' }) {
  const root = resolve(nextRoot), app = join(root, 'server/app'), allowed = new Set(scope.all);
  const files = new Map(), failures = [], missingLinks = new Map(), rows = [], references = new Set();
  const read = path => {
    if (!existsSync(path) || !lstatSync(path).isFile() || lstatSync(path).isSymbolicLink()) throw new Error(`Missing regular file: ${path}`);
    return readFileSync(path);
  };
  const add = (key, path, inspectText = false) => {
    if (files.has(key)) return files.get(key);
    const bytes = read(path), text = inspectText ? bytes.toString('utf8') : '';
    // Cloudflare Free permits individual Static Assets up to 25 MiB. An
    // over-limit file remains a blocker even though this is local-only.
    if (bytes.length > 25 * 1024 * 1024) failures.push(`Oversize asset: ${key}`);
    if (rawMarker(bytes)) failures.push(`Raw historical marker: ${key}`);
    if (inspectText) {
      const claim = historicalDerivedClaim(text);
      if (claim) failures.push(`Historical derivative stop signal: ${key} (${claim})`);
      for (const match of text.matchAll(staticPattern)) references.add(decodeURIComponent(match[1]));
    }
    files.set(key, bytes);
    return bytes;
  };
  for (const route of scope.all) {
    const stem = route === '/' ? 'index' : route.slice(1);
    try {
      const html = add(`${stem}.html`, join(app, `${stem}.html`), true).toString('utf8');
      add(`${stem}.rsc`, join(app, `${stem}.rsc`), true);
      if (/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle|googletagmanager\.com\/gtag\/js/.test(html)) failures.push(`Held preview includes live analytics or ad scripts: ${route}`);
      const robots = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i)?.[1] ?? null;
      const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1] ?? null;
      const outside = new Set();
      for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) {
        const url = new URL(href.replaceAll('&amp;', '&'), origin + route);
        const path = normalize(url.pathname);
        if (url.origin === origin && !allowed.has(path)) outside.add(path);
      }
      for (const path of outside) {
        if (!missingLinks.has(path)) missingLinks.set(path, []);
        missingLinks.get(path).push(route);
      }
      // Next's RSC contains component props and chunk references; all emitted
      // route segment payloads are scanned as well, not just the main Flight.
      const segDir = join(app, `${stem}.segments`);
      function scanSegments(dir, prefix) {
        for (const entry of readdirSync(dir, {withFileTypes: true})) {
          if (entry.isSymbolicLink()) { failures.push(`Symlink in route segments: ${route}`); continue; }
          const path = join(dir, entry.name), key = `${prefix}/${entry.name}`;
          if (entry.isDirectory()) scanSegments(path, key);
          else if (entry.isFile() && entry.name.endsWith('.rsc')) add(key, path, true);
        }
      }
      if (existsSync(segDir)) scanSegments(segDir, `${stem}.segments`);
      rows.push({route, robots, canonical, outsideLinks: [...outside].sort()});
    } catch (err) { failures.push(`${route}: ${err.message}`); }
  }
  // Only assets actually referenced in the selected HTML/RSC/segments and
  // their text dependencies are copied. This is not a whole .next export.
  for (const path of references) {
    if (!/^static\/[\w./\[\]-]+$/.test(path) || path.split('/').includes('..')) { failures.push(`Unsafe asset reference: ${path}`); continue; }
    try { add(`_next/${path}`, join(root, path), /\.(?:js|css)$/.test(path)); }
    catch (err) { failures.push(`Missing referenced static asset: ${path}`); }
  }
  for (const file of ['apple-icon.png','favicon.ico','icon.png','manifest.webmanifest']) {
    try { add(file, join(app, `${file}.body`)); } catch (err) { failures.push(err.message); }
  }
  for (const file of ['icon-192.png','icon-512.png','images/illustrations/family-education-planning.png']) {
    try { add(file, join(resolve(publicRoot), file)); } catch (err) { failures.push(err.message); }
  }
  if (files.size + 2 > 20_000) failures.push("Held asset count exceeds Workers Free static asset limit");
  const report = { releaseAllowed: false, localOnly: true, existingSitemap: scope.old.length,
    additionalHeld: scope.added.length, existingLinkedOutsideSitemap: scope.support.length,
    knownRoutes: scope.all.length, renderedRoutes: rows.length, files: files.size,
    bytes: [...files.values()].reduce((sum, bytes) => sum + bytes.length, 0),
    largestAssetBytes: Math.max(0, ...[...files.values()].map(bytes => bytes.length)),
    missingLinkDestinations: missingLinks.size, outsideLinkEdges: [...missingLinks.values()].reduce((sum, from) => sum + from.length, 0),
    outsideLinks: [...missingLinks].map(([path, from]) => ({path, from})),
    seoHeldOld: rows.filter(r => scope.old.includes(r.route) && (r.robots?.includes('noindex') || !r.canonical)).map(r => r.route),
    failures: [...new Set(failures)], rows };
  return { report, files };
}

export function localPackage(inspection, destination, ogPath) {
  const { report, files } = inspection;
  if (report.failures.length || report.missingLinkDestinations || report.renderedRoutes !== report.knownRoutes) throw new Error('Cannot package a held candidate containing unresolved emitted-rights or file failures');
  if (ogPath) {
    const og = readFileSync(ogPath);
    if (og.length < 100 || !og.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])) || og.readUInt32BE(16) !== 1200 || og.readUInt32BE(20) !== 630 || rawMarker(og)) throw new Error('Invalid local neutral OG image');
    files.set('og-neutral.png', og);
  }
  if (existsSync(destination)) throw new Error('Use a new empty candidate directory');
  mkdirSync(destination, {recursive:true});
  for (const [name, bytes] of files) {
    const path = join(destination, name);
    mkdirSync(dirname(path), {recursive:true});
    writeFileSync(path, bytes);
  }
  const inventory = { purpose: 'private-local-only-preview', releaseAllowed: false, routes: report.rows.map(row => row.route),
    files: [...files].map(([name, bytes]) => ({name, bytes:bytes.length, sha256:sha(bytes)})) };
  writeFileSync(join(destination, 'held-inventory.json'), JSON.stringify(inventory, null, 2) + '\n');
  return inventory;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const readJson = path => JSON.parse(readFileSync(path, 'utf8'));
  const scope = fixedHeldScope(readJson('docs/operations/tsumitate-137-migration-manifest.json'),
    readJson('config/held-legacy-linked-routes.json'), readJson('docs/operations/phase-r-live-98-readonly-2026-12-08.json'));
  const inspection = inspectHeldBuild({scope});
  const option = name => process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : null;
  if (option('--report')) writeFileSync(option('--report'), JSON.stringify(inspection.report, null, 2) + '\n');
  const {rows, outsideLinks, ...summary} = inspection.report;
  console.log(JSON.stringify({...summary, outsideLinkSample: outsideLinks.slice(0,10).map(row => ({path:row.path, sources:row.from.length}))}));
  if (option('--package')) localPackage(inspection, resolve(option('--package')), option('--og'));
  if (inspection.report.failures.length || inspection.report.missingLinkDestinations) process.exitCode = 1;
}
