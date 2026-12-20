/**
 * Publisher offer registry for /go/<slug> and /blog.
 * `model`, `payout`, and daily caps are internal only — never render them on public pages.
 */

import {
  BEIJOSQUENTES_TRACKING_URL,
  CHEEKYCRUSH_TRACKING_URL,
  DIRTYDATING_TRACKING_URL,
  EROFANTASIE_TRACKING_URL,
  FETISHPARTNER_TRACKING_URL,
  FLIRTICZECH_TRACKING_URL,
  FLIRTWOKOLICY_TRACKING_URL,
  FREMDGEHEN69_TRACKING_URL,
  FUCKFINDER_TRACKING_URL,
  FUNCHAT_TRACKING_URL,
  GAYBLOOM_TRACKING_URL,
  GONOUGHTY_TRACKING_URL,
  GRANNY_HUNTER_TRACKING_URL,
  KALANDOSVAGYAK_TRACKING_URL,
  MANFINDER_TRACKING_URL,
  MILFFINDER_TRACKING_URL,
  MILFFINDR_UK_TRACKING_URL,
  NAUGHTYCHARM_TRACKING_URL,
  REAL_SEX_CLUB_TRACKING_URL,
  SECONDMATCHFINDER_TRACKING_URL,
  SINGLEFLIRT_TRACKING_URL,
  SINGLESOESTERREICH_TRACKING_URL,
  TRANS_DATE_TRACKING_URL,
  WANNAHOOKUP_TRACKING_URL,
} from "@/data/affiliateTracking";

export type OfferModel = "SOI" | "DOI";
export type OfferStatus = "active" | "paused";
export type OfferDevice = "mobile" | "desktop" | "tablet";

/** ISO-style codes used by the 2027 blog batches. */
export type OfferGeo =
  | "US"
  | "UK"
  | "CA"
  | "AU"
  | "DE"
  | "AT"
  | "CH"
  | "LI"
  | "FR"
  | "DK"
  | "NO"
  | "SE"
  | "FI"
  | "IT"
  | "BE"
  | "NL"
  | "CZ"
  | "PL"
  | "HU"
  | "PT";

export type AffiliateOffer = {
  slug: string;
  name: string;
  model: OfferModel;
  status: OfferStatus;
  geos: readonly OfferGeo[];
  devices: readonly OfferDevice[];
  /** Internal payout. Do not show on visitor-facing pages. */
  payout?: string;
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
  CH: "Switzerland",
  LI: "Liechtenstein",
  FR: "France",
  DK: "Denmark",
  NO: "Norway",
  SE: "Sweden",
  FI: "Finland",
  IT: "Italy",
  BE: "Belgium",
  NL: "Netherlands",
  CZ: "Czechia",
  PL: "Poland",
  HU: "Hungary",
  PT: "Portugal",
};

const ALL_DEVICES: readonly OfferDevice[] = ["mobile", "desktop", "tablet"];
const MOBILE_DESKTOP: readonly OfferDevice[] = ["mobile", "desktop"];

