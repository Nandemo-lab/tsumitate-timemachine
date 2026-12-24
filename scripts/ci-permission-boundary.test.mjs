import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import { auditWorkflows, checkWorkflowText } from './ci-permission-boundary.mjs';

const safe = `name: Read-only audit\non:\n  pull_request:\npermissions:\n  contents: read\njobs:\n  check:\n    runs-on: ubuntu-latest\n    steps:\n      - run: npx wrangler deploy --dry-run --config config.jsonc\n`;

test('all existing workflows preserve the current audit-only permission boundary', () => {
  assert.deepEqual(auditWorkflows('.github/workflows'), []);
});

test('safe dry-run is allowed; secret, elevated event, write scope and live deploy fail closed', () => {
  assert.deepEqual(checkWorkflowText('.github/workflows/test.yml', safe), []);
  const cases = [
    safe.replace('--dry-run ', ''),
    safe.replace('npx wrangler deploy --dry-run', 'vercel deploy --prod'),
    safe.replace('pull_request:', 'pull_request_target:'),
    safe.replace('contents: read', 'contents: write'),
    safe.replace('config.jsonc', '${{ secrets.DEPLOY_TOKEN }}'),
  ];
  for (const source of cases) assert.ok(checkWorkflowText('.github/workflows/test.yml', source).length);
});

test('only the existing issue incident job may request write access', () => {
  const incident = safe.replace('  check:\n', "  check:\n    if: github.event_name != 'pull_request'\n    permissions:\n      contents: read\n      issues: write\n");
  assert.deepEqual(checkWorkflowText('.github/workflows/public-health.yml', incident), []);
  assert.ok(checkWorkflowText('.github/workflows/other.yml', incident).length);
  assert.ok(checkWorkflowText('.github/workflows/public-health.yml', incident +
    "  another-job:\n    permissions:\n      issues: write\n").length);
});

test('only the byte-identical main-only Cloudflare read audit keeps its existing credentials', () => {
  const path = '.github/workflows/cloudflare-account-readonly.yml';
  const existing = readFileSync(path, 'utf8');
  assert.deepEqual(checkWorkflowText(path, existing), []);
  assert.ok(checkWorkflowText(path, existing + '\n# changed').length);
  assert.ok(checkWorkflowText('.github/workflows/other.yml', existing).length);
  assert.ok(checkWorkflowText(path, existing.replace('refs/heads/main', 'refs/heads/test')).length);
});
