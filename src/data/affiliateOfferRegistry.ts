/**
 * Publisher offer registry for /go/<slug> and /blog.
 * `model` and `payout` are internal only — never render them on public pages.
 * Add DOI offers here later without changing the /go redirect or blog components.
 */

import {
  CHEEKYCRUSH_TRACKING_URL,
  DIRTYDATING_TRACKING_URL,
  FETISHPARTNER_TRACKING_URL,
  FREMDGEHEN69_TRACKING_URL,
  FUCKFINDER_TRACKING_URL,
  GAYBLOOM_TRACKING_URL,
  GRANNY_HUNTER_TRACKING_URL,
  MANFINDER_TRACKING_URL,
  MILFFINDER_TRACKING_URL,
  NAUGHTYCHARM_TRACKING_URL,
  REAL_SEX_CLUB_TRACKING_URL,
  SINGLEFLIRT_TRACKING_URL,
  TRANS_DATE_TRACKING_URL,
} from "@/data/affiliateTracking";

export type OfferModel = "SOI" | "DOI";

/** ISO-style codes used by the 12 countries covered in the 2027 blog batch. */
export type OfferGeo =
  | "US"
  | "UK"
  | "CA"
  | "AU"
  | "DE"
  | "AT"
  | "FR"
  | "DK"
  | "NO"
  | "SE"
  | "FI"
  | "IT";

export type AffiliateOffer = {
  slug: string;
  name: string;
  model: OfferModel;
  geos: readonly OfferGeo[];
  /** Internal payout. Do not show on visitor-facing pages. */
  payout: string;
  baseUrl: string;
  category: string;
  bestFor: string;
  summary: string;
};

export const OFFER_GEO_LABELS: Record<OfferGeo, string> = {
  US: "United States",
  UK: "United Kingdom",
  CA: "Canada",
  AU: "Australia",
  DE: "Germany",
  AT: "Austria",
  FR: "France",
  DK: "Denmark",
  NO: "Norway",
  SE: "Sweden",
  FI: "Finland",
  IT: "Italy",
};

