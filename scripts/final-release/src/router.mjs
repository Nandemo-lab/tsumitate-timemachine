// Production candidate adapter. Do not activate until the exact owner approval
// is recorded. The owner receipt is an operational authorization, not a password.
const apex='tsumitate-timemachine.com', origin='https://'+apex;
const security={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin',"X-Frame-Options":"DENY","Content-Security-Policy":"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"};
const denyIndex={'X-Robots-Tag':'noindex, nofollow, noarchive'};
const types={html:'text/html; charset=utf-8',rsc:'text/x-component; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',png:'image/png',ico:'image/x-icon',webmanifest:'application/manifest+json',woff2:'font/woff2',woff:'font/woff',svg:'image/svg+xml',webp:'image/webp',jpg:'image/jpeg',jpeg:'image/jpeg'};
const vary='RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Router-Segment-Prefetch';
const normal=p=>p==='/'?p:p.replace(/\/+$/,'');
const xml=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;');
export function createRouter(manifest,readAsset) {
 const rows=new Map(manifest.routes.map(r=>[r.path,r]));
 const files=new Map(manifest.files.map(f=>[f.name,f]));
 if(manifest.routes.length!==176||rows.size!==176||files.size!==946||manifest.files.length!==946||manifest.routes.filter(x=>x.existing).length!==98||manifest.routes.filter(x=>x.indexable).length!==92||manifest.releaseAllowed!==false)throw Error('Manifest scope changed');
 const indexUrls=manifest.routes.filter(r=>r.indexable).map(r=>origin+r.path);
 const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+indexUrls.map(u=>'  <url><loc>'+xml(u)+'</loc></url>').join('\n')+'\n</urlset>\n';
 return async (request,approvedFingerprint) => {
  const u=new URL(request.url),head=request.method==='HEAD';
  const reply=(status,body,headers={},index=false)=>new Response(head?null:body,{status,headers:{...security,...(index?{}:denyIndex),...headers}});
  const err=(status=404)=>reply(status,status===503?'Release unavailable':'Not found',{'Content-Type':'text/plain; charset=utf-8'});
  if(!['GET','HEAD'].includes(request.method))return reply(405,'Method not allowed',{Allow:'GET, HEAD'});
  if(![apex,'www.'+apex].includes(u.hostname)||u.port||u.username||u.password)return err();
  const active=Array.isArray(manifest.reviewBlockers)&&manifest.reviewBlockers.length===0&&approvedFingerprint===manifest.fingerprint;
  if(!active){if(u.pathname==='/robots.txt')return reply(200,'User-agent: *\nDisallow: /\n',{'Content-Type':'text/plain; charset=utf-8'});return err(503);}
  if(u.protocol!=='https:'||u.hostname!==apex)return reply(308,null,{Location:origin+u.pathname+u.search});
  const raw=u.pathname;
  if(raw.includes('//')||/[\\]|\.\./.test(raw)||/%/.test(raw.replace(/%5[bBdD]/g,''))||(/%/.test(raw)&&!raw.startsWith('/_next/static/')))return err();
  if(raw==='/robots.txt')return reply(200,'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n',{'Content-Type':'text/plain; charset=utf-8'},true);
  if(raw==='/sitemap.xml')return reply(200,sitemap,{'Content-Type':'application/xml; charset=utf-8'},true);
  const path=normal(raw);
  // Preserve the existing permanent landing/ranking redirects without adding
  // retired URLs to the 176-page inventory or the public sitemap.
  const legacy={'/fang':'/fund/fangplus','/schd':'/fund/schd','/ranking/beginner':'/ranking'};
  if(Object.hasOwn(legacy,path)){
   if(!rows.has(legacy[path]))return err(503);
   return reply(301,null,{Location:origin+legacy[path]+u.search});
  }
  const row=rows.get(path),rsc=request.headers.get('RSC')==='1'||u.searchParams.has('_rsc');
  let name;
  if(row){
   const stem=path==='/'?'index':path.slice(1);
   const segment=request.headers.get('Next-Router-Segment-Prefetch');
   if(!rsc){if(segment)return err();if(raw!==path)return reply(308,null,{Location:origin+path+u.search});name=stem+'.html';}
   else if(segment){if(!/^\/[\w/$@().-]+$/.test(segment)||segment.includes('..'))return err();name=stem+'.segments'+segment+'.segment.rsc';}
   else name=stem+'.rsc';
  }else{
   if(rsc||request.headers.has('Next-Router-Segment-Prefetch'))return err();
   name=path==='/api/og'?'og-neutral.png':decodeURIComponent(path.slice(1));
   if(path!=='/api/og'&&(!name.startsWith('_next/static/')&&!manifest.assets.includes(name)))return err();
  }
  const file=files.get(name);
  if(!file)return err();
  try{
    const asset=await readAsset(name,request.method);
    if(asset.status!==200)return err(503);
    const ext=name.split('.').pop(),headers={'Content-Type':types[ext]??'application/octet-stream'};
    if(row)headers.Vary=vary;
    // No HTML/RSC rewriting. Canonical, robots and content remain byte-identical.
    return reply(200,head?null:asset.body,headers,Boolean(row&&row.indexable&&!rsc));
  }catch{return err(503)}
 };
}
