import { rightsSafeRoutes } from "./scripts/rights-safe-routes.mjs";

const allowed = new Set(rightsSafeRoutes.map(route => "/tools/" + route));
const noindex = "noindex, nofollow";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isRsc = url.searchParams.has("_rsc") || request.headers.get("RSC") === "1";
    if (isRsc) {
      const path = url.pathname.replace(/\/+$/, "");
      if (!allowed.has(path)) {
        return new Response("RSC route outside held manifest", { status: 404, headers: { "X-Robots-Tag": noindex } });
      }
      const asset = await env.ASSETS.fetch(new URL(path + ".rsc", url.origin));
      if (!asset.ok) {
        return new Response("Missing held RSC asset", { status: 502, headers: { "X-Robots-Tag": noindex } });
      }
      const headers = new Headers(asset.headers);
      headers.set("Content-Type", "text/x-component; charset=utf-8");
      headers.set("Vary", "RSC, Next-Router-State-Tree, Next-Router-Prefetch");
      headers.set("X-Robots-Tag", noindex);
      headers.set("Cache-Control", "no-store");
      return new Response(asset.body, { status: asset.status, headers });
    }
    const asset = await env.ASSETS.fetch(request);
    const headers = new Headers(asset.headers);
    headers.set("X-Robots-Tag", noindex);
    return new Response(asset.body, { status: asset.status, headers });
  },
};
