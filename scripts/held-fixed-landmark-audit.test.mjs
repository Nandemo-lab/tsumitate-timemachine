import test from 'node:test';
import assert from 'node:assert/strict';
import {inspectLandmarks} from './held-fixed-landmark-audit.mjs';
const assets=new Map([['img.png',Buffer.from('fixture')]]);
test('one visible markup landmark and static image',()=>assert.deepEqual(inspectLandmarks('<main><h1>Title</h1><img src="/img.png" alt=""></main>',assets),{main:1,h1:1,images:1}));
test('script string and comment do not fake landmarks',()=>assert.throws(()=>inspectLandmarks('<script>const s="<main><h1>Fake</h1></main>"</script><!--<main></main>--><h1>Real</h1>',assets),/one semantic main/));
test('multiple landmarks fail',()=>assert.throws(()=>inspectLandmarks('<main><h1>A</h1></main><main></main>',assets),/one semantic main/));
test('dynamic image API and missing package asset fail',()=>{
 for(const src of ['/_next/image?url=%2Fimg.png','/missing.png'])assert.throws(()=>inspectLandmarks('<main><h1>Title</h1><img src="'+src+'" alt=""></main>',assets));
});
test('missing alt or dynamic variant also fail',()=>{
 for(const image of ['<img src="/img.png">','<img src="/img.png" alt="" srcset="/_next/image?url=abc 1x">'])assert.throws(()=>inspectLandmarks('<main><h1>Title</h1>'+image+'</main>',assets));
});
