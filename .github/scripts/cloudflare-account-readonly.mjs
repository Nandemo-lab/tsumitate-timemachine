import { appendFileSync } from 'node:fs'
import { subscriptionEvidence, costEvidence, currentMonth, usageEvidence, decision } from './cloudflare-free-evidence.mjs'

const token = process.env.CF_API_TOKEN
const account = process.env.CF_ACCOUNT_ID
if (!token || !account) throw new Error('Dedicated read-only Cloudflare repository secrets unavailable')

const base = 'https://api.cloudflare.com/client/v4'
const root = '/accounts/' + encodeURIComponent(account)
// Only the documented read-only paths are allowed; redirect targets are not.
const allowedGet = new Set([
  '/user/tokens/verify', root + '/tokens/verify', root + '/workers/subdomain',
  root + '/workers/scripts/tsumitate-isolated-preview/subdomain',
  root + '/workers/scripts/tsumitate-plan/subdomain', root + '/workers/scripts',
  root + '/subscriptions?per_page=50', root + '/workers/account-settings',
  root + '/billable-usage/info', root + '/billable-usage',
])
async function read(path, body) {
  const metricCatalog = root + '/billable/usage/billable-metrics?from=' + encodeURIComponent(period.From) + '&to=' + encodeURIComponent(period.To)
  if (body === undefined ? !allowedGet.has(path) && path !== metricCatalog :
    path !== root + '/billable/usage' || !['cost','usage'].includes(body?.Metric) || body.TimePeriod !== period)
    throw new Error('Unexpected read-only query path')
  try {
    const response = await fetch(base + path, {
      method: body === undefined ? 'GET' : 'POST',
      headers: { Authorization: 'Bearer ' + token, ...(body === undefined ? {} : {'Content-Type':'application/json'}) },
      ...(body === undefined ? {} : {body: JSON.stringify(body)}),
      redirect: 'error', signal: AbortSignal.timeout(15000),
    })
    const data = await response.json().catch(() => null)
    return { status: response.status, success: response.ok && data?.success === true && (!Array.isArray(data.errors) || data.errors.length === 0),
      result: data?.result, info: data?.result_info }
  } catch {
    return { status: 'network_error', success: false }
  }
}

// GraphQL is a read-only analytics query, despite its HTTP POST transport.
async function readDailyUsage() {
  const start = new Date()
  start.setUTCHours(0, 0, 0, 0)
  const query = `query($accountTag: string, $start: string, $end: string) {
    viewer { accounts(filter: {accountTag: $accountTag}) {
      workersInvocationsAdaptive(limit: 10000, filter: {
        datetime_geq: $start, datetime_leq: $end
      }) { sum { requests } }
    } }
  }`
  try {
    const response = await fetch(base + '/graphql', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables: { accountTag: account,
        start: start.toISOString(), end: new Date().toISOString() } }),
      redirect: 'error', signal: AbortSignal.timeout(15000),
    })
    const data = await response.json().catch(() => null)
    const accounts = data?.data?.viewer?.accounts
    const groups = accounts?.length === 1 ? accounts[0]?.workersInvocationsAdaptive : null
    const complete = response.ok && !data?.errors?.length && Array.isArray(groups) && groups.length > 0 && groups.length < 10000
    const valid = complete && groups.every(row => Number.isSafeInteger(row?.sum?.requests) && row.sum.requests >= 0)
    const sum = valid ? groups.reduce((sum, row) => sum + row.sum.requests, 0) : null
    return { status: response.status, requests: Number.isSafeInteger(sum) ? sum : null }
  } catch {
    return { status: 'network_error', requests: null }
  }
}

const capturedAt = new Date()
const period = currentMonth(capturedAt)
const [userVerified, subdomain, preview, scripts, subscriptions, accountSettings, billableInfo, billableUsage, usage, ratedCost, ratedUsage, catalog] = await Promise.all([
  read('/user/tokens/verify'),
  read(root + '/workers/subdomain'),
  read(root + '/workers/scripts/tsumitate-isolated-preview/subdomain'),
  read(root + '/workers/scripts'),
  read(root + '/subscriptions?per_page=50'),
  read(root + '/workers/account-settings'),
  read(root + '/billable-usage/info'),
  read(root + '/billable-usage'),
  readDailyUsage(),
  read(root + '/billable/usage', {Metric:'cost',TimePeriod:period}),
  read(root + '/billable/usage', {Metric:'usage',TimePeriod:period}),
  read(root + '/billable/usage/billable-metrics?from=' + encodeURIComponent(period.From) + '&to=' + encodeURIComponent(period.To)),
])
const verified = userVerified.success ? userVerified : await read(root + '/tokens/verify')

const active = verified.success && verified.result?.status === 'active'
const origin = subdomain.success && subdomain.result?.subdomain === 'nandemomail24'
const previewVisible = preview.success && preview.result?.enabled === true
const allScriptsVisible = scripts.success && Array.isArray(scripts.result) &&
  (scripts.info?.total_count === undefined || scripts.info.total_count === scripts.result.length) &&
  (!scripts.info?.total_pages || scripts.info.total_pages === 1) && !scripts.info?.cursor
