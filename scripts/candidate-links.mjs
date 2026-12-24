// Only the root landing and reviewed tools exist on the independent origin.
export function checkCandidateLinks(html, route, expectedRoutes) {
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) {
    if (!href.startsWith("/")) continue;
    const path = href.split(/[?#]/, 1)[0].replace(/\/$/, "") || "/";
    const destination = path === "/" ? "/" : `${path}/`;
    if (destination !== "/" && !expectedRoutes.includes(destination)) {
      throw new Error(`Broken local link from ${route}: ${destination}`);
    }
  }
}
