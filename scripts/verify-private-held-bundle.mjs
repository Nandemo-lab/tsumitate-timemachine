import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,lstatSync,readdirSync,realpathSync} from 'node:fs';
import {join,resolve,relative,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import migration from '../docs/operations/tsumitate-137-migration-manifest.json' with {type:'json'};
import legacy from '../config/held-legacy-linked-routes.json' with {type:'json'};
const normalize=p=>p==='/'?'/':p.replace(/\/+$/,'');
const exact=new Set([...migration.existingPaths,...migration.newPaths,...legacy].map(normalize));
const sha=b=>createHash('sha256').update(b).digest('hex');
const marker=bytes=>(bytes.includes('observationCount')&&bytes.includes('monthlyReturn'))||/monthlyPrices|monthlyReturns|(?:data\/)?verified\/[\w.-]+\.json|2018-01.{0,120}2018-02.{0,120}2018-03/i.test(bytes.toString('utf8'));
export function verifyBundle(directory) {
  const root=resolve(directory);
  assert.ok(lstatSync(root).isDirectory()&&!lstatSync(root).isSymbolicLink(),'regular directory required');
  assert.equal(realpathSync(root),root,'non-canonical source root');
  const inventoryPath=join(root,'held-inventory.json');
  const inventoryStat=lstatSync(inventoryPath);assert.ok(inventoryStat.isFile()&&!inventoryStat.isSymbolicLink(),'regular inventory required');
  const raw=readFileSync(inventoryPath);
  const manifest=JSON.parse(raw);
  assert.equal(manifest.purpose,'private-local-only-preview');
  assert.equal(manifest.releaseAllowed,false);
  assert.ok(Array.isArray(manifest.routes)&&manifest.routes.length===176&&new Set(manifest.routes).size===176&&manifest.routes.every(r=>exact.has(r)),'route mismatch');
  assert.ok(Array.isArray(manifest.files)&&manifest.files.length+1<=20_000,'asset count out of bounds');
  const stems=[...exact].map(p=>p==='/'?'index':p.slice(1));
  const publicNames=new Set(['og-neutral.png','apple-icon.png','favicon.ico','icon.png','manifest.webmanifest','icon-192.png','icon-512.png','images/illustrations/family-education-planning.png']);
  const permitted=name=>publicNames.has(name)||/^_next\/static\/[\w./\[\]-]+\.(?:js|css|woff2?|png|svg|webp|ico|jpe?g)$/.test(name)||
    stems.some(s=>name===s+'.html'||name===s+'.rsc'||name.startsWith(s+'.segments/')&&name.endsWith('.segment.rsc'));
  const declared=new Map();
  for(const row of manifest.files) {
    assert.ok(typeof row.name==='string'&&/^[\w./$@()\[\]-]+$/.test(row.name)&&!row.name.startsWith('/')&&!row.name.split('/').some(p=>!p||p==='.'||p==='..')&&!declared.has(row.name)&&row.name!=='held-inventory.json','unsafe inventory name');
    assert.ok(Number.isSafeInteger(row.bytes)&&row.bytes>0&&row.bytes<=25*1024*1024&&/^[0-9a-f]{64}$/.test(row.sha256),'asset size/hash invalid');
    assert.ok(permitted(row.name),'unpermitted asset path');
    declared.set(row.name,row);
  }
  const seen=new Set();
  function walk(dir){
    for(const child of readdirSync(dir,{withFileTypes:true})){
      const p=join(dir,child.name),name=relative(root,p).split(sep).join('/');
      assert.ok(!child.isSymbolicLink(),'symlink forbidden');
      if(child.isDirectory()){walk(p);continue}
      assert.ok(child.isFile(),'nonregular entry');
      if(name==='held-inventory.json')continue;
      const row=declared.get(name);assert.ok(row,'undeclared bundle file');
      const bytes=readFileSync(p);assert.equal(bytes.length,row.bytes,'asset size mismatch');assert.equal(sha(bytes),row.sha256,'asset digest mismatch');
      assert.ok(!marker(bytes),'historical marker detected');
      seen.add(name);
    }
  }
  walk(root);assert.equal(seen.size,declared.size,'inventory missing files');
  for(const path of exact){const stem=path==='/'?'index':path.slice(1);assert.ok(seen.has(stem+'.html')&&seen.has(stem+'.rsc'),'route missing HTML or RSC')}
  for(const name of ['og-neutral.png','apple-icon.png','favicon.ico','icon.png','manifest.webmanifest','icon-192.png','icon-512.png','images/illustrations/family-education-planning.png'])assert.ok(seen.has(name),'required asset missing');
  // Inventory digest includes every file digest; this is an identity, not an
  // authorization or substitute for the exact-package emitted-rights/browser test.
  const rows=[...declared.values()].sort((a,b)=>a.name.localeCompare(b.name,'en'));
  const digest=sha(JSON.stringify({routes:[...exact].sort(),files:rows}));
  return {sourceCandidate:'08a710cae8ad7d0e8bd9829a1ae3ca85fa0d964b',routes:exact.size,existing:migration.existingPaths.length,files:seen.size,inventorySha256:sha(raw),packageSha256:digest,bytes:rows.reduce((n,r)=>n+r.bytes,0),maxAssetBytes:Math.max(...rows.map(r=>r.bytes)),allInventoryHashesVerified:true,releaseAllowed:false};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){try{console.log(JSON.stringify(verifyBundle(process.argv[2]??'.held-fixed-preview'),null,2))}catch(e){console.error('Bundle refused: '+e.message);process.exitCode=1}}
