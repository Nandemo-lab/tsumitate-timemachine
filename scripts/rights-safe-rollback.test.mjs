import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("first-release rollback targets the same Worker and blocks indexing", async () => {
  const [releaseConfig, rollbackConfig, html, robots, headers] = await Promise.all([
    readFile("wrangler.rights-safe-static.jsonc", "utf8"),
    readFile("wrangler.rights-safe-rollback.jsonc", "utf8"),
    readFile("rights-safe-rollback/index.html", "utf8"),
    readFile("rights-safe-rollback/robots.txt", "utf8"),
    readFile("rights-safe-rollback/_headers", "utf8"),
  ]);
  const release = JSON.parse(releaseConfig);
  const rollback = JSON.parse(rollbackConfig);
  assert.equal(release.name, "tsumitate-plan");
  assert.equal(rollback.name, release.name);
  assert.equal(rollback.workers_dev, true);
  assert.equal(rollback.assets.not_found_handling, "none");
  assert.match(html, /name="robots" content="noindex,nofollow"/);
  assert.equal(robots, "User-agent: *\nDisallow: /\n");
  assert.match(headers, /X-Robots-Tag: noindex, nofollow/);
});
