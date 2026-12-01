import test from "node:test";
import assert from "node:assert/strict";
import { requiresStructuredData } from "./qa-structured-data-policy.mjs";

test("nonindexable results and isolated calculators do not require JSON-LD", () => {
  assert.equal(requiresStructuredData("/simulate/orcan/2015", true), false);
  assert.equal(requiresStructuredData("/tools/plan", true), false);
});

test("contact and disclosure pages do not claim a rich result", () => {
  for (const url of ["/about", "/about/data-sources", "/ad-policy", "/contact", "/disclaimer", "/privacy", "/terms"]) {
    assert.equal(requiresStructuredData(url, false), false, url);
  }
});

test("indexable content still requires its existing structured data", () => {
  for (const url of ["/guide/inflation", "/articles/orukan-vs-sp500", "/compare/orukan-vs-sp500", "/tools/plan", "/"]) {
    assert.equal(requiresStructuredData(url, false), true, url);
  }
});
