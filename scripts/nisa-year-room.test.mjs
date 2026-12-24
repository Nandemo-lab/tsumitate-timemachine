import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {transform} from 'esbuild';
import vm from 'node:vm';
const ts=await readFile(new URL('../lib/nisa-year-room.ts',import.meta.url),'utf8');
const {code}=await transform(ts,{loader:'ts',format:'cjs'});
const context={module:{exports:{}},exports:{},RangeError,Math,Number};
vm.runInNewContext(code,context);
const {calculateNisaYearRoom}=context.module.exports;
// Small fictional units only. No change to the statutory NISA constants.
const limits={tsumitateAnnual:12,growthAnnual:24,lifetimeTotal:180,lifetimeGrowthOnly:120};
const empty={boughtTsumitateYen:0,boughtGrowthYen:0,heldTotalYen:0,heldGrowthYen:0,
 soldThisYearTotalYen:0,soldThisYearGrowthYen:0,monthlyTsumitateYen:2,monthlyGrowthYen:3,remainingMonths:12};
const plain=x=>JSON.parse(JSON.stringify(x));

test('annual frames independently capped; total planned amount reconciles',()=>{
 const r=calculateNisaYearRoom(empty,limits);
 for(const a of [r.tsumitateFirst,r.growthFirst]){
  assert.equal(a.acceptedTsumitateYen,12);assert.equal(a.acceptedGrowthYen,24);assert.equal(a.outsideRoomYen,24);
  assert.equal(a.acceptedTsumitateYen+a.acceptedGrowthYen+a.outsideRoomYen,60);
 }
 assert.equal(r.sameAllocation,true);
});
test('shared lifetime room scarce, order can change accepted composition',()=>{
 const r=calculateNisaYearRoom({...empty,heldTotalYen:178,heldGrowthYen:100,remainingMonths:1},limits);
 assert.deepEqual(plain(r.tsumitateFirst.months),[{month:1,tsumitateYen:2,growthYen:0,outsideRoomYen:3}]);
 assert.deepEqual(plain(r.growthFirst.months),[{month:1,tsumitateYen:0,growthYen:2,outsideRoomYen:3}]);
 assert.equal(r.sameAllocation,false);
});
test('sale book value not prematurely reused, including shared and growth limits',()=>{
 const r=calculateNisaYearRoom({...empty,heldTotalYen:170,heldGrowthYen:116,soldThisYearTotalYen:10,soldThisYearGrowthYen:4},limits);
 for(const a of [r.tsumitateFirst,r.growthFirst]){
  assert.equal(a.acceptedTsumitateYen,0);assert.equal(a.acceptedGrowthYen,0);assert.equal(a.outsideRoomYen,60);
 }
});
test('reject fractional, negative, inconsistent book holdings and sales',()=>{
 for(const patch of [{remainingMonths:0},{remainingMonths:13},{heldTotalYen:-1},{monthlyGrowthYen:1.5},
 {heldTotalYen:10,heldGrowthYen:11},{boughtGrowthYen:1},{boughtTsumitateYen:1},
 {soldThisYearTotalYen:1,soldThisYearGrowthYen:2},{heldTotalYen:180,soldThisYearTotalYen:1}]){
  assert.throws(()=>calculateNisaYearRoom({...empty,...patch},limits),RangeError);
 }
});
// Independent tiny-unit allocation oracle. Consume one unit at a time rather
// than the production Math.min implementation; every test uses fictional limits.
function oracle(input,first){
 let shared=limits.lifetimeTotal-input.heldTotalYen-input.soldThisYearTotalYen;
 let growthLife=limits.lifetimeGrowthOnly-input.heldGrowthYen-input.soldThisYearGrowthYen;
 let annualT=limits.tsumitateAnnual-input.boughtTsumitateYen,annualG=limits.growthAnnual-input.boughtGrowthYen;
 const months=[];
 for(let month=1; month<=input.remainingMonths;month++){
  let t=0,g=0;
  const buyT=()=>{while(t<input.monthlyTsumitateYen&&shared>0&&annualT>0){t++;shared--;annualT--;}};
  const buyG=()=>{while(g<input.monthlyGrowthYen&&shared>0&&annualG>0&&growthLife>0){g++;shared--;annualG--;growthLife--;}};
  if(first==='T'){buyT();buyG();}else{buyG();buyT();}
  months.push({month,tsumitateYen:t,growthYen:g,outsideRoomYen:input.monthlyTsumitateYen+input.monthlyGrowthYen-t-g});
 }
 return {months,acceptedTsumitateYen:months.reduce((a,m)=>a+m.tsumitateYen,0),
 acceptedGrowthYen:months.reduce((a,m)=>a+m.growthYen,0),outsideRoomYen:months.reduce((a,m)=>a+m.outsideRoomYen,0)};
}
test('2,000 deterministic synthetic cases match both allocation-order oracles',()=>{
 let state=12345678;
 const rand=max=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state%(max+1);};
 for(let n=0;n<2000;n++){
  const usedG=rand(limits.lifetimeGrowthOnly),usedT=rand(limits.lifetimeTotal-usedG);
  const soldG=rand(usedG),soldT=rand(usedT);
  const input={boughtTsumitateYen:rand(Math.min(usedT,limits.tsumitateAnnual)),
    boughtGrowthYen:rand(Math.min(usedG,limits.growthAnnual)),heldTotalYen:usedG+usedT-soldG-soldT,
    heldGrowthYen:usedG-soldG,soldThisYearTotalYen:soldG+soldT,soldThisYearGrowthYen:soldG,
    monthlyTsumitateYen:rand(20),monthlyGrowthYen:rand(30),remainingMonths:rand(11)+1};
  const r=calculateNisaYearRoom(input,limits);
  assert.deepEqual(plain(r.tsumitateFirst),oracle(input,'T'));
  assert.deepEqual(plain(r.growthFirst),oracle(input,'G'));
 }
});
