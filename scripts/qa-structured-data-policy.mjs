// JSON-LD is useful for content with an eligible schema. It is not a
// requirement for noindex previews or for legal, contact and editorial-policy
// documents. Keep the content-route check active so a missing Article or
// comparison schema remains a warning in the rights-safe build.
const informationalRoutes = new Set([
  "/about",
  "/about/data-sources",
  "/ad-policy",
  "/contact",
  "/disclaimer",
  "/privacy",
  "/terms",
]);

export function requiresStructuredData(url, isNoindex) {
  return !isNoindex && !informationalRoutes.has(url);
}
