import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { auditHeldSeoReport } from './held-fixed-seo-audit.mjs';
import { heldHistoricalPaths } from './live98-nine-rights-hold.mjs';
const manifest=JSON.parse(readFileSync(new URL('../docs/operations/tsumitate-137-migration-manifest.json',import.meta.url)));
const support=JSON.parse(readFileSync(new URL('../config/held-legacy-linked-routes.json',import.meta.url)));
const norm=p=>p.replace(/\/+$/,'')||'/';
const indexMeta=route=>({route,robots:'index, follow',canonical:'https://tsumitate-timemachine.com'+route});
const hold=route=>({route,robots:'noindex, follow',canonical:null});
const fixture=()=>({releaseAllowed:false,localOnly:true,failures:[],outsideLinkEdges:0,renderedRoutes:176,rows:[
  ...manifest.existingPaths.map(norm).map(r=>heldHistoricalPaths.includes(r)?hold(r):indexMeta(r)),
  ...manifest.newPaths.map(norm).map(route=>({...indexMeta(route),robots:'noindex, nofollow'})),
  ...support.map(norm).map(r=>['/guide/booraku','/guide/system','/guide/tax'].includes(r)?indexMeta(r):hold(r)),
]});
test('176 route metadata exact, distinction between HTML index and HTTP held preview',()=>{
  const result=auditHeldSeoReport(fixture());
  assert.equal(result.total,176); assert.equal(result.existingIndexMeta,89);
  assert.equal(result.existingHeld,9); assert.equal(result.newHeld,39);
  assert.equal(result.linkedIndexMeta,3); assert.equal(result.linkedHeld,36);
  assert.equal(result.releaseAllowed,false); assert.equal(result.allPreviewResponsesMustNoindex,true);
});

for(const [label,modify] of [
  ['unexpected noindex on retained indexable route', r=>r.rows.find(x=>x.route==='/').robots='noindex, follow'],
  ['old historical route newly indexable',r=>r.rows.find(x=>x.route==='/from/2019').robots='index, follow'],
  ['new held route wrong canonical',r=>r.rows.find(x=>x.route==='/tools/plan').canonical='https://example.org/tools/plan'],
  ['canonical query',r=>r.rows.find(x=>x.route==='/').canonical='https://tsumitate-timemachine.com/?q=1'],
  ['missing support route',r=>r.rows.pop()],
  ['duplicate route',r=>r.rows[0]=r.rows[1]],
  ['outside links',r=>r.outsideLinkEdges=1],
  ['rights failures',r=>r.failures=['marker']],
  ['release flag',r=>r.releaseAllowed=true]
]) test('reject '+label,()=>{const r=fixture();modify(r);assert.throws(()=>auditHeldSeoReport(r));});
