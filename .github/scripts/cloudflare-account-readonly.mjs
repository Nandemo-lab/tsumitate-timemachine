import { appendFileSync } from 'node:fs'

const token = process.env.CF_API_TOKEN
const account = process.env.CF_ACCOUNT_ID
if (!token || !account) throw new Error('Dedicated read-only Cloudflare repository secrets unavailable')

const base = 'https://api.cloudflare.com/client/v4'
const root = '/accounts/' + encodeURIComponent(account)
async function read(path) {
  try {
    const response = await fetch(base + path, {
      method: 'GET',
      headers: { Authorization: 'Bearer ' + token },
      signal: AbortSignal.timeout(15000),
    })
    const data = await response.json().catch(() => null)
    return { status: response.status, success: response.ok && data?.success === true,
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
      signal: AbortSignal.timeout(15000),
    })
    const data = await response.json().catch(() => null)
    const accounts = data?.data?.viewer?.accounts
    const groups = accounts?.length === 1 ? accounts[0]?.workersInvocationsAdaptive : null
    const complete = response.ok && !data?.errors?.length && Array.isArray(groups) && groups.length < 10000
    const valid = complete && groups.every(row => Number.isSafeInteger(row?.sum?.requests) && row.sum.requests >= 0)
    return { status: response.status, requests: valid
      ? groups.reduce((sum, row) => sum + row.sum.requests, 0) : null }
  } catch {
    return { status: 'network_error', requests: null }
  }
}

const [userVerified, subdomain, preview, scripts, subscriptions, accountSettings, billableInfo, billableUsage, usage] = await Promise.all([
  read('/user/tokens/verify'),
  read(root + '/workers/subdomain'),
  read(root + '/workers/scripts/tsumitate-isolated-preview/subdomain'),
  read(root + '/workers/scripts'),
  read(root + '/subscriptions?per_page=50'),
  read(root + '/workers/account-settings'),
  read(root + '/billable-usage/info'),
  read(root + '/billable-usage'),
  readDailyUsage(),
])
const verified = userVerified.success ? userVerified : await read(root + '/tokens/verify')

const active = verified.success && verified.result?.status === 'active'
const origin = subdomain.success && subdomain.result?.subdomain === 'nandemomail24'
const previewVisible = preview.success && preview.result?.enabled === true
const allScriptsVisible = scripts.success && Array.isArray(scripts.result)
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
        ? response.status === 200 && body === 'User-agent: *\\nDisallow: /\\n'
        : response.status === 404 && directives.includes('noindex') &&
          directives.includes('nofollow') && body === 'TSUMITATE_PLAN_HOLD\\n'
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
const subscriptionsComplete = subscriptions.success && Array.isArray(subscriptions.result) &&
  Number.isSafeInteger(subscriptions.info?.total_count) && subscriptions.result.length === subscriptions.info.total_count
const workersSubs = subscriptionsComplete
  ? subscriptions.result.filter(row => /workers/i.test(String(row?.rate_plan?.public_name ?? '') + ' ' + String(row?.rate_plan?.id ?? '')))
  : []
const currentWorkersSubs = workersSubs.filter(row => !['Cancelled', 'Failed', 'Expired'].includes(row.state))
const paid = currentWorkersSubs.some(row => Number(row.price) > 0 || /paid/i.test(String(row.rate_plan?.public_name ?? '')))
const free = currentWorkersSubs.length === 1 && currentWorkersSubs[0].price === 0 &&
  /free/i.test(String(currentWorkersSubs[0].rate_plan?.public_name ?? '') + ' ' + String(currentWorkersSubs[0].rate_plan?.id ?? ''))
const plan = paid ? 'Paid detected' : free ? 'Workers Free explicitly confirmed' : 'unverified'
const underRequestLimit = usage.requests !== null && usage.requests < 100000
const billableCovered = billableInfo.success && billableInfo.result?.covered === true
const meteredWorkersRows = billableCovered && billableUsage.success && Array.isArray(billableUsage.result)
  ? billableUsage.result.filter(row => row.ServiceFamilyName === 'Workers') : null
const meteredWorkersCost = meteredWorkersRows?.length > 0 &&
  meteredWorkersRows.every(row => Number.isFinite(row.ContractedCost) && row.ContractedCost >= 0)
  ? meteredWorkersRows.reduce((sum, row) => sum + row.ContractedCost, 0) : null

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
  '- Workers subscription tier: ' + plan,
  '- Subscription endpoint HTTP: ' + subscriptions.status,
  '- Subscription listing complete: ' + subscriptionsComplete,
  '- Paid Workers subscription detected: ' + (subscriptionsComplete ? paid : 'unverified'),
  '- Workers account settings endpoint HTTP: ' + accountSettings.status,
  '- Billable usage info endpoint HTTP: ' + billableInfo.status,
  '- Current-period billable usage endpoint HTTP: ' + billableUsage.status,
  '- Current-period Workers metered cost is zero: ' + (meteredWorkersCost === null ? 'unverified' : meteredWorkersCost === 0),
  '- Separate deploy-token write permission: not evaluated by this read-only token',
  '- Account Workers requests today UTC (GraphQL): ' + (usage.requests ?? 'unverified'),
  '- Account Workers requests under Free daily limit: ' + (usage.requests === null ? 'unverified' : underRequestLimit),
  '- No Worker, route, DNS, subscription, billing, or deployment was changed.',
]
console.log(lines.join('\n'))
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n')
if (!active || !origin || !previewVisible || !targetSafe || count === null || count >= 100 ||
    !free || !underRequestLimit) {
  process.exitCode = 1
}
