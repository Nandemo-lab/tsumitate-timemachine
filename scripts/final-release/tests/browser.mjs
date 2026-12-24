import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE??'playwright');
import manifest from '../src/manifest.json' with {type:'json'};
import {createRouter} from '../src/router.mjs';
import {rightsSafeRoutes} from '../test-dependencies/rights-safe-routes.mjs';
const root=resolve(process.env.HELD_ROOT??'private-transfer/recovery-stage-final/.held-fixed-preview');
const origin='https://tsumitate-timemachine.com',held=new Set(rightsSafeRoutes.map(r=>'/tools/'+r)),rows=new Map(manifest.routes.map(r=>[r.path,r]));
const sim={...manifest,reviewBlockers:[],fingerprint:'BROWSER_SIMULATION_ONLY'};
const bytes=new Map(manifest.files.map(f=>[f.name,readFileSync(join(root,f.name))]));
for(const f of manifest.files)assert.equal(createHash('sha256').update(bytes.get(f.name)).digest('hex'),f.sha256);
const handler=createRouter(sim,async(n,m)=>new Response(m==='HEAD'?null:bytes.get(n)));
const tasks=[...rows.keys()].map(path=>({path,width:390}));for(const width of [375,430])for(const path of held)tasks.push({path,width});assert.equal(tasks.length,254);
const result={localSimulation:true,productionReleaseAllowed:false,conditions:0,mobile:0,routes:0,calculation:0,failures:[],externalRequests:0,httpErrors:0,pageErrors:0,cspViolations:0,accessibility:{missingAltPages:0,unlabeledPages:0}};
const seen=new Set(),browser=await chromium.launch({...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{}),headless:true,args:['--no-sandbox','--disable-background-networking']});
let idx=0;
async function lane(){
 const context=await browser.newContext({serviceWorkers:'block'});
 let err=0,http=0,external=0,csp=0,rsc=0;
 await context.addInitScript(()=>{window.addEventListener('securitypolicyviolation',()=>{window.__csp=(window.__csp??0)+1;})});
 await context.route('**/*',async route=>{
   try{const req=route.request();const u=new URL(req.url());if(u.origin!==origin){external++;result.externalRequests++;return route.abort();}
   const r=await handler(new Request(req.url(),{method:req.method(),headers:await req.allHeaders()}),sim.fingerprint);
   if(r.status>=400){http++;result.httpErrors++;}
   if(r.headers.get('content-type')?.startsWith('text/x-component'))rsc++;
   return await route.fulfill({status:r.status,headers:Object.fromEntries(r.headers),body:Buffer.from(await r.arrayBuffer())});}catch{await route.abort().catch(()=>{});}
 });
 const page=await context.newPage();
 page.on('pageerror',()=>{err++;result.pageErrors++});
 try{
 while(true){const task=tasks[idx++];if(!task)break;
  const {path,width}=task;const baseline=[err,http,external];
  try{await page.setViewportSize({width,height:844});const res=await page.goto(origin+path,{waitUntil:'load',timeout:30000});assert.equal(res?.status(),200);assert.equal(Boolean(res.headers()['x-robots-tag']),!rows.get(path).indexable);await page.locator('main').first().waitFor({state:'visible'});
   const s=await page.evaluate(()=>{const v=[...document.querySelectorAll('input:not([type=hidden]),select,textarea,button')].filter(x=>x.getClientRects().length);return {scroll:document.documentElement.scrollWidth,width:innerWidth,h1:document.querySelectorAll('h1').length,broken:[...document.images].filter(x=>x.complete&&x.naturalWidth===0).length,missingAlt:[...document.images].filter(x=>!x.hasAttribute('alt')).length,unlabeled:v.filter(x=>!(x.getAttribute('aria-label')?.trim()||x.getAttribute('aria-labelledby')||x.labels?.length||x.textContent?.trim()||x.getAttribute('title')?.trim()||(x.tagName==='INPUT'&&['button','submit','reset'].includes(x.type)&&x.value))).length,csp:window.__csp??0}});
   assert.ok(s.scroll<=s.width+2);assert.equal(s.h1,1);assert.equal(s.broken,0);assert.deepEqual([err,http,external],baseline);result.cspViolations+=s.csp;assert.equal(s.csp,0);if(s.missingAlt)result.accessibility.missingAltPages++;if(s.unlabeled)result.accessibility.unlabeledPages++;seen.add(path);if(held.has(path))result.mobile++;}catch(e){result.failures.push({path,width,reason:e.name});}result.conditions++;
 }
 }finally{await context.close()}
}
try{
 await Promise.all(Array.from({length:4},lane));result.routes=seen.size;
 const context=await browser.newContext({serviceWorkers:'block'});
 let rsc=0;
 await context.route('**/*',async route=>{try{const req=route.request();if(new URL(req.url()).origin!==origin){result.externalRequests++;return route.abort();}const res=await handler(new Request(req.url(),{method:req.method(),headers:await req.allHeaders()}),sim.fingerprint);if(res.status>=400)result.httpErrors++;if(res.headers.get('content-type')?.startsWith('text/x-component'))rsc++;return route.fulfill({status:res.status,headers:Object.fromEntries(res.headers),body:Buffer.from(await res.arrayBuffer())});}catch{await route.abort().catch(()=>{});}});
 const page=await context.newPage();page.on('pageerror',()=>result.pageErrors++);
 for(const width of [375,390,430,1440]){try{rsc=0;await page.setViewportSize({width,height:900});await page.goto(origin+'/tools/plan',{waitUntil:'load'});await page.evaluate(()=>window.__heldNavigationTest='local');await page.getByRole('link',{name:'積立額を計算する →'}).click();await page.waitForURL(origin+'/tools/goal-cost');await page.getByRole('button',{name:'必要な月額を比較する'}).waitFor();assert.equal(await page.evaluate(()=>window.__heldNavigationTest),'local');const nums=page.locator('form').first().locator('input[type=number]');assert.equal(await nums.count(),6);for(const [i,v] of ['1200000','1','0','0','0','0'].entries())await nums.nth(i).fill(v);await page.getByRole('button',{name:'必要な月額を比較する'}).click();await page.getByText('AとBの必要月額は同じです',{exact:true}).waitFor();assert.match(await page.locator('main').innerText(),/100,000円/);await page.goto(origin+'/from/2019',{waitUntil:'load'});await page.getByLabel('実際の拠出元本（円）',{exact:false}).fill('100000');await page.getByLabel('実際の口座残高（円）',{exact:false}).fill('120000');assert.match(await page.locator('main').innerText(),/20,000円/);assert.ok(rsc>0);result.calculation++;}catch(e){result.failures.push({width,reason:'calculation: '+e.name});}}
 await context.close();
}finally{await browser.close();result.success=result.conditions===254&&result.mobile===117&&result.routes===176&&result.calculation===4&&!result.failures.length&&!result.httpErrors&&!result.externalRequests&&!result.pageErrors&&!result.cspViolations;writeFileSync(new URL('../evidence/browser.json',import.meta.url),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));if(!result.success)process.exitCode=1;}
