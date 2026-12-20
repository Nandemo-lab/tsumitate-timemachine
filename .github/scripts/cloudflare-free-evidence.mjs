// Read-only account evidence, no credentials or raw provider payload in output.
// Official: subscriptions GET; billable/usage POST Metric: cost; Adaptive analytics.
const isRecord = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const finiteNonnegative = v => typeof v === 'number' && Number.isFinite(v) && v >= 0;
const count = v => Number.isSafeInteger(v) && v >= 0;
const norm = v => typeof v === 'string' ? v.trim().toLowerCase().replace(/[ _-]+/g, ' ') : '';
const inactive = new Set(['cancelled', 'failed', 'expired']);
const activeStates = new Set(['trial', 'provisioned', 'paid', 'awaitingpayment']);
const family = r => norm(r?.x_ProductFamilyName ?? r?.ServiceFamilyName);
const workerFamily = r => family(r) === 'workers';
const workerSub = r => [r?.rate_plan?.public_name, r?.rate_plan?.id, ...(Array.isArray(r?.rate_plan?.sets) ? r.rate_plan.sets : [])].some(x => /(?:^| )workers?(?: |$)/.test(norm(x)));
function completeArray(r, {requireCount=false}={}) {
  if (!r?.success || !Array.isArray(r.result) || !r.result.every(isRecord)) return false;
  const total = r.info?.total_count;
  return total === undefined ? !requireCount && !r.info?.total_pages && !r.info?.cursor : count(total) && total === r.result.length && (!r.info?.total_pages || r.info.total_pages === 1) && !r.info?.cursor;
}
export function subscriptionEvidence(r) {
  if (!completeArray(r, {requireCount:true})) return {state:'UNKNOWN',reason:'SUBSCRIPTION_LIST_INCOMPLETE',workersRows:null};
  if (r.result.some(x=>!isRecord(x.rate_plan)||!norm(x.state))) return {state:'UNKNOWN',reason:'SUBSCRIPTION_ROW_SCHEMA',workersRows:null};
  const rows=r.result.filter(workerSub).filter(x=>!inactive.has(norm(x.state)));
  const paid=rows.some(x=>finiteNonnegative(x.price) && x.price>0 || /(?:^| )(paid|enterprise)(?: |$)/.test(norm(x.rate_plan.public_name)) || /(?:^| )(paid|enterprise)(?: |$)/.test(norm(x.rate_plan.id)));
  if(paid)return {state:'PAID_DETECTED',reason:'PAID_WORKERS_SUBSCRIPTION',workersRows:rows.length};
  if(rows.length===1 && activeStates.has(norm(rows[0].state)) && rows[0].price===0 && [rows[0].rate_plan.public_name,rows[0].rate_plan.id].some(x=>['workers free','free workers'].includes(norm(x)))) return {state:'FREE_EXPLICIT',reason:'EXPLICIT_WORKERS_FREE_ROW',workersRows:1};
  return {state:'UNKNOWN',reason:rows.length===0?'NO_EXPLICIT_WORKERS_ROW':'WORKERS_PLAN_SCHEMA_OR_AMBIGUITY',workersRows:rows.length};
}
export function currentMonth(now = new Date()) {
  const start=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),1));
  return {From:start.toISOString(),To:now.toISOString()};
}
const parseDate=x=>typeof x==='string' ? Date.parse(x) : NaN;
function key(r,period) {
  const id=r?.x_BillableMetricId;
  const start=parseDate(r?.ChargePeriodStart),end=parseDate(r?.ChargePeriodEnd);
  if(typeof id!=='string'||!id||!Number.isFinite(start)||!Number.isFinite(end)||start>=end||start<Date.parse(period.From)||start>=Date.parse(period.To)||end>Date.parse(period.To)+86400000)return null;
  return JSON.stringify([id,start,end]);
}
const reasonFor = r => [401,403].includes(r?.status) ? 'AUTH_OR_PERMISSION_DENIED' : [404,405,501].includes(r?.status) ? 'ENDPOINT_UNAVAILABLE' : r?.status===429 ? 'RATE_LIMIT' : r?.status==='network_error' ? 'NETWORK_ERROR' : 'DATA_UNAVAILABLE_OR_INCOMPLETE';
export function costEvidence({cost,usage,catalog,period,now=new Date()}) {
  // A positive rated Workers charge is an alert even when coverage is incomplete.
  const possible = Array.isArray(cost?.result) ? cost.result.filter(workerFamily) : [];
  if(cost?.success && possible.some(r=>finiteNonnegative(r.BilledCost)&&r.BilledCost>0))return {state:'CHARGE_DETECTED',reason:'POSITIVE_WORKERS_BILLED_COST',reportedUsd:null};
  for(const [name,r] of Object.entries({cost,usage,catalog})) if(!completeArray(r))return {state:'UNKNOWN',reason:name.toUpperCase()+'_'+reasonFor(r),reportedUsd:null};
  if(!catalog.result.every(r=>typeof r.Id==='string'&&r.Id&&Array.isArray(r.ProductFamily)&&r.ProductFamily.length&&r.ProductFamily.every(f=>isRecord(f)&&norm(f.Name))))return {state:'UNKNOWN',reason:'CATALOG_SCHEMA',reportedUsd:null};
  const ids=new Set(catalog.result.filter(r=>r.ProductFamily.some(f=>norm(f.Name)==='workers')).map(r=>r.Id));
  // No catalog, no rows, or an omitted price is not proof of zero.
  if(!ids.size)return {state:'UNKNOWN',reason:'WORKERS_CATALOG_EMPTY',reportedUsd:null};
  const isWorker=r=>workerFamily(r)||ids.has(r.x_BillableMetricId);
  const ws=usage.result.filter(isWorker),cs=cost.result.filter(isWorker);
  if(cs.some(r=>finiteNonnegative(r.BilledCost)&&r.BilledCost>0))return {state:'CHARGE_DETECTED',reason:'POSITIVE_WORKERS_BILLED_COST',reportedUsd:null};
  if(!ws.length||!cs.length)return {state:'UNKNOWN',reason:'MISSING_WORKERS_USAGE_OR_RATED_COST_ROWS',reportedUsd:null};
  if([...ws,...cs].some(r=>!ids.has(r.x_BillableMetricId)||!workerFamily(r)||!key(r,period)))return {state:'UNKNOWN',reason:'METRIC_SCOPE_OR_PERIOD_MISMATCH',reportedUsd:null};
  // Unknown-family rows cannot be safely excluded by assumption.
  if([...usage.result,...cost.result].some(r=>!family(r)&&!ids.has(r.x_BillableMetricId)))return {state:'UNKNOWN',reason:'UNCLASSIFIED_ACCOUNT_ROWS',reportedUsd:null};
  if(ws.some(r=>!finiteNonnegative(r.ConsumedQuantity))||cs.some(r=>r.BillingCurrency!=='USD'||!finiteNonnegative(r.BilledCost)||norm(r.ChargeClass)==='correction'))return {state:'UNKNOWN',reason:'INVALID_OR_CORRECTED_COST_ROWS',reportedUsd:null};
  const uk=new Set(ws.map(r=>key(r,period))),ck=new Set(cs.map(r=>key(r,period)));
  if([...uk].some(k=>!ck.has(k))||[...ck].some(k=>!uk.has(k)))return {state:'UNKNOWN',reason:'USAGE_COST_COVERAGE_MISMATCH',reportedUsd:null};
  // Matching only the returned rows is insufficient: both responses could omit a day.
  // Require coverage from month start through the most recent reported interval.
  // A provider that omits zero-usage periods therefore remains UNKNOWN, by design.
  const spans=cs.map(r=>[parseDate(r.ChargePeriodStart),Math.min(parseDate(r.ChargePeriodEnd),now.getTime())]).sort((a,b)=>a[0]-b[0]);
  let latest=Date.parse(period.From);
  for(const [start,end] of spans) {
    if(start>latest)return {state:'UNKNOWN',reason:'RATED_DATA_PERIOD_GAP',reportedUsd:null};
    latest=Math.max(latest,end);
  }
  if(!Number.isFinite(latest)||now.getTime()-latest>86400000)return {state:'UNKNOWN',reason:'RATED_DATA_STALE',reportedUsd:null};
  if(cs.some(r=>r.BilledCost!==0))return {state:'UNKNOWN',reason:'NONZERO_OR_INVALID_COST',reportedUsd:null};
  // This is a rated-data observation, not a final invoice. Present lag explicitly.
  return {state:'ZERO_REPORTED',reason:'MATCHED_EXPLICIT_ZERO_RATED_ROWS',reportedUsd:0,usageRows:ws.length,costRows:cs.length,latestReportedUntil:new Date(latest).toISOString(),finalInvoice:false};
}
export function usageEvidence(requests) {
  // Adaptive is an estimate; use headroom and never call it an exact quota counter.
  if(!count(requests))return {state:'UNKNOWN',requests:null,ratio:null,source:'adaptive_analytics'};
  const ratio=requests/100000;
  return {state:ratio>=1?'LIMIT_REACHED':ratio>=.95?'CRITICAL':ratio>=.85?'HIGH':ratio>=.70?'WARN':'BELOW_WARNING',requests,ratio,source:'adaptive_analytics',exactQuotaCounter:false};
}
export function decision({plan,cost,usage,baseCheck}) {
  if(plan.state==='PAID_DETECTED'||cost.state==='CHARGE_DETECTED')return {state:'BLOCKED_CHARGE_OR_PLAN',exitCode:1,allowDeployment:false,notify:true};
  if(!baseCheck||plan.state!=='FREE_EXPLICIT'||cost.state!=='ZERO_REPORTED'||usage.state==='UNKNOWN')return {state:'BLOCKED_UNVERIFIED',exitCode:1,allowDeployment:false,notify:true};
  if(usage.state!=='BELOW_WARNING')return {state:'BLOCKED_USAGE_HEADROOM',exitCode:1,allowDeployment:false,notify:true};
  return {state:'OBSERVED_SAFE_NOT_RELEASE_AUTHORIZATION',exitCode:0,allowDeployment:false,notify:false};
}
