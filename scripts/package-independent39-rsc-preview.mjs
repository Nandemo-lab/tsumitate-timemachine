import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { rightsSafeRoutes } from "./rights-safe-routes.mjs";

const root = process.cwd();
const target = resolve(root, "rights-safe-rsc-preview");
const source = resolve(root, "rights-safe-candidate");
const audit = JSON.parse(await readFile(join(root, "independent39-rsc-evidence.json"), "utf8"));
if (audit.releaseAllowed !== false || audit.rscCount !== 39 || audit.blockers.length) {
  throw new Error("RSC inventory missing or not held");
}
if (rightsSafeRoutes.length !== 39 || new Set(rightsSafeRoutes).size !== 39) {
  throw new Error("Fixed 39 route manifest changed");
}
await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });
await copyFile(join(source, "index.html"), join(target, "index.html"));
for (const name of ["robots.txt", "_headers", "manifest.webmanifest", "apple-icon.png", "favicon.ico", "icon.png"]) {
  await copyFile(join(source, name), join(target, name));
}
const original = JSON.parse(await readFile(join(source, "manifest.json"), "utf8"));
if (original.routes.length !== 39) throw new Error("HTML package route count changed");
for (const route of rightsSafeRoutes) {
  const dest = join(target, "tools", route);
  await mkdir(dest, { recursive: true });
  const html = await readFile(join(source, "tools", route, "index.html"));
  if (!html.toString().includes("noindex")) throw new Error("Preview HTML must remain noindex: " + route);
  await writeFile(join(dest, "index.html"), html);
  const rsc = await readFile(join(root, ".next/server/app/tools", route + ".rsc"));
  const row = audit.rows.find(item => item.route === "/tools/" + route + "/");
  if (!row || row.bytes !== rsc.length || row.sha256 !== createHash("sha256").update(rsc).digest("hex")) {
    throw new Error("RSC byte/digest changed after inventory: " + route);
  }
  if (row.historicalMarker || row.overFreeStaticAssetLimit) throw new Error("RSC rights/size marker: " + route);
  await writeFile(join(target, "tools", route + ".rsc"), rsc);
}
for (const asset of original.assets) {
  if (!/^_next\/static\/[\w./-]+$/.test(asset)) throw new Error("Unexpected asset path: " + asset);
  const contents = await readFile(join(source, asset));
  const dest = join(target, asset);
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, contents);
}
await writeFile(join(target, "manifest.json"), JSON.stringify({
  purpose: "local-only-noindex-RSC-navigation-probe",
  releaseAllowed: false, metadataUnrewritten: true,
  routes: original.routes, assets: original.assets,
  rsc: audit.rows.map(({ route, sha256, bytes, sourceOriginMentions, noindexMentions }) => ({ route, sha256, bytes, sourceOriginMentions, noindexMentions })),
}, null, 2) + "\n");
console.log(JSON.stringify({ packagedRsc: audit.rows.length, html: original.routes.length, referencedAssets: original.assets.length, releaseAllowed: false }));
