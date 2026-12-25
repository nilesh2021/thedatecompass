import {
  australiaGoDestinations,
  beijosquentesGoDestinations,
  canadaGoDestinations,
  denmarkGoDestinations,
  fetishPartnerCountryDestinations,
  franceGoDestinations,
  fuckFinderCountryDestinations,
  germanyGoDestinations,
  hookupfinderGoDestinations,
  horucisusedGoDestinations,
  manfinderCountryDestinations,
  realSexClubCountryDestinations,
  singleflirtGoDestinations,
  sinpartyGoDestinations,
  ukGoDestinations,
  usaGoDestinations,
  wannahookupGoDestinations,
} from "@/data/goDestinations";
import { extraGoDestinations } from "@/data/extraGoDestinations";
import { getAffiliateOffer } from "@/data/affiliateOfferRegistry";

const GO_DESTINATION_MAPS: readonly Record<string, string>[] = [
  extraGoDestinations,
  beijosquentesGoDestinations,
  hookupfinderGoDestinations,
  horucisusedGoDestinations,
  wannahookupGoDestinations,
  sinpartyGoDestinations,
  singleflirtGoDestinations,
  usaGoDestinations,
  germanyGoDestinations,
  franceGoDestinations,
  canadaGoDestinations,
  australiaGoDestinations,
  ukGoDestinations,
  denmarkGoDestinations,
  fetishPartnerCountryDestinations,
  fuckFinderCountryDestinations,
  manfinderCountryDestinations,
  realSexClubCountryDestinations,
];

/** Lowercase slug → outbound affiliate URL, or undefined if not registered. */
export function lookupGoDestination(slug: string): string | undefined {
  const key = slug.toLowerCase();
  const registryOffer = getAffiliateOffer(key);
  if (registryOffer?.status === "active" && registryOffer.baseUrl) {
    return registryOffer.baseUrl;
  }
  for (const map of GO_DESTINATION_MAPS) {
    const value = map[key];
    if (value) return value;
  }
  return undefined;
}

/** All slugs that resolve via lookupGoDestination (for audits). */
export function listRegisteredGoSlugs(): string[] {
  const slugs = new Set<string>();
  for (const map of GO_DESTINATION_MAPS) {
    for (const key of Object.keys(map)) {
      slugs.add(key);
    }
  }
  for (const offer of [
    "wannahookup",
    "gonaughty",
    "funchat",
    "singlesoesterreich",
    "milffindr-uk",
    "secondmatchfinder",
    "erofantasie",
    "flirticzech",
    "flirtwokolicy",
    "kalandosvagyak",
    "beijosquentes",
  ]) {
    slugs.add(offer);
  }
  return Array.from(slugs).sort();
}