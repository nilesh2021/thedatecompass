import { fuckFinderCountryDestinations } from "@/data/fuckFinderCountryPages";
import { manfinderCountryDestinations } from "@/data/manfinderCountryPages";
import { fetishPartnerCountryDestinations } from "@/data/fetishPartnerCountryPages";
import { realSexClubCountryDestinations } from "@/data/realSexClubCountryPages";
import { australiaGoDestinations } from "@/data/countries/australia";
import { canadaGoDestinations } from "@/data/countries/canada";
import { denmarkGoDestinations } from "@/data/countries/denmark";
import { franceGoDestinations } from "@/data/countries/france";
import { ukGoDestinations } from "@/data/countries/uk";
import { germanyGoDestinations } from "@/data/germanyOffers";
import { beijosquentesGoDestinations } from "@/data/beijosquentesOffers";
import { hookupfinderGoDestinations } from "@/data/hookupfinderOffers";
import { horucisusedGoDestinations } from "@/data/horucisusedOffers";
import { wannahookupGoDestinations } from "@/data/wannahookupOffers";
import { sinpartyGoDestinations } from "@/data/sinpartyOffers";
import { singleflirtGoDestinations } from "@/data/singleflirtOffers";
import { usaGoDestinations } from "@/data/usaOffers";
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