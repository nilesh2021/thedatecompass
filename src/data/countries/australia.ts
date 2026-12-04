/**
 * Australia country offer configuration.
 * Inventory ordered by Offer Master priority for Australia.
 * SexyFans / WannaHookup omitted — no real affiliate URL exists in project data.
 */

import {
  CHEEKYCRUSH_TRACKING_URL,
  DIRTYDATING_TRACKING_URL,
  FETISHPARTNER_TRACKING_URL,
  FUCKFINDER_TRACKING_URL,
  GONOUGHTY_TRACKING_URL,
  GRANNY_HUNTER_TRACKING_URL,
  MANFINDER_TRACKING_URL,
  MILFFINDER_TRACKING_URL,
  REAL_SEX_CLUB_TRACKING_URL,
  TRANS_DATE_TRACKING_URL,
} from "@/data/affiliateTracking";
import { getOfferAdultImage } from "@/data/adultOfferImages";
import { getGoHref } from "@/lib/affiliateUrl";

export type AustraliaOffer = {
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
  country: "Australia";
  affiliateLink: string;
  reviewReady: boolean;
  priceNote: string;
  privacyNote: string;
  rating: number | null;
  guideHref?: string;
  guideLabel?: string;
};

export const AUSTRALIA_PAGE_LAST_UPDATED = {
  label: "October 2026",
  iso: "2026-10-23",
};

const URLS = {
  gonaughty: GONOUGHTY_TRACKING_URL,
  realsexclub: REAL_SEX_CLUB_TRACKING_URL,
  transdate: TRANS_DATE_TRACKING_URL,
  dirtydating: DIRTYDATING_TRACKING_URL,
  milffinder: MILFFINDER_TRACKING_URL,
  grannyhunter: GRANNY_HUNTER_TRACKING_URL,
  fetishpartner: FETISHPARTNER_TRACKING_URL,
  fuckfinder: FUCKFINDER_TRACKING_URL,
  manfinder: MANFINDER_TRACKING_URL,
  cheekycrush: CHEEKYCRUSH_TRACKING_URL,
} as const;

/** GoNaughty is Australia-only. Other slugs match USA/Germany destinations. */
export const australiaGoDestinations: Record<string, string> = { ...URLS };

export const AUSTRALIA_REVIEW_SLUGS: readonly string[] = Object.keys(URLS);

export function getAustraliaGoHref(slug: string): string {
  return getGoHref(slug, { country: "australia" });
}

export function getAustraliaReviewHref(offer: Pick<AustraliaOffer, "slug">): string | null {
  const entry = australiaOffers.find((item) => item.slug === offer.slug);
  if (!entry?.reviewReady) return null;
  return `/australia/${offer.slug}-review`;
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
): AustraliaOffer {
  return {
    name,
    slug,
    category,
    description,
    keyFocus,
    badge: "Listed for Australia",
    mark,
    accent: "from-[#E83E9B] via-[#C8326D] to-[#8C1D4D]",
    image: getOfferAdultImage(slug),
    imageAlt,
    href: getAustraliaGoHref(slug),
    affiliateLink: URLS[slug],
    reviewReady: false,
    tags: [category, "Adults 18+", "Australia"],
    buttonText: `Visit ${name}`,
    points: [description],
    country: "Australia",
    // TODO: Replace with verified pricing when available.
    priceNote: PRICE_NOTE,
    // TODO: Replace with verified privacy features when available.
    privacyNote: PRIVACY_NOTE,
    // TODO: Add a verified rating when available. Do not invent scores.
    // TODO: Set reviewReady true only after this listing has real review content.
    rating: null,
  };
}

