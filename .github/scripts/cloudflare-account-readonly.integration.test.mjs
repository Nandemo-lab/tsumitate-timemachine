import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const fixture = `
const scenario=process.env.AUDIT_FIXTURE;
const response=(result,info)=>Response.json({success:true,result,result_info:info});
globalThis.fetch=async (url,init={})=>{
  const parsed=new URL(url);
  if(parsed.origin!=='https://api.cloudflare.com'||init.redirect!=='error')throw new Error('unexpected routing');
  const p=parsed.pathname.replace('/client/v4','');
  const method=init.method||'GET';
  const root='/accounts/fixture-account';
  const body=init.body&&JSON.parse(init.body);
  if(p==='/graphql'&&method==='POST')return Response.json({data:{viewer:{accounts:[{workersInvocationsAdaptive:[{sum:{requests:scenario==='quota'?85000:122}}]}]}}});
  if(p===root+'/billable/usage'&&method==='POST'){
    if(!['cost','usage'].includes(body?.Metric)||!body.TimePeriod)throw new Error('invalid mock query');
    const row={x_BillableMetricId:'fixture-request',x_ProductFamilyName:'Workers',ChargePeriodStart:body.TimePeriod.From,ChargePeriodEnd:body.TimePeriod.To};
    if(body.Metric==='cost'){
      if(scenario==='missing')return response([]);
      if(scenario==='permission')return Response.json({success:false},{status:403});
      return response([{...row,BillingCurrency:'USD',BilledCost:scenario==='charge'?.01:0}]);
    }
    return response([{...row,ConsumedQuantity:122}]);
  }
  if(method!=='GET')throw new Error('unexpected write');
  if(p==='/user/tokens/verify')return response({status:'active'});
  if(p===root+'/workers/subdomain')return response({subdomain:'nandemomail24'});
  if(p===root+'/workers/scripts/tsumitate-isolated-preview/subdomain')return response({enabled:true});
  if(p===root+'/workers/scripts')return response([{id:'tsumitate-isolated-preview'}],{total_count:1});
  if(p===root+'/subscriptions')return response([{state:'Provisioned',price:0,rate_plan:{id:'workers_free',public_name:'Workers Free'}}],{total_count:1});
  if(p===root+'/billable/usage/billable-metrics')return response([{Id:'fixture-request',ProductFamily:[{Name:'Workers'}]}]);
  if([root+'/workers/account-settings',root+'/billable-usage/info',root+'/billable-usage'].includes(p))return response({});
  throw new Error('unexpected endpoint');
};
`;
const run=(scenario)=>spawnSync(process.execPath,['--import','data:text/javascript,'+encodeURIComponent(fixture),fileURLToPath(new URL('./cloudflare-account-readonly.mjs',import.meta.url))],{encoding:'utf8',env:{...process.env,CF_API_TOKEN:'fixture-not-a-real-secret',CF_ACCOUNT_ID:'fixture-account',GITHUB_STEP_SUMMARY:'',AUDIT_FIXTURE:scenario}});
for(const [scenario,status,state] of [['safe',0,'OBSERVED_SAFE_NOT_RELEASE_AUTHORIZATION'],['missing',1,'BLOCKED_UNVERIFIED'],['permission',1,'BLOCKED_UNVERIFIED'],['charge',1,'BLOCKED_CHARGE_OR_PLAN'],['quota',1,'BLOCKED_USAGE_HEADROOM']]){
  test('full read-only script fixture: '+scenario,()=>{
    const r=run(scenario);
    assert.equal(r.status,status,r.stderr+'\n'+r.stdout);
    assert.match(r.stdout,new RegExp('Audit decision: '+state));
    assert.match(r.stdout,/Automation\/deployment permission: never granted/);
    assert.doesNotMatch(r.stdout+r.stderr,/fixture-not-a-real-secret/);
    if(scenario==='permission')assert.match(r.stdout,/AUTH_OR_PERMISSION_DENIED/);
    if(scenario==='missing')assert.match(r.stdout,/Workers reported USD: unverified/);
    assert.match(r.stdout,/Payment method: UNKNOWN_FROM_API/);
    if(status)assert.match(r.stdout,/::warning title=/);
  });
}
