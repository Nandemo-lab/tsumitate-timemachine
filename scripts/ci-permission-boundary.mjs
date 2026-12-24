import { readdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// A regression guard for the current audit-only Actions estate. This does not
// grant publication permission or replace release approval and rights checks.
export function checkWorkflowText(path, source) {
  const text = source.split('\n').filter(line => !/^\s*#/.test(line)).join('\n');
  const errors = [];
  const permissions = text.match(/^permissions:\s*\n((?:^[ \t]+[^\n]*\n)*)/m)?.[1] ?? '';
  if (!/^\s+contents:\s*read\s*$/m.test(permissions)) errors.push('missing top-level contents: read');
  // Preserve the exact already-operative main-only read audit. Any changed
  // byte or relocation fails closed. No new secret-bearing workflow is allowed.
  const mainReadAudit = path === '.github/workflows/cloudflare-account-readonly.yml' &&
    createHash('sha256').update(source).digest('hex') === '8f4b2eaa216ce1fb1cbf60c33a4766b63e005697c715b87390d1b75aa5437791';
  if (/\bsecrets\s*(?:\.|\[)/i.test(text) && !mainReadAudit) errors.push('secret reference in audit workflow');
  if (/^\s*(?:pull_request_target|workflow_run|repository_dispatch):/m.test(text)) {
    errors.push('privileged event trigger in audit workflow');
  }
  const writes = [...text.matchAll(/^\s+([a-z-]+):\s*write\s*(?:#.*)?$/gm)];
  const incidentGrant = "  check:\n    if: github.event_name != 'pull_request'\n    permissions:\n      contents: read\n      issues: write";
  for (const match of writes) {
    if (!(path === '.github/workflows/public-health.yml' && match[1] === 'issues' &&
      writes.length === 1 && text.includes(incidentGrant))) {
      errors.push(`unexpected write permission: ${match[1]}`);
    }
  }
  const commands = text.replace(/\\\s*\n/g, ' ');
  for (const match of commands.matchAll(/\bwrangler\s+deploy\b[^\n]*/gi)) {
    if (!/\s--dry-run(?:\s|$)/.test(match[0])) errors.push('wrangler deploy without --dry-run');
  }
  if (/\bvercel\s+deploy\b|\bgh\s+release\s+create\b|\bgit\s+push\b/i.test(commands)) {
    errors.push('publishing command in audit workflow');
  }
  return errors;
}

export function auditWorkflows(directory) {
  const result = [];
  for (const name of readdirSync(directory).filter(name => /\.ya?ml$/.test(name)).sort()) {
    const path = join(directory, name);
    const errors = checkWorkflowText(path, readFileSync(path, 'utf8'));
    if (errors.length) result.push({ path, errors });
  }
  const accountAudit = join(directory, 'cloudflare-account-readonly.yml');
  if (readdirSync(directory).includes('cloudflare-account-readonly.yml')) {
    const root = join(directory, '..', 'scripts', 'cloudflare-account-readonly.mjs');
    const sha = path => createHash('sha256').update(readFileSync(path)).digest('hex');
    try {
      if (sha(accountAudit) !== '8f4b2eaa216ce1fb1cbf60c33a4766b63e005697c715b87390d1b75aa5437791' ||
          sha(root) !== 'c93559842464ef8815f618b273dcf303e35948e10430a397f6e51bf506c890ec')
        result.push({path: accountAudit, errors: ['main read audit changed']});
    } catch { result.push({path: accountAudit, errors: ['main read audit script absent']}); }
  }
  return result;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const directory = process.argv[2] ?? '.github/workflows';
  const violations = auditWorkflows(directory);
  console.log(JSON.stringify({ workflowCount: readdirSync(directory).filter(name => /\.ya?ml$/.test(name)).length,
    violations }));
  if (violations.length) process.exitCode = 1;
}
