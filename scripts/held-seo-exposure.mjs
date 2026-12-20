// Read-only prepublication SEO exposure report from a versioned observed baseline.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { heldHistoricalPaths } from './live98-nine-rights-hold.mjs';
const validMetric=x=>Number.isSafeInteger(x)&&x>=0;
export function summarizeExposure(input) {
  assert.equal(input.property,'sc-domain:tsumitate-timemachine.com');
  assert.ok(input.releaseAllowed===false&&input.publicationChanged===false);
  assert.ok(validMetric(input.propertyTotals.clicks)&&validMetric(input.propertyTotals.impressions));
  assert.equal(input.heldExistingPaths.length,9);
  assert.deepEqual(input.heldExistingPaths.map(r=>r.path).sort(),[...heldHistoricalPaths].sort());
  const observed=input.heldExistingPaths.filter(r=>r.status==='observed');
  const unavailable=input.heldExistingPaths.filter(r=>r.status==='notReturned');
  assert.equal(observed.length+unavailable.length,9);
  assert.ok(observed.every(r=>validMetric(r.clicks)&&validMetric(r.impressions)));
  assert.ok(unavailable.every(r=>r.clicks===null&&r.impressions===null));
  const top=input.topPages;
  assert.ok(top.length===10&&new Set(top.map(r=>r.path)).size===10&&top.every(r=>validMetric(r.clicks)&&validMetric(r.impressions)));
  const observedClicks=observed.reduce((sum,r)=>sum+r.clicks,0);
  const observedImpressions=observed.reduce((sum,r)=>sum+r.impressions,0);
  const topClicks=top.reduce((sum,r)=>sum+r.clicks,0);
  assert.ok(observedClicks<=input.propertyTotals.clicks&&topClicks<=input.propertyTotals.clicks);
  const share=clicks=>input.propertyTotals.clicks===0?null:Math.round(clicks/input.propertyTotals.clicks*1000)/10;
  return {window:input.window,propertyTotals:input.propertyTotals,observedHeldRows:observed.length,
    unreturnedHeldRows:unavailable.map(r=>r.path),observedHeldClicks:observedClicks,observedHeldImpressions:observedImpressions,
    observedHeldClickSharePercent:share(observedClicks),topTenClicks:topClicks,topTenClickSharePercent:share(topClicks),
    priority:observed.filter(r=>r.clicks>0).sort((a,b)=>b.clicks-a.clicks).map(r=>({path:r.path,clicks:r.clicks,impressions:r.impressions})),
    predictedLoss:null,releaseAllowed:false};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  if(!process.argv[2])throw new Error('Usage: held-seo-exposure.mjs PRIVATE_BASELINE_JSON');
  console.log(JSON.stringify(summarizeExposure(JSON.parse(readFileSync(process.argv[2],'utf8'))),null,2));
}
