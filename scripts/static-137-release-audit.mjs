import { existsSync, readFileSync, readdirSync, lstatSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";

// Raw monthly ledgers can be omitted while their derived comparison figures
// remain in prerendered HTML. These are narrow stop signals, not a license or
// an exhaustive content-rights decision for every one of the 98 old routes.
export function historicalDerivedClaim(html) {
  // Flight/RSC can escape Japanese labels as \\uXXXX. Inspect those response
  // bytes too; checking only HTML leaves a second representation of the same
  // historical claim in the release bundle.
  const text = html.replace(/\\u([0-9a-f]{4})/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/&#(?:x([0-9a-f]+)|(\d+));/gi, (_, hex, decimal) =>
      String.fromCodePoint(parseInt(hex ?? decimal, hex ? 16 : 10)))
    .replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  if (/共通期間の年率リターン（CAGR）.{0,180}[+−-]?\d+(?:\.\d+)?%/.test(text)) return "computed historical CAGR";
  if (/積立シミュレーション比較.{0,1500}評価額.{0,150}\d[\d,]*万円.{0,800}利益.{0,150}[+−-]?\d/.test(text)) return "historical comparison value and gain";
  if (/元本割れ月数.{0,150}\d+か月/.test(text)) return "historical underwater-month count";
  if (/過去の積立シミュレーションで比較.{0,700}元本\s*[\d,]+万円.{0,100}評価額\s*[\d,]+万円/.test(text)) return "historical article balance";
  if (/もし20\d{2}年から積み立てていたら.{0,400}利益\s*[+−-]?[\d,]+万円.{0,250}期間末評価額\s*[\d,]+万円/.test(text)) return "historical product balance";
  if (/積立タイムマシン実績データ.{0,120}利益\s*[+−-]?[\d,]+万円.{0,150}評価額\s*[\d,]+万円/.test(text)) return "historical guide balance";
  if (/分配金再投資基準価額が\s*[\d,]+\s*から\s*[\d,]+/.test(text)) return "copied source NAV observation";
  return null;
}

// Audit the bytes that the static Worker would serve, separately from the
// complete .next build. This cannot clear the old 98 pages' content rights.
export function auditStatic137Release({ assets, manifest, routeMap, wrangler }) {
  const assetRoot = resolve(assets);
  const configPath = resolve(wrangler);
  const failures = [];
  const fixed = JSON.parse(readFileSync(resolve(manifest), "utf8"));
  const config = JSON.parse(readFileSync(configPath, "utf8"));
  const configuredAssets = resolve(dirname(configPath), config.assets?.directory ?? "");
  const configuredMain = resolve(dirname(configPath), config.main ?? "");
  if (configuredAssets !== assetRoot) failures.push("Wrangler asset directory differs from audited directory");
  if (configuredMain !== resolve(dirname(configPath), "isolated-preview-worker.mjs")) {
    failures.push("Worker entry is not the static route allowlist Worker");
  }
  const worker = existsSync(configuredMain) ? readFileSync(configuredMain, "utf8") : "";
  if (!worker.includes("!knownStaticRoutes.has(pathname)") ||
      !worker.includes("status: 404")) failures.push("Worker no longer rejects unlisted routes");
  const normalize = (path) => path === "/" ? "/" : path.replace(/\/+$/, "");
  const existing = fixed.existingPaths?.map(normalize) ?? [];
  const added = fixed.newPaths?.map(normalize) ?? [];
  const allowed = new Set([...existing, ...added]);
  if (fixed.origin !== "https://tsumitate-timemachine.com" || fixed.blocked !== true ||
      existing.length !== 98 || added.length !== 39 || allowed.size !== 137 ||
      [...allowed].some((path) => !path.startsWith("/") || path.includes("..") || path.includes("?"))) {
    failures.push("Expected the fixed blocked 98+39 path manifest without overlap");
  }
  const mapped = JSON.parse(readFileSync(resolve(routeMap), "utf8")).map(normalize);
  if (mapped.length !== 137 || new Set(mapped).size !== 137 ||
      mapped.some((path) => !allowed.has(path))) failures.push("Worker route map differs from fixed 137 paths");

  const files = [];
  function walk(directory) {
    for (const item of readdirSync(directory, { withFileTypes: true })) {
      const path = join(directory, item.name);
      if (item.isSymbolicLink()) { failures.push("Symlink in release assets"); continue; }
      if (item.isDirectory()) walk(path);
      else if (item.isFile()) files.push(relative(assetRoot, path).split(sep).join("/"));
    }
  }
  if (!existsSync(assetRoot) || !lstatSync(assetRoot).isDirectory()) {
    failures.push("Missing release assets directory");
  } else walk(assetRoot);
  const present = new Set(files);
  for (const route of allowed) {
    const stem = route === "/" ? "index" : route.slice(1);
    for (const suffix of ["html", "rsc"]) {
      if (!present.has(`${stem}.${suffix}`)) failures.push(`Missing fixed route output: ${route} (${suffix})`);
    }
  }
  for (const file of files) {
    if (/(?:^|\/)(?:server\/chunks|data\/verified)(?:\/|$)/.test(file) || /(?:^|\/)7116\.js$/.test(file)) {
      failures.push(`Server or raw ledger file in release: ${file}`);
    }
    if (/\.(?:html|rsc)$/.test(file)) {
      const route = file.replace(/\.(?:html|rsc)$/, "");
      if (!allowed.has(route === "index" ? "/" : `/${route}`)) failures.push(`Unlisted route output: ${file}`);
    }
    const bytes = readFileSync(join(assetRoot, file));
    if (bytes.includes(Buffer.from("observationCount")) && bytes.includes(Buffer.from("monthlyReturn"))) {
      failures.push(`Historical series marker in release: ${file}`);
    }
    if (/\.(?:html|rsc)$/.test(file)) {
      const claim = historicalDerivedClaim(bytes.toString("utf8"));
      if (claim) failures.push(`Uncleared historical derivative in release: ${file} (${claim})`);
    }
  }
  const sitemap = readFileSync(join(assetRoot, "sitemap.xml"), "utf8");
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => {
    try { const url = new URL(match[1]); return url.origin === fixed.origin ? normalize(url.pathname) : null; }
    catch { return null; }
  });
  if (locations.length !== 137 || new Set(locations).size !== 137 ||
      locations.some((path) => !allowed.has(path))) failures.push("Sitemap differs from fixed 137 paths");
  return { valid: failures.length === 0, releaseAllowed: false, fixedRoutes: allowed.size,
    mappedRoutes: mapped.length, assetFiles: files.length, failures: failures.slice(0, 30) };
}