export const australiaOffers: AustraliaOffer[] = [
  row("gonaughty", "GoNaughty", "Adult dating", "An adult dating option targeting Australian visitors looking for casual and discreet connections.", "Casual and discreet connections for Australian visitors", "GoNaughty logo – adult dating site in Australia", "G"),
  row("realsexclub", "RealSexClub", "Adult dating", "An adult social and dating option for people looking for direct connections.", "Direct adult social and dating connections", "RealSexClub logo – adult dating site in Australia", "R"),
  row("transdate", "TransDate", "Trans dating", "A dating option for people interested in transgender and inclusive connections.", "Transgender and inclusive connections", "TransDate logo – inclusive dating site in Australia", "T"),
  row("dirtydating", "DirtyDating", "Casual dating", "A casual adult dating option for people interested in meeting new connections.", "Casual adult dating and new connections", "DirtyDating logo – adult dating site in Australia", "D"),
  row(
    "cheekycrush",
    "CheekyCrush",
    "Casual dating",
    "Casual adult dating for people exploring new, low-pressure connections.",
    "Casual, low-pressure adult dating",
    "CheekyCrush logo – casual dating site in Australia",
    "C",
  ),
  row("milffinder", "MilfFinder", "Mature dating", "An adult dating option for mature singles interested in genuine conversations and chemistry.", "Mature singles and genuine conversations", "MilfFinder logo – mature dating site in Australia", "M"),
  row("grannyhunter", "Grannyhunter", "Mature dating", "An adult dating option focused on mature connections and age-specific preferences.", "Mature connections and age-specific preferences", "Grannyhunter logo – mature dating site in Australia", "G"),
  row("fetishpartner", "FetishPartner", "Adult social", "An adult-focused platform for exploring connections around specific interests.", "Connections around specific adult interests", "FetishPartner logo – adult dating site in Australia", "F"),
  row("fuckfinder", "FuckFinder", "Casual dating", "An adult dating option for casual encounters and direct connections.", "Casual encounters and direct connections", "FuckFinder logo – adult dating site in Australia", "F"),
  row("manfinder", "Manfinder", "Gay Dating", "A dating and social platform for men looking to meet and connect with other men.", "Men looking to meet and connect with other men", "Manfinder logo – gay dating site in Australia", "M"),
];

australiaOffers[0].featured = true;

const cheekyCrushAustralia = australiaOffers.find(
  (offer) => offer.slug === "cheekycrush",
);
if (cheekyCrushAustralia) {
  cheekyCrushAustralia.reviewReady = true;
}

const fetishPartnerAustralia = australiaOffers.find((offer) => offer.slug === "fetishpartner");
if (fetishPartnerAustralia) {
  fetishPartnerAustralia.guideHref = "/australia/fetishpartner";
  fetishPartnerAustralia.guideLabel = "Learn more";
}

const fuckFinderAustralia = australiaOffers.find((offer) => offer.slug === "fuckfinder");
if (fuckFinderAustralia) {
  fuckFinderAustralia.guideHref = "/australia/fuckfinder";
  fuckFinderAustralia.guideLabel = "Learn more";
}

const manfinderAustralia = australiaOffers.find((offer) => offer.slug === "manfinder");
if (manfinderAustralia) {
  manfinderAustralia.guideHref = "/australia/manfinder";
  manfinderAustralia.guideLabel = "Learn more";
}

export const australiaFaqs = [
  {
    question: "Is adult dating legal in Australia?",
    answer:
      "Adults aged 18 or over may use dating platforms in Australia. Each provider sets its own terms, age checks, and eligibility rules. Confirm those details on the destination site before you register.",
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
      "DirtyDating and FuckFinder are listed in the casual dating category, and GoNaughty is listed for casual and discreet connections. Compare their descriptions, then visit the provider site to confirm whether it matches what you want.",
  },
  {
    question: "How do I protect my privacy?",
    answer:
      "Use the privacy and blocking tools on the provider site, avoid sharing sensitive personal or financial details with new contacts, and read the provider’s privacy policy before you sign up.",
  },
  {
    question: "How does TheDateCompass choose which sites to list?",
    answer:
      "We list third-party platforms with an Australia focus by category, publicly described features, and ease of comparison. We may earn a commission from some links. That does not mean every site is right for every visitor.",
  },
];
