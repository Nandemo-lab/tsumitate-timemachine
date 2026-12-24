"use client";

import { getApprovedMonetizationOffer, type MonetizationCategory, type MonetizationPlacement, type MonetizationSurface } from "@/lib/monetization";
import { trackPartnerOutbound } from "@/lib/analytics";

interface Props {
  category: MonetizationCategory;
  surface: MonetizationSurface;
  placement: MonetizationPlacement;
}

/**
 * Deliberately renders nothing until every release gate in
 * config/monetization.json is recorded. This lets pages declare the intended
 * context without shipping an unapproved advertisement or destination.
 */
export default function PartnerOfferSlot({ category, surface, placement }: Props) {
  const offer = getApprovedMonetizationOffer(category);
  if (!offer) return null;

  return (
    <aside className="border-y border-[#D9E3E8] py-4" aria-label="広告・紹介リンク">
      <p className="text-[11px] font-bold text-slate-500">広告・紹介リンク</p>
      <a
        href={offer.href!}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-[#236B8E] underline underline-offset-4"
        onClick={() => trackPartnerOutbound({ partner_id: offer.id, surface, placement })}
      >
        {offer.label}の公式条件を確認する
      </a>
      <p className="mt-2 text-xs leading-relaxed text-slate-500">申込みや特定商品の購入を勧める表示ではありません。費用・対象商品・利用条件はリンク先の公式情報で確認してください。</p>
    </aside>
  );
}
