// A short-lived, explicit OWNER observation of the exact Workers plan.
// The dashboard evidence is kept in the protected GitHub environment secret;
// this script emits only a boolean conclusion and never prints its value.
export function verifyFreeAttestation(raw, accountId, now = Date.now()) {
  let item;
  try { item = JSON.parse(raw); } catch { throw new Error('Free-plan attestation missing or invalid'); }
  const observed = Date.parse(item.observedAt);
  const expires = Date.parse(item.expiresAt);
  if (!accountId || item.accountId !== accountId || item.source !== 'Cloudflare Workers & Pages dashboard' ||
      item.plan !== 'Workers Free' || item.monthlyPriceUsd !== 0 ||
      item.currentPeriodWorkersBilledUsd !== 0 ||
      !Number.isFinite(observed) || !Number.isFinite(expires) ||
      observed > now || now >= expires || expires - observed > 24 * 60 * 60 * 1000) {
    throw new Error('Free-plan attestation absent, expired, or not for this account');
  }
  return true;
}

if (process.argv[1]?.endsWith('/tsumitate-free-attestation.mjs')) {
  verifyFreeAttestation(process.env.TSUMITATE_FREE_ATTESTATION_JSON,
    process.env.TSUMITATE_CF_ACCOUNT_ID);
  console.log('OWNER Workers Free attestation matched the account and is within 24 hours.');
}
