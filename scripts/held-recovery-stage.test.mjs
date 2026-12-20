import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,rmSync,symlinkSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,dirname} from 'node:path';
import {verifyBundle} from './verify-private-held-bundle.mjs';
import {startRecoveryStage} from './held-recovery-stage.mjs';
import migration from '../docs/operations/tsumitate-137-migration-manifest.json' with {type:'json'};
import legacy from '../config/held-legacy-linked-routes.json' with {type:'json'};
const paths=[...migration.existingPaths,...migration.newPaths,...legacy].map(p=>p==='/'?p:p.replace(/\/+$/,''));
const sha=b=>createHash('sha256').update(b).digest('hex');
function fixture(t) {
 const root=mkdtempSync(join(tmpdir(),'tsum-recovery-fixture-'));t.after(()=>rmSync(root,{recursive:true,force:true}));
 const files=[];
 function add(name,bytes){const p=join(root,name);mkdirSync(dirname(p),{recursive:true});writeFileSync(p,bytes);files.push({name,bytes:Buffer.byteLength(bytes),sha256:sha(bytes)})}
 for(const path of paths){const stem=path==='/'?'index':path.slice(1);add(stem+'.html','<html><main><h1>fixture</h1></main></html>');add(stem+'.rsc','fixture flight')}
 for(const name of ['og-neutral.png','apple-icon.png','favicon.ico','icon.png','manifest.webmanifest','icon-192.png','icon-512.png','images/illustrations/family-education-planning.png'])add(name,'fixture only');
 const inv={purpose:'private-local-only-preview',releaseAllowed:false,routes:[...paths],files};writeFileSync(join(root,'held-inventory.json'),JSON.stringify(inv));return {root,inv};
}
test('valid inventory binds every route and file to deterministic digest',t=>{const {root}=fixture(t);const a=verifyBundle(root),b=verifyBundle(root);assert.equal(a.routes,176);assert.equal(a.existing,98);assert.equal(a.packageSha256,b.packageSha256);assert.equal(a.releaseAllowed,false)});
test('changed original asset digest is refused',t=>{const {root}=fixture(t);writeFileSync(join(root,'index.html'),'changed');assert.throws(()=>verifyBundle(root),/mismatch/)});
test('extra unlisted file is refused',t=>{const {root}=fixture(t);writeFileSync(join(root,'extra.txt'),'not allowed');assert.throws(()=>verifyBundle(root),/undeclared/)});
test('missing asset and swapped path are refused',t=>{const {root,inv}=fixture(t);rmSync(join(root,'index.rsc'));assert.throws(()=>verifyBundle(root),/missing/);inv.routes[0]='/incorrect';writeFileSync(join(root,'held-inventory.json'),JSON.stringify(inv));assert.throws(()=>verifyBundle(root),/route mismatch/)});
test('a symlink is refused even to a valid regular file',t=>{const {root}=fixture(t);symlinkSync(join(root,'index.html'),join(root,'unexpected.html'));assert.throws(()=>verifyBundle(root),/symlink/)});
test('rights markers cannot be self-authorized by altering a matching inventory',t=>{const {root,inv}=fixture(t);const bytes='monthlyReturns';const row=inv.files.find(x=>x.name==='index.html');row.bytes=Buffer.byteLength(bytes);row.sha256=sha(bytes);writeFileSync(join(root,'index.html'),bytes);writeFileSync(join(root,'held-inventory.json'),JSON.stringify(inv));assert.throws(()=>verifyBundle(root),/historical marker/)});
test('independent loopback HTTP stage preserves exact 98 fixture routes, noindex and Flight response',async t=>{const {root}=fixture(t);const {server}=await startRecoveryStage(root);t.after(()=>server.close());const origin='http://127.0.0.1:'+server.address().port;
 for(const p of migration.existingPaths){const r=await fetch(origin+p);assert.equal(r.status,200);assert.match(r.headers.get('x-robots-tag'),/noindex/);assert.equal(r.headers.get('x-tsumitate-recovery'),'local-verification-only');assert.match(await r.text(),/fixture/);const f=await fetch(origin+p,{headers:{RSC:'1'}});assert.equal(f.status,200);assert.match(f.headers.get('content-type'),/text\/x-component/)}
 for(const p of ['/sitemap.xml','/held-inventory.json','/index.html','/unknown'])assert.equal((await fetch(origin+p)).status,404);
 assert.equal(await (await fetch(origin+'/robots.txt')).text(),'User-agent: *\nDisallow: /\n');
});

test('even declared arbitrary assets are refused',t=>{const {root,inv}=fixture(t);const bytes='fixture';inv.files.push({name:'secret.env',bytes:bytes.length,sha256:sha(bytes)});writeFileSync(join(root,'secret.env'),bytes);writeFileSync(join(root,'held-inventory.json'),JSON.stringify(inv));assert.throws(()=>verifyBundle(root),/unpermitted/)});
