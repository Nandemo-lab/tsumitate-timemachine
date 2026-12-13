#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const normalize = path => path === "/" ? "/" : path.replace(/\/+$/, "");

// Read-only verification of every reviewed URL after a separately approved
// release. Never turns the blocked manifest into deployment authorization.
export async function auditFullRelease(manifest, fetcher = fetch) {
  if (manifest.origin !== "https://tsumitate-timemachine.com" ||
      manifest.blocked !== true || manifest.releaseAllowed !== false ||
      manifest.existingPaths?.length !== 98 || manifest.newPaths?.length !== 39) {
    throw new Error("invalid fixed 98+39 release manifest");
  }
  const paths = [...manifest.existingPaths, ...manifest.newPaths];
  const normalized = paths.map(normalize);
  if (new Set(normalized).size !== 137 ||
      paths.some(path => !/^\/(?:[a-z0-9-]+\/?)*$/.test(path) || path.includes("//"))) {
    throw new Error("overlapping or malformed fixed release paths");
  }
  const request = async path => fetcher(`${manifest.origin}${path}`, { redirect: "manual" });
  const sitemapResponse = await request("/sitemap.xml");
  if (sitemapResponse.status !== 200) throw new Error(`sitemap HTTP ${sitemapResponse.status}`);
  if (!/^(?:application|text)\/xml(?:\s*;|$)/i.test(sitemapResponse.headers.get("content-type") ?? "")) {
    throw new Error("sitemap is not XML");
  }
  const xml = await sitemapResponse.text();
  const listed = [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map(([, location]) => {
    const url = new URL(location.trim());
    if (url.origin !== manifest.origin || url.search || url.hash) throw new Error("foreign or parameterized sitemap entry");
    return normalize(url.pathname);
  });
  if (listed.length !== 137 || new Set(listed).size !== 137 ||
      listed.some(path => !normalized.includes(path))) throw new Error("sitemap differs from fixed 137 paths");

  const failures = [];
  // Bounded concurrency keeps the full audit practical without flooding origin.
  for (let offset = 0; offset < paths.length; offset += 8) {
    const batch = paths.slice(offset, offset + 8);
    await Promise.all(batch.map(async path => {
      try {
        const res = await request(path);
        if (res.status !== 200) { failures.push({ path, reason: `HTTP ${res.status}` }); return; }
        if (!/^text\/html(?:\s*;|$)/i.test(res.headers.get("content-type") ?? "")) {
          failures.push({ path, reason: "response is not HTML" });
          return;
        }
        const html = await res.text();
        const canonicalTags = [...html.matchAll(/<link\b[^>]*>/gi)]
          .map(match => match[0]).filter(tag => /\brel=["']canonical["']/i.test(tag));
        const canonical = canonicalTags[0]?.match(/\bhref=["']([^"']+)["']/i)?.[1];
        const canonicalUrl = canonical ? new URL(canonical, manifest.origin) : null;
        if (canonicalTags.length !== 1 || !canonicalUrl ||
            canonicalUrl.origin !== manifest.origin || canonicalUrl.search || canonicalUrl.hash ||
            normalize(canonicalUrl.pathname) !== normalize(path)) {
          failures.push({ path, reason: "canonical mismatch" });
        }
        const robotsTags = [...html.matchAll(/<meta\b[^>]*>/gi)]
          .map(match => match[0]).filter(tag => /\bname=["']robots["']/i.test(tag));
        if (robotsTags.some(tag => /\bcontent=["'][^"']*noindex/i.test(tag)) ||
            /noindex/i.test(res.headers.get("x-robots-tag") ?? "")) {
          failures.push({ path, reason: "unexpected noindex" });
        }
      } catch (error) { failures.push({ path, reason: `request error: ${error.message}` }); }
    }));
  }
  const missingPath = "/__tsumitate_release_404_probe__";
  const missing = await request(missingPath);
  if (missing.status !== 404) failures.push({ path: missingPath, reason: `expected 404, got ${missing.status}` });
  return { origin: manifest.origin, checkedPaths: paths.length, sitemapPaths: listed.length,
    unknownRouteStatus: missing.status, releaseAllowedByThisAudit: false, failures };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const output = process.argv[2];
  const manifest = JSON.parse(readFileSync("docs/operations/tsumitate-137-migration-manifest.json", "utf8"));
  const report = await auditFullRelease(manifest);
  if (output) writeFileSync(output, JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify({ checkedPaths: report.checkedPaths, failures: report.failures.slice(0, 20) }));
  if (report.failures.length) process.exitCode = 1;
}
