import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {request as httpsRequest} from 'node:https';
import {readFileSync,writeFileSync} from 'node:fs';
import {spawn} from 'node:child_process';
import {createHash} from 'node:crypto';
const host='tsumitate-held-176-isolated.nandemomail24.workers.dev';
const port=4177, relayPort=4178;
const dir='.held-fixed-preview';
const inv=JSON.parse(readFileSync(dir+'/held-inventory.json','utf8'));
const credential='qa:'+'a'.repeat(40); // Local synthetic ONLY. Never provision as a real credential.
const basic='Basic '+Buffer.from(credential).toString('base64');
const digest=createHash('sha256').update(credential).digest('hex');
const report={localOnly:true,releaseAllowed:false,unauthenticated:0,badCredentials:0,authenticatedHtml:0,authenticatedRsc:0,authenticatedAssets:0,segments:0,privateHeaders:true,failures:[]};
const request=(path,headers={},method='GET')=>new Promise((ok,fail)=>{
 const r=httpsRequest({host:'127.0.0.1',port,path,method,rejectUnauthorized:false,headers:{host,...headers}},res=>{const chunks=[];res.on('data',v=>chunks.push(v));res.on('end',()=>ok({status:res.statusCode,headers:res.headers,body:Buffer.concat(chunks)}));});r.setTimeout(15000,()=>r.destroy(Error('local TLS timeout')));r.on('error',fail);r.end();
});
const ensure=(r,status,type)=>{assert.equal(r.status,status);assert.match(r.headers['x-robots-tag']??'',/noindex/);assert.match(r.headers['cache-control']??'',/no-store/);if(type)assert.match(r.headers['content-type']??'',type);};
const run=(cmd,args,env={})=>new Promise((ok,fail)=>{let c=spawn(cmd,args,{stdio:'inherit',env:{...process.env,...env}});c.on('exit',v=>v===0?ok():fail(Error('child exit '+v)));c.on('error',fail)});
const w=spawn('node_modules/.bin/wrangler',['dev','--local','--config','wrangler.held-private-isolated.jsonc','--ip','127.0.0.1','--port',String(port),'--local-protocol','https','--local-upstream',host,'--var','PREVIEW_AUTH_SHA256:'+digest,'--log-level','error'],{stdio:['ignore','ignore','inherit'],env:{...process.env,WRANGLER_SEND_METRICS:'false'}});
let relay;
try {
 let ready=false;
 for(let i=0;i<45&&!ready;i++){try{const r=await request('/robots.txt');ensure(r,200);assert.equal(r.body.toString(),'User-agent: *\nDisallow: /\n');ready=true}catch{await new Promise(r=>setTimeout(r,1000))}}
 assert.ok(ready,'local protected workerd did not start');
 for(const path of inv.routes){
   const a=await request(path);ensure(a,401);report.unauthenticated++;
   const f=await request(path+'?_rsc=probe',{RSC:'1'});ensure(f,401);report.unauthenticated++;
   const h=await request(path,{authorization:basic});ensure(h,200,/text\/html/);report.authenticatedHtml++;
   const r=await request(path+'?_rsc=probe',{authorization:basic,RSC:'1'});ensure(r,200,/text\/x-component/);report.authenticatedRsc++;
 }
 for(const row of inv.files){
   let p=null, headers={};
   if(row.name.includes('.segments/')&&row.name.endsWith('.segment.rsc')){
     const [stem,seg]=row.name.split('.segments/');p=(stem==='index'?'/':'/'+stem)+'?_rsc=segment';headers={RSC:'1','Next-Router-Segment-Prefetch':'/'+seg.slice(0,-'.segment.rsc'.length)};
   } else if(!/\.html$|\.rsc$/.test(row.name))p=row.name==='og-neutral.png'?'/api/og?static=1':'/'+row.name.split('/').map(encodeURIComponent).join('/');
   if(!p)continue;
   const bad=await request(p,headers);ensure(bad,401);report.unauthenticated++;
   const good=await request(p,{...headers,authorization:basic});ensure(good,200);assert.equal(createHash('sha256').update(good.body).digest('hex'),row.sha256);
   if(headers.RSC)report.segments++;else report.authenticatedAssets++;
 }
 for(const p of ['/','/from/2019','/_next/static/fake.js','/held-inventory.json','/__release']){const r=await request(p,{authorization:'Basic '+Buffer.from('qa:'+'b'.repeat(40)).toString('base64')});ensure(r,401);report.badCredentials++}
 const ident=await request('/__release',{authorization:basic});ensure(ident,200);assert.equal(JSON.parse(ident.body).sha,'08a710cae8ad7d0e8bd9829a1ae3ca85fa0d964b');
 // Test browser end-to-end over a loopback-only relay to the real workerd with a
 // synthetic credential. Never forwards to the network or accepts arbitrary origins.
 relay=createServer((req,res)=>{
   if(!req.url?.startsWith('/')||req.url.startsWith('//')){res.writeHead(400);res.end();return;}
   const headers={...req.headers,host,authorization:basic};delete headers.connection;delete headers.cookie;
   const upstream=httpsRequest({host:'127.0.0.1',port,path:req.url,method:req.method,headers,rejectUnauthorized:false},r=>{res.writeHead(r.statusCode,r.headers);r.pipe(res)});
   upstream.on('error',()=>{res.writeHead(502);res.end('local upstream unavailable')});req.pipe(upstream);
 });
 await new Promise((ok,fail)=>{relay.once('error',fail);relay.listen(relayPort,'127.0.0.1',ok)});
 await run(process.execPath,['scripts/held-fixed-browser.mjs',dir,'held-private-workerd-browser.json'],{HELD_TEST_ORIGIN:'http://127.0.0.1:'+relayPort});
 await run(process.execPath,['scripts/held-fixed-full-browser.mjs',dir,'held-private-full-browser.json'],{HELD_TEST_ORIGIN:'http://127.0.0.1:'+relayPort});
} catch(e){report.failures.push(e.message);process.exitCode=1;}
finally{relay?.closeAllConnections();relay?.close();w.kill('SIGTERM');writeFileSync('held-private-auth-proof.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report))}
