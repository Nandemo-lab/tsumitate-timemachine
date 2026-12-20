#!/usr/bin/env node
// Read-only post-migration DNS audit. Never log ownership TXT or credentials.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const DOMAIN = 'tsumitate-timemachine.com';
export const OLD_NS = Object.freeze(['01.dnsv.jp', '02.dnsv.jp', '03.dnsv.jp', '04.dnsv.jp']);
export const CURRENT_NS = Object.freeze(['amanda.ns.cloudflare.com', 'mario.ns.cloudflare.com']);
export const RECURSORS = Object.freeze(['1.1.1.1', '8.8.8.8']);
const APEX_TYPES = ['A', 'AAAA', 'MX', 'TXT', 'CAA'];
const normalName = value => value.replace(/\.$/, '').toLowerCase();
const names = records => records.map(({ value }) => normalName(value)).sort();
const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);

export function parseAnswer(raw, type, host) {
  const status = raw.match(/status:\s*([A-Z]+)/)?.[1];
  if (status !== 'NOERROR') throw new Error(`${type} DNS status ${status ?? 'unknown'}`);
  return raw.split('\n').filter(line => line && !line.startsWith(';'))
    .map(line => line.trim().match(/^(\S+)\s+(\d+)\s+IN\s+(\S+)\s+(.+)$/))
    .filter(match => match?.[3] === type && (!host || normalName(match[1]) === normalName(host)))
    .map(match => ({ name: match[1].toLowerCase(), ttl: Number(match[2]), value: match[4] }));
}

export function ask(server, host, type, authoritative = false) {
  const args = [`@${server}`, '+time=4', '+tries=2', '+noall', '+answer', '+comments',
    ...(authoritative ? ['+norecurse'] : []), host, type];
  try {
    const raw = execFileSync('dig', args, { encoding: 'utf8', timeout: 12000, stdio: ['ignore', 'pipe', 'pipe'] });
    if (authoritative && !/flags:[^;\n]*\baa\b/.test(raw)) throw new Error('Missing AA flag');
    return parseAnswer(raw, type, host);
  } catch {
    // dig stdout/stderr and DNS payloads may contain TXT ownership values.
    throw new Error(`DNS query failed or invalid answer: ${server} ${host} ${type}`);
  }
}

export function assertSameAnswers(actual, baseline, type, label) {
  const normalize = records => records.map(({ value }) =>
    type === 'NS' || type === 'CNAME' ? normalName(value) : value).sort();
  assert.ok(same(normalize(actual), normalize(baseline)), `${label} ${type} record mismatch`);
}

export function classifyNs(records) {
  const actual = names(records);
  if (same(actual, CURRENT_NS)) return 'current';
  if (same(actual, OLD_NS)) return 'cached-old';
  throw new Error('Unexpected NS delegation set; requires OWNER review');
}

function readOrigin(query, server, authoritative) {
  const apex = Object.fromEntries(APEX_TYPES.map(type => [type, query(server, DOMAIN, type, authoritative)]));
  const www = query(server, 'www.' + DOMAIN, 'CNAME', authoritative);
  return { apex, www };
}

function verifyOrigin({ apex, www }) {
  assert.deepEqual(names(apex.A), ['216.198.79.1'], 'Approved apex address changed');
  assert.deepEqual(names(www), ['cname.vercel-dns.com'], 'Approved www target changed');
  for (const type of ['AAAA', 'MX', 'CAA']) assert.equal(apex[type].length, 0, `Unexpected apex ${type}`);
  assert.equal(apex.TXT.length, 1, 'Unexpected apex TXT count');
  assert.equal(apex.TXT.filter(({ value }) => /^"?google-site-verification=/.test(value)).length, 1,
    'Missing expected ownership TXT marker');
}

function compareOrigin(actual, reference, label) {
  for (const type of APEX_TYPES) assertSameAnswers(actual.apex[type], reference.apex[type], type, label);
  assertSameAnswers(actual.www, reference.www, 'CNAME', label);
}

// Auth servers must BOTH be current. Old exact recursive NS sets are a
// propagation observation only, never release evidence. Unexpected subsets,
// foreign/mixed delegation, missing records, DS or TXT differences fail closed.
export function auditDns({ query = ask, requireCurrent = false, checkedAt = new Date().toISOString() } = {}) {
  let reference;
  for (const server of CURRENT_NS) {
    assert.equal(classifyNs(query(server, DOMAIN, 'NS', true)), 'current', 'Cloudflare authority NS not current');
    assert.equal(query(server, DOMAIN, 'SOA', true).length, 1, 'Missing Cloudflare authoritative SOA');
    const observed = readOrigin(query, server, true);
    verifyOrigin(observed);
    for (const rows of [observed.apex.A, observed.www, observed.apex.TXT]) {
      assert.ok(rows.every(({ ttl }) => ttl === 3600), 'Approved authoritative TTL changed');
    }
    if (reference) compareOrigin(observed, reference, server);
    else reference = observed;
  }

  const observedNs = RECURSORS.map(resolver => {
    const rows = query(resolver, DOMAIN, 'NS', false);
    const state = classifyNs(rows);
    const ds = query(resolver, DOMAIN, 'DS', false);
    assert.equal(ds.length, 0, 'Unexpected DS record; OWNER review required');
    compareOrigin(readOrigin(query, resolver, false), reference, resolver);
    return { resolver, names: names(rows), state, dsCount: ds.length };
  });
  const fullyPropagatedObserved = observedNs.every(row => row.state === 'current');
  if (requireCurrent && !fullyPropagatedObserved) throw new Error('DNS propagation pending; strict release-readiness gate held');
  return {
    checkedAt, domain: DOMAIN, authority: CURRENT_NS, authoritativeServersChecked: CURRENT_NS.length,
    recursiveResolversChecked: RECURSORS.length, observedNs,
    propagationStatus: fullyPropagatedObserved ? 'current-on-both-resolvers' : 'cached-old-observed',
    fullyPropagatedObserved, apexA: names(reference.apex.A), wwwCname: names(reference.www),
    apexSoaPresent: true, apexTxtCount: reference.apex.TXT.length, googleVerificationCount: 1,
    apexAaaaCount: reference.apex.AAAA.length, apexMxCount: reference.apex.MX.length,
    apexCaaCount: reference.apex.CAA.length, authoritativeTtlSeconds: 3600,
    originRecordsMatch: true, parentDsCount: 0, releaseAllowed: false,
  };
}

function selftest() {
  const raw = ';; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 1\n' +
    DOMAIN + '. 3600 IN TXT "google-site-verification=DO_NOT_PRINT"\n';
  const rows = parseAnswer(raw, 'TXT', DOMAIN);
  assert.equal(rows.length, 1);
  assert.throws(() => assertSameAnswers(rows, [{ value: 'different private value' }], 'TXT', 'selftest'),
    error => !error.message.includes('DO_NOT_PRINT') && !error.message.includes('different private value'));
  console.log('PASS: DNS parsing and TXT redaction');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === '--selftest') selftest();
  else if (process.argv[2] === '--live') console.log(JSON.stringify(auditDns({
    requireCurrent: process.argv.includes('--require-current'),
  }), null, 2));
  else throw new Error('Use --selftest or --live [--require-current]');
}
