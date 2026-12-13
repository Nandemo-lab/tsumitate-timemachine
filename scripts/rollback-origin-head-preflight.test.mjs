import test from "node:test";
import assert from "node:assert/strict";
import { auditRollbackOrigins } from "./rollback-origin-head-preflight.mjs";

const apex = "https://tsumitate-timemachine.com";
const fixed = "https://fixed.example.com";
const alias = "https://alias.example.com";
const ledger = { origin: apex, capturedUtc: "2026-12-13T19:16:29.702Z",
  pages: Array.from({ length: 98 }, (_, i) => ({ path: `/path/${i}` })),
  assets: [{ path: "/_next/static/immutable/chunks/a.js" },
    ...Array.from({ length: 21 }, (_, i) => ({ path: `/_next/static/chunk${i}.js` }))],
  og: { path: "/api/og?static=1" } };

test("protected fixed host and apex redirect cannot be independent rollback origins", async () => {
  const visits = [];
  const fakeFetch = async (url, opts) => {
    visits.push({ url, method: opts.method, redirect: opts.redirect });
    return new Response(null, { status: 302, headers: { location:
      url.startsWith(fixed) ? "https://vercel.com/login?token=must-not-record" :
        `${apex}/from/2019?private=must-not-record` } });
  };
  const report = await auditRollbackOrigins(ledger, fakeFetch, [fixed, alias]);
  assert.equal(report.singleRouteMetadataCandidates, 0);
  assert.equal(report.independentRollbackOriginReady, false);
  assert.equal(visits.length, 2);
  assert.ok(visits.every(item => item.method === "HEAD" && item.redirect === "manual"));
  assert.deepEqual(report.candidates[0].html.location, { origin: "https://vercel.com", pathname: "/login" });
  assert.match(report.candidates[1].reasons.join(" "), /current apex/);
  assert.ok(!JSON.stringify(report).includes("must-not-record"));
});

test("even four successful HEAD variants do not prove GET or browser rollback", async () => {
  const fakeFetch = async (url, opts) => new Response(null, { status: 200, headers: {
    "content-type": opts.headers.RSC ? "text/x-component" :
      url.includes("/api/og") ? "image/png" :
      url.includes("/_next/static/") ? "application/javascript" : "text/html; charset=utf-8",
  } });
  const report = await auditRollbackOrigins(ledger, fakeFetch, [fixed]);
  assert.equal(report.singleRouteMetadataCandidates, 1);
  assert.equal(report.all98GetAndBrowserNavigationProven, false);
  assert.equal(report.independentRollbackOriginReady, false);
});
