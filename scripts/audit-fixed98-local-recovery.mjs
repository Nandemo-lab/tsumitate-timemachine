import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

// Run only against an isolated localhost rebuild of the pinned production SHA.
// Live responses are read for comparison, then discarded; no page body, RSC
// payload, source data or executable asset is saved to the evidence file.
const sourceSha = 'e3567040cb15c096d869f5c69c1fdfda5ef954b5'
const local = 'http://127.0.0.1:3000'
const live = 'https://tsumitate-timemachine.com'
const baseline = JSON.parse(await readFile('audit/docs/operations/phase-v-live98-dependency-digests-2026-12-14.json', 'utf8'))
assert.equal(baseline.summary.sourceShaObservedPreviously, sourceSha)
assert.equal(baseline.origin, live)
assert.equal(baseline.pages.length, 98)
assert.equal(new Set(baseline.pages.map(row => row.path)).size, 98)
assert.equal(baseline.assets.length, 22)
const hash = value => createHash('sha256').update(value).digest('hex')
const digest = bytes => ({ bytes: bytes.length, sha256: hash(bytes) })
const timeout = () => AbortSignal.timeout(20000)

async function request(origin, path, headers = {}) {
  const response = await fetch(origin + path, { headers, redirect: 'manual', signal: timeout() })
  return { status: response.status, type: (response.headers.get('content-type') || '').split(';')[0],
    location: response.headers.get('location'), bytes: Buffer.from(await response.arrayBuffer()) }
}
function samePathRscRedirect(path, location) {
  if (!location) return null
  const target = new URL(location, local)
  if (target.origin !== local || target.pathname !== path || target.searchParams.size !== 1 || !target.searchParams.has('_rsc')) return null
  return target.pathname + target.search
}
const attr = (tag, key) => tag?.match(new RegExp(`\\b${key}=["']([^"']*)["']`, 'i'))?.[1] ?? ''
const tag = (html, name, key, value) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))]
  .find(match => attr(match[0], key).toLowerCase() === value)?.[0] ?? ''
function fingerprints(html) {
  const visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  const links = [...html.matchAll(/<a\b[^>]*>/gi)].map(match => attr(match[0], 'href'))
    .filter(href => href.startsWith('/')).sort()
  return {
    visibleText: hash(visible), title: hash(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? ''),
    description: hash(attr(tag(html, 'meta', 'name', 'description'), 'content')),
    h1: hash(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? ''),
    internalLinks: hash(JSON.stringify(links)),
    canonical: attr(tag(html, 'link', 'rel', 'canonical'), 'href'),
    robots: attr(tag(html, 'meta', 'name', 'robots'), 'content'),
  }
}
const rows = []
const rebuiltAssetPaths = new Set()
for (const expected of baseline.pages) {
  const path = expected.path
  try {
    const [rebuilt, published] = await Promise.all([request(local, path), request(live, path)])
    const recordedStillLive = published.status === expected.status && hash(published.bytes) === expected.sha256
    const a = fingerprints(rebuilt.bytes.toString('utf8'))
    const b = fingerprints(published.bytes.toString('utf8'))
    for (const match of rebuilt.bytes.toString('utf8').matchAll(/\/_next\/static\/[A-Za-z0-9_./%-]+/g)) rebuiltAssetPaths.add(match[0])
    const semantic = Object.fromEntries(Object.keys(a).map(key => [key, a[key] === b[key]]))
    let rsc = await request(local, path, { RSC: '1' })
    const bareRscStatus = rsc.status
    const safeRscPath = rsc.status === 307 ? samePathRscRedirect(path, rsc.location) : null
    if (safeRscPath) rsc = await request(local, safeRscPath, { RSC: '1' })
    rows.push({ path, recordedStillLive, localHtmlStatus: rebuilt.status,
      htmlByteMatchesRecorded: hash(rebuilt.bytes) === expected.sha256,
      semantic, bareRscStatus, safeRscRedirect: Boolean(safeRscPath),
      localRscStatus: rsc.status, localRscType: rsc.type,
      rscByteMatchesRecorded: hash(rsc.bytes) === expected.rsc.sha256,
      rscByteLengthDifference: rsc.bytes.length - expected.rsc.bytes })
  } catch (error) { rows.push({ path, error: error instanceof Error ? error.name : 'unknown' }) }
}
const assets = []
for (const expected of baseline.assets) {
  try {
    const rebuilt = await request(local, expected.path)
    assets.push({ path: expected.path, status: rebuilt.status,
      byteMatchesRecorded: hash(rebuilt.bytes) === expected.sha256 })
  } catch (error) { assets.push({ path: expected.path, error: error instanceof Error ? error.name : 'unknown' }) }
}
const rebuiltAssets = []
for (const path of [...rebuiltAssetPaths].sort()) {
  try {
    const response = await request(local, path)
    rebuiltAssets.push({ path, status: response.status, ...digest(response.bytes) })
  } catch (error) { rebuiltAssets.push({ path, error: error instanceof Error ? error.name : 'unknown' }) }
}
let og = { status: null, byteMatchesRecorded: false }
try {
  const rebuilt = await request(local, baseline.og.path)
  og = { status: rebuilt.status, type: rebuilt.type, byteMatchesRecorded: hash(rebuilt.bytes) === baseline.og.sha256 }
} catch (error) { og = { error: error instanceof Error ? error.name : 'unknown' } }
const count = key => rows.filter(row => row[key]).length
const semanticCounts = Object.fromEntries(Object.keys(fingerprints('')).map(key =>
  [key, rows.filter(row => row.semantic?.[key]).length]))
const summary = { sourceSha, existingCount: rows.length, currentLiveMatchesRecorded: count('recordedStillLive'),
  localHtml200: rows.filter(row => row.localHtmlStatus === 200).length,
  htmlByteMatchesRecorded: count('htmlByteMatchesRecorded'), semanticCounts,
  bareRsc200: rows.filter(row => row.bareRscStatus === 200).length,
  safeRscRedirects: count('safeRscRedirect'),
  localRsc200: rows.filter(row => row.localRscStatus === 200 && row.localRscType === 'text/x-component').length,
  rscByteMatchesRecorded: count('rscByteMatchesRecorded'),
  baselineAssetPathsAvailable: assets.filter(asset => asset.status === 200).length,
  baselineAssetBytesMatch: assets.filter(asset => asset.byteMatchesRecorded).length,
  rebuiltAssetCount: rebuiltAssets.length,
  rebuiltAssetHttp200: rebuiltAssets.filter(asset => asset.status === 200).length,
  og, independentPublicOriginVerified: false, executableVercelArtifactPreserved: false,
  fullRollbackEquivalenceProven: false }
await mkdir('rollback-evidence', { recursive: true })
await writeFile('rollback-evidence/fixed98-local-recovery.json', JSON.stringify({ capturedAt: new Date().toISOString(),
  purpose: 'internal-only diagnostic; not a release or rollback approval', summary, rows, assets, rebuiltAssets }, null, 2) + '\n')
console.log(JSON.stringify(summary, null, 2))
// CI success means the diagnostic ran completely, not that rollback is ready.
assert.equal(rows.length, 98)
assert.equal(rows.filter(row => row.error).length, 0, 'incomplete 98-route recovery diagnostic')
assert.equal(summary.currentLiveMatchesRecorded, 98, 'saved production reference changed')
assert.equal(summary.localHtml200, 98, 'isolated rebuild lost published routes')
assert.equal(summary.rebuiltAssetCount, 22, 'isolated rebuild changed referenced static asset count')
assert.equal(summary.rebuiltAssetHttp200, 22, 'isolated rebuild has broken static assets')
