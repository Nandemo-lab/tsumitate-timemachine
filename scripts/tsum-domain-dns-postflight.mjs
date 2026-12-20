import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parseAnswer, assertSameAnswers } from './tsum-domain-dns-readonly.mjs';
const domain='tsumitate-timemachine.com';
const old=['01.dnsv.jp','02.dnsv.jp','03.dnsv.jp','04.dnsv.jp'];
const current=['amanda.ns.cloudflare.com','mario.ns.cloudflare.com'];
const resolvers=['1.1.1.1','8.8.8.8'];
const types=['A','AAAA','MX','TXT','CAA'];
function ask(server,host,type) {
  try { return parseAnswer(execFileSync('dig',[`@${server}`,'+time=4','+tries=2','+noall','+answer','+comments',host,type],{encoding:'utf8',timeout:12000,stdio:['ignore','pipe','pipe']}),type); }
  catch { throw new Error(`DNS query failed or invalid response: ${server} ${host} ${type}`); }
}
const values=rows=>rows.map(x=>x.value.replace(/\.$/,'').toLowerCase()).sort();
const staged=Object.fromEntries(types.map(type=>[type,ask(current[0],domain,type)]));
const cname=ask(current[0],'www.'+domain,'CNAME');
assert.deepEqual(values(staged.A),['216.198.79.1']);
assert.deepEqual(values(cname),['cname.vercel-dns.com']);
for(const type of ['AAAA','MX','CAA']) assert.equal(staged[type].length,0,type);
assert.equal(staged.TXT.length,1);
assert.equal(staged.TXT.filter(x=>/google-site-verification=/.test(x.value)).length,1);
for(const server of [...current.slice(1),...resolvers]) {
 for(const type of types) assertSameAnswers(ask(server,domain,type),staged[type],type,server);
 assertSameAnswers(ask(server,'www.'+domain,'CNAME'),cname,'CNAME',server);
}
const observedNs=resolvers.map(resolver=>{
 const names=values(ask(resolver,domain,'NS')); const ds=ask(resolver,domain,'DS'); assert.equal(ds.length,0);
 assert.ok(names.length>0&&names.every(x=>[...old,...current].includes(x)),'unexpected delegation');
 return {resolver,names,dsCount:ds.length};
});
const fullyPropagatedObserved=observedNs.every(x=>JSON.stringify(x.names)===JSON.stringify(current));
const root='https://'+domain;
const sitemap=await fetch(root+'/sitemap.xml',{signal:AbortSignal.timeout(20000)});
assert.equal(sitemap.status,200);
const paths=[...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname.replace(/\/+$/,'')||'/').sort();
const expected=JSON.parse(readFileSync('docs/operations/tsumitate-137-migration-manifest.json','utf8')).existingPaths.map(p=>p.replace(/\/+$/,'')||'/').sort();
assert.deepEqual(paths,expected);
const home=await fetch(root+'/',{redirect:'manual',signal:AbortSignal.timeout(20000)});assert.equal(home.status,200);await home.body?.cancel();
const www=await fetch('https://www.'+domain+'/',{redirect:'manual',signal:AbortSignal.timeout(20000)});assert.equal(www.status,308);assert.equal(new URL(www.headers.get('location'),root).hostname,domain);await www.body?.cancel();
console.log(JSON.stringify({checkedAt:new Date().toISOString(),fullyPropagatedObserved,observedNs,authoritativeCfRecords:'match',txtCount:1,apexA:values(staged.A),wwwCname:values(cname),sitemapRoutes:paths.length,https:home.status,wwwRedirect:www.status,releaseAllowed:false},null,2));
