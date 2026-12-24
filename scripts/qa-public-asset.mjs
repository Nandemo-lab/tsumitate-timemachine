import fs from 'node:fs';
import path from 'node:path';
// A preload may point to a shipped public image instead of an HTML route.
// Validate actual regular files, not a broad path-prefix exception.
export function verifiedPublicImage(href, root=path.resolve('public')){
  if(typeof href!=='string'||!/^\/images\/[\w./-]+\.(?:png|jpe?g|webp|svg|avif|gif)$/i.test(href)||href.includes('//')||href.split('/').some(x=>x==='.'||x==='..'))return false;
  try {
    let cursor=path.resolve(root);
    for(const part of href.slice(1).split('/')){
      cursor=path.join(cursor,part);
      const stat=fs.lstatSync(cursor);
      if(stat.isSymbolicLink())return false;
    }
    return fs.lstatSync(cursor).isFile();
  }catch{return false;}
}
