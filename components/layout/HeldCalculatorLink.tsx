import Link from "next/link";
import type { ComponentProps } from "react";
import allowedLinks from "@/config/held-client-calculator-links.json";

// The two interactive calculators never need the fund-specific scope manifest.
// Keep their original 39-route package's historical-data gate unchanged.
const allowed = new Set(allowedLinks);
export default function HeldCalculatorLink(props: ComponentProps<typeof Link>) {
  const { href, children, className } = props;
  const path = typeof href === "string" ? href : href.pathname ?? "";
  const destination = path.split(/[?#]/, 1)[0].replace(/\/+$/, "") || "/";
  if (process.env.NEXT_PUBLIC_FIXED_HELD_PREVIEW === "1" && path.startsWith("/") && !path.startsWith("//") && !allowed.has(destination)) {
    return <span className={className} aria-disabled="true">{children}<span className="ml-1 text-xs text-slate-500">（準備中）</span></span>;
  }
  return <Link {...props} />;
}
