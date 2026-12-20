import migration from './docs/operations/tsumitate-137-migration-manifest.json' with { type: 'json' };
import legacy from './config/held-legacy-linked-routes.json' with { type: 'json' };

const normalize = path => path === '/' ? '/' : path.replace(/\/+$/, '');
const routes = new Set([...migration.existingPaths, ...migration.newPaths, ...legacy].map(normalize));
if (migration.releaseAllowed !== false || migration.blocked !== true || routes.size !== 176) throw new Error('Held route boundary changed');
const security = {'X-Robots-Tag':'noindex, nofollow','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'};
const types = {'.html':'text/html; charset=utf-8','.rsc':'text/x-component; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.ico':'image/x-icon','.webmanifest':'application/manifest+json','.woff2':'font/woff2','.woff':'font/woff','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg'};
const publicAssets = new Set(['apple-icon.png','favicon.ico','icon.png','manifest.webmanifest','icon-192.png','icon-512.png','images/illustrations/family-education-planning.png']);
const fail = (status=404) => new Response('Not in held release route map',{status,headers:security});
function assetPath(url, request) {
  const raw = url.pathname;
  if (/\\|\.{2}/.test(raw) || /%/.test(raw.replace(/%5[bBdD]/g,'')) || (/%/.test(raw)&&!raw.startsWith('/_next/static/'))) return null;
  const path = normalize(raw);
  const rsc = request.headers.get('RSC') === '1' || url.searchParams.has('_rsc');
  if (routes.has(path)) {
    const stem=path==='/'?'index':path.slice(1);
    if (!rsc) return {name:stem+'.html'};
    const segment=request.headers.get('Next-Router-Segment-Prefetch');
    if (segment) {
      if (!/^\/[\w/$@().-]*$/.test(segment)||segment.includes('..')) return null;
      return {name:stem+'.segments'+segment+'.segment.rsc',rsc:true};
    }
    return {name:stem+'.rsc',rsc:true};
  }
  if (rsc) return null;
  if (path==='/api/og') return {name:'og-neutral.png'};
  const name=decodeURIComponent(path.slice(1));
  if (name.startsWith('_next/static/') || publicAssets.has(name)) return {name};
  return null;
}
export default {
  async fetch(request, env) {
    if (!['GET','HEAD'].includes(request.method)) return new Response('Method not allowed',{status:405,headers:{...security,Allow:'GET, HEAD'}});
    const url=new URL(request.url);
    if (url.pathname==='/robots.txt') return new Response('User-agent: *\nDisallow: /\n',{headers:{...security,'Content-Type':'text/plain; charset=utf-8'}});
    const target=assetPath(url,request);
    if (!target) return fail();
    if (routes.has(normalize(url.pathname))&&!target.rsc&&url.pathname!==normalize(url.pathname)) return new Response(null,{status:308,headers:{...security,Location:normalize(url.pathname)+url.search}});
    const assetUrl=new URL('/'+target.name.split('/').map(encodeURIComponent).join('/'),url.origin);
    const a=await env.ASSETS.fetch(new Request(assetUrl,{method:request.method}));
    if (!a.ok) return fail();
    const headers=new Headers(security);
    headers.set('Content-Type',types[target.name.slice(target.name.lastIndexOf('.'))]??'application/octet-stream');
    if(target.rsc) headers.set('Vary','RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Router-Segment-Prefetch');
    return new Response(request.method==='HEAD'?null:a.body,{status:200,headers});
  }
};
