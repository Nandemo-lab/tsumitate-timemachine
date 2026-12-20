// Full 176-route actual browser gate, with 39 held routes at 3 phone widths.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { writeFileSync } from "node:fs";
import { readHeldInventory, startHeldServer } from './held-fixed-local-server.mjs';
import { rightsSafeRoutes } from './rights-safe-routes.mjs';
const require = createRequire(import.meta.url);
const inventory=readHeldInventory(process.argv[2]??'.held-fixed-preview');
const reportPath=process.argv[3]??'held-fixed-full-browser-report.json';
const providedOrigin=process.env.HELD_TEST_ORIGIN;
if(providedOrigin&&!/^http:\/\/127\.0\.0\.1:\d+$/.test(providedOrigin))throw new Error('Only explicit local Worker origin allowed');
const local=providedOrigin?null:await startHeldServer(process.argv[2]??'.held-fixed-preview');
const origin=providedOrigin??`http://127.0.0.1:${local.address().port}`;
const held=new Set(rightsSafeRoutes.map(route=>'/tools/'+route));
assert.equal(held.size,39);
assert.ok([...held].every(path=>inventory.routes.has(path)));
const tasks=[...inventory.routes].map(path=>({path,width:390}));
for(const width of [375,430]) for(const path of held) tasks.push({path,width});
assert.equal(tasks.length,254);
const report={releaseAllowed:false,localOnly:true,originType:providedOrigin?'local-workerd':'local-static-server',
  expectedRoutes:176,expectedMobileConditions:117,expectedTotal:254,rows:[],failures:[]};
let browser;
try {
  const {chromium}=require('playwright');
  browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{}),args:['--no-sandbox']});
  let next=0;
  async function inspect() {
    const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
    let external=[],failed=[],errors=[];
    await context.route('**/*', route=>{
      const url=new URL(route.request().url());
      if(url.origin===origin)return route.continue();
      // No analytics, ads, or third-party requests leave this isolated context.
      // Record only the host, not identifiers or URL queries.
      external.push(url.hostname);return route.abort();
    });
    const page=await context.newPage();
    page.on('pageerror',e=>errors.push(String(e.message).slice(0,180)));
    page.on('response',r=>{if(r.url().startsWith(origin+'/')&&r.status()>=400)failed.push(`${r.status()} ${new URL(r.url()).pathname}`);});
    while(next<tasks.length) {
      const {path,width}=tasks[next++]; external=[];failed=[];errors=[];
      const row={path,width};
      try {
        await page.setViewportSize({width,height:844});
        const response=await page.goto(origin+path,{waitUntil:'load',timeout:20000});
        assert.equal(response?.status(),200,'HTTP');
        assert.ok((response.headers()['x-robots-tag']??'').includes('noindex'),'missing preview noindex');
        await page.locator('main').first().waitFor({state:'visible',timeout:8000});
        const state=await page.evaluate(()=>{
          const nav=performance.getEntriesByType('navigation')[0];
          const paints=performance.getEntriesByType('paint');
          const eligible=[...document.querySelectorAll('input:not([type=hidden]),select,textarea,button')].filter(x=>x.getClientRects().length);
          const labeled=x=>Boolean(x.getAttribute('aria-label')?.trim()||x.getAttribute('aria-labelledby')||
            (x.labels&&x.labels.length)||x.textContent?.trim()||x.getAttribute('title')?.trim()||
            (x.tagName==='INPUT'&&['button','submit','reset'].includes(x.type)&&x.value));
          return {scrollWidth:document.documentElement.scrollWidth,viewport:innerWidth,
            h1:document.querySelectorAll('h1').length,canonical:document.querySelector('link[rel=canonical]')?.href??null,
            robots:document.querySelector('meta[name=robots]')?.content??null,
            missingAlt:[...document.images].filter(x=>!x.hasAttribute('alt')).length,
            brokenImages:[...document.images].filter(x=>x.complete&&x.naturalWidth===0).length,
            unlabeledControls:eligible.filter(x=>!labeled(x)).length,
            ttfbMs:Math.round(nav?.responseStart??0),loadMs:Math.round(nav?.loadEventEnd??0),
            fcpMs:Math.round(paints.find(x=>x.name==='first-contentful-paint')?.startTime??0)};
        });
        Object.assign(row,state);
        assert.ok(state.scrollWidth<=state.viewport+2,'horizontal overflow');
        assert.equal(state.h1,1,'H1 count');
        assert.equal(state.brokenImages,0,'broken images');
        if(state.canonical){
          const url=new URL(state.canonical);
          assert.ok(url.origin==='https://tsumitate-timemachine.com'&&
            (url.pathname.replace(/\/+$/,'')||'/')===path&&!url.search&&!url.hash,'canonical mismatch');
        }else assert.ok(state.robots?.includes('noindex'),'canonical absent from indexable metadata');
        if(held.has(path))assert.ok(state.robots?.includes('noindex'),'held HTML noindex absent');
        assert.ok(!external.some(h=>/googlesyndication|googleadservices|doubleclick|googletagmanager|google-analytics/i.test(h)),
          'advertising or analytics request attempted');
        assert.equal(failed.length,0,'local asset/route HTTP error');
        assert.equal(errors.length,0,'browser runtime error');
        row.ok=true;
      }catch(error){row.ok=false;row.error=String(error.message).slice(0,180);}
      row.externalHosts=[...new Set(external)].sort(); row.httpFailures=[...new Set(failed)];row.runtimeErrors=[...new Set(errors)];
      report.rows.push(row);
      if(!row.ok)report.failures.push(`${width} ${path}: ${row.error}`);
    }
    await context.close();
  }
  await Promise.all(Array.from({length:3},()=>inspect()));
}catch(error){report.failures.push('Browser runner: '+String(error.message).slice(0,180));}
finally{await browser?.close();local?.close();}
report.observedRoutes=new Set(report.rows.filter(r=>r.ok).map(r=>r.path)).size;
report.successfulMobileConditions=report.rows.filter(r=>r.ok&&held.has(r.path)).length;
report.observedConditions=report.rows.length;
report.accessibilityScreening={missingAltPages:report.rows.filter(r=>r.missingAlt>0).length,
  unlabeledControlPages:report.rows.filter(r=>r.unlabeledControls>0).length,
  note:'Heuristic screening only; not a WCAG conformance audit.'};
report.performanceNote='Local lab timings, not production Core Web Vitals';
report.rows.sort((a,b)=>a.width-b.width||a.path.localeCompare(b.path));
writeFileSync(reportPath,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({observedRoutes:report.observedRoutes,successfulMobileConditions:report.successfulMobileConditions,
 observedConditions:report.observedConditions,accessibilityScreening:report.accessibilityScreening,
 failureCount:report.failures.length,failures:report.failures.slice(0,10),releaseAllowed:false}));
if(report.failures.length||report.observedRoutes!==176||report.successfulMobileConditions!==117||report.observedConditions!==254)process.exitCode=1;