export const AFFILIATE_OFFERS: readonly AffiliateOffer[] = [
  {
    slug: "gaybloom",
    name: "GayBloom",
    model: "SOI",
    status: "active",
    geos: ["US"],
    devices: ALL_DEVICES,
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
    status: "active",
    geos: ["DE", "AT"],
    devices: ALL_DEVICES,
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
    status: "active",
    geos: ["US", "UK", "CA", "AU", "DK"],
    devices: ALL_DEVICES,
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
    status: "active",
    geos: ["US", "UK"],
    devices: ALL_DEVICES,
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
    status: "active",
    geos: ["US", "UK", "CA", "FR"],
    devices: ALL_DEVICES,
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
    status: "active",
    geos: ["US", "UK", "AU"],
    devices: ALL_DEVICES,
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
    status: "active",
    geos: ["DK", "DE", "NO", "SE", "FI"],
    devices: ALL_DEVICES,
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
    status: "active",
    geos: ["US", "CA", "UK", "AU", "DE", "FR"],
    devices: ALL_DEVICES,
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
    status: "active",
    geos: ["US", "UK", "FR", "SE"],
    devices: ALL_DEVICES,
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
    status: "active",
    geos: ["US", "UK", "CA", "AU", "DE", "FR"],
    devices: ALL_DEVICES,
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
    status: "active",
    geos: ["US", "CA", "DE", "IT"],
    devices: ALL_DEVICES,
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
    status: "active",
    geos: ["CA", "AU", "DE", "SE"],
    devices: ALL_DEVICES,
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
    status: "active",
    geos: ["DE"],
    devices: ALL_DEVICES,
    payout: "$4.05",
    baseUrl: FETISHPARTNER_TRACKING_URL,
    category: "Interest-based dating",
    bestFor: "Adults in Germany exploring connections around specific interests",
    summary:
      "FetishPartner is listed for adults in Germany who want interest-based adult dating.",
  },
  {
    slug: "wannahookup",
    name: "WannaHookup",
    model: "DOI",
    status: "active",
    geos: ["US"],
    devices: ALL_DEVICES,
    baseUrl: WANNAHOOKUP_TRACKING_URL,
    category: "Casual dating",
    bestFor: "US adults comparing another casual dating signup",
    summary:
      "WannaHookup is listed for adults in the United States who want casual dating with a straightforward start.",
  },
  {
    slug: "gonaughty",
    name: "GoNaughty",
    model: "DOI",
    status: "active",
    geos: ["AU"],
    devices: ALL_DEVICES,
    baseUrl: GONOUGHTY_TRACKING_URL,
    category: "Casual dating",
    bestFor: "Australian adults comparing casual dating",
    summary:
      "GoNaughty is listed for adults in Australia who want casual dating with a local shortlist.",
  },
  {
    slug: "funchat",
    name: "Fun-Chat",
    model: "DOI",
    status: "active",
    geos: ["DE", "AT", "CH", "LI"],
    devices: MOBILE_DESKTOP,
    baseUrl: FUNCHAT_TRACKING_URL,
    category: "Casual dating",
    bestFor: "Adults in Germany, Austria, Switzerland, and Liechtenstein",
    summary:
      "Fun-Chat is listed for adults in Germany, Austria, Switzerland, and Liechtenstein.",
  },
  {
    slug: "singlesoesterreich",
    name: "SinglesÖsterreich",
    model: "DOI",
    status: "active",
    geos: ["AT"],
    devices: MOBILE_DESKTOP,
    baseUrl: SINGLESOESTERREICH_TRACKING_URL,
    category: "Online dating",
    bestFor: "Adults in Austria looking for a local dating start",
    summary:
      "SinglesÖsterreich is listed for adults in Austria who want a local online dating option.",
  },
  {
    slug: "milffindr-uk",
    name: "Milffindr",
    model: "DOI",
    status: "active",
    geos: ["UK"],
    devices: MOBILE_DESKTOP,
    baseUrl: MILFFINDR_UK_TRACKING_URL,
    category: "Mature dating",
    bestFor: "UK adults comparing mature dating",
    summary:
      "Milffindr is listed for adults in the United Kingdom who want mature dating with a respectful tone.",
  },
  {
    slug: "secondmatchfinder",
    name: "SecondMatchFinder",
    model: "DOI",
    status: "active",
    geos: ["UK"],
    devices: ["mobile"],
    baseUrl: SECONDMATCHFINDER_TRACKING_URL,
    category: "Casual dating",
    bestFor: "UK adults browsing casual dating on a phone",
    summary:
      "SecondMatchFinder is listed for adults in the United Kingdom and is available on mobile only.",
  },
  {
    slug: "erofantasie",
    name: "EroFantasie",
    model: "DOI",
    status: "active",
    geos: ["BE", "NL"],
    devices: MOBILE_DESKTOP,
    baseUrl: EROFANTASIE_TRACKING_URL,
    category: "Adult dating",
    bestFor: "Adults in Belgium and the Netherlands",
    summary:
      "EroFantasie is listed for adults in Belgium and the Netherlands.",
  },
  {
    slug: "flirticzech",
    name: "FlirtiCzech",
    model: "DOI",
    status: "active",
    geos: ["CZ"],
    devices: ALL_DEVICES,
    baseUrl: FLIRTICZECH_TRACKING_URL,
    category: "Casual dating",
    bestFor: "Adults in Czechia comparing local dating",
    summary:
      "FlirtiCzech is listed for adults in Czechia.",
  },
  {
    slug: "flirtwokolicy",
    name: "FlirtWokolicy",
    model: "DOI",
    status: "active",
    geos: ["PL"],
    devices: ALL_DEVICES,
    baseUrl: FLIRTWOKOLICY_TRACKING_URL,
    category: "Casual dating",
    bestFor: "Adults in Poland comparing local dating",
    summary:
      "FlirtWokolicy is listed for adults in Poland.",
  },
  {
    slug: "kalandosvagyak",
    name: "KalandosVagyak",
    model: "DOI",
    status: "active",
    geos: ["HU"],
    devices: ALL_DEVICES,
    baseUrl: KALANDOSVAGYAK_TRACKING_URL,
    category: "Casual dating",
    bestFor: "Adults in Hungary comparing local dating",
    summary:
      "KalandosVagyak is listed for adults in Hungary.",
  },
  {
    slug: "beijosquentes",
    name: "BeijosQuentes",
    model: "DOI",
    status: "active",
    geos: ["PT"],
    devices: ALL_DEVICES,
    baseUrl: BEIJOSQUENTES_TRACKING_URL,
    category: "Online dating",
    bestFor: "Adults in Portugal comparing local dating",
    summary:
      "BeijosQuentes is listed for adults in Portugal.",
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
  includeInactive?: boolean;
}): AffiliateOffer[] {
  const wanted = filter?.slugs
    ? new Set(filter.slugs.map((slug) => slug.toLowerCase()))
    : null;

  return AFFILIATE_OFFERS.filter((offer) => {
    if (!filter?.includeInactive && offer.status !== "active") return false;
    if (filter?.model && offer.model !== filter.model) return false;
    if (filter?.geo && !offer.geos.includes(filter.geo)) return false;
    if (wanted && !wanted.has(offer.slug)) return false;
    return true;
  });
}

export function formatOfferGeos(geos: readonly OfferGeo[]): string {
  return geos.map((geo) => OFFER_GEO_LABELS[geo]).join(", ");
}

export function isMobileOnlyOffer(offer: AffiliateOffer): boolean {
  return offer.devices.length === 1 && offer.devices[0] === "mobile";
}

/** Prefer a single overlapping geo so /go links can pass country=au or country=se. */
export function blogClickCountry(
  offer: AffiliateOffer,
  postGeos: readonly OfferGeo[],
): string | undefined {
  const overlap = offer.geos.filter((geo) => postGeos.includes(geo));
  if (overlap.length === 1) return overlap[0].toLowerCase();
  if (postGeos.length === 1) return postGeos[0].toLowerCase();
  return overlap[0]?.toLowerCase();
}

export function postGeoBadges(
  offer: AffiliateOffer,
  postGeos: readonly OfferGeo[],
): OfferGeo[] {
  const overlap = offer.geos.filter((geo) => postGeos.includes(geo));
  return overlap.length > 0 ? overlap : [...offer.geos];
}
