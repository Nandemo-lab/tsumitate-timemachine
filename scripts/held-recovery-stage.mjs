// Portable Node host-side adapter. Deliberately local by default; Vercel route
// rewrites / protection need provider-side verification before any deployment.
import {createServer} from 'node:http';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {readHeldInventory,routeHeldRequest} from './held-fixed-local-server.mjs';
import {verifyBundle} from './verify-private-held-bundle.mjs';
export function verifiedRecoveryHandler(directory) {
  const evidence=verifyBundle(directory);
  const inventory=readHeldInventory(directory);
  return {evidence,handle(req,res){
    if(!/^127\.0\.0\.1(?::\d+)?$/.test(req.headers.host??'')){res.writeHead(403,{'X-Robots-Tag':'noindex, nofollow','Cache-Control':'no-store'});res.end('Local verification only');return}
    const data=routeHeldRequest(req,inventory);
    res.writeHead(data.status,{...data.headers,'X-Tsumitate-Recovery':'local-verification-only'});
    res.end(req.method==='HEAD'?undefined:data.body);
  }};
}
export async function startRecoveryStage(directory,port=0){
  const stage=verifiedRecoveryHandler(directory);
  const server=createServer(stage.handle);await new Promise((ok,fail)=>{server.once('error',fail);server.listen(port,'127.0.0.1',ok)});
  return {server,evidence:stage.evidence};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const {server,evidence}=await startRecoveryStage(process.argv[2]??'.held-fixed-preview',Number(process.argv[3]??3118));
 console.log(JSON.stringify({...evidence,localOrigin:'http://127.0.0.1:'+server.address().port}));
}
