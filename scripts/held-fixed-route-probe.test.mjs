import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync, mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fixedHeldScope, inspectHeldBuild, localPackage } from './held-fixed-route-probe.mjs';
import { routeHeldRequest } from './held-fixed-local-server.mjs';

const json = p => JSON.parse(readFileSync(p, 'utf8'));
const manifest = json('docs/operations/tsumitate-137-migration-manifest.json');
const legacy = json('config/held-legacy-linked-routes.json');
const snapshot = json('docs/operations/phase-r-live-98-readonly-2026-12-08.json');

test('fixed scope preserves 98 sitemap + 39 candidate + 39 older linked URLs without overlap', () => {
  const scope = fixedHeldScope(manifest, legacy, snapshot);
  assert.equal(scope.all.length,176);
  assert.ok(scope.support.includes('/guide/tax'));
  assert.ok(scope.support.includes('/simulate/vti/2020'));
  const calculatorLinks = json('config/held-client-calculator-links.json');
  assert.ok(calculatorLinks.every(path => scope.all.includes(path)));
  assert.equal(new Set(calculatorLinks).size, calculatorLinks.length);
  assert.throws(() => fixedHeldScope(manifest, legacy.slice(1), snapshot));
  assert.throws(() => fixedHeldScope({...manifest, releaseAllowed:true}, legacy, snapshot));
  assert.throws(() => fixedHeldScope(manifest, [...legacy.slice(1), '/unreviewed'], snapshot));
});

test('inspect private build checks RSC and segment claims, static dependencies, ads and outside links', () => {
  const root = mkdtempSync(join(tmpdir(),'held-probe-'));
  try {
    const next = join(root,'.next'), app = join(next,'server/app'), pub = join(root,'public');
    mkdirSync(join(app,'index.segments'),{recursive:true}); mkdirSync(join(next,'static/chunks/[year]'),{recursive:true}); mkdirSync(join(pub,'images/illustrations'),{recursive:true});
    writeFileSync(join(app,'index.html'),'<a href="/outside">outside</a><script src="/_next/static/chunks/safe.js"></script><script src="/_next/static/chunks/%5Byear%5D/page.js"></script>');
    writeFileSync(join(next,'static/chunks/[year]/page.js'),'const n = 2;');
    writeFileSync(join(app,'index.rsc'),'safe');
    writeFileSync(join(app,'index.segments/_full.segment.rsc'),'safe');
    writeFileSync(join(next,'static/chunks/safe.js'),'const n = 1;');
    for (const name of ['apple-icon.png','favicon.ico','icon.png','manifest.webmanifest']) writeFileSync(join(app, name + '.body'),'fixture');
    for (const name of ['icon-192.png','icon-512.png','images/illustrations/family-education-planning.png']) writeFileSync(join(pub,name),'fixture');
    const scope = {all:['/'],old:['/'],added:[],support:[]};
    let result = inspectHeldBuild({scope,nextRoot:next,publicRoot:pub});
    assert.equal(result.report.failures.length,0); assert.equal(result.report.missingLinkDestinations,1); assert.equal(result.report.releaseAllowed,false);
    assert.ok(result.files.has('_next/static/chunks/safe.js'));
    assert.ok(result.files.has('_next/static/chunks/[year]/page.js'));
    writeFileSync(join(app,'index.segments/_full.segment.rsc'),'共通期間の年率リターン（CAGR） 12.34%');
    writeFileSync(join(next,'static/chunks/safe.js'),'observationCount monthlyReturn');
    writeFileSync(join(app,'index.html'),'<script src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script><script src="/_next/static/chunks/safe.js"></script>');
    result = inspectHeldBuild({scope,nextRoot:next,publicRoot:pub});
    assert.ok(result.report.failures.some(x=>x.includes('derivative')));
    assert.ok(result.report.failures.some(x=>x.includes('Raw historical')));
    assert.ok(result.report.failures.some(x=>x.includes('live analytics or ad')));
    assert.throws(()=>localPackage(result,join(root,'out')));
  } finally { rmSync(root,{recursive:true,force:true}); }
});

test('held HTTP map rejects unknown, internal payload and non-GET paths and distinguishes HTML/RSC', () => {
  const context = {routes:new Set(['/','/tools/goal-cost']),assets:new Map([
    ['index.html',Buffer.from('home')],['index.rsc',Buffer.from('flight')],
    ['tools/goal-cost.html',Buffer.from('goal')],['tools/goal-cost.rsc',Buffer.from('goal flight')],
    ['tools/goal-cost.segments/_tree.segment.rsc',Buffer.from('tree')],
    ['_next/static/chunks/demo.js',Buffer.from('script')],['_next/static/chunks/[year]/page.js',Buffer.from('year script')],['admin.html',Buffer.from('excluded')],
  ])};
  const request = (url,headers={},method='GET')=>routeHeldRequest({url,headers,method},context);
  assert.equal(request('/').status,200); assert.equal(request('/').headers['X-Robots-Tag'],'noindex, nofollow');
  assert.match(request('/tools/goal-cost',{rsc:'1'}).headers['Content-Type'],/text\/x-component/);
  assert.equal(request('/tools/goal-cost',{rsc:'1','next-router-segment-prefetch':'/_tree'}).body.toString(),'tree');
  assert.equal(request('/tools/goal-cost',{rsc:'1','next-router-segment-prefetch':'/missing'}).status,404);
  assert.equal(request('/tools/goal-cost/?x=1').headers.Location,'/tools/goal-cost?x=1');
  assert.equal(request('/_next/static/chunks/demo.js').status,200);
  assert.equal(request('/_next/static/chunks/%5Byear%5D/page.js').body.toString(),'year script');
  assert.equal(request('/_next/static/chunks/%2f%5Byear%5D/page.js').status,404);
  for(const path of ['/admin','/admin.html','/index.rsc','/held-inventory.json','/sitemap.xml','/ads.txt','/../index.html','/%2e%2e/index.html','//external.example']) assert.equal(request(path).status,404,path);
  assert.equal(request('/robots.txt').body,'User-agent: *\nDisallow: /\n');
  assert.equal(request('/',{},'POST').status,405);
});
