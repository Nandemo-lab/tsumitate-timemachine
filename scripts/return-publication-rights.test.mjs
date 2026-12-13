import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const rights = JSON.parse(read("data/verified/publication-rights.json"));
const metadata = JSON.parse(read("data/verified/series-metadata.json"));
const fundToFile = Object.fromEntries(Object.entries(rights.funds)
  .map(([fundId, entry]) => [entry.ledger.replace("-monthly.json", ""), fundId]));

test("every numerical monthly source and the FX transformation has an explicit held publication decision", () => {
  const numericalLedgers = readdirSync(new URL("../data/verified/", import.meta.url))
    .filter(file => file.endsWith("-monthly.json")).sort();
  assert.deepEqual(Object.values(rights.funds).map(entry => entry.ledger).sort(), numericalLedgers);
  assert.deepEqual(Object.keys(fundToFile).sort(), Object.keys(metadata).sort());
  for (const [fundId, entry] of Object.entries(rights.funds)) {
    assert.equal(entry.publicationStatus, "held", fundId);
    assert.equal(entry.permissionEvidence, null, fundId);
    assert.equal(typeof entry.provider, "string", fundId);
    if (entry.termsUrl !== null) assert.equal(new URL(entry.termsUrl).protocol, "https:", fundId);
  }
  assert.equal(rights.fx["boj-month-end-usd-jpy"].publicationStatus, "held");
  assert.equal(rights.fx["boj-month-end-usd-jpy"].permissionEvidence, null);
  assert.equal(Object.values(metadata).filter(entry => entry.currency === "USD").length, 5);
});

test("both historical calculation modules cannot introduce an unreviewed monthly ledger", () => {
  const imports = ["lib/return-series.ts", "lib/verified-return-series.ts"]
    .flatMap(file => [...read(file).matchAll(/from ["']@\/data\/verified\/([^"']+-monthly\.json)["']/g)]
      .map(match => match[1]));
  assert.deepEqual(new Set(imports), new Set(Object.values(rights.funds).map(entry => entry.ledger)));
  assert.equal(imports.length, Object.keys(rights.funds).length * 2);
  assert.match(read("lib/return-data-sources.ts"), /commercialPublicationStatus/);
  assert.match(read("app/about/data-sources/page.tsx"), /source\.commercialPublicationStatus/);
});
