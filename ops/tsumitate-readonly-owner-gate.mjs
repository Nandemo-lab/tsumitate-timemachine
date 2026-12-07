import { spawnSync } from 'node:child_process';

// The existing daily audit remains strict. This adapter only tolerates its
// 'Free not exposed by Cloudflare API' outcome when every independently
// observable safety condition is true; a protected OWNER attestation follows.
export function verifySanitizedAccountReport(report, exitCode) {
  const values = new Map([...report.matchAll(/^- ([^:\n]+): ([^\n]+)$/gm)]
    .map(([, name, value]) => [name, value.trim()]));
  const exactTrue = [
    'Dedicated read-only API token active',
    'Account Workers subdomain matches intended origin',
    'Existing isolated preview binding visible',
    'Target name unused or verified hold stub',
    'Under Free 100-Worker limit with room for one',
    'Subscription listing complete',
    'Account Workers requests under Free daily limit',
  ];
  for (const key of exactTrue) if (values.get(key) !== 'true') throw new Error(`Account safety gate unresolved: ${key}`);
  if (values.get('Paid Workers subscription detected') !== 'false') throw new Error('Workers Paid status unresolved');
  const metered = values.get('Current-period Workers metered cost is zero');
  if (metered !== 'true' && metered !== 'unverified') throw new Error('Positive Workers metered cost detected');
  for (const key of [
    'Account Workers subdomain endpoint HTTP',
    'Existing isolated preview binding endpoint HTTP',
    'Worker script-list endpoint HTTP',
    'Subscription endpoint HTTP',
    'Workers account settings endpoint HTTP',
    'Billable usage info endpoint HTTP',
    'Current-period billable usage endpoint HTTP',
  ]) if (values.get(key) !== '200') throw new Error(`Account API probe incomplete: ${key}`);
  const tier = values.get('Workers subscription tier');
  if (tier !== 'unverified' && tier !== 'Workers Free explicitly confirmed') {
    throw new Error('Workers tier is incompatible with no-cost release');
  }
  if ((tier === 'unverified' && exitCode !== 1) ||
      (tier === 'Workers Free explicitly confirmed' && exitCode !== 0)) {
    throw new Error('Read-only audit returned an unexpected status');
  }
  return { tier, metered };
}

if (process.argv[1]?.endsWith('/tsumitate-readonly-owner-gate.mjs')) {
  const child = spawnSync(process.execPath, ['.github/scripts/cloudflare-account-readonly.mjs'],
    { encoding: 'utf8', env: process.env, maxBuffer: 1024 * 1024 });
  if (child.error || child.signal || ![0, 1].includes(child.status)) throw new Error('Read-only account audit failed');
  const { tier, metered } = verifySanitizedAccountReport(child.stdout, child.status);
  console.log(`Read-only account controls passed; Free ${tier === 'unverified' ? 'unverified' : 'confirmed'}; metered cost ${metered === 'unverified' ? 'unverified' : 'zero'}. Protected OWNER plan and billing evidence required.`);
}