const count = allScriptsVisible ? scripts.result.length : null
const targetExists = allScriptsVisible && scripts.result.some(row => row.id === 'tsumitate-plan')
const targetUnused = allScriptsVisible && !targetExists

async function inspectHoldStub() {
  const origin = 'https://tsumitate-plan.nandemomail24.workers.dev'
  const paths = ['/robots.txt', '/', '/sitemap.xml', '/tools/plan/']
  const checks = await Promise.all(paths.map(async path => {
    try {
      const response = await fetch(origin + path, { method: 'GET', redirect: 'manual',
        signal: AbortSignal.timeout(15000) })
      const body = await response.text()
      const directives = (response.headers.get('x-robots-tag') ?? '')
        .toLowerCase().split(',').map(value => value.trim())
      const safe = path === '/robots.txt'
        ? response.status === 200 && body === 'User-agent: *\nDisallow: /\n'
        : response.status === 404 && directives.includes('noindex') &&
          directives.includes('nofollow') && body === 'TSUMITATE_PLAN_HOLD\n'
      return { status: response.status, safe }
    } catch {
      return { status: 'network_error', safe: false }
    }
  }))
  return { safe: checks.every(check => check.safe), statuses: checks.map(check => check.status) }
}
const targetBinding = targetExists ? await read(root + '/workers/scripts/tsumitate-plan/subdomain') : null
const holdStub = targetExists ? await inspectHoldStub() : null
const targetSafe = targetUnused || (targetExists && targetBinding.success &&
  targetBinding.result?.enabled === true && holdStub?.safe === true)
const plan = subscriptionEvidence(subscriptions)
const cost = costEvidence({cost:ratedCost,usage:ratedUsage,catalog,period,now:capturedAt})
const daily = usageEvidence(usage.requests)
const outcome = decision({plan,cost,usage:daily,baseCheck:active && origin && previewVisible && targetSafe && count !== null && count < 100})

const lines = [
  '# Tsumitate Workers account check (read only)',
  '- Dedicated read-only API token active: ' + active,
  '- Account Workers subdomain endpoint HTTP: ' + subdomain.status,
  '- Account Workers subdomain matches intended origin: ' + origin,
  '- Existing isolated preview binding endpoint HTTP: ' + preview.status,
  '- Existing isolated preview binding visible: ' + previewVisible,
  '- Worker script-list endpoint HTTP: ' + scripts.status,
  '- Intended Worker name unused across full script list: ' + (allScriptsVisible ? targetUnused : 'unverified'),
  '- Existing target Worker binding endpoint HTTP: ' + (targetBinding?.status ?? 'not_applicable'),
  '- Existing target Worker has workers.dev enabled: ' + (targetBinding?.success ? targetBinding.result?.enabled === true : 'unverified'),
  '- Existing hold stub HTTP checks (robots, root, sitemap, plan): ' + (holdStub?.statuses?.join(',') ?? 'not_applicable'),
  '- Existing hold stub exact safe response: ' + (holdStub?.safe ?? 'not_applicable'),
  '- Target name unused or verified hold stub: ' + targetSafe,
  '- Account Workers count: ' + (count ?? 'unverified'),
  '- Under Free 100-Worker limit with room for one: ' + (count === null ? 'unverified' : count < 100),
  '- Workers subscription tier: ' + plan.state,
  '- Plan evidence reason: ' + plan.reason,
  '- Subscription endpoint HTTP: ' + subscriptions.status,
  '- Explicit/current Workers subscription row count: ' + (plan.workersRows ?? 'unverified'),
  '- Workers account settings endpoint HTTP: ' + accountSettings.status,
  '- Billable usage info endpoint HTTP: ' + billableInfo.status,
  '- Current-period billable usage endpoint HTTP: ' + billableUsage.status,
  '- Rated cost read-only query HTTP: ' + ratedCost.status,
  '- Rated usage read-only query HTTP: ' + ratedUsage.status,
  '- Billable metric catalog HTTP: ' + catalog.status,
  '- Workers rated cost state: ' + cost.state,
  '- Workers rated cost reason: ' + cost.reason,
  '- Workers reported USD: ' + (cost.reportedUsd ?? 'unverified'),
  '- Latest reported cost data cutoff (UTC): ' + (cost.latestReportedUntil ?? 'unverified'),
  '- This is rated data, not a final invoice.',
  '- Payment method: UNKNOWN_FROM_API (dashboard evidence is separate and never inferred from a subscription).',
  '- Separate deploy-token write permission: not evaluated by this read-only token',
  '- Account Workers requests today UTC (adaptive estimate): ' + (daily.requests ?? 'unverified'),
  '- Free usage headroom state: ' + daily.state,
  '- Audit decision: ' + outcome.state,
  '- Automation/deployment permission: never granted by this audit.',
  '- No Worker, route, DNS, subscription, billing, or deployment was changed.',
]
console.log(lines.join('\n'))
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n')
if (outcome.notify) console.log('::warning title=Tsumitate free operation audit::' + outcome.state + '; owner review required; no production action taken')
process.exitCode = outcome.exitCode
