import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";

// Run after RIGHTS_SAFE_CANDIDATE=1 npm run build. This is an isolated, noindex
// release candidate; it never modifies the existing published site or its data.
const root = process.cwd();
const output = resolve(root, "rights-safe-candidate");
const routes = ["plan", "goal-cost", "withdrawal", "education", "retirement", "inflation", "lump-sum-vs-monthly", "fee-impact", "contribution-changes", "education-two-deadlines", "nisa-budget", "annual-bonus", "target-arrival", "budget-shortfall", "start-five-years", "monthly-budget-options"];
const assetNames = new Set();
const assetPattern = /\/_next\/static\/[\w./-]+/g;
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const route of routes) {
  const html = await readFile(join(root, ".next/server/app/tools", `${route}.html`), "utf8");
  if (!html.includes("noindex") || /adsbygoogle|過去実績を使い、|\/api\/og/.test(html)) {
    throw new Error(`Unsafe candidate HTML: ${route}`);
  }
  const dest = join(output, "tools", route, "index.html");
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, html);
  for (const asset of html.match(assetPattern) || []) assetNames.add(asset.slice(1));
}
// Bundle only resources actually referenced by these routes. Never ship the
// complete Next output, where the existing nine historical series are present.
for (const asset of assetNames) {
  const source = resolve(root, ".next", asset.replace(/^_next\//, ""));
  if (!source.startsWith(resolve(root, ".next/static") + "/")) throw new Error(`Unexpected asset: ${asset}`);
  const contents = await readFile(source);
  if (/\.js$/.test(asset) && /orukan|nasdaq100|fang\+|monthlyPrices|monthlyReturns|verified\/|2018-01.*2018-02/i.test(contents.toString())) {
    throw new Error(`Historical-data marker in candidate script: ${asset}`);
  }
  const dest = join(output, asset);
  await mkdir(dirname(dest), { recursive: true });
  await copyFile(source, dest);
}
// Next emits metadata assets as route bodies, not as files under static/. The
// generated tool pages link to all four; omitting them creates avoidable 404s.
for (const name of ["apple-icon.png", "favicon.ico", "icon.png"]) {
  await copyFile(join(root, ".next/server/app", `${name}.body`), join(output, name));
}
// The main site's web manifest describes historical return data and references
// icons outside this isolated bundle. Give this candidate its own truthful
// metadata and reuse the icon that is actually packaged.
await writeFile(join(output, "manifest.webmanifest"), JSON.stringify({
  name: "資産形成・取り崩し試算 | 積立タイムマシン",
  short_name: "資産計画",
  description: "目標額からの積立額と取り崩しを、入力した想定条件で比較します。",
  start_url: "/",
  display: "standalone",
  background_color: "#FAFAF7",
  theme_color: "#FAFAF7",
  icons: [{ src: "/icon.png", sizes: "any", type: "image/png" }],
}));
await writeFile(join(output, "index.html"), `<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>資産計画 | 積立タイムマシン</title><style>body{margin:0;background:#fafaf7;color:#263a53;font:16px/1.7 system-ui,-apple-system,"Noto Sans JP",sans-serif}main{max-width:720px;margin:auto;padding:40px 20px}h1{font-size:clamp(24px,5vw,32px);line-height:1.4}nav{display:grid;gap:0;margin:28px 0;border-top:1px solid #cbd5e1}nav a{display:block;padding:18px 2px;border-bottom:1px solid #cbd5e1;color:inherit;text-decoration:none}nav a:hover,nav a:focus-visible{text-decoration:underline}small{color:#475569}</style><main><h1>資産形成から取り崩しまで</h1><p>目標額を決め、毎月の必要積立額と費用差を比較。その結果を取り崩し試算に渡して、資金不足の時期を確認できます。</p><nav aria-label="資産計画の手順"><a href="/tools/plan/">1. 計画の流れを見る</a><a href="/tools/goal-cost/">2. 目標額から積立額を逆算</a><a href="/tools/withdrawal/">3. 取り崩しを試算</a></nav><small>想定利回りを使う条件付きの計算です。実際の運用成果を予測・保証するものではありません。</small></main></html>`);
await writeFile(join(output, "robots.txt"), "User-agent: *\nDisallow: /\n");
await writeFile(join(output, "_headers"), "/*\n  X-Robots-Tag: noindex, nofollow\n");
await writeFile(join(output, "manifest.json"), JSON.stringify({
  purpose: "unpublished-rights-safe-candidate",
  routes: routes.map(route => `/tools/${route}/`),
  assets: [...assetNames].sort(),
  metadataAssets: ["apple-icon.png", "favicon.ico", "icon.png", "manifest.webmanifest"],
  noHistoricalSeries: true,
}, null, 2));
console.log(`Packaged ${routes.length} isolated calculator and guide routes; ${assetNames.size} referenced static assets in ${output}`);
