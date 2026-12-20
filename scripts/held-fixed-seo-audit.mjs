// Current held-candidate SEO contract, not authorization to index or publish.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { heldHistoricalPaths } from './live98-nine-rights-hold.mjs';
import { normalize } from './held-fixed-route-probe.mjs';

const manifestUrl = new URL('../docs/operations/tsumitate-137-migration-manifest.json', import.meta.url);
const supportUrl = new URL('../config/held-legacy-linked-routes.json', import.meta.url);
const indexedSupport = new Set(['/guide/booraku','/guide/system','/guide/tax']);
const oldHeld = new Set(heldHistoricalPaths);
const root = 'https://tsumitate-timemachine.com';
function verifyRow(row, robots, canonicalRequired) {
  assert.equal(row.robots, robots, `Unexpected robots metadata at ${row.route}`);
  if (canonicalRequired) {
    assert.ok(row.canonical, `Missing canonical at ${row.route}`);
    const url = new URL(row.canonical);
    assert.ok(url.origin === root && !url.username && !url.password && !url.search && !url.hash &&
      normalize(url.pathname) === row.route, `Canonical mismatch at ${row.route}`);
  } else {
    assert.equal(row.canonical, null, `Held canonical unexpectedly introduced at ${row.route}`);
  }
}
export function auditHeldSeoReport(report, manifest=JSON.parse(readFileSync(manifestUrl)), support=JSON.parse(readFileSync(supportUrl))) {
  assert.equal(report.releaseAllowed,false);
  assert.equal(report.localOnly,true);
  assert.equal(manifest.releaseAllowed,false);
  assert.equal(manifest.blocked,true);
  assert.equal(report.failures.length,0);
  assert.equal(report.outsideLinkEdges,0);
  assert.equal(report.renderedRoutes,176);
  const old=manifest.existingPaths.map(normalize), added=manifest.newPaths.map(normalize), linked=support.map(normalize);
  const expected=[...old,...added,...linked];
  assert.equal(expected.length,176);
  assert.equal(new Set(expected).size,176);
  const rows=new Map(report.rows.map(row=>[row.route,row]));
  assert.equal(report.rows.length,176);
  assert.equal(rows.size,176);
  const counts={existingIndexMeta:0, existingHeld:0, newHeld:0, linkedIndexMeta:0, linkedHeld:0};
  for(const path of old) {
    const row=rows.get(path); assert.ok(row,`Missing existing route ${path}`);
    if(oldHeld.has(path)){ verifyRow(row,'noindex, follow',false); counts.existingHeld++; }
    else {verifyRow(row,'index, follow',true); counts.existingIndexMeta++;}
  }
  for(const path of added) {
    const row=rows.get(path); assert.ok(row,`Missing new held route ${path}`);
    verifyRow(row,'noindex, nofollow',true); counts.newHeld++;
  }
  for(const path of linked) {
    const row=rows.get(path); assert.ok(row,`Missing linked route ${path}`);
    if(indexedSupport.has(path)){ verifyRow(row,'index, follow',true); counts.linkedIndexMeta++; }
    else{ verifyRow(row,'noindex, follow',false); counts.linkedHeld++; }
  }
  assert.deepEqual(counts,{existingIndexMeta:89,existingHeld:9,newHeld:39,linkedIndexMeta:3,linkedHeld:36});
  return {...counts, total:176, allPreviewResponsesMustNoindex:true, releaseAllowed:false,
    note:'Index metadata does not authorize indexing; held preview HTTP X-Robots-Tag noindex and robots deny all. Rights and production SEO remain separately gated.'};
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const input=process.argv[2]; if(!input) throw new Error('Usage: held-fixed-seo-audit.mjs REPORT');
  console.log(JSON.stringify(auditHeldSeoReport(JSON.parse(readFileSync(input,'utf8'))),null,2));
}
