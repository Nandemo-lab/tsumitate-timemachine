import test from 'node:test';
import assert from 'node:assert/strict';
import { auditDns, DOMAIN, CURRENT_NS, OLD_NS, parseAnswer, assertSameAnswers } from './tsum-domain-dns-readonly.mjs';
import { inspectSitemap, auditPublicHttp } from './tsum-domain-dns-postflight.mjs';

const rows = (values, ttl = 3600) => values.map(value => ({value, ttl}));
function simulated({change = () => undefined, cached = null} = {}) {
  const calls = [];
  const query = (server, host, type, authoritative) => {
    calls.push({server, host, type, authoritative});
    const custom = change(server, host, type, authoritative);
    if (custom !== undefined) return custom;
    if (type === 'NS') return rows((server === cached ? OLD_NS : CURRENT_NS).map(n => n + '.'));
    if (type === 'SOA') return rows(['redacted']);
    if (type === 'A') return rows(['216.198.79.1'], authoritative ? 3600 : 22);
    if (type === 'CNAME') return rows(['cname.vercel-dns.com.'], authoritative ? 3600 : 22);
    if (type === 'TXT') return rows(['"google-site-verification=SECRET_FIXTURE"'], authoritative ? 3600 : 22);
    return [];
  };
  return { query, calls };
}
test('both current authorities and both public resolvers agree, no old authority queried', () => {
  const {query,calls}=simulated();
  const result=auditDns({query,requireCurrent:true});
  assert.equal(result.fullyPropagatedObserved,true);
  assert.equal(result.releaseAllowed,false);
  assert.ok(calls.filter(x=>x.authoritative).every(x=>CURRENT_NS.includes(x.server)));
  assert.equal(new Set(calls.filter(x=>!x.authoritative).map(x=>x.server)).size,2);
  assert.ok(!JSON.stringify(result).includes('SECRET_FIXTURE'));
});
test('exact old NS cached by one resolver is pending not an outage, strict gate held', () => {
  const {query}=simulated({cached:'8.8.8.8'});
  const report=auditDns({query});
  assert.equal(report.fullyPropagatedObserved,false);
  assert.equal(report.propagationStatus,'cached-old-observed');
  assert.equal(report.releaseAllowed,false);
  assert.throws(()=>auditDns({query,requireCurrent:true}),/propagation pending/);
});
test('cached old NS does not waive content drift', () => {
  const {query}=simulated({cached:'8.8.8.8',change:(s,h,t)=>s==='8.8.8.8'&&t==='A'?rows(['192.0.2.1']):undefined});
  assert.throws(()=>auditDns({query}),/A record mismatch/);
});
test('both current NS authoritative servers required', () => {
  const {query}=simulated({change:(s,h,t)=>s===CURRENT_NS[1]&&t==='NS'?rows(OLD_NS):undefined});
  assert.throws(()=>auditDns({query}),/authority NS not current/);
});
for (const [name, bad] of [
  ['foreign', ['foreign.example']], ['partial',[CURRENT_NS[0]]], ['mixed',[...CURRENT_NS,OLD_NS[0]]],
  ['duplicate',[...CURRENT_NS,CURRENT_NS[0]]], ['empty',[]],
]) test(`reject ${name} recursive delegation`,()=>{
  const {query}=simulated({change:(s,h,t)=>s==='8.8.8.8'&&t==='NS'?rows(bad):undefined});
  assert.throws(()=>auditDns({query}),/Unexpected NS delegation/);
});
test('reject nonzero parent DS',()=>{
  const {query}=simulated({change:(s,h,t)=>t==='DS'&&s==='8.8.8.8'?rows(['1 13 2 synthetic']):undefined});
  assert.throws(()=>auditDns({query}),/Unexpected DS/);
});
test('reject authoritative TTL drift but not cached TTL',()=>{
  const {query}=simulated({change:(s,h,t)=>s===CURRENT_NS[1]&&t==='A'?rows(['216.198.79.1'],600):undefined});
  assert.throws(()=>auditDns({query}),/TTL changed/);
});
test('reject missing SOA or added MX',()=>{
  for(const t of ['SOA','MX']){
    const {query}=simulated({change:(s,h,type)=>s===CURRENT_NS[1]&&type===t?(t==='SOA'?[]:rows(['10 mail.example.'])):undefined});
    assert.throws(()=>auditDns({query}),/Missing Cloudflare authoritative SOA|Unexpected apex MX/);
  }
});
test('TXT differs without leaking values',()=>{
  const {query}=simulated({change:(s,h,t)=>s==='8.8.8.8'&&t==='TXT'?rows(['"google-site-verification=DIFFERENT_SECRET"']):undefined});
  assert.throws(()=>auditDns({query}),error=>/TXT record mismatch/.test(error.message)&&!/SECRET/.test(error.stack));
  assert.throws(()=>assertSameAnswers(rows(['secret-one']),rows(['secret-two']),'TXT','fixture'),
    error=>!error.stack.includes('secret-one')&&!error.stack.includes('secret-two'));
});
test('parse NOERROR with owner filter and ignore unrelated target records',()=>{
  const raw=';; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 7\n'+
   DOMAIN+'. 3600 IN A 216.198.79.1\nelsewhere.example. 50 IN A 192.0.2.1\n';
  assert.equal(parseAnswer(raw,'A',DOMAIN).length,1);
  assert.throws(()=>parseAnswer('status: SERVFAIL','TXT',DOMAIN),/SERVFAIL/);
});
const paths=['/',...Array.from({length:97},(_,i)=>'/test-'+i)];
const xml=uris=>'<urlset>'+uris.map(uri=>'<url><loc>'+uri+'</loc></url>').join('')+'</urlset>';
const uris=paths.map(p=>'https://'+DOMAIN+(p==='/'?'':p));
test('98 exact sitemap routes, including root without slash',()=>assert.equal(inspectSitemap(xml(uris),paths),98));
for (const [label, replacement] of [
  ['other host','https://example.org/test-0'],['http','http://'+DOMAIN+'/test-0'],['query','https://'+DOMAIN+'/test-0?q=x'],
  ['wrong route','https://'+DOMAIN+'/wrong'],['duplicate',uris[0]],['userinfo','https://someone@'+DOMAIN+'/test-0'],
]) test('reject sitemap '+label,()=>assert.throws(()=>inspectSitemap(xml([uris[0],replacement,...uris.slice(2)]),paths)));
test('reject one missing sitemap entry',()=>assert.throws(()=>inspectSitemap(xml(uris.slice(0,-1)),paths)));
test('public HTTP preserves exact canonical redirect and sitemap',async()=>{
  const fetcher=async url=>url.endsWith('/sitemap.xml')?new Response(xml(uris)):
    url.startsWith('https://www.')?new Response(null,{status:308,headers:{location:'https://'+DOMAIN+'/'}}):new Response('ok');
  assert.deepEqual(await auditPublicHttp({fetcher,manifest:{existingPaths:paths}}),{sitemapRoutes:98,https:200,wwwRedirect:308});
});
test('reject www relative or insecure redirect, not merely hostname',async()=>{
  for(const location of ['/','http://'+DOMAIN+'/','https://'+DOMAIN+'/other']){
    const fetcher=async url=>url.endsWith('/sitemap.xml')?new Response(xml(uris)):
      url.startsWith('https://www.')?new Response(null,{status:308,headers:{location}}):new Response('ok');
    await assert.rejects(auditPublicHttp({fetcher,manifest:{existingPaths:paths}}),/redirect destination/);
  }
});
