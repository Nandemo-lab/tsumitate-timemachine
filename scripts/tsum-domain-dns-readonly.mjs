#!/usr/bin/env node
// Pre-cutover DNS snapshot. Never print TXT data or Cloudflare credentials.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

const domain = 'tsumitate-timemachine.com';
const expectedNs = ['01.dnsv.jp', '02.dnsv.jp', '03.dnsv.jp', '04.dnsv.jp'];
const queryTypes = ['NS', 'SOA', 'A', 'AAAA', 'CNAME', 'MX', 'TXT', 'CAA'];

const stagedCfNs = ['amanda.ns.cloudflare.com', 'mario.ns.cloudflare.com'];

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

// Compare DNS answers without ever putting ownership TXT values in assertion output.
export function assertSameAnswers(actual, baseline, type, label) {
  const normalize = (records) => records.map(({ value }) =>
    type === 'NS' || type === 'CNAME' ? value.replace(/\.$/, '').toLowerCase() : value).sort();
  assert.equal(JSON.stringify(normalize(actual)) === JSON.stringify(normalize(baseline)), true,
    `${label} ${type} differs from the first authoritative nameserver`);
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
  // A single working nameserver does not prove that a delegated zone is consistent.
  const authoritative = expectedNs[0];
  const records = {
    apex: Object.fromEntries(queryTypes.filter((t) => t !== 'CNAME')
      .map((t) => [t, ask(authoritative, domain, t)])),
    www: { CNAME: ask(authoritative, `www.${domain}`, 'CNAME') },
    parent: { DS: ask('1.1.1.1', domain, 'DS') },
  };
  const snapshot = summarized(records);
  for (const server of expectedNs.slice(1)) {
    for (const type of queryTypes.filter((t) => t !== 'CNAME')) {
      assertSameAnswers(ask(server, domain, type), records.apex[type], type, server);
    }
    assertSameAnswers(ask(server, `www.${domain}`, 'CNAME'), records.www.CNAME, 'CNAME', server);
  }
  for (const server of ['1.1.1.1', '8.8.8.8']) {
    for (const type of ['NS', 'A', 'AAAA', 'MX', 'TXT', 'CAA']) {
      assertSameAnswers(ask(server, domain, type), records.apex[type], type, server);
    }
    assertSameAnswers(ask(server, `www.${domain}`, 'CNAME'), records.www.CNAME, 'CNAME', server);
    assertSameAnswers(ask(server, domain, 'DS'), records.parent.DS, 'DS', server);
  }
  checkScreenshot(snapshot);
  // 2026-12-20: only the exact staged zone of this project is inspected.
  // No registrar or Cloudflare mutation, no TXT value output.
  assert.equal(snapshot.parentDsCount, 0, 'Parent DS must be absent before NS delegation');
  assert.equal(snapshot.apexTxtCount, 1, 'Unexpected ownership TXT records');
  assert.equal(snapshot.apexCaaCount, 0, 'Additional CAA record requires review');
  for (const server of stagedCfNs) {
    for (const type of ['A', 'AAAA', 'MX', 'TXT', 'CAA']) {
      assertSameAnswers(ask(server, domain, type), records.apex[type], type, server);
    }
    assertSameAnswers(ask(server, `www.${domain}`, 'CNAME'), records.www.CNAME, 'CNAME', server);
  }
  console.log(JSON.stringify({ checkedAt: new Date().toISOString(), ...snapshot,
    authoritativeServersChecked: expectedNs.length, recursiveResolversChecked: 2, stagedCloudflareServersChecked: stagedCfNs.length }, null, 2));
  console.log('PASS: four authoritative servers and two public resolvers agree with the OWNER screenshot; no DNS changes were made.');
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
  assertSameAnswers(txt, [...txt], 'TXT', 'selftest');
  assert.throws(() => assertSameAnswers(txt, [{ value: 'different private value' }], 'TXT', 'selftest'),
    (error) => !error.message.includes('DO_NOT_PRINT') && !error.message.includes('different private value'));
  console.log('PASS: DNS answer parsing, screenshot assertions and TXT redaction.');
}

if (process.argv[1]?.endsWith('tsum-domain-dns-readonly.mjs')) {
  if (process.argv[2] === '--selftest') selftest();
  else if (process.argv[2] === '--live') live();
  else throw new Error('Use --selftest or --live');
}
