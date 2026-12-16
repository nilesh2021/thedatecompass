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
import { applyReviewEnrichment } from "@/data/countries/remainingReviewEnrichment";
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
  /** Optional review-page pros (overrides template defaults when set). */
  pros?: string[];
  /** Optional review-page considerations (overrides template defaults when set). */
  cons?: string[];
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
  manfinderCanada.description =
    "Manfinder is listed for Canadian adults seeking gay dating and social connections with other men—browse profiles, message privately, and start conversations without a long questionnaire.";
  manfinderCanada.keyFocus = "Gay dating and social chat for men in Canada";
  manfinderCanada.points = [
    "Built for men looking to meet other men for dating or social chat",
    "Profile browsing plus private messaging on the destination site",
    "Quick signup flow highlighted across our ManFinder listings",
    "Works on mobile and desktop for on-the-go browsing",
    "Appears on TheDateCompass Canada comparison for adults 18+",
  ];
  manfinderCanada.pros = [
    "Clear gay-dating focus for Canadian men seeking men",
    "Fast signup and messaging tools described in our existing ManFinder guides",
    "Listed beside other Canada adult dating options for easy comparison",
  ];
  manfinderCanada.cons = [
    "TheDateCompass does not publish Manfinder pricing—fees appear only on the provider site",
    "We do not operate Manfinder or verify live member activity in Canadian cities",
  ];
  manfinderCanada.reviewReady = true;
}

const milffinderCanada = canadaOffers.find((offer) => offer.slug === "milffinder");
if (milffinderCanada) {
  milffinderCanada.description =
    "MilfFinder is listed for Canadian adults interested in mature dating—conversations, chemistry, and low-pressure connections rather than lengthy compatibility quizzes.";
  milffinderCanada.keyFocus = "Mature singles and low-pressure dating in Canada";
  milffinderCanada.points = [
    "Focused on mature singles who prefer genuine conversation",
    "Private messaging to explore chemistry at your own pace",
    "Streamlined signup so you can browse profiles quickly",
    "Usable on phone or desktop once you reach the provider site",
    "Shown on our Canada hub in the mature dating category for adults 18+",
  ];
  milffinderCanada.pros = [
    "Mature-dating positioning that matches our MilfFinder offer guides",
    "Free-to-join signup is referenced on our MilfFinder landing (confirm live terms on the provider site)",
    "Easy to compare with other Canada mature listings on TheDateCompass",
  ];
  milffinderCanada.cons = [
    "Paid upgrades or memberships—if any—are set by the operator and not published here",
    "TheDateCompass does not host profiles or moderate Canadian MilfFinder accounts",
  ];
  milffinderCanada.reviewReady = true;
}

for (const offer of canadaOffers) {
  if (
    offer.slug === "transdate" ||
    offer.slug === "fuckfinder" ||
    offer.slug === "realsexclub" ||
    offer.slug === "dirtydating" ||
    offer.slug === "grannyhunter" ||
    offer.slug === "fetishpartner"
  ) {
    applyReviewEnrichment("/canada", offer);
  }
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
