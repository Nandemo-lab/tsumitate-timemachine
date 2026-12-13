// Only these reviewed, non-rendering changes may omit the expensive browser
// gate. A new path, a renamed runtime file, or a classifier change runs it.
const auditOnly = new Set([
  '.github/workflows/public-health.yml',
  'scripts/check-public-health.mjs',
  'scripts/check-public-health.test.mjs',
  'scripts/full-release-http-audit.mjs',
  'scripts/full-release-http-audit.test.mjs',
  '.github/workflows/fixed98-rsc-variants-readonly.yml',
  'docs/operations/phase-v-fixed98-rsc-variants-2026-12-14.md',
  'scripts/audit-fixed98-rsc-variants.mjs',
  'scripts/audit-fixed98-rsc-variants.test.mjs',
  '.github/workflows/tsumitate-137-candidate-preflight.yml',
  'docs/operations/live98-nine-historical-rights-2026-12-14.md',
  'scripts/live98-nine-rights-hold.mjs',
  'scripts/live98-nine-rights-hold.test.mjs',
]);

export function shouldRunMobile(paths) {
  return !Array.isArray(paths) || paths.length === 0 ||
    paths.some(path => typeof path !== 'string' || !auditOnly.has(path));
}
