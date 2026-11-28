/**
 * Canada country offer configuration.
 * Inventory ordered by Offer Master priority for Canada.
 * SexyFans / WannaHookup omitted — no real affiliate URL exists in project data.
 */

import {
  DIRTYDATING_TRACKING_URL,
  FETISHPARTNER_TRACKING_URL,
  FUCKFINDER_TRACKING_URL,
  GRANNY_HUNTER_TRACKING_URL,
  MANFINDER_TRACKING_URL,
  MILFFINDER_TRACKING_URL,
  REAL_SEX_CLUB_TRACKING_URL,
  SINGLEFLIRT_TRACKING_URL,
  TRANS_DATE_TRACKING_URL,
} from "@/data/affiliateTracking";
import { getOfferAdultImage, getOfferVisuals } from "@/data/adultOfferImages";
import { getGoHref } from "@/lib/affiliateUrl";

export type CanadaOffer = {
  name: string;
  slug: string;
  category: string;
  featured?: boolean;
  description: string;
  keyFocus: string;
  badge: string;
  mark: string;
  accent: string;
  image: string;
  imageAlt: string;
  href: string;
  tags: string[];
  points: string[];
  buttonText: string;
  country: "Canada";
  affiliateLink: string;
  reviewReady: boolean;
  priceNote: string;
  privacyNote: string;
  rating: number | null;
  /** Optional on-site guide. Used instead of the review link. */
  guideHref?: string;
  guideLabel?: string;
};

export const CANADA_PAGE_LAST_UPDATED = {
  label: "October 2026",
  iso: "2026-10-23",
};

const URLS = {
  transdate: TRANS_DATE_TRACKING_URL,
  fuckfinder: FUCKFINDER_TRACKING_URL,
  realsexclub: REAL_SEX_CLUB_TRACKING_URL,
  dirtydating: DIRTYDATING_TRACKING_URL,
  grannyhunter: GRANNY_HUNTER_TRACKING_URL,
  manfinder: MANFINDER_TRACKING_URL,
  milffinder: MILFFINDER_TRACKING_URL,
  fetishpartner: FETISHPARTNER_TRACKING_URL,
  singleflirt: SINGLEFLIRT_TRACKING_URL,
} as const;

export const canadaGoDestinations: Record<string, string> = {
  ...URLS,
  // Canada-only tracker for /canada/fetishpartner. Do not reuse this slug in other countries.
  "fetishpartner-ca": URLS.fetishpartner,
};

export const CANADA_REVIEW_SLUGS: readonly string[] = Object.keys(URLS);

export function getCanadaGoHref(slug: string): string {
  return getGoHref(slug, { country: "canada" });
}

export function getCanadaReviewHref(offer: Pick<CanadaOffer, "slug">): string | null {
  const entry = canadaOffers.find((item) => item.slug === offer.slug);
  if (!entry?.reviewReady) return null;
  return `/canada/${offer.slug}-review`;
}

const PRICE_NOTE = "See provider site";
const PRIVACY_NOTE = "See provider privacy policy";

function row(
  slug: keyof typeof URLS,
  name: string,
  category: string,
  description: string,
  keyFocus: string,
  imageAlt: string,
  mark: string,
): CanadaOffer {
  return {
    name,
    slug,
    category,
    description,
    keyFocus,
    badge: "Listed for Canada",
    mark,
    accent: "from-[#E83E9B] via-[#C8326D] to-[#8C1D4D]",
    image: getOfferAdultImage(slug),
    imageAlt,
    href: getCanadaGoHref(slug),
    affiliateLink: URLS[slug],
    reviewReady: false,
    tags: [category, "Adults 18+", "Canada"],
    buttonText: `Visit ${name}`,
    points: [description],
    country: "Canada",
    // TODO: Replace with verified pricing when available.
    priceNote: PRICE_NOTE,
    // TODO: Replace with verified privacy features when available.
    privacyNote: PRIVACY_NOTE,
    // TODO: Add a verified rating when available. Do not invent scores.
    // TODO: Set reviewReady true only after this listing has real review content.
    rating: null,
  };
}

export const canadaOffers: CanadaOffer[] = [
  row("transdate", "TransDate", "Trans dating", "A dating option for people interested in transgender and inclusive connections.", "Transgender and inclusive connections", "TransDate logo – inclusive dating site in Canada", "T"),
  row("fuckfinder", "FuckFinder", "Casual dating", "An adult dating option for casual encounters and direct connections.", "Casual encounters and direct connections", "FuckFinder logo – adult dating site in Canada", "F"),
  row("realsexclub", "RealSexClub", "Adult dating", "An adult social and dating option for people looking for direct connections.", "Direct adult social and dating connections", "RealSexClub logo – adult dating site in Canada", "R"),
  row("dirtydating", "DirtyDating", "Casual dating", "A casual adult dating option for people interested in meeting new connections.", "Casual adult dating and new connections", "DirtyDating logo – adult dating site in Canada", "D"),
  row("grannyhunter", "Grannyhunter", "Mature dating", "An adult dating option focused on mature connections and age-specific preferences.", "Mature connections and age-specific preferences", "Grannyhunter logo – mature dating site in Canada", "G"),
  row("manfinder", "Manfinder", "Gay Dating", "A dating and social platform for men looking to meet and connect with other men.", "Men looking to meet and connect with other men", "Manfinder logo – gay dating site in Canada", "M"),
  row("milffinder", "MilfFinder", "Mature dating", "An adult dating option for mature singles interested in genuine conversations and chemistry.", "Mature singles and genuine conversations", "MilfFinder logo – mature dating site in Canada", "M"),
  row("fetishpartner", "FetishPartner", "Adult social", "An adult-focused platform for exploring connections around specific interests.", "Connections around specific adult interests", "FetishPartner logo – adult dating site in Canada", "F"),
];

