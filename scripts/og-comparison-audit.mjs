#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";

const source = fs.readFileSync(new URL("../app/api/og/route.tsx", import.meta.url), "utf8");
assert.match(source, /目標と家計の条件を整理/);
for (const forbidden of ["@/lib/simulation", "@/lib/return-series", "@/lib/funds", "simulate(", "+110万円", "formatCurrency", "searchParams"]) {
  assert.ok(!source.includes(forbidden), `OG route must not use historical result or query input: ${forbidden}`);
}
console.log("PASS: OG route is a neutral image independent of history and user input");

const serverIndex = process.argv.indexOf("--server");
if (serverIndex === -1) process.exit(0);
const server = process.argv[serverIndex + 1]?.replace(/\/$/, "");
if (!server) throw new Error("--server requires a URL");

const appDir = path.join(process.cwd(), ".next", "server", "app");
const htmlFiles = [];
function collect(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collect(full);
    else if (entry.name.endsWith(".html")) htmlFiles.push(full);
  }
}
collect(appDir);
const referenced = new Set(["/api/og", "/api/og?static=1"]);
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  for (const match of html.matchAll(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)/gi)) {
    const parsed = new URL(match[1].replaceAll("&amp;", "&"));
    if (parsed.pathname === "/api/og") referenced.add(parsed.pathname + parsed.search);
  }
}
const sampleUrls = [...referenced].slice(0, 30);
let expectedPixelDigest;
for (const url of sampleUrls) {
  const response = await fetch(server + url);
  const buffer = Buffer.from(await response.arrayBuffer());
  assert.equal(response.status, 200, url);
  assert.match(response.headers.get("content-type") ?? "", /^image\/png/, url);
  const img = sharp(buffer);
  const metadata = await img.metadata();
  assert.equal(metadata.width, 1200, url);
  assert.equal(metadata.height, 630, url);
  const pixelDigest = createHash("sha256").update(await img.raw().toBuffer()).digest("hex");
  if (expectedPixelDigest === undefined) expectedPixelDigest = pixelDigest;
  assert.equal(pixelDigest, expectedPixelDigest, `Query changed OG pixels: ${url}`);
}
console.log(JSON.stringify({ referencedOgUrls: referenced.size, checkedImages: sampleUrls.length, identicalNeutralPixels: true }));
