import assert from 'node:assert/strict';
import test from 'node:test';
import {summarizeExposure} from './held-seo-exposure.mjs';
import {heldHistoricalPaths} from './live98-nine-rights-hold.mjs';
// All figures here are synthetic. Real Search Console data stays private.
const input=()=>({property:'sc-domain:tsumitate-timemachine.com',window:{start:'2000-01-01',end:'2000-01-28',days:28},
 propertyTotals:{clicks:100,impressions:1000,ctrPercent:10,averagePosition:8},
 heldExistingPaths:heldHistoricalPaths.map((path,i)=>({path,status:i===0||i===4?'notReturned':'observed',
 clicks:i===0||i===4?null:i===8?3:0,impressions:i===0||i===4?null:10})),
 topPages:Array.from({length:10},(_,i)=>({path:'/fixture-'+i,clicks:5,impressions:50})),
 releaseAllowed:false,publicationChanged:false});
test('measured exposure, absent rows not zero and no forecast',()=>{
  const r=summarizeExposure(input());
  assert.equal(r.observedHeldRows,7);assert.equal(r.observedHeldClicks,3);
  assert.equal(r.observedHeldImpressions,70);assert.equal(r.observedHeldClickSharePercent,3);
  assert.equal(r.topTenClicks,50);assert.equal(r.topTenClickSharePercent,50);
  assert.equal(r.unreturnedHeldRows.length,2);assert.equal(r.predictedLoss,null);assert.equal(r.releaseAllowed,false);
});
test('reject invalid exposure data and changed public authorization',()=>{
 for(const mutate of [x=>x.heldExistingPaths[0].clicks=0,x=>x.heldExistingPaths.pop(),
   x=>x.heldExistingPaths[1].impressions=-1,x=>x.releaseAllowed=true,x=>x.topPages[0].clicks=1000]){
  const r=input();mutate(r);assert.throws(()=>summarizeExposure(r));}
});
