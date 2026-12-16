/**
 * United Kingdom country offer configuration.
 * Inventory ordered by Offer Master priority for the UK.
 * SexyFans / WannaHookup omitted — no real affiliate URL exists in project data.
 */

import {
  CHEEKYCRUSH_TRACKING_URL,
  GRANNY_HUNTER_TRACKING_URL,
  MILFFINDER_TRACKING_URL,
  REAL_SEX_CLUB_TRACKING_URL,
  TRANS_DATE_TRACKING_URL,
} from "@/data/affiliateTracking";
import { getOfferAdultImage } from "@/data/adultOfferImages";
import { applyReviewEnrichment } from "@/data/countries/remainingReviewEnrichment";
import { getGoHref } from "@/lib/affiliateUrl";

export type UkOffer = {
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
  country: "UK";
  affiliateLink: string;
  reviewReady: boolean;
  priceNote: string;
  privacyNote: string;
  rating: number | null;
  pros?: string[];
  cons?: string[];
};

export const UK_PAGE_LAST_UPDATED = {
  label: "October 2026",
  iso: "2026-10-23",
};

const URLS = {
  grannyhunter: GRANNY_HUNTER_TRACKING_URL,
  milffinder: MILFFINDER_TRACKING_URL,
  realsexclub: REAL_SEX_CLUB_TRACKING_URL,
  transdate: TRANS_DATE_TRACKING_URL,
  cheekycrush: CHEEKYCRUSH_TRACKING_URL,
} as const;

export const ukGoDestinations: Record<string, string> = { ...URLS };

export const UK_REVIEW_SLUGS: readonly string[] = Object.keys(URLS);

export function getUkGoHref(slug: string): string {
  return getGoHref(slug, { country: "uk" });
}

export function getUkReviewHref(offer: Pick<UkOffer, "slug">): string | null {
  const entry = ukOffers.find((item) => item.slug === offer.slug);
  if (!entry?.reviewReady) return null;
  return `/uk/${offer.slug}-review`;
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
): UkOffer {
  return {
    name,
    slug,
    category,
    description,
    keyFocus,
    badge: "Listed for the UK",
    mark,
    accent: "from-[#E83E9B] via-[#C8326D] to-[#8C1D4D]",
    image: getOfferAdultImage(slug),
    imageAlt,
    href: getUkGoHref(slug),
    affiliateLink: URLS[slug],
    reviewReady: false,
    tags: [category, "Adults 18+", "UK"],
    buttonText: `Visit ${name}`,
    points: [description],
    country: "UK",
    // TODO: Replace with verified pricing when available.
    priceNote: PRICE_NOTE,
    // TODO: Replace with verified privacy features when available.
    privacyNote: PRIVACY_NOTE,
    // TODO: Add a verified rating when available. Do not invent scores.
    // TODO: Set reviewReady true only after this listing has real review content.
    rating: null,
  };
}

export const ukOffers: UkOffer[] = [
  row("grannyhunter", "Grannyhunter", "Mature dating", "An adult dating option focused on mature connections and age-specific preferences.", "Mature connections and age-specific preferences", "Grannyhunter logo – mature dating site in the UK", "G"),
  row("milffinder", "MilfFinder", "Mature dating", "An adult dating option for mature singles interested in genuine conversations and chemistry.", "Mature singles and genuine conversations", "MilfFinder logo – mature dating site in the UK", "M"),
  row("realsexclub", "RealSexClub", "Adult dating", "An adult social and dating option for people looking for direct connections.", "Direct adult social and dating connections", "RealSexClub logo – adult dating site in the UK", "R"),
  row("transdate", "TransDate", "Trans dating", "A dating option for people interested in transgender and inclusive connections.", "Transgender and inclusive connections", "TransDate logo – inclusive dating site in the UK", "T"),
  row(
    "cheekycrush",
    "CheekyCrush",
    "Casual dating",
    "Casual adult dating for people exploring new, low-pressure connections.",
    "Casual, low-pressure adult dating",
    "CheekyCrush logo – casual dating site in the UK",
    "C",
  ),
];