export const AFFILIATE_OFFERS: readonly AffiliateOffer[] = [
  {
    slug: "gaybloom",
    name: "GayBloom",
    model: "SOI",
    geos: ["US"],
    payout: "$2.80",
    baseUrl: GAYBLOOM_TRACKING_URL,
    category: "Gay dating",
    bestFor: "Gay men in the USA looking for a focused community",
    summary:
      "GayBloom is listed for adults in the United States who want gay dating with a clear community focus.",
  },
  {
    slug: "fremdgehen69",
    name: "Fremdgehen69",
    model: "SOI",
    geos: ["DE", "AT"],
    payout: "$4.73",
    baseUrl: FREMDGEHEN69_TRACKING_URL,
    category: "Casual dating",
    bestFor: "Adults in Germany and Austria comparing discreet casual dating",
    summary:
      "Fremdgehen69 is listed for adults in Germany and Austria who want discreet casual dating.",
  },
  {
    slug: "transdate",
    name: "TransDate",
    model: "SOI",
    geos: ["US", "UK", "CA", "AU", "DK"],
    payout: "$6.16",
    baseUrl: TRANS_DATE_TRACKING_URL,
    category: "Inclusive dating",
    bestFor: "Adults seeking trans-inclusive dating and social connections",
    summary:
      "TransDate is listed for adults who want an inclusive dating space with a trans-friendly community.",
  },
  {
    slug: "naughtycharm",
    name: "NaughtyCharm",
    model: "SOI",
    geos: ["US", "UK"],
    payout: "$2.80",
    baseUrl: NAUGHTYCHARM_TRACKING_URL,
    category: "Casual dating",
    bestFor: "Adults in the USA and UK who prefer discreet casual dating",
    summary:
      "NaughtyCharm is listed for adults in the United States and United Kingdom who want discreet casual chats.",
  },
  {
    slug: "manfinder",
    name: "Manfinder",
    model: "SOI",
    geos: ["US", "UK", "CA", "FR"],
    payout: "$5.22",
    baseUrl: MANFINDER_TRACKING_URL,
    category: "Gay dating",
    bestFor: "Men looking to meet other men",
    summary:
      "Manfinder is listed for adult men seeking gay dating and private messaging with other men.",
  },
  {
    slug: "cheekycrush",
    name: "CheekyCrush",
    model: "SOI",
    geos: ["US", "UK", "AU"],
    payout: "$2.80",
    baseUrl: CHEEKYCRUSH_TRACKING_URL,
    category: "Casual dating",
    bestFor: "Adults who want a lighter casual dating signup",
    summary:
      "CheekyCrush is listed for adults in the USA, UK, and Australia who want casual dating with a simple start.",
  },
  {
    slug: "fuckfinder",
    name: "FuckFinder",
    model: "SOI",
    geos: ["DK", "DE", "NO", "SE", "FI"],
    payout: "$7.70",
    baseUrl: FUCKFINDER_TRACKING_URL,
    category: "Casual dating",
    bestFor: "Adults in Germany and the Nordics comparing casual dating",
    summary:
      "FuckFinder is listed for adults in Germany, Denmark, Norway, Sweden, and Finland.",
  },
  {
    slug: "realsexclub",
    name: "RealSexClub",
    model: "SOI",
    geos: ["US", "CA", "UK", "AU", "DE", "FR"],
    payout: "$7.31",
    baseUrl: REAL_SEX_CLUB_TRACKING_URL,
    category: "Adult dating",
    bestFor: "Adults comparing broad adult dating and social listings",
    summary:
      "RealSexClub is listed for adults in several English- and European-language markets who want adult dating and social listings.",
  },
  {
    slug: "milffinder",
    name: "MilfFinder",
    model: "SOI",
    geos: ["US", "UK", "FR", "SE"],
    payout: "$6.27",
    baseUrl: MILFFINDER_TRACKING_URL,
    category: "Mature dating",
    bestFor: "Adults interested in mature dating preferences",
    summary:
      "MilfFinder is listed for adults who want mature dating with age-related preferences kept in a respectful frame.",
  },
  {
    slug: "grannyhunter",
    name: "Grannyhunter",
    model: "SOI",
    geos: ["US", "UK", "CA", "AU", "DE", "FR"],
    payout: "$4.52",
    baseUrl: GRANNY_HUNTER_TRACKING_URL,
    category: "Mature dating",
    bestFor: "Adults comparing mature dating options",
    summary:
      "Grannyhunter is listed for adults interested in mature dating and age-specific preferences.",
  },
  {
    slug: "singleflirt",
    name: "Singleflirt",
    model: "SOI",
    geos: ["US", "CA", "DE", "IT"],
    payout: "$6.71",
    baseUrl: SINGLEFLIRT_TRACKING_URL,
    category: "Online dating",
    bestFor: "Singles who want a lighter dating signup and nearby chat",
    summary:
      "Singleflirt is listed for adults in the USA, Canada, Germany, and Italy who want online dating with a quick start.",
  },
  {
    slug: "dirtydating",
    name: "DirtyDating",
    model: "SOI",
    geos: ["CA", "AU", "DE", "SE"],
    payout: "$4.41",
    baseUrl: DIRTYDATING_TRACKING_URL,
    category: "Casual dating",
    bestFor: "Adults in Canada, Australia, Germany, and Sweden comparing casual dating",
    summary:
      "DirtyDating is listed for adults in Canada, Australia, Germany, and Sweden.",
  },
  {
    slug: "fetishpartner",
    name: "FetishPartner",
    model: "SOI",
    geos: ["DE"],
    payout: "$4.05",
    baseUrl: FETISHPARTNER_TRACKING_URL,
    category: "Interest-based dating",
    bestFor: "Adults in Germany exploring connections around specific interests",
    summary:
      "FetishPartner is listed for adults in Germany who want interest-based adult dating.",
  },
];

const OFFER_BY_SLUG = new Map(
  AFFILIATE_OFFERS.map((offer) => [offer.slug, offer]),
);

export function getAffiliateOffer(slug: string): AffiliateOffer | undefined {
  return OFFER_BY_SLUG.get(slug.toLowerCase());
}

export function listAffiliateOffers(filter?: {
  model?: OfferModel;
  geo?: OfferGeo;
  slugs?: readonly string[];
}): AffiliateOffer[] {
  const wanted = filter?.slugs
    ? new Set(filter.slugs.map((slug) => slug.toLowerCase()))
    : null;

  return AFFILIATE_OFFERS.filter((offer) => {
    if (filter?.model && offer.model !== filter.model) return false;
    if (filter?.geo && !offer.geos.includes(filter.geo)) return false;
    if (wanted && !wanted.has(offer.slug)) return false;
    return true;
  });
}

export function formatOfferGeos(geos: readonly OfferGeo[]): string {
  return geos.map((geo) => OFFER_GEO_LABELS[geo]).join(", ");
}