const fetishPartnerCanada = canadaOffers.find((offer) => offer.slug === "fetishpartner");
if (fetishPartnerCanada) {
  fetishPartnerCanada.guideHref = "/canada/fetishpartner";
  fetishPartnerCanada.guideLabel = "Learn more";
}

const fuckFinderCanada = canadaOffers.find((offer) => offer.slug === "fuckfinder");
if (fuckFinderCanada) {
  fuckFinderCanada.guideHref = "/canada/fuckfinder";
  fuckFinderCanada.guideLabel = "Learn more";
}

const manfinderCanada = canadaOffers.find((offer) => offer.slug === "manfinder");
if (manfinderCanada) {
  manfinderCanada.guideHref = "/canada/manfinder";
  manfinderCanada.guideLabel = "Learn more";
}

/** Shortlist shown on /canada only (cards, table, closing CTA). Full inventory stays in canadaOffers. */
const canadaHubSlugs = ["fuckfinder", "realsexclub", "singleflirt"] as const;

const singleflirtCanadaHub = row(
  "singleflirt",
  "Singleflirt",
  "Online dating",
  "An online dating option for meeting singles and starting flirty conversations in a relaxed setting.",
  "General online dating and light flirting",
  "Singleflirt logo – online dating site in Canada",
  "S",
);

function buildCanadaHubOffers(): CanadaOffer[] {
  const bySlug = new Map(canadaOffers.map((offer) => [offer.slug, offer]));
  return canadaHubSlugs.map((slug) => {
    const base =
      slug === "singleflirt" ? singleflirtCanadaHub : bySlug.get(slug);
    if (!base) throw new Error(`Missing Canada hub offer: ${slug}`);
  return {
    ...base,
    image: getOfferVisuals(slug).portrait,
    featured: slug === "fuckfinder" ? true : undefined,
  };
  });
}

export const canadaHubOffers: CanadaOffer[] = buildCanadaHubOffers();

/** FAQ copy aligned with the /canada hub shortlist. */
export const canadaHubFaqs = [
  {
    question: "Is adult dating legal in Canada?",
    answer:
      "Adults aged 18 or over may use dating platforms in Canada. Each provider sets its own terms, age checks, and eligibility rules. Confirm those details on the destination site before you register.",
  },
  {
    question: "Are these sites safe and discreet?",
    answer:
      "Safety and privacy tools differ by provider. Review each site’s privacy policy, profile visibility settings, and reporting tools before you create an account. TheDateCompass does not operate these platforms or host member profiles.",
  },
  {
    question: "Are there free options?",
    answer:
      "Signup rules, free features, and paid memberships are set by each provider and can change. TheDateCompass does not publish prices here. Check the destination site for current terms before you join.",
  },
  {
    question: "Which site is best for casual dating?",
    answer:
      "FuckFinder and RealSexClub are listed on this page for casual and direct adult dating. Compare their descriptions, then visit the provider site to confirm whether it matches what you want.",
  },
  {
    question: "How do I protect my privacy?",
    answer:
      "Use the privacy and blocking tools on the provider site, avoid sharing sensitive personal or financial details with new contacts, and read the provider’s privacy policy before you sign up.",
  },
  {
    question: "How does TheDateCompass choose which sites to list?",
    answer:
      "We list third-party platforms with a Canada focus by category, publicly described features, and ease of comparison. We may earn a commission from some links. That does not mean every site is right for every visitor.",
  },
];

export const canadaFaqs = [
  {
    question: "Is adult dating legal in Canada?",
    answer:
      "Adults aged 18 or over may use dating platforms in Canada. Each provider sets its own terms, age checks, and eligibility rules. Confirm those details on the destination site before you register.",
  },
  {
    question: "Are these sites safe and discreet?",
    answer:
      "Safety and privacy tools differ by provider. Review each site’s privacy policy, profile visibility settings, and reporting tools before you create an account. TheDateCompass does not operate these platforms or host member profiles.",
  },
  {
    question: "Are there free options?",
    answer:
      "Signup rules, free features, and paid memberships are set by each provider and can change. TheDateCompass does not publish prices here. Check the destination site for current terms before you join.",
  },
  {
    question: "Which site is best for casual dating?",
    answer:
      "DirtyDating and FuckFinder are listed in the casual dating category on this page. Compare their descriptions, then visit the provider site to confirm whether it matches what you want.",
  },
  {
    question: "How do I protect my privacy?",
    answer:
      "Use the privacy and blocking tools on the provider site, avoid sharing sensitive personal or financial details with new contacts, and read the provider’s privacy policy before you sign up.",
  },
  {
    question: "How does TheDateCompass choose which sites to list?",
    answer:
      "We list third-party platforms with a Canada focus by category, publicly described features, and ease of comparison. We may earn a commission from some links. That does not mean every site is right for every visitor.",
  },
];
