import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { rightsSafeRoutes } from "./rights-safe-routes.mjs";

const origin = "https://tsumitate-timemachine.com";
const normalize = path => path === "/" ? "/" : path.replace(/\/+$/, "");

// These three had page-level calculation/source review and no outgoing link to
// an excluded calculator in the inspected build. This is a review queue, not
// permission to index them or a claim that the 98 old URLs can be cut over.
const narrowReview = new Set(["/tools/goal-cost", "/tools/fee-impact", "/tools/nisa-budget"]);
const linkRework = new Set(["/tools/plan", "/tools/withdrawal", "/tools/inflation", "/tools/education-two-deadlines"]);

function headTag(head, name, value) {
  const tags = [...head.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map(match => match[0]);
  return tags.filter(tag => new RegExp(`\\b${value}=["']`, "i").test(tag));
}

export function assess39Coexistence({ manifest, baseline, htmlFor, sitemapXml, sourceSha }) {
  const errors = [];
  const oldPaths = manifest.existingPaths.map(normalize);
  const newPaths = manifest.newPaths.map(normalize);
  const expectedNew = rightsSafeRoutes.map(route => `/tools/${route}`);
  const baselinePaths = baseline.pages.map(page => normalize(page.path));
  if (manifest.origin !== origin || manifest.blocked !== true || manifest.releaseAllowed !== false ||
      oldPaths.length !== 98 || newPaths.length !== 39 || new Set([...oldPaths, ...newPaths]).size !== 137 ||
      new Set(newPaths).size !== 39 || expectedNew.some(path => !newPaths.includes(path))) {
    errors.push("Fixed blocked 98+39 manifest differs from the reviewed route set");
  }
  if (baseline.origin !== origin || baseline.sitemap?.count !== 98 || baselinePaths.length !== 98 ||
      new Set(baselinePaths).size !== 98 || oldPaths.some(path => !baselinePaths.includes(path)) ||
      baseline.pages.some(page => page.status !== 200)) errors.push("Recorded 98 HTTP baseline differs from fixed manifest");

  const staged = new Set([...oldPaths, ...narrowReview]);
  const rows = [];
  for (const path of newPaths) {
    const html = htmlFor(path);
    if (typeof html !== "string") { errors.push(`Missing generated HTML: ${path}`); continue; }
    const head = html.split(/<\/head>/i)[0];
    const robotTags = headTag(head, "meta", "name").filter(tag => /name=["']robots["']/i.test(tag));
    const canonicalTags = headTag(head, "link", "rel").filter(tag => /rel=["']canonical["']/i.test(tag));
    // next.config.ts enables trailingSlash only for the isolated candidate.
    // Check that exact build mode, rather than accepting both URLs and hiding
    // an accidental canonical flip behind path normalization.
    const expectedUrl = `${origin}${path}${process.env.RIGHTS_SAFE_CANDIDATE === "1" ? "/" : ""}`;
    if (robotTags.length !== 1 || !/content=["'][^"']*noindex\s*,\s*nofollow/i.test(robotTags[0])) {
      errors.push(`Candidate source lost its noindex hold: ${path}`);
    }
    if (canonicalTags.length !== 1 || !canonicalTags[0].includes(`href="${expectedUrl}"`)) {
      errors.push(`Candidate source canonical differs from the planned same-domain URL: ${path}`);
    }
    const links = [...html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)].map(match => match[1]);
    const excludedLinks = [...new Set(links.filter(link => link.startsWith("/")).map(link => normalize(link.split(/[?#]/)[0]))
      .filter(link => link.startsWith("/tools/") && !staged.has(link)))].sort();
    const category = narrowReview.has(path) ? "B" : "C";
    const reason = narrowReview.has(path) ? "Page-level arithmetic/source review; common release gates remain" :
      linkRework.has(path) ? "Reviewed arithmetic, but links to calculators outside the narrow subset need design" :
      path === "/tools/own-data" ? "User-provided series rights and result sharing need individual review" :
      "Individual content, rights, calculation and link review remains";
    rows.push({ path, category, reason, excludedLinks });
  }
  const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  if (locs.some(loc => newPaths.some(path => loc === `${origin}${path}` || loc === `${origin}${path}/`))) {
    errors.push("Held candidate was placed in the development sitemap");
  }
  return {
    sourceSha, baselineAsOf: baseline.checkedAt, classified: rows.length,
    categories: { A: 0, B: rows.filter(row => row.category === "B").length,
      C: rows.filter(row => row.category === "C").length, D: 0 },
    narrowSubset: [...narrowReview].sort(),
    subsetLinkBlockers: rows.filter(row => row.category === "B" && row.excludedLinks.length)
      .map(row => ({ path: row.path, excludedLinks: row.excludedLinks })),
    hypotheticalSameOriginSitemapPaths: [...oldPaths, ...narrowReview].sort(),
    rows, auditValid: errors.length === 0,
    releaseAllowed: false, artifactCreated: false,
    globalBlockers: [
      "Actual rights permission for historical data on the 98 old URLs remains unproved",
      "No independent public origin or faithful isolated rebuild for restoring all 98 URLs",
      "Old 98 source and new route subset are not packaged together on the same origin",
      "Nine current index/canonical URLs would change under the development build",
      "No 98+subset live HTTP, redirects, internal links, RSC, sitemap and mobile proof",
    ], errors,
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const buildRoot = resolve(process.argv[2] ?? ".next/server/app");
  const manifest = JSON.parse(readFileSync("docs/operations/tsumitate-137-migration-manifest.json", "utf8"));
  const baseline = JSON.parse(readFileSync("docs/operations/phase-r-live-98-readonly-2026-12-08.json", "utf8"));
  const report = assess39Coexistence({ manifest, baseline,
    htmlFor: path => readFileSync(join(buildRoot, `${path.slice(1)}.html`), "utf8"),
    sitemapXml: readFileSync(join(buildRoot, "sitemap.xml.body"), "utf8"),
    sourceSha: process.env.GITHUB_SHA ?? "local-unpinned-build",
  });
  console.log(JSON.stringify(report, null, 2));
  if (!report.auditValid || !process.argv.includes("--expect-blocked")) process.exitCode = 1;
}
