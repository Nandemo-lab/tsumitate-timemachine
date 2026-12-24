import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,lstatSync,readdirSync,mkdirSync} from 'node:fs';
import {resolve,join,dirname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {auditHeldSeoReport} from '../held-fixed-seo-audit.mjs';
import {historicalDerivedClaim} from './src/rights-signals.mjs';
const [rootArg,reportArg]=process.argv.slice(2),root=resolve(rootArg),here=import.meta.dirname;
const hash=b=>createHash('sha256').update(b).digest('hex');
const invBytes=readFileSync(join(root,'held-inventory.json')),inv=JSON.parse(invBytes),report=JSON.parse(readFileSync(reportArg));
const policy=auditHeldSeoReport(report),migration=JSON.parse(readFileSync('docs/operations/tsumitate-137-migration-manifest.json'));
const sha=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
assert.equal(sha,process.env.GITHUB_SHA??sha);assert.match(sha,/^[a-f0-9]{40}$/);
assert.equal(inv.releaseAllowed,false);assert.equal(inv.routes.length,176);assert.equal(new Set(inv.routes).size,176);
assert.deepEqual(inv.routes,report.rows.map(r=>r.route));
const files=new Map(inv.files.map(f=>[f.name,f]));assert.equal(files.size,inv.files.length);
assert.equal(files.size,946,'Unexpected fixed scope file count; review inventory changes');
const found=[];
function walk(dir){for(const entry of readdirSync(dir,{withFileTypes:true})){const p=join(dir,entry.name);assert.ok(!entry.isSymbolicLink(),'Symlink');if(entry.isDirectory())walk(p);else if(entry.isFile())found.push(p.slice(root.length+1));else assert.fail('Nonregular entry');}}
walk(root);assert.deepEqual(found.sort(),[...files.keys(),'held-inventory.json'].sort());
const knownRoutes=new Set(inv.routes),routes=[],byPath=new Map(report.rows.map(r=>[r.route,r]));
let links=0,assetRefs=0,textFiles=0,bytes=0,html=0,flight=0,segment=0,asset=0;
const staticPattern=/(?:\/_next\/)?(static\/(?:[\w./\[\]-]|%5[bBdD])+\.(?:js|css|woff2?|png|svg|webp|ico|jpe?g))/g;
const rawMarker=b=>(b.includes('observationCount')&&b.includes('monthlyReturn'))||/monthlyPrices|monthlyReturns|(?:data\/)?verified\/[\w.-]+\.json|2018-01.{0,120}2018-02.{0,120}2018-03/i.test(b.toString('utf8'));
const dormant=[];
for(const f of inv.files){
 assert.match(f.name,/^[\w./$@()\[\]-]+$/);assert.ok(!f.name.split('/').some(x=>x==='..'||!x));
 const p=join(root,f.name);for(let d=dirname(p);d!==root;d=dirname(d))assert.ok(lstatSync(d).isDirectory()&&!lstatSync(d).isSymbolicLink());
 assert.ok(lstatSync(p).isFile()&&!lstatSync(p).isSymbolicLink());
 const b=readFileSync(p);assert.ok(b.length<4_500_000);assert.equal(b.length,f.bytes,f.name);assert.equal(hash(b),f.sha256,f.name);assert.ok(!rawMarker(b),'Raw rights marker '+f.name);bytes+=b.length;
 if(/\.(html|rsc|css|js|svg|webmanifest)$/.test(f.name)){
  textFiles++;const t=b.toString('utf8');assert.ok(historicalDerivedClaim(t)===null,'Historical rights marker '+f.name);
  if(/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle|googletagmanager\.com\/gtag\/js/.test(t)){
   assert.equal(f.name,'_next/static/chunks/1619-ec1629d2db1ebddc.js','Unexpected analytics dependency');assert.equal(f.sha256,'ba52b9a2d59b45228ebd4fe363d977951552e910cdadc31f78b8d777801565ad','Changed analytics dependency');dormant.push(f.sha256);
  }
  for(const m of t.matchAll(staticPattern)){assert.ok(files.has('_next/'+decodeURIComponent(m[1])),'Missing referenced asset');assetRefs++;}
 }
 if(f.name.endsWith('.html')){
  html++;const path=f.name==='index.html'?'/':'/'+f.name.slice(0,-5);assert.ok(knownRoutes.has(path));const t=b.toString('utf8'),info=byPath.get(path);
  const h=(t.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]??'').replace(/<[^>]*>/g,'').trim();
  assert.ok(!/実データで解説|過去の暴落データと積立継続の実績|メリット・実績を初心者向けに解説/.test(h),'Misleading performance heading '+path);
  for(const m of t.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/gi)){const u=new URL(m[1],'https://tsumitate-timemachine.com'+path);assert.equal(u.origin,'https://tsumitate-timemachine.com','External script '+path);}
  for(const m of t.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)){const u=new URL(m[1].replaceAll('&amp;','&'),'https://tsumitate-timemachine.com'+path);if(u.origin==='https://tsumitate-timemachine.com'){assert.ok(knownRoutes.has(u.pathname.replace(/\/+$/,'')||'/'),'Missing internal route '+path);links++;}}
  routes.push({path,existing:migration.existingPaths.includes(path),indexable:info.robots==='index, follow'&&Boolean(info.canonical)});
 }else if(f.name.endsWith('.segment.rsc'))segment++;else if(f.name.endsWith('.rsc'))flight++;else asset++;
}
assert.deepEqual({html,flight,segment,asset},{html:176,flight:176,segment:528,asset:66});
assert.equal(routes.filter(r=>r.existing).length,98);assert.equal(routes.filter(r=>r.indexable).length,92);
const assets=inv.files.filter(f=>!f.name.startsWith('_next/static/')&&!/\.(html|rsc)$/.test(f.name)&&f.name!=='og-neutral.png').map(f=>f.name);
const manifest={sourceCandidate:sha,inventorySha256:hash(invBytes),releaseAllowed:false,reviewBlockers:['FINAL_RIGHTS_AND_PROVIDER_ACTIVATION_REVIEW'],routes,files:inv.files,assets,adapterHashes:Object.fromEntries(['router.mjs','worker.mjs','recovery.mjs','rights-signals.mjs'].map(x=>[x,hash(readFileSync(join(here,'src',x)))]))};
manifest.fingerprint=hash(JSON.stringify(manifest));writeFileSync(join(here,'src/manifest.json'),JSON.stringify(manifest,null,2)+'\n');
mkdirSync(join(here,'evidence'),{recursive:true});
const receipt={sourceCandidate:sha,inventorySha256:manifest.inventorySha256,fingerprint:manifest.fingerprint,files:files.size,routes:176,existing:98,indexable:92,noindex:84,html,flight,segment,asset,links,assetRefs,textFiles,bytes,dormantDependencies:dormant.length,knownMarkerScanPassed:true,rightsLicenseApproval:false,releaseAllowed:false,seo:policy};
writeFileSync(join(here,'evidence/build-receipt.json'),JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify(receipt));
