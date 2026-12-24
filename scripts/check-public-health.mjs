import { writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ORIGIN = 'https://tsumitate-timemachine.com';
const fixedPaths = ['/', '/orukan'];
// The protected published set is a lower bound: later reviewed releases may
// add URLs, but must not silently remove one of the original 98.
export const protectedPublishedPaths = JSON.parse(readFileSync(
  new URL('../docs/operations/tsumitate-137-migration-manifest.json', import.meta.url), 'utf8'
)).existingPaths;
const marker = /<!-- tsumitate-health-paths:(\[[^\n]*\]) -->/;

export function incidentPaths(body = '') {
  try {
    const paths = JSON.parse(String(body).match(marker)?.[1] || '[]');
    return Array.isArray(paths) ? [...new Set(paths.filter(path =>
      typeof path === 'string' && /^\/(?:[a-z0-9-]+\/?)*$/i.test(path) && !path.includes('//')
    ))].slice(0, 12) : [];
  } catch { return []; }
}

export function incidentBody(result, runUrl = '') {
  return [
    '公開サイトのHTML・サイトマップを読み取り、配信障害を検出しました。広告・計測リンクにはアクセスしていません。',
    `実行記録: ${runUrl}`,
    '',
    ...result.errors.slice(0, 8).map(({ path, reason }) => `- ${path}: ${reason.replace(/[\r\n`]/g, ' ').slice(0, 180)}`),
    '',
    '応答と配信差分を確認してください。次回正常時に同じURLを再検査してIssueを閉じます。',
    `<!-- tsumitate-health-paths:${JSON.stringify([...new Set(result.errors.map(e => e.path))].slice(0, 12))} -->`,
  ].join('\n');
}

export function sitemapPaths(xml, origin = ORIGIN) {
  const paths = [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map(([, raw]) => {
    const url = new URL(raw.trim());
    if (url.origin !== origin || url.search || url.hash) throw new Error('foreign or parameterized sitemap URL');
    return url.pathname;
  });
  if (!/<urlset\b/i.test(xml) || !paths.length || new Set(paths).size !== paths.length) {
    throw new Error('missing or duplicate sitemap entries');
  }
  return paths;
}

export async function checkPublicHealth(fetcher = fetch, origin = ORIGIN, date = new Date(), previous = [],
  { all = false, requiredPaths = protectedPublishedPaths } = {}) {
  const errors = [];
  const checked = new Set();
  async function read(path, sitemap = false) {
    checked.add(path);
    try {
      const response = await fetcher(new URL(path, origin), { redirect: 'error', signal: AbortSignal.timeout(12000) });
      if (response.status !== 200) throw new Error(`HTTP ${response.status}`);
      const body = await response.text();
      if (sitemap) return sitemapPaths(body, origin);
      if (path === '/robots.txt') {
        const lines = body.split(/\r?\n/).map(line => line.trim());
        const sitemaps = lines.filter(line => /^sitemap\s*:/i.test(line))
          .map(line => line.replace(/^sitemap\s*:/i, '').trim());
        if (!sitemaps.includes(`${origin}/sitemap.xml`)) throw new Error('robots sitemap directive missing');
        if (lines.some(line => /^disallow\s*:\s*\/\*?\s*(?:#.*)?$/i.test(line))) {
          throw new Error('robots disallows the whole site');
        }
        return null;
      }
      const canonical = [...body.matchAll(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi)]
        .map(([tag]) => tag.match(/href=["']([^"']+)["']/i)?.[1]);
      if (canonical.length !== 1 || new URL(canonical[0], origin).href !== new URL(path, origin).href) {
        throw new Error('canonical mismatch');
      }
      const robots = [...body.matchAll(/<meta\b[^>]*>/gi)]
        .some(([tag]) => /name=["']robots["']/i.test(tag) && /noindex/i.test(tag));
      if (robots || /noindex/i.test(response.headers?.get('x-robots-tag') || '')) throw new Error('unexpected noindex');
      return null;
    } catch (error) {
      errors.push({ path, reason: error.message });
      return null;
    }
  }
  await read('/robots.txt');
  const paths = await read('/sitemap.xml', true);
  if (paths) {
    const published = new Set(paths.map(path => path === '/' ? '/' : path.replace(/\/+$/, '')));
    for (const required of requiredPaths) {
      if (!published.has(required === '/' ? '/' : required.replace(/\/+$/, ''))) {
        errors.push({ path: required, reason: 'protected published URL absent from sitemap' });
      }
    }
    const variable = paths.filter(path => !fixedPaths.includes(path));
    const sampled = variable.length ? variable[Math.floor(date.getTime() / 86400000) % variable.length] : null;
    const targets = [...new Set(all ? [...paths, ...previous] : [...fixedPaths, sampled, ...previous])]
      .filter(path => path && path !== '/sitemap.xml');
    // Full weekly audits check every sitemap URL with bounded request pressure.
    for (let i = 0; i < targets.length; i += all ? 8 : 1) {
      await Promise.all(targets.slice(i, i + (all ? 8 : 1)).map(path => read(path)));
    }
  } else {
    for (const path of [...fixedPaths, ...previous]) if (path !== '/sitemap.xml') await read(path);
  }
  return { checkedPaths: [...checked], errors };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const result = await checkPublicHealth(fetch, ORIGIN, new Date(), [], { all: process.env.HEALTH_FULL_AUDIT === 'true' });
  if (process.env.HEALTH_REPORT_PATH) await writeFile(process.env.HEALTH_REPORT_PATH, JSON.stringify(result));
  console.log(JSON.stringify(result));
  if (result.errors.length) process.exitCode = 1;
}
