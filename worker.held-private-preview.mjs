import heldRouter from './worker.held-fixed-preview.mjs';

// Private verification only. This candidate must never be bound to a custom domain.
const host='tsumitate-held-176-isolated.nandemomail24.workers.dev';
const sha='08a710cae8ad7d0e8bd9829a1ae3ca85fa0d964b';
const responseHeaders = {
  'X-Robots-Tag':'noindex, nofollow, noarchive', 'Cache-Control':'private, no-store, max-age=0',
  'X-Content-Type-Options':'nosniff', 'Referrer-Policy':'no-referrer', 'X-Frame-Options':'DENY',
};
const message=(status,text,headers={})=>new Response(text,{status,headers:{...responseHeaders,'Content-Type':'text/plain; charset=utf-8',...headers}});
const deny=()=>message(401,'Authentication required',{'WWW-Authenticate':'Basic realm="Tsumitate verification", charset="UTF-8"'});
async function eligible(header, hash) {
  if(typeof header!=='string'||header.length>256||!/^Basic [A-Za-z0-9+/]+={0,2}$/i.test(header))return false;
  let clear;
  try{clear=atob(header.slice(6))}catch{return false}
  // Require a randomly provisioned base64url credential of >=32 chars. Never log it.
  if(!/^qa:[A-Za-z0-9_-]{32,128}$/.test(clear))return false;
  const actual=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(clear)));
  let mismatch=0;
  for(let i=0;i<32;i++)mismatch|=actual[i]^Number.parseInt(hash.slice(i*2,i*2+2),16);
  return mismatch===0;
}
export default {
  async fetch(request,env) {
    const url=new URL(request.url);
    if(url.protocol!=='https:'||url.hostname!==host||url.port)return message(404,'Not found');
    if(!['GET','HEAD'].includes(request.method))return message(405,'Method not allowed',{Allow:'GET, HEAD'});
    if(url.pathname==='/robots.txt')return message(200,'User-agent: *\nDisallow: /\n');
    if(typeof env.PREVIEW_AUTH_SHA256!=='string'||!/^[0-9a-f]{64}$/.test(env.PREVIEW_AUTH_SHA256))return message(503,'Verification closed');
    if(!await eligible(request.headers.get('Authorization'),env.PREVIEW_AUTH_SHA256))return deny();
    if(url.pathname==='/__release')return new Response(JSON.stringify({sha,verificationOnly:true,releaseAllowed:false}),{headers:{...responseHeaders,'Content-Type':'application/json; charset=utf-8'}});
    const headers=new Headers(request.headers);headers.delete('Authorization');headers.delete('Cookie');
    try {
      const response=await heldRouter.fetch(new Request(request,{headers}),env);
      const out=new Headers(response.headers);for(const [k,v] of Object.entries(responseHeaders))out.set(k,v);
      out.delete('Set-Cookie');
      return new Response(response.body,{status:response.status,headers:out});
    } catch {return message(502,'Verification asset unavailable')}
  }
};
