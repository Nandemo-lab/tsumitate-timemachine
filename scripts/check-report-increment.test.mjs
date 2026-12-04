import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync, spawnSync } from 'node:child_process'

const script = new URL('./check-report-increment.mjs', import.meta.url).pathname

test('only a newer PR head with actual site source allows a positive report', () => {
  const dir = mkdtempSync(join(tmpdir(), 'tsumitate-report-'))
  const git = (...args) => execFileSync('git', args, { cwd: dir, encoding: 'utf8' }).trim()
  const check = (base, expected, ...flags) => spawnSync(process.execPath,
    [script, base, expected, ...flags], { cwd: dir, encoding: 'utf8' })
  try {
    git('init', '-q', '-b', 'main')
    git('config', 'user.name', 'Test')
    git('config', 'user.email', 'test@example.invalid')
    writeFileSync(join(dir, 'README.md'), 'Initial\n')
    git('add', 'README.md'); git('commit', '-qm', 'initial')
    const baseline = git('rev-parse', 'HEAD')
    assert.equal(JSON.parse(check(baseline, baseline).stdout).changedSourceFiles, 0)
    assert.match(check(baseline, baseline, '--positive').stderr, /positive increment refused/)

    writeFileSync(join(dir, 'REPORT.md'), 'Repeated report\n')
    git('add', 'REPORT.md'); git('commit', '-qm', 'report only')
    const reportHead = git('rev-parse', 'HEAD')
    assert.match(check(baseline, reportHead, '--positive').stderr, /positive increment refused/)

    mkdirSync(join(dir, 'lib'))
    writeFileSync(join(dir, 'lib', 'guide-pages.ts'), 'export const guides = []\n')
    git('add', 'lib/guide-pages.ts'); git('commit', '-qm', 'guide source')
    const head = git('rev-parse', 'HEAD')
    const positive = check(baseline, head, '--positive')
    assert.equal(positive.status, 0)
    assert.deepEqual(JSON.parse(positive.stdout).sourceFiles, ['lib/guide-pages.ts'])
    assert.match(check(baseline, reportHead, '--positive').stderr, /HEAD changed/)
    git('checkout', '-q', reportHead)
    assert.match(check(head, reportHead).stderr, /not an ancestor/)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})
