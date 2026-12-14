import test from "node:test";
import assert from "node:assert/strict";
import { checkCandidateLinks } from "./candidate-links.mjs";

const reviewed = ["/tools/own-data/", "/tools/plan/"];

test("accepts packaged root and reviewed tool links with query or fragment", () => {
  assert.doesNotThrow(() => checkCandidateLinks('<a href="/">Home</a><a href="/tools/plan?years=20#result">Plan</a><a href="https://www.fsa.go.jp/">Source</a>', "own-data", reviewed));
});

test("rejects a guide URL omitted from the independent bundle", () => {
  assert.throws(() => checkCandidateLinks('<a href="/guide/past-returns-same-months/">Guide</a>', "own-data", reviewed), /Broken local link from own-data: \/guide\/past-returns-same-months\//);
});
