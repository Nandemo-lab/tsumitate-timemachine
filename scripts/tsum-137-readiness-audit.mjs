import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const normalize = (path) => path === "/" ? "/" : path.replace(/\/+$/, "");
const fullSha = /^[0-9a-f]{40}$/;
// These existing URLs answer a historical-result query or aggregate historical
// rankings. Keep their addresses, but do not infer that this development tree
// has already removed all third-party output and indexable derivatives.
export const historicalHoldPaths = [
  "/", "/orukan/monthly/30000", "/ranking", "/ranking/high-return",
  ...Array.from({ length: 6 }, (_, index) => `/from/${2019 + index}`),
];

export function assess137Manifest(manifest, baseline) {
  const existing = manifest.existingPaths?.map(normalize) ?? [];
  const added = manifest.newPaths?.map(normalize) ?? [];
  const overlap = existing.filter((path) => added.includes(path));
  const manifestValid = manifest.schemaVersion === 1 &&
    manifest.origin === "https://tsumitate-timemachine.com" &&
    existing.length === 98 && added.length === 39 &&
    new Set(existing).size === 98 && new Set(added).size === 39 &&
    overlap.length === 0 &&
    fullSha.test(manifest.existingVercelSourceSha ?? "") &&
    fullSha.test(manifest.isolatedCandidateSha ?? "");
  const blockers = [];
  if (!manifestValid) blockers.push("固定98+39パスとSHAの整合性が未成立");
  if (manifest.blocked !== true) blockers.push("blocked:true が失われた。公開判断を停止");
  if (!baseline || baseline.origin !== manifest.origin || baseline.sourceSha !== manifest.existingVercelSourceSha) {
    blockers.push("現行98のVercel alias・Source SHA・切り戻しIDを直前に再照合");
  }
  // These four evidence classes cannot be proved by a source tree or public DNS lookup.
  blockers.push("第三者9系列と日銀為替の商用再配信許諾、または全該当表示・配信物の除去を確認");
  if (historicalHoldPaths.some((path) => !existing.includes(path))) blockers.push("過去結果の要個別審査URLが固定98から欠落");
  blockers.push("レジストラの全DNSレコード、MX/TXT/DKIM/DMARC、DNSSEC/DSとTTLを認証済み画面で固定");
  blockers.push("FreeではCloudflare Full zoneと割当NSの確認が必要。現行お名前.com NS上のA/CNAME変更だけでWorkerへ移行不可");
  blockers.push("Cloudflare実アカウントのFree契約、権限、合算利用量、追加請求0を確認");
  blockers.push("既存98の内容差分と全137のHTTP・canonical・内部リンク・画像・計算・4幅表示を承認前に照合");
  return {
    releaseAllowed: false,
    manifestValid,
    manifestBlocked: manifest.blocked === true,
    counts: { existing: existing.length, added: added.length, total: new Set([...existing, ...added]).size, overlap: overlap.length },
    historicalHoldPaths: historicalHoldPaths.filter((path) => existing.includes(path)),
    fixedCandidateSha: manifest.isolatedCandidateSha ?? null,
    currentBaselineEvidenceDate: baseline?.verifiedDate ?? null,
    blockers,
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const manifestPath = process.argv[2];
  if (!manifestPath) throw new Error("usage: node scripts/tsum-137-readiness-audit.mjs FIXED_MANIFEST.json [PRODUCTION_BASELINE.json]");
  const manifest = JSON.parse(readFileSync(resolve(manifestPath), "utf8"));
  const baseline = process.argv[3] ? JSON.parse(readFileSync(resolve(process.argv[3]), "utf8")) : null;
  const result = assess137Manifest(manifest, baseline);
  process.stdout.write(JSON.stringify(result, null, 2) + "\n");
  if (!result.manifestValid || !result.manifestBlocked) process.exitCode = 1;
}
