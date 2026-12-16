/**
 * Canonical niche + country-hub availability for SEO templates.
 * Derived from live country inventories (not offerLandingData placeholders).
 * LitLatinz / Dreamz / Pridepair / SexyFans omitted.
 */

export type SeoNiche =
  | "milf"
  | "granny"
  | "gay"
  | "trans"
  | "fetish"
  | "hookup";

export type HubCountrySlug =
  | "usa"
  | "uk"
  | "canada"
  | "australia"
  | "germany"
  | "france"
  | "denmark";

export type SeoOfferRecord = {
  slug: string;
  name: string;
  niches: SeoNiche[];
  /** English country hubs where the offer appears in inventory / hub shortlist. */
  countries: HubCountrySlug[];
};

/** Mature-adjacent pool: milf ↔ granny ↔ mature hookup. */
export const MATURE_ADJACENT_SLUGS = [
  "milffinder",
  "grannyhunter",
  "realsexclub",
  "cheekycrush",
] as const;

/** Pure hookup pool (no milf/granny/gay/trans/fetish brands). */
export const HOOKUP_SLUGS = [
  "cheekycrush",
  "naughtycharm",
  "dirtydating",
  "fuckfinder",
  "fremdgehen69",
  "gonaughty",
  "realsexclub",
  "singleflirt",
  "wannahookup",
] as const;

export const SEO_OFFERS: Record<string, SeoOfferRecord> = {
  milffinder: {
    slug: "milffinder",
    name: "MilfFinder",
    niches: ["milf"],
    countries: ["usa", "uk", "canada", "australia"],
  },
  grannyhunter: {
    slug: "grannyhunter",
    name: "Grannyhunter",
    niches: ["granny"],
    countries: ["usa", "uk", "canada", "australia", "germany", "france", "denmark"],
  },
  manfinder: {
    slug: "manfinder",
    name: "Manfinder",
    niches: ["gay"],
    countries: ["usa", "canada", "australia", "germany", "france", "denmark"],
  },
  gaybloom: {
    slug: "gaybloom",
    name: "GayBloom",
    niches: ["gay"],
    countries: ["usa"],
  },
  transdate: {
    slug: "transdate",
    name: "TransDate",
    niches: ["trans"],
    countries: ["usa", "uk", "canada", "australia", "germany", "denmark"],
  },
  fetishpartner: {
    slug: "fetishpartner",
    name: "FetishPartner",
    niches: ["fetish"],
    countries: ["canada", "australia", "germany", "france", "denmark"],
  },
  cheekycrush: {
    slug: "cheekycrush",
    name: "CheekyCrush",
    niches: ["hookup"],
    countries: ["usa", "uk", "australia"],
  },
  naughtycharm: {
    slug: "naughtycharm",
    name: "NaughtyCharm",
    niches: ["hookup"],
    countries: ["usa"],
  },
  dirtydating: {
    slug: "dirtydating",
    name: "DirtyDating",
    niches: ["hookup"],
    countries: ["germany", "canada", "australia", "denmark"],
  },
  fuckfinder: {
    slug: "fuckfinder",
    name: "FuckFinder",
    niches: ["hookup"],
    countries: ["germany", "canada", "australia", "denmark"],
  },
  fremdgehen69: {
    slug: "fremdgehen69",
    name: "Fremdgehen69",
    niches: ["hookup"],
    countries: ["germany"],
  },
  gonaughty: {
    slug: "gonaughty",
    name: "GoNaughty",
    niches: ["hookup"],
    countries: ["australia"],
  },
  realsexclub: {
    slug: "realsexclub",
    name: "RealSexClub",
    niches: ["hookup"],
    countries: ["usa", "uk", "canada", "australia", "germany", "france", "denmark"],
  },
  singleflirt: {
    slug: "singleflirt",
    name: "Singleflirt",
    niches: ["hookup"],
    countries: ["canada"],
  },
  wannahookup: {
    slug: "wannahookup",
    name: "WannaHookup",
    niches: ["hookup"],
    countries: ["usa"],
  },
};

export const HUB_COUNTRY_LABELS: Record<HubCountrySlug, string> = {
  usa: "United States",
  uk: "United Kingdom",
  canada: "Canada",
  australia: "Australia",
  germany: "Germany",
  france: "France",
  denmark: "Denmark",
};

export function getSeoOffer(slug: string): SeoOfferRecord | undefined {
  return SEO_OFFERS[slug];
}

export function formatCountryList(countries: HubCountrySlug[]): string {
  return countries.map((c) => HUB_COUNTRY_LABELS[c]).join(", ");
}

/** Offers from a pool that share ≥1 country with the subject; excludes subject. Cap at `limit` (default 5). */
export function pickAlternatives(
  subjectSlug: string,
  pool: readonly string[],
  limit = 5,
): SeoOfferRecord[] {
  const subject = SEO_OFFERS[subjectSlug];
  if (!subject) return [];
  const subjectCountries = new Set(subject.countries);
  const out: SeoOfferRecord[] = [];
  for (const slug of pool) {
    if (slug === subjectSlug) continue;
    const offer = SEO_OFFERS[slug];
    if (!offer) continue;
    if (!offer.countries.some((c) => subjectCountries.has(c))) continue;
    out.push(offer);
    if (out.length >= limit) break;
  }
  return out;
}

/** Preferred review URL for an offer (USA first when available). */
export function preferredReviewHref(slug: string): string | null {
  const offer = SEO_OFFERS[slug];
  if (!offer) return null;
  if (offer.countries.includes("usa")) {
    if (slug === "gaybloom") return "/usa/gaybloom";
    return `/usa/${slug}-review`;
  }
  const hub = offer.countries[0];
  return hub ? `/${hub}/${slug}-review` : null;
}
