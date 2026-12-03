import assert from 'node:assert/strict';
import { build } from 'esbuild';

const bundled = await build({ entryPoints: ['lib/recent-simulations.ts'], bundle: true,
  format: 'esm', platform: 'node', write: false });
const recent = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString('base64')}`);
const savedAt = Date.now() - 1_000;
const valid = { mode: 'single', fundA: 'orcan', startYear: 2020, startMonth: 1,
  endYear: 2020, endMonth: 2, monthlyAmount: 30_000, savedAt };
let contents = JSON.stringify([valid]);
globalThis.window = {
  localStorage: { getItem: () => contents, setItem: (_key, value) => { contents = value; } },
  addEventListener: () => {}, removeEventListener: () => {},
};
const subscribe = () => recent.subscribeRecentSimulations(() => {});
let unsubscribe = subscribe();
assert.deepEqual(recent.getRecentSimulationsSnapshot(), [valid], 'a valid saved condition is restored');
unsubscribe();
contents = JSON.stringify([{ ...valid, fundA: 'unknown-fund' }, valid]);
unsubscribe = subscribe();
assert.deepEqual(recent.getRecentSimulationsSnapshot(), [valid],
  'one unknown saved fund is discarded without hiding another valid historical condition');
unsubscribe();
delete globalThis.window;
console.log('Recent simulation conditions: invalid fund does not hide valid entries');
