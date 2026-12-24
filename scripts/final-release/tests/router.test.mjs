import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve,join} from 'node:path';
import {createRouter} from '../src/router.mjs';
import manifest from '../src/manifest.json' with {type:'json'};
import {makeRemotePlan} from '../test-dependencies/remote-plan.mjs';
const root=resolve(process.env.HELD_ROOT??'private-transfer/recovery-stage-final/.held-fixed-preview'),origin='https://tsumitate-timemachine.com';
const raw=JSON.parse(readFileSync(join(root,'held-inventory.json')));
const hash=b=>createHash('sha256').update(b).digest('hex');
const fsRead=async (name,method)=>new Response(method==='HEAD'?null:readFileSync(join(root,name)));
const closed=createRouter(manifest,fsRead);
// Test-only synthetic approval fixture. Never written to production manifest or config.
const sim={...manifest,reviewBlockers:[],fingerprint:'SIMULATION_ONLY_NOT_A_DEPLOYABLE_APPROVAL'};
const active=createRouter(sim,fsRead);
const request=(p,headers={},method='GET')=>new Request(new URL(p,origin),{headers,method});
const send=(p,headers={},method='GET')=>active(request(p,headers,method),sim.fingerprint);
test('fixed artifact remains closed even with its fingerprint and 946 known objects',async()=>{
 for(const row of makeRemotePlan(raw)){const r=await closed(request(row.path,row.headers),manifest.fingerprint);assert.equal(r.status,503,row.name);assert.match(r.headers.get('x-robots-tag'),/noindex/);}
 assert.match(await (await closed(request('/robots.txt'),manifest.fingerprint)).text(),/Disallow: \/\n/);
});
test('unapproved and unknown approval are fail closed in simulation too',async()=>{for(const k of [undefined,'','wrong',manifest.fingerprint])assert.equal((await active(request('/'),k)).status,503);});
test('exact 946 SHA256 payloads on public-router simulation, GET and HEAD',async()=>{
 let c={html:0,rsc:0,segment:0,asset:0};
 for(const item of makeRemotePlan(raw)){const r=await send(item.path,item.headers);assert.equal(r.status,200,item.name);assert.equal(hash(Buffer.from(await r.arrayBuffer())),item.sha256,item.name);if(item.kind==='html'){const row=manifest.routes.find(x=>x.path===item.path);assert.equal(r.headers.has('x-robots-tag'),!row.indexable);}else assert.match(r.headers.get('x-robots-tag'),/noindex/);assert.match(r.headers.get('content-security-policy'),/connect-src 'self'/); const h=await send(item.path,item.headers,'HEAD');assert.equal(h.status,200,item.name);assert.equal((await h.arrayBuffer()).byteLength,0);c[item.kind]++;}
 assert.deepEqual(c,{html:176,rsc:176,segment:528,asset:66});
});
test('sitemap matches canonical/indexable metadata, 98 preserved, old 9 not indexed',async()=>{
 const s=await send('/sitemap.xml');assert.equal(s.status,200);assert.equal(s.headers.has('x-robots-tag'),false);
 const p=[...(await s.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);assert.equal(p.length,92);assert.equal(new Set(p).size,92);
 assert.deepEqual(p,manifest.routes.filter(r=>r.indexable).map(r=>origin+r.path));
 assert.equal(manifest.routes.filter(r=>r.existing).length,98);assert.equal(manifest.routes.filter(r=>r.existing&&!r.indexable).length,9);
 assert.equal(manifest.routes.filter(r=>!r.indexable).length,84);
 const robot=await send('/robots.txt');assert.match(await robot.text(),/Sitemap: https:\/\/tsumitate-timemachine.com\/sitemap.xml/);
});
test('disallow unknown hosts, alternate deploy URLs, direct private objects and unlisted paths',async()=>{
 for(const p of ['https://evil.example/','https://tsumitate-held-176-recovery.netlify.app/','/index.html','/index.rsc','/index.segments/_tree.segment.rsc','/held-inventory.json','/data/verified/foo.json','/_next/server/foo.js','/ads.txt','/api/other','/.netlify/functions/public-recovery','/not-a-route','//evil.example/a','/%2f','/guide//index-investing','/_next/static/%2e%2e/secret'])assert.equal((await send(p)).status,404,p);
 for(const s of ['/not-real','/../../etc/passwd','/a%2Fb'])assert.equal((await send('/?_rsc=x',{RSC:'1','Next-Router-Segment-Prefetch':s})).status,404,s);
 assert.equal((await send('/',{}, 'POST')).status,405);
});
test('canonical redirect preserves query, no host injection',async()=>{
 for(const p of ['http://tsumitate-timemachine.com/guide?x=1','https://www.tsumitate-timemachine.com/guide?x=1','/guide/?x=1']){
 const r=await send(p);assert.equal(r.status,308);assert.equal(r.headers.get('location'),origin+'/guide?x=1');}
});
test('three existing retired URLs preserve permanent redirect and remain closed before release',async()=>{
 for(const [alias,target] of [['/fang','/fund/fangplus'],['/schd','/fund/schd'],['/ranking/beginner','/ranking']]){
  assert.ok(manifest.routes.some(row=>row.path===target));assert.ok(!manifest.routes.some(row=>row.path===alias));
  for(const method of ['GET','HEAD']){
   const response=await send(alias+'?source=legacy',{},method);assert.equal(response.status,301);assert.equal(response.headers.get('location'),origin+target+'?source=legacy');
   assert.equal((await closed(request(alias,{},method),manifest.fingerprint)).status,503);
  }
 }
});
test('storage error stays nonindex and fails 503',async()=>{const broken=createRouter(sim,async()=>{throw Error('asset unavailable');});const r=await broken(request('/'),sim.fingerprint);assert.equal(r.status,503);assert.match(r.headers.get('x-robots-tag'),/noindex/);});
