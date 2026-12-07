import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { verifySanitizedAccountReport } from './tsumitate-readonly-owner-gate.mjs';

const lines = {
  'Dedicated read-only API token active': 'true',
  'Account Workers subdomain matches intended origin': 'true',
  'Existing isolated preview binding visible': 'true',
  'Target name unused or verified hold stub': 'true',
  'Under Free 100-Worker limit with room for one': 'true',
  'Subscription listing complete': 'true',
  'Paid Workers subscription detected': 'false',
  'Current-period Workers metered cost is zero': 'true',
  'Account Workers requests under Free daily limit': 'true',
  'Account Workers subdomain endpoint HTTP': '200',
  'Existing isolated preview binding endpoint HTTP': '200',
  'Worker script-list endpoint HTTP': '200',
  'Subscription endpoint HTTP': '200',
  'Workers account settings endpoint HTTP': '200',
  'Billable usage info endpoint HTTP': '200',
  'Current-period billable usage endpoint HTTP': '200',
  'Workers subscription tier': 'unverified',
};
const report = (v) => Object.entries(v).map(([key, value]) => `- ${key}: ${value}`).join('\n');
test('unverified API Free requires all no-cost probes and a later OWNER attestation', () => {
  assert.deepEqual(verifySanitizedAccountReport(report(lines), 1), {tier:'unverified',metered:'true'});
  assert.deepEqual(verifySanitizedAccountReport(report({...lines,'Current-period Workers metered cost is zero':'unverified'}),1), {tier:'unverified',metered:'unverified'});
  for (const update of [
    { 'Paid Workers subscription detected': 'true' },
    { 'Current-period Workers metered cost is zero': 'false' },
    { 'Target name unused or verified hold stub': 'false' },
    { 'Account Workers requests under Free daily limit': 'unverified' },
    { 'Subscription listing complete': 'false' },
  ]) assert.throws(() => verifySanitizedAccountReport(report({ ...lines, ...update }), 1));
  assert.throws(() => verifySanitizedAccountReport(report(lines), 0));
});
