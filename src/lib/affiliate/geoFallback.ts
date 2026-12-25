/**
 * Country fallback offers for /go/[slug] when the clicked offer is not listed
 * for the visitor. Best offer first. UK in offer data is treated as GB.
 */

import {
  getAffiliateOffer,
  isMobileOnlyOffer,
} from "@/data/affiliateOfferRegistry";
import { normalizeAffiliateCountry } from "@/lib/affiliate/allowedCountries";

export const GEO_FALLBACK_OFFERS: Record<string, readonly string[]> = {
  US: ["wannahookup", "naughtycharm", "cheekycrush", "manfinder", "realsexclub"],
  GB: [
    "naughtycharm",
    "cheekycrush",
    "realsexclub",
    "milffinder",
    "secondmatchfinder",
  ],
  CA: ["realsexclub", "singleflirt", "dirtydating", "manfinder"],
  AU: ["gonaughty", "cheekycrush", "realsexclub", "dirtydating"],
  DE: ["fremdgehen69", "funchat", "fuckfinder", "realsexclub", "singleflirt"],
  AT: ["singlesoesterreich", "fremdgehen69", "funchat"],
  CH: ["funchat"],
  LI: ["funchat"],
  FR: ["realsexclub", "milffinder", "manfinder"],
  IT: ["singleflirt"],
  DK: ["fuckfinder", "transdate"],
  NO: ["fuckfinder"],
  SE: ["fuckfinder", "dirtydating", "milffinder"],
  FI: ["fuckfinder"],
  NL: ["erofantasie"],
  BE: ["erofantasie"],
  CZ: ["flirticzech"],
  PL: ["flirtwokolicy"],
  HU: ["kalandosvagyak"],
  PT: ["beijosquentes"],
};

const MOBILE_UA =
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|Tablet/i;

/** True for desktop browsers. Mobile and tablet user-agents return false. */
export function isDesktopUserAgent(
  userAgent: string | null | undefined,
): boolean {
  const ua = userAgent?.trim() ?? "";
  if (!ua) return false;
  return !MOBILE_UA.test(ua);
}

export function geoFallbackOffers(
  country: string | null | undefined,
): readonly string[] {
  const iso = normalizeAffiliateCountry(country);
  if (!iso) return [];
  return GEO_FALLBACK_OFFERS[iso] ?? [];
}

/** Mobile-only offers such as SecondMatchFinder are skipped on desktop. */
export function offerAllowedOnDevice(
  slug: string,
  userAgent: string | null | undefined,
): boolean {
  const offer = getAffiliateOffer(slug);
  if (!offer || !isMobileOnlyOffer(offer)) return true;
  return !isDesktopUserAgent(userAgent);
}

/**
 * First fallback slug for this country that can run on the visitor's device.
 * Returns null when the country has no fallback list.
 */
export function pickGeoFallbackOffer(
  country: string | null | undefined,
  userAgent: string | null | undefined,
): string | null {
  for (const slug of geoFallbackOffers(country)) {
    if (!offerAllowedOnDevice(slug, userAgent)) continue;
    return slug;
  }
  return null;
}

/** aff_sub4 value that marks a geo-rerouted click. */
export function geoReroutePlacement(
  originalPlacement: string | null | undefined,
): string {
  const placement = originalPlacement?.trim().toLowerCase() ?? "";
  return placement ? `${placement}-geo` : "geo";
}
