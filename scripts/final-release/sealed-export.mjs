// Offline package handoff for the exact successful CI. Do not rerun CI or upload
// this output without the applicable CI/artifact authorization. No deploys.
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,readdirSync,lstatSync,mkdirSync,mkdtempSync,rmSync,existsSync,copyFileSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';import {tmpdir} from 'node:os';import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';import {pathToFileURL} from 'node:url';
export const PIN={sha:'bf1f9e3c2ed8aa08593641fdfa2fa913cd92775c',inventory:'6d9dca99f4a314c2d6ca184b7b710e6bf723eff71b7f649c89e8e5fcb2b4798a',fingerprint:'a8fac28adef1213b42ab6dd5729c9991edd133e96a73e171a1a7231977ae42bf',count:946,routes:176,cert:'9bb322951bebea76d55e701824b565d7dddbde41ea236538eb620071f58d8fa3'};
const hash=b=>createHash('sha256').update(b).digest('hex');
function safe(p){assert.equal(typeof p,'string');assert.match(p,/^[\w./$@()\[\]-]+$/);assert.ok(p.split('/').every(x=>x&&x!=='.'&&x!=='..'));return p;}
function walk(root){const all=[];const visit=dir=>{for(const x of readdirSync(dir,{withFileTypes:true})){const p=join(dir,x.name);assert.ok(!x.isSymbolicLink(),'Symlink rejected');if(x.isDirectory())visit(p);else if(x.isFile())all.push(safe(p.slice(root.length+1)));else assert.fail('Nonregular file');}};assert.ok(lstatSync(root).isDirectory()&&!lstatSync(root).isSymbolicLink());visit(root);return all.sort();}
export function verify(root,pin=PIN){
 root=resolve(root);const found=walk(root),invBytes=readFileSync(join(root,'held-inventory.json'));assert.equal(hash(invBytes),pin.inventory,'Different build; do not relabel');const inv=JSON.parse(invBytes);
 assert.equal(inv.releaseAllowed,false);assert.equal(inv.routes.length,pin.routes);assert.equal(new Set(inv.routes).size,pin.routes);assert.equal(inv.files.length,pin.count);const names=inv.files.map(f=>safe(f.name));assert.equal(new Set(names).size,pin.count);assert.deepEqual(found,[...names,'held-inventory.json'].sort());
 for(const f of inv.files){const b=readFileSync(join(root,f.name));assert.equal(b.length,f.bytes);assert.equal(hash(b),f.sha256);}return inv;
}
export function sealedExport(root,src,cert,out,pin=PIN){
 root=resolve(root);src=resolve(src);out=resolve(out);assert.ok(!existsSync(out),'Output already exists');assert.equal(hash(readFileSync(cert)),pin.cert,'Recipient certificate changed');const inv=verify(root,pin);const manifest=JSON.parse(readFileSync(join(src,'manifest.json')));const {fingerprint,...rest}=manifest;
 assert.equal(manifest.sourceCandidate,pin.sha);assert.equal(manifest.inventorySha256,pin.inventory);assert.equal(fingerprint,pin.fingerprint);assert.equal(hash(JSON.stringify(rest)),fingerprint);assert.equal(manifest.releaseAllowed,false);assert.ok(manifest.reviewBlockers.length>0);assert.deepEqual(manifest.files,inv.files);
 const adapters=['router.mjs','worker.mjs','recovery.mjs','rights-signals.mjs'];assert.deepEqual(Object.keys(manifest.adapterHashes).sort(),adapters.slice().sort());for(const n of adapters)assert.equal(hash(readFileSync(join(src,n))),manifest.adapterHashes[n]);
 const tmp=mkdtempSync(join(tmpdir(),'tsumitate-sealed-'));let succeeded=false,created=false;
 try{
  const stage=join(tmp,'stage');mkdirSync(stage,{mode:0o700});mkdirSync(join(stage,'package'));mkdirSync(join(stage,'src'));
  for(const n of [...inv.files.map(f=>f.name),'held-inventory.json']){const target=join(stage,'package',n);mkdirSync(dirname(target),{recursive:true,mode:0o700});copyFileSync(join(root,n),target);}
  for(const n of ['manifest.json',...adapters])copyFileSync(join(src,n),join(stage,'src',n));verify(join(stage,'package'),pin);
  const plain=join(tmp,'plain.tgz');execFileSync('tar',['-czf',plain,'-C',stage,'package','src'],{stdio:'ignore'});const plainSha=hash(readFileSync(plain));
  const sealed=join(tmp,'bundle.cms');execFileSync('openssl',['cms','-encrypt','-aes-256-gcm','-binary','-in',plain,'-outform','DER','-out',sealed,resolve(cert)],{stdio:'ignore'});
  mkdirSync(out,{mode:0o700});created=true;copyFileSync(sealed,join(out,'bundle.cms'));const receipt={sourceCandidate:pin.sha,inventorySha256:pin.inventory,fingerprint:pin.fingerprint,files:pin.count,routes:pin.routes,plaintextSha256:plainSha,ciphertextSha256:hash(readFileSync(sealed)),recipientCertificateSha256:pin.cert,encrypted:true,releaseAllowed:false,providerDeployed:false};writeFileSync(join(out,'receipt.json'),JSON.stringify(receipt,null,2)+'\n',{mode:0o600});succeeded=true;return receipt;
 }finally{rmSync(tmp,{recursive:true,force:true});if(created&&!succeeded)rmSync(out,{recursive:true,force:true});}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){const [root,src,cert,out]=process.argv.slice(2);if(!root||!src||!cert||!out)throw Error('Expected package source certificate output');console.log(JSON.stringify(sealedExport(root,src,cert,out),null,2));}
