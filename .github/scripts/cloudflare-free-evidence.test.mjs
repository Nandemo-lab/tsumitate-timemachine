import test from 'node:test';
import assert from 'node:assert/strict';
import {subscriptionEvidence, currentMonth, costEvidence, usageEvidence, decision} from './cloudflare-free-evidence.mjs';
const ok=(result,info)=>({success:true,status:200,result,info});
const planRow={state:'Provisioned',price:0,rate_plan:{public_name:'Workers Free',id:'workers_free'}};
const plan=subscriptionEvidence(ok([planRow],{total_count:1}));
const now=new Date('2026-12-20T15:00:00Z');
const period=currentMonth(now);
const common={x_BillableMetricId:'fictional-workers-request',x_ProductFamilyName:'Workers',ChargePeriodStart:'2026-12-01T00:00:00Z',ChargePeriodEnd:'2026-12-20T00:00:00Z'};
const usageRow={...common,ConsumedQuantity:122};
const costRow={...common,BillingCurrency:'USD',BilledCost:0,ContractedCost:5};
const catalog=ok([{Id:common.x_BillableMetricId,ProductFamily:[{Id:'fictional-family',Name:'Workers'}]}]);
const base={cost:ok([costRow]),usage:ok([usageRow]),catalog,period,now};
const evaluate=(overrides={})=>costEvidence({...base,...overrides});
test('explicit free subscription, not merely no paid row',()=>{
  assert.equal(plan.state,'FREE_EXPLICIT');
  assert.equal(subscriptionEvidence(ok([],{total_count:0})).state,'UNKNOWN');
  assert.equal(subscriptionEvidence(ok([planRow],{total_count:2})).state,'UNKNOWN');
});
test('paid/enterprise signals block even when price is zero',()=>{
  for(const label of ['Workers Paid','Workers Enterprise'])assert.equal(subscriptionEvidence(ok([{...planRow,rate_plan:{public_name:label}}],{total_count:1})).state,'PAID_DETECTED');
  assert.equal(subscriptionEvidence(ok([{...planRow,price:5}],{total_count:1})).state,'PAID_DETECTED');
});
test('missing amount and contradictory active rows are unknown',()=>{
  assert.equal(subscriptionEvidence(ok([{...planRow,price:null}],{total_count:1})).state,'UNKNOWN');
  assert.equal(subscriptionEvidence(ok([planRow,planRow],{total_count:2})).state,'UNKNOWN');
  assert.equal(subscriptionEvidence(ok([{...planRow,state:'Expired'}],{total_count:1})).state,'UNKNOWN');
});
test('date range is UTC and starts first of month',()=>assert.deepEqual(period,{From:'2026-12-01T00:00:00.000Z',To:'2026-12-20T15:00:00.000Z'}));
test('rated BilledCost zero not ContractedCost (discounted cost) is reported',()=>{
  const v=evaluate();assert.equal(v.state,'ZERO_REPORTED');assert.equal(v.reportedUsd,0);assert.equal(v.finalInvoice,false);
});
test('positive billed cost is distinct from unverified and blocks even when usage missing',()=>{
  assert.equal(evaluate({cost:ok([{...costRow,BilledCost:.01}]),usage:ok([])}).state,'CHARGE_DETECTED');
});
test('HTTP permission and unsupported responses distinguish reasons',()=>{
  assert.match(evaluate({cost:{success:false,status:403}}).reason,/AUTH_OR_PERMISSION/);
  assert.match(evaluate({cost:{success:false,status:404}}).reason,/ENDPOINT_UNAVAILABLE/);
  assert.match(evaluate({cost:{success:false,status:429}}).reason,/RATE_LIMIT/);
});
test('empty or absent cost never interpreted as zero',()=>{
  for(const value of [undefined,null,'0',NaN])assert.equal(evaluate({cost:ok([{...costRow,BilledCost:value}])}).state,'UNKNOWN');
  for(const override of [{cost:ok([])},{usage:ok([])},{catalog:ok([])}])assert.equal(evaluate(override).state,'UNKNOWN');
});
test('truncated, malformed, stale, unclassified and non-USD rows fail closed',()=>{
  const stale={...common,ChargePeriodStart:'2026-12-12T00:00:00Z',ChargePeriodEnd:'2026-12-13T00:00:00Z'};
  for(const override of [
    {cost:ok([costRow],{total_count:2})},{cost:ok([costRow],{cursor:'fixture'})},{cost:ok([{...costRow,BillingCurrency:'EUR'}])},
    {cost:ok([{...costRow,ChargeClass:'Correction'}])},{cost:ok([{...costRow,x_ProductFamilyName:'R2'}])},
    {usage:ok([usageRow,{ConsumedQuantity:1}])},{cost:ok([{...costRow,x_BillableMetricId:'unregistered'}])},
    {cost:ok([{...costRow,...stale}]),usage:ok([{...usageRow,...stale}])}
  ]) assert.equal(evaluate(override).state,'UNKNOWN');
});
test('missing coverage in either direction remains unknown',()=>{
  const extra={...usageRow,ChargePeriodStart:'2026-12-18T00:00:00Z',ChargePeriodEnd:'2026-12-19T00:00:00Z'};
  assert.equal(evaluate({usage:ok([usageRow,extra])}).state,'UNKNOWN');
  assert.equal(evaluate({cost:ok([costRow,{...extra,BilledCost:0,BillingCurrency:'USD'}])}).state,'UNKNOWN');
});
test('other explicitly identified family not added to Workers USD',()=>{
  assert.equal(evaluate({cost:ok([costRow,{...costRow,x_BillableMetricId:'fictional-r2',x_ProductFamilyName:'R2',BilledCost:4}])}).reportedUsd,0);
});
test('warning thresholds and invalid values',()=>{
  for(const [n,state] of [[0,'BELOW_WARNING'],[69999,'BELOW_WARNING'],[70000,'WARN'],[85000,'HIGH'],[95000,'CRITICAL'],[100000,'LIMIT_REACHED'],[null,'UNKNOWN'],[-1,'UNKNOWN'],['100','UNKNOWN'],[1.2,'UNKNOWN']])assert.equal(usageEvidence(n).state,state);
  assert.equal(usageEvidence(122).exactQuotaCounter,false);
});
test('unknown cost is a nonzero exit; no auto deployments under any status',()=>{
  for(const [p,c,u,b,status] of [[plan,evaluate(),usageEvidence(122),true,'OBSERVED_SAFE_NOT_RELEASE_AUTHORIZATION'],[plan,evaluate({cost:ok([])}),usageEvidence(122),true,'BLOCKED_UNVERIFIED'],[plan,evaluate(),usageEvidence(85000),true,'BLOCKED_USAGE_HEADROOM'],[plan,evaluate(),usageEvidence(122),false,'BLOCKED_UNVERIFIED'],[plan,{state:'CHARGE_DETECTED'},usageEvidence(122),true,'BLOCKED_CHARGE_OR_PLAN']]){
    const result=decision({plan:p,cost:c,usage:u,baseCheck:b});assert.equal(result.state,status);assert.equal(result.allowDeployment,false);assert.equal(result.exitCode,status.startsWith('BLOCKED')?1:0);
  }
});

test('matching cost and usage rows missing an earlier interval cannot prove zero',()=>{
  const recent={...common,ChargePeriodStart:'2026-12-19T00:00:00Z'};
  assert.equal(evaluate({cost:ok([{...costRow,...recent}]),usage:ok([{...usageRow,...recent}])}).reason,'RATED_DATA_PERIOD_GAP');
  const early={...common,ChargePeriodEnd:'2026-12-18T00:00:00Z'};
  assert.equal(evaluate({cost:ok([{...costRow,...early},{...costRow,...recent}]),usage:ok([{...usageRow,...early},{...usageRow,...recent}])}).reason,'RATED_DATA_PERIOD_GAP');
});
