import manifest from './manifest.json' with {type:'json'};
import {createRouter} from './router.mjs';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
// The function bundle must include assets privately. Empty publish dir; no static bypass.
// Production hostname only. Existing verified private A3 remains untouched.
export const config={path:['/','/*'],preferStatic:false};
const handler=createRouter(manifest,async(name,method)=>{
 const b=await readFile(join(process.cwd(),'assets',name));
 if(b.length>4_500_000)return new Response(null,{status:503});
 return new Response(method==='HEAD'?null:b);
});
export default request=>handler(request,process.env.PUBLIC_RELEASE_APPROVAL);
