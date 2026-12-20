// Fast emitted-HTML preflight for the layout and static-image regressions.
// Does not replace screenshot/Chromium evidence.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {readHeldInventory} from './held-fixed-local-server.mjs';
function markupOnly(html) {
  return html.replace(/<!--[^]*?-->/g,'').replace(/<script\b[^>]*>[^]*?<\/script\s*>/gi,'').replace(/<style\b[^>]*>[^]*?<\/style\s*>/gi,'');
}
export function inspectLandmarks(html,assets) {
  const text=markupOnly(html);
  const main=(text.match(/<main(?:\s|>)/gi)??[]).length;
  const closing=(text.match(/<\/main\s*>/gi)??[]).length;
  const h1=(text.match(/<h1(?:\s|>)/gi)??[]).length;
  assert.equal(main,1,'exactly one semantic main landmark');
  assert.equal(closing,1,'main landmark closing tag');
  assert.equal(h1,1,'exactly one H1');
  let images=0;
  for(const tag of text.match(/<img\b[^>]*>/gi)??[]) {
    images++;
    const src=tag.match(/\ssrc="([^"]+)"/i)?.[1];
    assert.ok(src?.startsWith('/')&&!src.startsWith('//')&&!src.includes('?')&&!src.includes('#'),'static image src required; no dynamic optimization API');
    assert.ok(assets.has(decodeURIComponent(src.slice(1))),'image absent from checked package');
    assert.ok(/\salt="[^"]*"/.test(tag),'explicit image alt attribute');
    assert.ok(!/\ssrcset="[^"]*\/_next\/image\?/i.test(tag),'dynamic image variant must not leak into held preview');
  }
  return {main,h1,images};
}
export function auditLandmarks(inventory){
  assert.equal(inventory.routes.size,176);
  const rows=[];
  for(const route of inventory.routes) {
    const name=(route==='/'?'index':route.slice(1))+'.html';
    const bytes=inventory.assets.get(name);
    assert.ok(bytes,'missing HTML: '+route);
    rows.push({route,...inspectLandmarks(bytes.toString('utf8'),inventory.assets)});
  }
  return {releaseAllowed:false,localOnly:true,verifiedRoutes:rows.length,images:rows.reduce((n,r)=>n+r.images,0),rows};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const result=auditLandmarks(readHeldInventory(process.argv[2]??'.held-fixed-preview'));
  console.log(JSON.stringify(result,null,2));
}
