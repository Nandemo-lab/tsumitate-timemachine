import manifest from "@/docs/operations/tsumitate-137-migration-manifest.json";
import legacyLinked from "@/config/held-legacy-linked-routes.json";

// A local candidate only. The regular build never filters its navigation.
// Do not enable this flag in a production build or treat it as release approval.
export const heldRoutePreview = process.env.NEXT_PUBLIC_FIXED_HELD_PREVIEW === "1";
const normalize = (path: string) => path === "/" ? path : path.replace(/\/+$/, "");
const candidatePaths = process.env.NEXT_PUBLIC_FIXED_HELD_PREVIEW === "1"
  ? new Set([...manifest.existingPaths, ...manifest.newPaths, ...legacyLinked].map(normalize)) : null;
export function inHeldRouteScope(path: string) {
  if (!candidatePaths) return true;
  return candidatePaths.has(normalize(path.split(/[?#]/, 1)[0]));
}
