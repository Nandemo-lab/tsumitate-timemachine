import assert from 'node:assert/strict';
export const ORIGIN='https://tsumitate-held-176-isolated.nandemomail24.workers.dev';
export const SHA='08a710cae8ad7d0e8bd9829a1ae3ca85fa0d964b';
export const PACKAGE='b58ef089a25022a1f8f3a3fb2b458417cc805984d2f5262e8fb5df3112bd6420';
export const INVENTORY='568ee74e9f2c81a3fa9d68db5ddc45e49849e9e2d10947cd553fa2a9121d7bdc';
export function makeRemotePlan(inv){
 const map=new Map(inv.files.map(f=>[f.name,f]));
 assert.equal(inv.routes.length,176);
 assert.equal(map.size,946);
 const plan=[];
 const add=(name,path,headers,kind)=>{
  const row=map.get(name); assert.ok(row,'unknown file'); assert.ok(new URL(path,ORIGIN).origin===ORIGIN,'off origin');
  map.delete(name); plan.push({name,path,headers,kind,sha256:row.sha256});
 };
 for(const p of inv.routes){const stem=p==='/'?'index':p.slice(1);add(stem+'.html',p,{},'html');add(stem+'.rsc',p+'?_rsc=probe',{RSC:'1'},'rsc');}
 for(const row of [...map.values()]){
  if(row.name.includes('.segments/')&&row.name.endsWith('.segment.rsc')){
   const [stem,seg]=row.name.split('.segments/');
   add(row.name,(stem==='index'?'/':'/'+stem)+'?_rsc=segment',{RSC:'1','Next-Router-Segment-Prefetch':'/'+seg.slice(0,-'.segment.rsc'.length)},'segment');
  }else{
   assert.ok(!/\.(html|rsc)$/.test(row.name),'leftover route or RSC file');
   add(row.name,row.name==='og-neutral.png'?'/api/og?static=1':'/'+row.name.split('/').map(encodeURIComponent).join('/'),{},'asset');
  }
 }
 assert.equal(map.size,0);assert.equal(plan.length,946);assert.equal(new Set(plan.map(x=>x.name)).size,946);
 return plan;
}