ukOffers[0].featured = true;

const cheekyCrushUk = ukOffers.find((offer) => offer.slug === "cheekycrush");
if (cheekyCrushUk) {
  cheekyCrushUk.reviewReady = true;
}

const milffinderUk = ukOffers.find((offer) => offer.slug === "milffinder");
if (milffinderUk) {
  milffinderUk.description =
    "MilfFinder is listed for UK adults browsing mature dating—people who want chemistry and conversation without treating dating like a long formal application.";
  milffinderUk.keyFocus = "Mature singles seeking chemistry in the UK";
  milffinderUk.points = [
    "Mature dating category listing on the UK comparison page",
    "Emphasises genuine conversation and chemistry over quiz-heavy matching",
    "Private messaging tools live on the provider site after you click through",
    "Signup is described as streamlined in our MilfFinder product guides",
    "For adults 18+ comparing UK mature dating options on TheDateCompass",
  ];
  milffinderUk.pros = [
    "Clear mature-dating angle for UK visitors comparing Grannyhunter and similar listings",
    "Free-to-join language appears on our MilfFinder offer page—confirm current terms outbound",
    "Keeps pricing off TheDateCompass so you review fees only on the destination site",
  ];
  milffinderUk.cons = [
    "Membership costs and premium unlocks are not documented here",
    "We do not operate MilfFinder or confirm UK city-level member density",
  ];
  milffinderUk.reviewReady = true;
}

const transdateUk = ukOffers.find((offer) => offer.slug === "transdate");
if (transdateUk) {
  transdateUk.description =
    "TransDate is listed for UK adults seeking inclusive transgender dating—profile browsing and private chat aimed at respectful connections rather than a generic mainstream match funnel.";
  transdateUk.keyFocus = "Inclusive transgender dating for UK adults";
  transdateUk.points = [
    "Trans-inclusive dating focus from our TransDate offer materials",
    "Profile discovery plus secure messaging on the destination site",
    "Presented as available across countries; UK visitors still confirm local terms outbound",
    "Create-a-profile steps are summarised as a short signup in our TransDate guides",
    "Appears under trans dating on the UK hub for adults 18+",
  ];
  transdateUk.pros = [
    "Inclusive positioning matches how we describe TransDate elsewhere on the site",
    "Our TransDate landing notes you can start browsing after a free account—verify live offers",
    "Useful UK comparison point beside other niche adult listings",
  ];
  transdateUk.cons = [
    "Premium features and any fees are set by the operator, not TheDateCompass",
    "Worldwide availability claims still require a check of current UK eligibility on the provider site",
  ];
  transdateUk.reviewReady = true;
}

for (const offer of ukOffers) {
  if (offer.slug === "grannyhunter" || offer.slug === "realsexclub") {
    applyReviewEnrichment("/uk", offer);
  }
}

export const ukFaqs = [
  {
    question: "Is adult dating legal in the UK?",
    answer:
      "Adults aged 18 or over may use dating platforms in the UK. Each provider sets its own terms, age checks, and eligibility rules. Confirm those details on the destination site before you register.",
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
      "RealSexClub is listed in the adult dating category on this page. Compare the listings, then visit the provider site to confirm whether it matches what you want.",
  },
  {
    question: "How do I protect my privacy?",
    answer:
      "Use the privacy and blocking tools on the provider site, avoid sharing sensitive personal or financial details with new contacts, and read the provider’s privacy policy before you sign up.",
  },
  {
    question: "How does TheDateCompass choose which sites to list?",
    answer:
      "We list third-party platforms with a UK focus by category, publicly described features, and ease of comparison. We may earn a commission from some links. That does not mean every site is right for every visitor.",
  },
];
