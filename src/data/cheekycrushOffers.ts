import { getOfferHeroImage } from "@/data/adultOfferImages";

/**
 * CheekyCrush prelander — /offers/cheekycrush
 * Public CTAs use /go/cheekycrush. Tracking URL is in usaGoDestinations (global slug).
 */

export const CHEEKYCRUSH_GO_HREF = "/go/cheekycrush";

/** Network accepted geos — metadata and hub modules only (not a visible keyword list). */
export const cheekycrushAcceptedCountries = [
  "Australia",
  "Ireland",
  "United Kingdom",
  "United States",
] as const;

export type CheekyCrushReviewLink = {
  href: string;
  label: string;
  country: string;
};

export const cheekycrushReviewBrowseLinks: CheekyCrushReviewLink[] = [
  {
    country: "United States",
    href: "/usa/cheekycrush-review",
    label: "CheekyCrush casual dating in the USA",
  },
  {
    country: "United Kingdom",
    href: "/uk/cheekycrush-review",
    label: "CheekyCrush casual dating in the UK",
  },
  {
    country: "Australia",
    href: "/australia/cheekycrush-review",
    label: "CheekyCrush casual dating in Australia",
  },
];

export const cheekycrushHubFaqs = [
  {
    question: "Where is CheekyCrush available?",
    answer:
      "CheekyCrush is listed for adults in Australia, Ireland, the United Kingdom, and the United States. Country-specific listings on TheDateCompass include the USA (https://www.thedatecompass.com/usa/cheekycrush-review), UK (https://www.thedatecompass.com/uk/cheekycrush-review), and Australia (https://www.thedatecompass.com/australia/cheekycrush-review). Visitors in Ireland can use the UK listing context and confirm eligibility on the provider site.",
  },
  {
    question: "Is this page the CheekyCrush signup form?",
    answer:
      "No. This page is an independent prelander from TheDateCompass. The age and preference steps lead to the third-party CheekyCrush site via an affiliate link. We do not store passwords or create accounts here.",
  },
  {
    question: "Is CheekyCrush only for the USA?",
    answer:
      "The prelander is styled for a broad English-speaking audience, but the offer is also accepted in Australia, Ireland, and the United Kingdom. Use the country links on this page to compare listings, then continue to the provider site to confirm current signup options.",
  },
] as const;

export const cheekycrushOffer = {
  name: "CheekyCrush",
  badge: "USA",
  bestFor: "Casual dating",
  category: "Casual dating",
  availability: "USA · UK · AU · IE",
  url: CHEEKYCRUSH_GO_HREF,
  ctaLabel: "Start now!",
  headline: "Finally, dates worth your time.",
  description:
    "CheekyCrush is a playful casual dating site for adults in the USA who want flirty chats and fast connections.",
  highlights: ["Adults 18+", "USA", "Free to start", "Private chats"],
  promo: "Free to start",
} as const;

export const cheekycrushVisuals = {
  hero: getOfferHeroImage("cheekycrush"),
} as const;

export const cheekycrushAges = Array.from({ length: 78 - 18 + 1 }, (_, index) =>
  String(18 + index),
);

export const cheekycrushOrientations = [
  "a man looking for a woman",
  "a woman looking for a man",
  "a man looking for a man",
  "a woman looking for a woman",
] as const;

export const cheekycrushRoles = [
  "Rather not say",
  "Top",
  "Versatile",
  "Bottom",
  "Versatop",
  "Versabottom",
] as const;

export function cheekycrushNeedsRole(orientation: string): boolean {
  return (
    orientation === "a man looking for a man" ||
    orientation === "a woman looking for a woman"
  );
}