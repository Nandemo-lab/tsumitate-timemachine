import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { rightsSafeRoutes } from './rights-safe-routes.mjs';

// This is a blocked, read-only preflight. It never creates deployable assets.
// A green --expect-blocked run is evidence of a working stop, not a release.
const args = process.argv.slice(2);
const option = (name) => {
  const index = args.indexOf(name);
  return index < 0 ? null : args[index + 1];
};
const normalize = (path) => path === '/' ? '/' : path.replace(/\/+$/, '');
const manifest = JSON.parse(readFileSync('docs/operations/tsumitate-137-migration-manifest.json', 'utf8'));
const live = JSON.parse(readFileSync('docs/operations/phase-r-live-98-readonly-2026-12-08.json', 'utf8'));
const prerender = JSON.parse(readFileSync('.next/prerender-manifest.json', 'utf8'));
const fixedExisting = manifest.existingPaths.map(normalize);
const fixedNew = manifest.newPaths.map(normalize);
const allowed = new Set([...fixedExisting, ...fixedNew]);
const livePaths = live.pages.map((page) => normalize(page.path));
const expectedNew = rightsSafeRoutes.map((route) => `/tools/${route}`);
const sameSet = (a, b) => a.length === b.length &&
  new Set(a).size === a.length && new Set(b).size === b.length &&
  a.every((path) => b.includes(path));
const blockers = [];
if (manifest.origin !== 'https://tsumitate-timemachine.com' ||
    manifest.blocked !== true || manifest.releaseAllowed !== false ||
    fixedExisting.length !== 98 || fixedNew.length !== 39 || allowed.size !== 137) {
  blockers.push('The fixed manifest is not blocked 98+39 with releaseAllowed:false');
}
if (!sameSet(fixedExisting, livePaths) || live.pages.some((page) => page.status !== 200)) {
  blockers.push('The 98 fixed paths differ from the last recorded live 98 snapshot');
}
if (!sameSet(fixedNew, expectedNew)) blockers.push('The fixed 39 differ from the reviewed calculator route list');
if (manifest.developmentBaseSha === manifest.isolatedCandidateSha) {
  blockers.push('The historical isolated SHA was mistakenly used as the current development base');
}
const ancestor = spawnSync('git', ['merge-base', '--is-ancestor', manifest.developmentBaseSha, 'HEAD']);
if (ancestor.status !== 0) blockers.push('The pinned development base is not an ancestor of this checkout');

const missing = [];
for (const path of allowed) {
  const stem = path === '/' ? 'index' : path.slice(1);
  for (const extension of ['html', 'rsc']) {
    if (!existsSync(join('.next/server/app', `${stem}.${extension}`))) missing.push(`${path} (${extension})`);
  }
}
if (missing.length) blockers.push(`${missing.length} fixed HTML/RSC outputs are missing`);
const staticRoutes = Object.entries(prerender.routes)
  .filter(([, metadata]) => metadata.routeType === 'page' && metadata.compute === 'static')
  .map(([path]) => normalize(path));
const excluded = staticRoutes.filter((path) => !allowed.has(path));
if (staticRoutes.length <= allowed.size || excluded.length === 0) {
  blockers.push('The generated route exclusion set is empty or incomplete');
}

// The existing isolated Worker consumes a full static route map. It must not
// be pointed at the custom domain or treated as a fixed 137 release Worker.
const fullMapPath = '.open-next/static-route-map.json';
const fullMap = existsSync(fullMapPath) ? JSON.parse(readFileSync(fullMapPath, 'utf8')) : null;
if (!fullMap || !sameSet(fullMap.map(normalize), [...allowed])) {
  blockers.push('No isolated Worker asset and route map pair for exactly 137 routes');
}
const emitted = spawnSync(process.execPath, ['scripts/full-emitted-rights-audit.mjs', '--strict'],
  { encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
let rights = null;
try { rights = JSON.parse(emitted.stdout.trim().split('\n').at(-1)); }
catch { blockers.push('The full emitted rights audit did not produce a parseable report'); }
if (emitted.status !== 0) blockers.push('The full emitted rights audit rejects the current build');

const report = {
  sourceSha: spawnSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).stdout.trim(),
  pinnedDevelopmentBaseSha: manifest.developmentBaseSha,
  oldIsolatedCandidateSha: manifest.isolatedCandidateSha,
  existingPaths: fixedExisting.length,
  newPaths: fixedNew.length,
  overlap: fixedExisting.filter((path) => fixedNew.includes(path)),
  htmlRscPairs: allowed.size - new Set(missing.map((path) => path.split(' (')[0])).size,
  generatedStaticRoutes: staticRoutes.length,
  excludedPaths: excluded,
  fullPreviewRouteMapCount: fullMap?.length ?? null,
  rights: rights && {
    rawBundleFiles: rights.rawBundleFiles,
    rawStaticChunks: rights.rawBundleFilesByArea?.static,
    referencedRawRouteCount: rights.referencedRawRouteCount,
    fundMetadataHistoricalDependency: rights.fundMetadataHistoricalDependency,
  },
  blocked: true,
  releaseAllowed: false,
  artifactCreated: false,
  blockers,
};
if (option('--report')) writeFileSync(resolve(option('--report')), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ ...report, excludedPaths: `${excluded.length} paths (see --report JSON)` }));
if (args.includes('--expect-blocked')) {
  if (!blockers.length) process.exitCode = 1;
} else {
  process.exitCode = 1; // Asset packaging needs a separate reviewed, exact 137 builder.
}
