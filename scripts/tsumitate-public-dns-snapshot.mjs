import { promises as dns } from 'node:dns';
import { createHash } from 'node:crypto';
import { writeFile } from 'node:fs/promises';

// Public recursive DNS is useful for detecting a migration mismatch, but cannot
// enumerate records known only to the registrar's authenticated zone editor.
const domain = 'tsumitate-timemachine.com';
const queries = [
  [domain, 'NS'], [domain, 'SOA'], [domain, 'A'], [domain, 'AAAA'],
  [domain, 'MX'], [domain, 'TXT'], [domain, 'CAA'],
  [`www.${domain}`, 'CNAME'], [`www.${domain}`, 'A'], [`www.${domain}`, 'AAAA'],
  [`_dmarc.${domain}`, 'TXT'],
];

const records = {};
for (const [name, type] of queries) {
  const key = `${name}|${type}`;
  try {
    records[key] = await dns.resolve(name, type);
  } catch (error) {
    if (!['ENODATA', 'ENOTFOUND', 'ESERVFAIL', 'EREFUSED'].includes(error.code)) throw error;
    records[key] = { unavailable: error.code };
  }
}

const nameservers = records[`${domain}|NS`];
if (!Array.isArray(nameservers) || nameservers.length === 0) throw new Error('No public nameserver response');
const canonical = JSON.stringify(Object.fromEntries(Object.entries(records).sort()));
const sha256 = createHash('sha256').update(canonical).digest('hex');
const snapshot = {
  schemaVersion: 1,
  recordedAt: new Date().toISOString(),
  scope: 'public recursive DNS only; authenticated registrar zone export and DNSSEC/DS verification remain mandatory',
  domain,
  recordSetSha256: sha256,
  records,
};
await writeFile('tsumitate-public-dns-snapshot.json', `${JSON.stringify(snapshot, null, 2)}\n`);
console.log(JSON.stringify({ domain, nameServers: nameservers, recordSetSha256: sha256, queryCount: queries.length }));
