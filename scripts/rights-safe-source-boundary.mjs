#!/usr/bin/env node
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { rightsSafeRoutes } from "./rights-safe-routes.mjs";

// Early warning for the reviewed 39-route bundle. The emitted-artifact audit
// remains mandatory: source imports alone cannot prove what a bundler ships.
const extensions = ["", ".ts", ".tsx", ".js", ".mjs", ".json", "/index.ts", "/index.tsx"];
const historicalModules = new Set(["lib/return-series.ts", "lib/verified-return-series.ts"]);
const historicalData = "data/verified/";

function importedModules(source, file) {
  const imports = [];
  // All local source imports are ordinary ES declarations. Collect the whole
  // declaration so multi-line named imports are covered, then fail on an
  // expression-based dynamic import instead of silently skipping it.
  for (const match of source.matchAll(/^\s*(import|export)\s+([^;]*);/gm)) {
    const declaration = match[2];
    const specifier = declaration.match(/(?:\bfrom\s+|^)["']([^"']+)["']/m);
    if (!specifier) continue;
    if (/^type\s/.test(declaration) || /^\{\s*(?:type\s+\w+\s*,?\s*)+\}\s+from\s/.test(declaration)) continue;
    imports.push(specifier[1]);
  }
  for (const match of source.matchAll(/\b(?:import|require)\s*\(([^)]*)\)/g)) {
    const literal = match[1].trim().match(/^(["'])([^"']+)\1$/);
    if (!literal) throw new Error(`Nonliteral module load in reviewed dependency: ${file}`);
    imports.push(literal[2]);
  }
  return imports;
}

function resolveLocal(root, sourceFile, specifier) {
  if (!specifier.startsWith("@/") && !specifier.startsWith(".")) return null;
  const base = specifier.startsWith("@/") ? join(root, specifier.slice(2)) : resolve(dirname(sourceFile), specifier);
  const location = extensions.map(extension => base + extension).find(path => existsSync(path) && statSync(path).isFile());
  if (!location || !location.startsWith(root + sep)) throw new Error(`Unresolved or outside-root local import: ${sourceFile} -> ${specifier}`);
  return location;
}

export function auditRightsSafeSources(root, routes = rightsSafeRoutes) {
  root = resolve(root);
  const seen = new Set();
  const leaks = [];
  const visit = (file, chain) => {
    const name = relative(root, file).replaceAll("\\", "/");
    if (name.startsWith(historicalData) || historicalModules.has(name)) {
      leaks.push([...chain, name]);
      return;
    }
    if (seen.has(file) || file.endsWith(".json")) return;
    seen.add(file);
    const source = readFileSync(file, "utf8");
    for (const specifier of importedModules(source, name)) {
      const imported = resolveLocal(root, file, specifier);
      if (imported) visit(imported, [...chain, name]);
    }
  };
  for (const route of routes) {
    const page = route.startsWith("scenario/") ? "app/tools/scenario/[slug]/page.tsx" : `app/tools/${route}/page.tsx`;
    const file = join(root, page);
    if (!existsSync(file)) throw new Error(`Reviewed route is missing: ${page}`);
    visit(file, []);
  }
  return { reviewedRoutes: routes.length, reviewedSources: seen.size, historicalDependencyCount: leaks.length, leaks };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const report = auditRightsSafeSources(process.cwd());
  console.log(JSON.stringify(report));
  if (report.historicalDependencyCount) process.exitCode = 1;
}
