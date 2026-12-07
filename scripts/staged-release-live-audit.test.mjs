import test from "node:test";
import assert from "node:assert/strict";
import { auditStagedRelease } from "./staged-release-live-audit.mjs";

const origin = "https://tsumitate-plan.nandemomail24.workers.dev";
const evidence = {
  approvalState: "OWNER_APPROVAL_REQUIRED",
  publicationPerformed: false,
  indexingPerformed: false,
  candidate: {
    sha: "a".repeat(40),
    origin,
    routes: ["/tools/plan/", "/tools/withdrawal/"],
    noHistoricalSeries: true,
  },
};
const response = (body, headers = {}) => new Response(body, { status: 200, headers });
const html = path => `<meta name="robots" content="index,follow"/><link rel="canonical" href="${origin}${path}"><h1>計画</h1><a href="/tools/plan/">計画</a>`;

test("audits only the reviewed live routes without submitting indexing", async () => {
  const fetchImpl = async url => {
    const path = new URL(url).pathname;
    if (path === "/robots.txt") return response("User-agent: *\nAllow: /\n");
    if (path === "/sitemap.xml") return response(`<urlset>${evidence.candidate.routes.map(route => `<url><loc>${origin}${route}</loc></url>`).join("")}</urlset>`);
    if (path.includes("__phase_n_unpublished_probe__") || path === "/tools/product-check/") return new Response("not found", { status: 404 });
    return response(html(path));
  };
  const result = await auditStagedRelease(evidence, fetchImpl);
  assert.equal(result.routeCount, 2);
  assert.equal(result.indexingSubmitted, false);
  assert.equal(result.indexingConfirmed, false);
  assert.equal(result.checkedUnpublishedRoutes, 2);
  assert.deepEqual(result.results.flatMap(item => item.errors), []);
});

test("rejects noindex and links to unpublished tools", async () => {
  const fetchImpl = async url => {
    const path = new URL(url).pathname;
    if (path === "/robots.txt") return response("User-agent: *\nAllow: /\n");
    if (path === "/sitemap.xml") return response(`<urlset>${evidence.candidate.routes.map(route => `<url><loc>${origin}${route}</loc></url>`).join("")}</urlset>`);
    return response(`<meta name="robots" content="noindex"><link rel="canonical" href="${origin}${path}"><a href="/tools/not-released/">x</a>`);
  };
  await assert.rejects(() => auditStagedRelease(evidence, fetchImpl), /staged route failures/);
});

test("rejects missing static assets and accidentally published routes", async () => {
  const fetchImpl = async url => {
    const path = new URL(url).pathname;
    if (path === "/robots.txt") return response("User-agent: *\nAllow: /\n");
    if (path === "/sitemap.xml") return response(`<urlset>${evidence.candidate.routes.map(route => `<url><loc>${origin}${route}</loc></url>`).join("")}</urlset>`);
    if (path === "/_next/static/chunks/app.js") return new Response("not found", { status: 404 });
    return response(html(path) + '<script src="/_next/static/chunks/app.js"></script>');
  };
  await assert.rejects(() => auditStagedRelease(evidence, fetchImpl), /staged asset unavailable/);
  const accidentallyPublished = async url => {
    const path = new URL(url).pathname;
    if (path === "/robots.txt") return response("User-agent: *\nAllow: /\n");
    if (path === "/sitemap.xml") return response(`<urlset>${evidence.candidate.routes.map(route => `<url><loc>${origin}${route}</loc></url>`).join("")}</urlset>`);
    return response(html(path));
  };
  await assert.rejects(() => auditStagedRelease(evidence, accidentallyPublished), /unpublished route must be 404/);
});
