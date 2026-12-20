# 2026-12-20 fixed held-route recovery (not a release)

Base: 9792254873884f24f2ae062d5b9ab51058363d39 (development only).
Production remains e3567040cb15c096d869f5c69c1fdfda5ef954b5, on Vercel.
OWNER chose replacing unlicensed/unconfirmed historical displays with hypothetical or user-entered calculations at the same addresses, prioritizing free publication, without promising historical results or prior search ranks.

- Preserve 98 old sitemap URLs, 39 additional old linked routes from the recorded baseline, and 39 held candidates: 176 exact route addresses, not 176 indexed pages.
- With NEXT_PUBLIC_FIXED_HELD_PREVIEW=1, suppress out-of-scope navigation rather than link to missing pages; disable ads and GA. Normal build remains separate.
- Local-only package gates on exact scope, HTML/RSC/segment pairs, known rights markers, link closure, referenced static files and asset-size limits. No whole-build deploy, no raw-series data upload, no live release approval.
- Measured local result: 176/176 rendered, 0 candidate-external links, 0 known prohibited-data signals, 934 files before neutral OG (935 including it), largest asset 1,232,724 bytes. HTML 176, RSC 176, segment 528, static resources 55, 404 probes 7, all passed.
- Both standard and scoped local builds: QA 794 pages, zero errors or warnings, 100/100. Chromium was unavailable locally; real-browser CI is required. Local Node HTTP server is not a Workers deployment or independent public recovery origin.
- 9 previously indexed addresses remain noindex in the candidate: /from/2019 through /from/2024, /orukan/monthly/30000, /ranking, /ranking/high-return. 39 new held routes remain noindex. No SEO parity claim. Candidate has no production sitemap or release authorization.
- OWNER separately approved a Cloudflare Free zone with DNS-only preparation, not changing nameservers, deploying public origin or spending. Cloudflare imported three records, apex A 216.198.79.1, www CNAME cname.vercel-dns.com, existing Google verification TXT. All DNS-only, TTL 1 hour, verification value untouched. No nameserver changes or existing site changes. Registrar record/DS comparison needed before activation. Do not modify the other two domains.
- Next: preserve this exact source as a draft PR; get real-browser evidence; verify data/sharing boundaries and complete DNS inventory; use separately approved isolated Workers Free configuration and noindex test before any activation/cutover; establish and test independent rollback including retained Vercel origin, then obtain exact production approval. The prior 137 release manifest remains blocked, releaseAllowed=false.
