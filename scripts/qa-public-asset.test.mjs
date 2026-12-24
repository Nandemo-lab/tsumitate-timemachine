import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,symlinkSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {verifiedPublicImage} from './qa-public-asset.mjs';
test('only existing regular public image is accepted',()=>{
 const dir=mkdtempSync(join(tmpdir(),'qa-image-'));
 try {
   mkdirSync(join(dir,'images'));
   writeFileSync(join(dir,'images','fixture.png'),'fixture');
   symlinkSync(join(dir,'images','fixture.png'),join(dir,'images','link.png'));
   assert.equal(verifiedPublicImage('/images/fixture.png',dir),true);
   for(const path of ['/images/missing.png','/images/../fixture.png','/images/link.png','/images//fixture.png','/images/fixture.png?x=1','/about'])assert.equal(verifiedPublicImage(path,dir),false);
 }finally{rmSync(dir,{recursive:true,force:true});}
});
