#!/usr/bin/env node
// Pre-cutover DNS snapshot. Never print TXT data or Cloudflare credentials.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

const domain = 'tsumitate-timemachine.com';
const expectedNs = ['01.dnsv.jp', '02.dnsv.jp', '03.dnsv.jp', '04.dnsv.jp'];
const queryTypes = ['NS', 'SOA', 'A', 'AAAA', 'CNAME', 'MX', 'TXT', 'CAA'];

export function parseAnswer(raw, type) {
  const status = raw.match(/status:\s*([A-Z]+)/)?.[1];
  if (status !== 'NOERROR') throw new Error(`${type} DNS status ${status ?? 'unknown'}`);
  return raw.split('\n').filter((line) => line && !line.startsWith(';'))
    .map((line) => line.trim().match(/^(\S+)\s+(\d+)\s+IN\s+(\S+)\s+(.+)$/))
    .filter((match) => match?.[3] === type)
    .map((match) => ({ name: match[1].toLowerCase(), ttl: Number(match[2]), value: match[4] }));
}

function ask(server, host, type) {
  const args = [`@${server}`, '+time=4', '+tries=2', '+noall', '+answer', '+comments', host, type];
  let raw;
  try {
    raw = execFileSync('dig', args, { encoding: 'utf8', timeout: 12000, stdio: ['ignore', 'pipe', 'pipe'] });
  } catch {
    // dig stdout/stderr can contain DNS records; deliberately omit both.
    throw new Error(`DNS query failed: ${server} ${host} ${type}`);
  }
  return parseAnswer(raw, type);
}

function names(records) {
  return records.map(({ value }) => value.replace(/\.$/, '').toLowerCase()).sort();
}

export function summarized(records) {
  const apex = records.apex;
  const www = records.www;
  const ns = names(apex.NS);
  const a = apex.A.map(({ value }) => value).sort();
  const cname = names(www.CNAME);
  const googleVerificationCount = apex.TXT.filter(({ value }) => /(?:^|\s)"?google-site-verification=/.test(value)).length;
  return {
    domain, authoritativeNs: ns,
    apexA: a, wwwCname: cname,
    apexSoaPresent: apex.SOA.length === 1,
    apexAaaaCount: apex.AAAA.length,
    apexMxCount: apex.MX.length,
    apexCaaCount: apex.CAA.length,
    apexTxtCount: apex.TXT.length,
    googleVerificationCount,
    ttl3600: {
      apexA: apex.A.every(({ ttl }) => ttl === 3600),
      wwwCname: www.CNAME.every(({ ttl }) => ttl === 3600),
      apexTxt: apex.TXT.every(({ ttl }) => ttl === 3600),
    },
    // A parent-side DS result cannot be inferred from the registrar's record list.
    parentDsCount: records.parent.DS.length,
  };
}

function checkScreenshot(snapshot) {
  assert.deepEqual(snapshot.authoritativeNs, expectedNs);
  assert.deepEqual(snapshot.apexA, ['216.198.79.1']);
  assert.deepEqual(snapshot.wwwCname, ['cname.vercel-dns.com']);
  assert.equal(snapshot.googleVerificationCount > 0, true);
  assert.equal(snapshot.apexSoaPresent, true);
  assert.equal(snapshot.ttl3600.apexA, true);
  assert.equal(snapshot.ttl3600.wwwCname, true);
  assert.equal(snapshot.ttl3600.apexTxt, true);
  assert.equal(snapshot.apexMxCount, 0);
  assert.equal(snapshot.apexAaaaCount, 0);
}

function live() {
  // Query the current Onamae authoritative nameserver, then compare two recursors.
  const authoritative = '01.dnsv.jp';
  const records = {
    apex: Object.fromEntries(queryTypes.filter((t) => t !== 'CNAME')
      .map((t) => [t, ask(authoritative, domain, t)])),
    www: { CNAME: ask(authoritative, `www.${domain}`, 'CNAME') },
    parent: { DS: ask('1.1.1.1', domain, 'DS') },
  };
  const snapshot = summarized(records);
  for (const server of ['1.1.1.1', '8.8.8.8']) {
    assert.deepEqual(names(ask(server, domain, 'NS')), snapshot.authoritativeNs,
      `Public resolver ${server} NS differs from Onamae`);
    assert.deepEqual(ask(server, domain, 'A').map(({ value }) => value).sort(), snapshot.apexA,
      `Public resolver ${server} apex A differs from Onamae`);
    assert.deepEqual(names(ask(server, `www.${domain}`, 'CNAME')), snapshot.wwwCname,
      `Public resolver ${server} www CNAME differs from Onamae`);
  }
  checkScreenshot(snapshot);
  console.log(JSON.stringify({ checkedAt: new Date().toISOString(), ...snapshot }, null, 2));
  console.log('PASS: current public DNS agrees with the OWNER screenshot; no DNS changes were made.');
}

function selftest() {
  const fixture = ';; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 1\n'
    + `${domain}. 3600 IN TXT "google-site-verification=DO_NOT_PRINT"\n`;
  const txt = parseAnswer(fixture, 'TXT');
  assert.equal(txt.length, 1);
  const empty = parseAnswer(';; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 2\n', 'MX');
  assert.deepEqual(empty, []);
  const fake = {
    apex: { NS: expectedNs.map((n) => ({ value: `${n}.` })), SOA: [{ value: 'redacted' }],
      A: [{ ttl: 3600, value: '216.198.79.1' }], AAAA: [], MX: [], TXT: txt, CAA: [] },
    www: { CNAME: [{ ttl: 3600, value: 'cname.vercel-dns.com.' }] },
    parent: { DS: [] },
  };
  const summary = summarized(fake);
  checkScreenshot(summary);
  assert.equal(JSON.stringify(summary).includes('DO_NOT_PRINT'), false);
  console.log('PASS: DNS answer parsing, screenshot assertions and TXT redaction.');
}

if (process.argv[1]?.endsWith('tsum-domain-dns-readonly.mjs')) {
  if (process.argv[2] === '--selftest') selftest();
  else if (process.argv[2] === '--live') live();
  else throw new Error('Use --selftest or --live');
}
