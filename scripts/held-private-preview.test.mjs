import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import worker from '../worker.held-private-preview.mjs';
const host='tsumitate-held-176-isolated.nandemomail24.workers.dev';
const fixture='qa:'+'a'.repeat(40);
const digest=createHash('sha256').update(fixture).digest('hex');
const basic='Basic '+Buffer.from(fixture).toString('base64');
let hits=0;let last;
const env={PREVIEW_AUTH_SHA256:digest,ASSETS:{fetch:async request=>{hits++;last=request;return new Response('fixture-only')}}};
const req=(path,headers={},method='GET',origin='https://'+host)=>new Request(origin+path,{headers,method});
async function check(request,expected,vars=env){const r=await worker.fetch(request,vars);assert.equal(r.status,expected);assert.match(r.headers.get('x-robots-tag'),/noindex/);assert.match(r.headers.get('cache-control'),/no-store/);return r;}
test('static configuration requires every URL to invoke auth and forbids previews/custom domains',()=>{
 const c=JSON.parse(readFileSync(new URL('../wrangler.held-private-isolated.jsonc',import.meta.url)));
 assert.equal(c.name,'tsumitate-held-176-isolated');assert.equal(c.assets.run_worker_first,true);assert.equal(c.preview_urls,false);assert.equal(c.workers_dev,true);assert.equal(c.routes,undefined);assert.equal(c.route,undefined);
});
test('all data paths including assets and RSC denied absent credentials',async()=>{let before=hits;for(const p of ['/','/from/2019','/foo','/_next/static/foo.js','/index.html','/from/2019?_rsc=abc','/api/og','/held-inventory.json','/__release'])await check(req(p),401);assert.equal(hits,before)});
test('robots disallow all even when the secret is absent',async()=>{assert.equal(await(await check(req('/robots.txt'),200,{})).text(),'User-agent: *\nDisallow: /\n')});
test('misconfigured hash never falls through',async()=>{let before=hits;for(const v of [undefined,'not-hash','f'.repeat(63)])await check(req('/',{Authorization:basic}),503,{...env,PREVIEW_AUTH_SHA256:v});assert.equal(hits,before)});
test('wrong auth; ambiguous schemes, malformed and query-string credentials denied',async()=>{for(const h of ['Bearer '+fixture,'Basic invalid','Basic '+Buffer.from('qa:'+'b'.repeat(40)).toString('base64'),basic+' garbage'])await check(req('/',{Authorization:h}),401);await check(req('/?auth='+encodeURIComponent(basic)),401)});
test('external or production host is denied regardless of valid credentials',async()=>{for(const o of ['https://tsumitate-timemachine.com','https://www.tsumitate-timemachine.com','http://'+host,'https://other.workers.dev'])await check(req('/',{Authorization:basic},'GET',o),404)});
test('valid authorization allows only existing held routes without sending credentials to binding',async()=>{let before=hits;let r=await check(req('/from/2019',{Authorization:basic,Cookie:'untrusted=1'}),200);assert.equal(await r.text(),'fixture-only');assert.equal(hits,before+1);assert.equal(last.headers.get('Authorization'),null);assert.equal(last.headers.get('Cookie'),null);await check(req('/foo',{Authorization:basic}),404);await check(req('/held-inventory.json',{Authorization:basic}),404);assert.equal(hits,before+1)});
test('method and release identity boundary',async()=>{await check(req('/',{Authorization:basic},'POST'),405);const r=await check(req('/__release',{Authorization:basic}),200);assert.equal((await r.json()).sha,'08a710cae8ad7d0e8bd9829a1ae3ca85fa0d964b')});
test('binding failure does not leak errors',async()=>{const r=await check(req('/',{Authorization:basic}),502,{...env,ASSETS:{fetch:async()=>{throw Error('fixture secret value')}}});assert.equal(await r.text(),'Verification asset unavailable')});
