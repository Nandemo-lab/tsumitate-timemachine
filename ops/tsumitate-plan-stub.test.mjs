import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import stub from './tsumitate-plan-stub.mjs';

test('stopping Worker blocks all content and indexing', async () => {
  for (const path of ['/', '/sitemap.xml', '/tools/plan/', '/orukan/']) {
    const response = await stub.fetch(new Request(`https://tsumitate-plan.nandemomail24.workers.dev${path}`));
    assert.equal(response.status, 404);
    assert.match(response.headers.get('x-robots-tag'), /noindex/);
    assert.equal(await response.text(), 'TSUMITATE_PLAN_HOLD\n');
  }
  const robots = await stub.fetch(new Request('https://tsumitate-plan.nandemomail24.workers.dev/robots.txt'));
  assert.equal(robots.status, 200);
  assert.equal(await robots.text(), 'User-agent: *\nDisallow: /\n');
});
