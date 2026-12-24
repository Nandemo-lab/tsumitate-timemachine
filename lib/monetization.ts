import config from "@/config/monetization.json";

export type MonetizationCategory =
  | "securities_account"
  | "household_budget"
  | "asset_planning";

export type MonetizationSurface =
  | "ranking"
  | "guide"
  | "calculator_result";

export type MonetizationPlacement = "after_decision_support" | "after_result";

interface MonetizationOffer {
  id: string;
  category: MonetizationCategory;
  status: "disabled" | "enabled";
  label: string;
  href: string | null;
  termsSource: string | null;
  termsCheckedAt: string | null;
  ownerApprovedAt: string | null;
}

const offers = config.offers as MonetizationOffer[];

/**
 * An offer is never exposed from an environment variable alone. A future
 * integration needs a reviewed destination, recorded terms and explicit
 * OWNER approval in the versioned configuration.
 */
export function getApprovedMonetizationOffer(category: MonetizationCategory) {
  if (!config.globalEnabled) return null;
  const offer = offers.find((candidate) => candidate.category === category);
  if (
    !offer ||
    offer.status !== "enabled" ||
    !offer.href ||
    !offer.termsSource ||
    !offer.termsCheckedAt ||
    !offer.ownerApprovedAt
  ) {
    return null;
  }
  return offer;
}

export function getMonetizationReadiness() {
  return offers.map((offer) => ({
    id: offer.id,
    category: offer.category,
    enabled: Boolean(
      config.globalEnabled &&
      offer.status === "enabled" &&
      offer.href &&
      offer.termsSource &&
      offer.termsCheckedAt &&
      offer.ownerApprovedAt,
    ),
  }));
}
