import Link from "next/link";
import type { ComponentProps } from "react";
import { heldRoutePreview, inHeldRouteScope } from "@/lib/held-route-scope";

// In the private held build, never create a clickable route that is not in the
// explicit scope. Keep explanatory text visible so a paragraph still reads
// naturally. Normal builds retain the original Next Link unchanged.
export default function HeldScopeLink(props: ComponentProps<typeof Link>) {
  const { href, children, className } = props;
  const path = typeof href === "string" ? href : href.pathname ?? "";
  if (heldRoutePreview && path.startsWith("/") && !path.startsWith("//") && !inHeldRouteScope(path)) {
    return <span className={className} aria-disabled="true">{children}<span className="ml-1 text-xs text-slate-500">（準備中）</span></span>;
  }
  return <Link {...props} />;
}
