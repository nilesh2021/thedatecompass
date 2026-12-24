import { getAffiliateOffer } from "@/data/affiliateOfferRegistry";
import { australiaOffers } from "@/data/countries/australia";
import { canadaOffers } from "@/data/countries/canada";
import { denmarkOffers } from "@/data/countries/denmark";
import { franceOffers } from "@/data/countries/france";
import { ukOffers } from "@/data/countries/uk";
import { fetishPartnerCountryPages } from "@/data/fetishPartnerCountryPages";
import { fuckFinderCountryPages } from "@/data/fuckFinderCountryPages";
import { germanyOffers } from "@/data/germanyOffers";
import { manfinderCountryPages } from "@/data/manfinderCountryPages";
import { realSexClubCountryPages } from "@/data/realSexClubCountryPages";
import { SEO_OFFERS } from "@/data/seo/offerRegistry";
import { usaOffers } from "@/data/usaOffers";
import { normalizeAffiliateCountry } from "@/lib/affiliate/allowedCountries";

const HUB_TO_ISO: Record<string, readonly string[]> = {
  usa: ["US"],
  uk: ["GB"],
  canada: ["CA"],
  australia: ["AU"],
  germany: ["DE", "AT"],
  france: ["FR"],
  denmark: ["DK"],
};

const GO_SUFFIX_TO_ISO: Record<string, string> = {
  us: "US",
  uk: "GB",
  ca: "CA",
  au: "AU",
  nz: "NZ",
  ie: "IE",
  de: "DE",
  at: "AT",
  ch: "CH",
  fr: "FR",
  be: "BE",
  nl: "NL",
  it: "IT",
  dk: "DK",
  no: "NO",
  se: "SE",
  fi: "FI",
  cz: "CZ",
  hu: "HU",
  pt: "PT",
};

function addIso(target: Set<string>, code: string | null | undefined) {
  const iso = normalizeAffiliateCountry(code);
  if (iso) target.add(iso);
}

function addHubCountries(target: Set<string>, hubs: readonly string[]) {
  for (const hub of hubs) {
    for (const iso of HUB_TO_ISO[hub] ?? []) {
      target.add(iso);
    }
  }
}

function inventoryHasSlug(
  offers: ReadonlyArray<{ slug?: string }>,
  slug: string,
): boolean {
  return offers.some((offer) => offer.slug === slug);
}

function countrySlugSuffix(slug: string): string | null {
  const match = slug.match(/-([a-z]{2})$/);
  return match?.[1] ?? null;
}

function baseOfferSlug(slug: string): string {
  if (getAffiliateOffer(slug)) return slug;
  const suffix = countrySlugSuffix(slug);
  if (!suffix) return slug;
  const base = slug.slice(0, -(suffix.length + 1));
  return getAffiliateOffer(base) ? base : slug;
}

/**
 * ISO countries this /go slug is listed for, or null when offer data has no
 * country list. UK in offer data is treated as GB.
 */
export function offerAcceptedCountries(slug: string): Set<string> | null {
  const key = slug.toLowerCase();
  const accepted = new Set<string>();
  const suffix = countrySlugSuffix(key);
  const suffixIso = suffix ? GO_SUFFIX_TO_ISO[suffix] : undefined;

  // Country landing slugs such as fuckfinder-ca are listed for that market.
  if (suffixIso && !getAffiliateOffer(key)) {
    accepted.add(suffixIso);
  }

  const offerSlug = baseOfferSlug(key);
  const registry = getAffiliateOffer(offerSlug);
  if (registry?.geos.length) {
    for (const geo of registry.geos) addIso(accepted, geo);
  }

  const seo = SEO_OFFERS[offerSlug];
  if (seo?.countries.length) {
    addHubCountries(accepted, seo.countries);
  }

  if (inventoryHasSlug(usaOffers, offerSlug)) accepted.add("US");
  if (inventoryHasSlug(ukOffers, offerSlug)) accepted.add("GB");
  if (inventoryHasSlug(canadaOffers, offerSlug)) accepted.add("CA");
  if (inventoryHasSlug(australiaOffers, offerSlug)) accepted.add("AU");
  if (inventoryHasSlug(germanyOffers, offerSlug)) {
    accepted.add("DE");
    accepted.add("AT");
  }
  if (inventoryHasSlug(franceOffers, offerSlug)) accepted.add("FR");
  if (inventoryHasSlug(denmarkOffers, offerSlug)) accepted.add("DK");

  for (const page of [
    ...fuckFinderCountryPages,
    ...manfinderCountryPages,
    ...fetishPartnerCountryPages,
    ...realSexClubCountryPages,
  ]) {
    if (page.goSlug === key || page.goSlug.startsWith(`${offerSlug}-`)) {
      const pageSuffix = countrySlugSuffix(page.goSlug);
      const iso = pageSuffix ? GO_SUFFIX_TO_ISO[pageSuffix] : undefined;
      if (iso) accepted.add(iso);
    }
  }

  return accepted.size > 0 ? accepted : null;
}

export function offerAcceptsCountry(
  slug: string,
  country: string,
): boolean {
  const accepted = offerAcceptedCountries(slug);
  if (!accepted) return true;
  const iso = normalizeAffiliateCountry(country);
  return Boolean(iso && accepted.has(iso));
}
