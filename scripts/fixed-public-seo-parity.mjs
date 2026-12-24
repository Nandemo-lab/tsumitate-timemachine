#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const origin = 'https://tsumitate-timemachine.com';
const normalize = path => path === '/' ? '/' : path.replace(/\/+$/, '');

export function compareFixedSeoParity(inventory, live) {
  if (inventory.releaseAllowed !== false || inventory.counts?.existing !== 98 ||
      inventory.counts?.proposed !== 39 || live.origin !== origin ||
      live.pages?.length !== 98 || live.sitemap?.count !== 98) {
    throw new Error('invalid fixed 98+39 inventory or live baseline');
  }
  const liveByPath = new Map(live.pages.map(page => [normalize(page.path), page]));
  if (liveByPath.size !== 98) throw new Error('duplicate paths in live baseline');
  if (live.pages.some(page => page.status !== 200 || !page.robots ||
      !Array.isArray(page.canonical) || page.canonical.length !== 1)) {
    throw new Error('incomplete live HTTP or SEO baseline');
  }
  const regressions = [];
  for (const built of inventory.existingRoutes) {
    const actual = liveByPath.get(normalize(built.path));
    if (!actual || actual.status !== 200 || !built.htmlExists || !built.rscExists) {
      regressions.push({ path: built.path, reason: 'missing live or emitted HTML/RSC' });
      continue;
    }
    const liveIndexable = !/noindex/i.test(actual.robots ?? '') &&
      !/noindex/i.test(actual.xRobots ?? '');
    const builtIndexable = !!built.robots && !/noindex/i.test(built.robots);
    if (liveIndexable !== builtIndexable) regressions.push({ path: built.path, reason:
      liveIndexable ? 'live indexable, candidate noindex or unspecified' : 'live noindex, candidate indexable' });
    const expected = `${origin}${normalize(built.path)}`;
    if (actual.canonical?.length === 1 && actual.canonical[0].replace(/\/+$/, '') === expected.replace(/\/+$/, '') &&
        built.canonical?.replace(/\/+$/, '') !== expected.replace(/\/+$/, '')) {
      regressions.push({ path: built.path, reason: 'live self canonical missing or changed in candidate' });
    }
  }
  if (inventory.existingRoutes.length !== 98 ||
      new Set(inventory.existingRoutes.map(route => normalize(route.path))).size !== 98 ||
      inventory.existingRoutes.some(route => !liveByPath.has(normalize(route.path)))) {
    throw new Error('candidate existing paths differ from live 98');
  }
  const proposedNoindex = inventory.proposedRoutes.filter(route => /noindex/i.test(route.robots ?? ''));
  const proposedSelfCanonical = inventory.proposedRoutes.filter(route => route.canonical?.replace(/\/+$/, '') ===
    `${origin}${normalize(route.path)}`.replace(/\/+$/, ''));
  return {
    releaseAllowed: false,
    liveBaselineAt: live.checkedAt,
    existingCompared: inventory.existingRoutes.length,
    proposedCompared: inventory.proposedRoutes.length,
    proposedNoindex: proposedNoindex.length,
    proposedSelfCanonical: proposedSelfCanonical.length,
    seoRegressions: regressions,
    blockers: [
      ...(regressions.length ? ['existing index/canonical regression versus recorded live baseline'] : []),
      ...(proposedNoindex.length ? ['reviewed new tools intentionally noindex in development build'] : []),
      'historical series rights and exact 137 route-only packaging unresolved',
      'live baseline must be refreshed immediately before separately approved publication',
    ],
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [inventoryPath, baselinePath, reportPath] = process.argv.slice(2);
  if (!inventoryPath || !baselinePath || !reportPath) throw new Error('usage: fixed-public-seo-parity.mjs INVENTORY LIVE98 REPORT');
  const result = compareFixedSeoParity(JSON.parse(readFileSync(inventoryPath)), JSON.parse(readFileSync(baselinePath)));
  writeFileSync(reportPath, JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify({ existingCompared: result.existingCompared, proposedCompared: result.proposedCompared,
    proposedNoindex: result.proposedNoindex, proposedSelfCanonical: result.proposedSelfCanonical,
    seoRegressionPaths: [...new Set(result.seoRegressions.map(item => item.path))], releaseAllowed: false }));
  // This is evidence for a blocked preflight, never a release GO signal.
}
