import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { verifyFreeAttestation } from './tsumitate-free-attestation.mjs';

const now = Date.parse('2026-12-07T15:00:00Z');
const valid = { accountId: 'test-account', source: 'Cloudflare Workers & Pages dashboard',
  plan: 'Workers Free', monthlyPriceUsd: 0, currentPeriodWorkersBilledUsd: 0,
  observedAt: '2026-12-07T14:00:00Z',
  expiresAt: '2026-12-08T14:00:00Z' };

test('only an exact same-account, Free, zero-price attestation within 24h passes', () => {
  assert.equal(verifyFreeAttestation(JSON.stringify(valid), 'test-account', now), true);
  for (const item of [
    { ...valid, accountId: 'other' }, { ...valid, plan: 'Workers Paid' },
    { ...valid, monthlyPriceUsd: 5 }, { ...valid, currentPeriodWorkersBilledUsd: 0.1 },
    { ...valid, expiresAt: '2026-12-09T14:00:00Z' },
    { ...valid, expiresAt: '2026-12-07T14:59:00Z' },
  ]) assert.throws(() => verifyFreeAttestation(JSON.stringify(item), 'test-account', now));
});
