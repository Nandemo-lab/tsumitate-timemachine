import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const config = JSON.parse(fs.readFileSync(path.join(root, "config/monetization.json"), "utf8"));
const errors = [];

if (config.globalEnabled !== false) {
  errors.push("globalEnabled must remain false until OWNER approves actual placements");
}

for (const offer of config.offers ?? []) {
  if (offer.status !== "disabled") errors.push(`${offer.id}: status must remain disabled`);
  if (offer.href !== null) errors.push(`${offer.id}: unapproved destination must be null`);
  if (offer.termsSource !== null || offer.termsCheckedAt !== null) errors.push(`${offer.id}: unverified terms must remain null`);
  if (offer.ownerApprovedAt !== null) errors.push(`${offer.id}: OWNER approval must not be pre-filled`);
}

if (errors.length) {
  console.error(`MONETIZATION READINESS AUDIT: FAIL (${errors.length})`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`MONETIZATION READINESS AUDIT: PASS (${config.offers.length} offers disabled, destinations 0)`);
