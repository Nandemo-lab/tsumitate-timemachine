import manifest from './manifest.json';
import {createRouter} from './router.mjs';
export default {fetch(request,env){
 return createRouter(manifest,(name,method)=>env.ASSETS.fetch(new Request(new URL('/'+name.split('/').map(encodeURIComponent).join('/'),'https://tsumitate-timemachine.com'),{method})))(request,env.PUBLIC_RELEASE_APPROVAL);
}};
