import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { readHeldInventory, startHeldServer } from './held-fixed-local-server.mjs';
const require = createRequire(import.meta.url);
const directory = process.argv[2] ?? '.held-fixed-preview';
const reportPath = process.argv[3] ?? 'held-local-browser-report.json';
const inventory = readHeldInventory(directory);
const providedOrigin=process.env.HELD_TEST_ORIGIN;
if (providedOrigin && !/^http:\/\/127\.0\.0\.1:\d+$/.test(providedOrigin)) throw new Error('Only local Worker origin allowed');
const server = providedOrigin ? null : await startHeldServer(directory);
const origin = providedOrigin ?? `http://127.0.0.1:${server.address().port}`;
const report = {releaseAllowed:false, localOnly:true, html:0, rsc:0, staticAssets:0, segmentPayloads:0, probe404:0, browser:[], failures:[]};
const check = (condition, reason) => { if (!condition) report.failures.push(reason); return condition; };
let browser;
try {
  for(const path of inventory.routes) {
    const html = await fetch(origin+path,{redirect:'manual'});
    if(check(html.status===200 && html.headers.get('content-type')?.startsWith('text/html') && html.headers.get('x-robots-tag')?.includes('noindex'), `HTML ${path}: ${html.status}`)) report.html++;
    await html.arrayBuffer();
    const rsc = await fetch(origin+path+'?_rsc=probe',{headers:{RSC:'1'},redirect:'manual'});
    if(check(rsc.status===200 && rsc.headers.get('content-type')?.startsWith('text/x-component') && rsc.headers.get('x-robots-tag')?.includes('noindex'),`RSC ${path}: ${rsc.status}`)) report.rsc++;
    await rsc.arrayBuffer();
    const stem = path==='/'?'index':path.slice(1);
    for(const [key] of inventory.assets) if(key.startsWith(stem+'.segments/')&&key.endsWith('.segment.rsc')) {
      const segment=key.slice((stem+'.segments').length,-'.segment.rsc'.length);
      const response=await fetch(origin+path+'?_rsc=segment',{headers:{RSC:'1','Next-Router-Segment-Prefetch':segment},redirect:'manual'});
      if(check(response.status===200 && response.headers.get('content-type')?.startsWith('text/x-component'),`segment ${path} ${segment}: ${response.status}`)) report.segmentPayloads++;
      await response.arrayBuffer();
    }
  }
  for(const [path] of inventory.assets) {
    if(!path.startsWith('_next/static/') && !['apple-icon.png','favicon.ico','icon.png','manifest.webmanifest','icon-192.png','icon-512.png','images/illustrations/family-education-planning.png','og-neutral.png'].includes(path)) continue;
    const response=await fetch(origin+(path==='og-neutral.png'?'/api/og?static=1':'/'+path.split('/').map(encodeURIComponent).join('/')));
    if(check(response.status===200 && (await response.arrayBuffer()).byteLength>0,`asset ${path}: ${response.status}`)) report.staticAssets++;
  }
  for(const path of ['/admin','/share','/tools/payment-calendar','/index.rsc','/held-inventory.json','/sitemap.xml','/ads.txt']) {
    const response=await fetch(origin+path,{redirect:'manual'}); if(check(response.status===404,`outside ${path}: ${response.status}`))report.probe404++;
  }
  if (!process.argv.includes('--http-only')) {
  const { chromium } = require('playwright');
  browser=await chromium.launch({headless:true, ...(process.env.CHROMIUM_EXECUTABLE ? {executablePath:process.env.CHROMIUM_EXECUTABLE}:{}),args:['--no-sandbox']});
  for(const width of [375,390,430,1440]) {
    const context=await browser.newContext({viewport:{width,height:900}});
    await context.route('**/*', route => route.request().url().startsWith(origin+'/')?route.continue():route.abort());
    const page=await context.newPage(); const errors=[]; let rscObserved=0;
    page.on('pageerror',error=>errors.push(error.message));
    page.on('response',res=>{if(res.url().startsWith(origin+'/')){if(res.status()>=400)errors.push(`${res.status()} ${new URL(res.url()).pathname}`);if(res.headers()['content-type']?.startsWith('text/x-component')&&res.status()===200)rscObserved++;}});
    const item={width,initial:false,calc:false,legacy:false,retainedClientState:false,rscObserved:0,errors};
    try {
      const initial=await page.goto(origin+'/tools/plan',{waitUntil:'load'});
      assert.equal(initial.status(),200); await page.getByRole('heading',{level:1}).waitFor(); item.initial=true;
      await page.evaluate(()=>{window.__heldNavigationTest='local-only'});
      await page.getByRole('link',{name:'積立額を計算する →'}).click();
      await page.waitForURL('**/tools/goal-cost');
      await page.getByRole('button',{name:'必要な月額を比較する'}).waitFor();
      item.retainedClientState=await page.evaluate(()=>window.__heldNavigationTest==='local-only');
      const form=page.locator('form').first();
      const numbers=form.locator('input[type=number]');
      assert.equal(await numbers.count(),6);
      for(const [i,value] of ['1200000','1','0','0','0','0'].entries()) await numbers.nth(i).fill(value);
      await page.getByRole('button',{name:'必要な月額を比較する'}).click();
      await page.getByText('AとBの必要月額は同じです',{exact:true}).waitFor();
      assert.match(await page.locator('main').innerText(),/100,000円/);
      item.calc=true;
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'goal page horizontal overflow');
      const legacy=await page.goto(origin+'/from/2019',{waitUntil:'load'}); assert.equal(legacy.status(),200);
      const principal=page.getByLabel('実際の拠出元本（円）',{exact:false}); await principal.fill('100000');
      await page.getByLabel('実際の口座残高（円）',{exact:false}).fill('120000');
      assert.match(await page.locator('main').innerText(),/20,000円/); item.legacy=true;
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'legacy page horizontal overflow');
    } catch(error) { errors.push(error.message); }
    item.rscObserved=rscObserved; report.browser.push(item); await context.close();
  }
  for(const row of report.browser) if(!row.initial||!row.calc||!row.legacy||!row.retainedClientState||!row.rscObserved||row.errors.length) report.failures.push(`Browser ${row.width}: ${JSON.stringify(row)}`);
  }
} catch(error) { report.failures.push(`Execution: ${error.message}`); }
finally { await browser?.close(); server?.close(); }
writeFileSync(reportPath,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report));
if(report.failures.length) process.exitCode=1;
