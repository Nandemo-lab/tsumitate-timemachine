// Local-only two-origin switching exercise. Never contacts an external host.
// Worker module is exercised with a file-backed mock asset binding, not workerd.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import worker from '../worker.held-fixed-preview.mjs';
import { readHeldInventory, startHeldServer } from './held-fixed-local-server.mjs';

const manifest=JSON.parse(readFileSync(new URL('../docs/operations/tsumitate-137-migration-manifest.json',import.meta.url)));
const normalize=p=>p.replace(/\/+$/,'')||'/';
const digest=bytes=>createHash('sha256').update(Buffer.from(bytes)).digest('hex');
const uaOrigin='http://127.0.0.1';
const safeStatus=(response,status)=>response.status===status && /\bnoindex\b/.test(response.headers.get('x-robots-tag')??'') && response.headers.get('cache-control')==='no-store';
function binding(inventory, fault) {
  return {ASSETS:{fetch:async request=>{
    const key=decodeURIComponent(new URL(request.url).pathname.slice(1));
    const bytes=inventory.assets.get(key);
    if(key===fault || !bytes) return new Response(null,{status:404});
    return new Response(request.method==='HEAD'?null:bytes,{status:200});
  }}};
}

export async function rehearse(directory) {
  const inventory=readHeldInventory(directory);
  assert.equal(manifest.releaseAllowed,false);
  const old=manifest.existingPaths.map(normalize);
  assert.equal(old.length,98); assert.equal(new Set(old).size,98);
  const rollback=await startHeldServer(directory);
  const rollbackOrigin=`http://127.0.0.1:${rollback.address().port}`;
  const report={releaseAllowed:false,localOnly:true,workerRuntime:'node-mock-asset-binding',vercelRuntime:'local-static-stand-in',productionChanged:false,
    candidateHtml:0,candidateRsc:0,workerRobots:false,negative:0,recoveryBefore:0,recoveryAfter:0,rollbackTriggered:false};
  const routeRequest=(path,rsc,env)=>worker.fetch(new Request(uaOrigin+path,{headers:rsc?{RSC:'1'}:{}}),env);
  const good=binding(inventory);
  let selected='candidate';
  const front=async (path,rsc=false,env=good)=>selected==='candidate'?
    routeRequest(path,rsc,env):fetch(rollbackOrigin+path,{headers:rsc?{RSC:'1'}:{},redirect:'manual'});
  try {
    for(const path of inventory.routes){
      const stem=path==='/'?'index':path.slice(1);
      for(const rsc of [false,true]){
        const response=await front(path,rsc);
        assert.ok(safeStatus(response,200),`candidate response mismatch ${path}`);
        const expected=inventory.assets.get(stem+(rsc?'.rsc':'.html'));
        assert.equal(digest(await response.arrayBuffer()),digest(expected),`candidate digest mismatch ${path}`);
        if(rsc)report.candidateRsc++;else report.candidateHtml++;
      }
    }
    const robots=await front('/robots.txt');
    report.workerRobots=safeStatus(robots,200)&&(await robots.text())==='User-agent: *\nDisallow: /\n';
    assert.ok(report.workerRobots);
    for(const p of ['/sitemap.xml','/ads.txt','/admin','/held-inventory.json','/index.rsc','/tools/payment-calendar']){
      assert.ok(safeStatus(await front(p),404),`unexpected excluded path ${p}`);report.negative++;
    }
    const baseline=new Map();
    // Retained origin is checked independently BEFORE switching.
    for(const path of old){
      const r=await fetch(rollbackOrigin+path,{redirect:'manual'});
      assert.ok(safeStatus(r,200),`rollback origin not ready ${path}`);
      baseline.set(path,digest(await r.arrayBuffer()));report.recoveryBefore++;
    }
    // Remove one required HTML asset from the candidate binding only. The
    // immutable retained origin stays intact; operator/controller detects 404.
    const bad=binding(inventory,'from/2019.html');
    const health=await front('/from/2019',false,bad);
    assert.equal(health.status,404);
    selected='rollback'; report.rollbackTriggered=true;
    for(const path of old){
      const r=await front(path,false,bad);
      assert.ok(safeStatus(r,200),`rollback response invalid ${path}`);
      assert.equal(digest(await r.arrayBuffer()),baseline.get(path),`rollback body changed ${path}`);
      report.recoveryAfter++;
    }
    assert.equal(report.recoveryBefore,98);assert.equal(report.recoveryAfter,98);
    assert.ok(safeStatus(await front('/sitemap.xml'),404));
    return report;
  }finally{await new Promise(resolve=>rollback.close(resolve));}
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const report=await rehearse(process.argv[2]??'.held-fixed-preview');
  if(process.argv[3])writeFileSync(process.argv[3],JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report));
}
