import assert from "node:assert/strict";
import { build } from "esbuild";

const bundled = await build({ entryPoints: ["lib/product-selection.ts"], bundle: true, format: "esm", platform: "node", write: false });
const { PRODUCT_CHOICES, productChoiceForFund } = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString("base64")}`);

assert.deepEqual(PRODUCT_CHOICES.map(item => item.id), ["global", "sp500", "nasdaq100", "fangplus", "us-all", "us-dividend", "japan", "gold"]);
assert.equal(new Set(PRODUCT_CHOICES.map(item => item.label)).size, 8);
assert.equal(new Set(PRODUCT_CHOICES.map(item => item.sampleFund).filter(Boolean)).size, 6);
for (const item of PRODUCT_CHOICES) {
  assert.ok(item.universe && item.diversification && item.currency && item.mainRisk && item.question);
  assert.ok(["msci.com", "spglobal.com", "indexes.nasdaq.com", "ice.com", "newsroom.morningstar.com", "jpx.co.jp", "lbma.org.uk"].some(domain => new URL(item.indexUrl).hostname.endsWith(domain)));
  if (item.sampleFund) {
    assert.ok(item.issuerUrl && ["mufg.jp", "daiwa-am.co.jp", "vanguard.com", "schwabassetmanagement.com"].some(domain => new URL(item.issuerUrl).hostname.endsWith(domain)));
    assert.equal(productChoiceForFund(item.sampleFund), item);
  } else assert.equal(item.issuerUrl, undefined, "unselected products have no invented issuer or fee");
}
assert.match(productChoiceForFund("vti").benchmark, /Morningstar/);
assert.equal(productChoiceForFund("schd").sourceCheckedAt, "2026-12-03");
assert.match(productChoiceForFund("schd").currency, /米ドル建て.*ETF/);
assert.match(productChoiceForFund("schd").mainRisk, /分配金の変動.*為替/);
console.log("Product scope: 8 target categories, 6 named issuer examples, official source domains and no invented gold/Japan fund");
