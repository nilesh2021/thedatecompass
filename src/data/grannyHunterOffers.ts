/**
 * GrannyHunter single-offer page — /offers/grannyhunter
 */

import { getOfferVisuals } from "@/data/adultOfferImages";

export const GRANNY_HUNTER_AFFILIATE_URL = "/go/grannyhunter";

/** Search metadata only. Do not render this full list on the page. */
export const grannyHunterAcceptedCountries = [
  "Australia",
  "Austria",
  "Belgium",
  "Bulgaria",
  "Canada",
  "Croatia",
  "Cyprus",
  "Czech Republic",
  "Denmark",
  "Estonia",
  "Finland",
  "France",
  "Germany",
  "Greece",
  "Hungary",
  "Iceland",
  "Ireland",
  "Israel",
  "Italy",
  "Latvia",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Malta",
  "Netherlands",
  "New Zealand",
  "Norway",
  "Poland",
  "Portugal",
  "Puerto Rico",
  "Singapore",
  "Slovakia (Slovak Republic)",
  "Slovenia",
  "Spain",
  "Sweden",
  "Switzerland",
  "United Kingdom",
  "United States",
] as const;

/** Network top-performing geos — used for hub copy and internal links, not full-page keyword lists. */
export const grannyHunterTopPerformingMarkets = [
  "United States",
  "Germany",
  "Australia",
  "United Kingdom",
  "Canada",
] as const;

/** Network “optimized for” geos (overlap with top markets is expected). */
export const grannyHunterOptimizedMarkets = [
  "Australia",
  "France",
  "Italy",
  "United Kingdom",
  "United States",
] as const;

export type GrannyHunterReviewLink = {
  href: string;
  label: string;
  country: string;
};

/** Live country review routes — primary home for geo-intent keywords. */
export const grannyHunterReviewBrowseLinks: GrannyHunterReviewLink[] = [
  {
    country: "United States",
    href: "/usa/grannyhunter-review",
    label: "GrannyHunter mature dating in the USA",
  },
  {
    country: "United Kingdom",
    href: "/uk/grannyhunter-review",
    label: "GrannyHunter mature dating in the UK",
  },
  {
    country: "Germany",
    href: "/germany/grannyhunter-review",
    label: "GrannyHunter mature dating in Germany",
  },
  {
    country: "Australia",
    href: "/australia/grannyhunter-review",
    label: "GrannyHunter mature dating in Australia",
  },
  {
    country: "Canada",
    href: "/canada/grannyhunter-review",
    label: "GrannyHunter mature dating in Canada",
  },
  {
    country: "France",
    href: "/france/grannyhunter-review",
    label: "GrannyHunter mature dating in France",
  },
  {
    country: "Denmark",
    href: "/denmark/grannyhunter-review",
    label: "GrannyHunter mature dating in Denmark",
  },
];

export const grannyHunterOffer = {
  name: "GrannyHunter",
  badge: "Mature connections",
  bestFor: "Experienced singles & refined dating",
  category: "Mature dating",
  availability: "Accepted countries",
  url: GRANNY_HUNTER_AFFILIATE_URL,
  ctaLabel: "Join GrannyHunter Free",
  description:
    "GrannyHunter connects adults with experienced, mature singles who appreciate conversation, confidence, and genuine chemistry — browse profiles, message privately, and connect on your terms.",
  highlights: [
    "Experienced singles",
    "Accepted countries",
    "Private messaging",
    "Discreet browsing",
  ],
  promo: "Free to join",
} as const;

export const grannyHunterVisuals = getOfferVisuals("grannyhunter");

export const grannyHunterSteps = [
  {
    step: "01",
    title: "Create your profile",
    text: "Sign up in minutes on desktop or mobile. Add a photo and share what kind of mature connection you are looking for.",
  },
  {
    step: "02",
    title: "Browse mature members",
    text: "Explore profiles from experienced singles. Filter by interests and discover adults who match your preferences.",
  },
  {
    step: "03",
    title: "Start messaging",
    text: "Reach out privately through secure messaging tools on the destination site and take conversations at your own pace.",
  },
] as const;

export const grannyHunterFeatures = [
  {
    title: "Mature dating focus",
    text: "Built for adults seeking connections with confident, experienced singles who value quality over quantity.",
  },
  {
    title: "Profile discovery",
    text: "Browse member profiles and find people who align with your interests and dating preferences.",
  },
  {
    title: "Secure messaging",
    text: "Contact other members through private messaging on the destination site.",
  },
  {
    title: "Discreet experience",
    text: "Browse and connect with privacy tools designed for adults who prefer a low-profile approach.",
  },
  {
    title: "Mobile & desktop",
    text: "Use GrannyHunter on your phone or computer for flexible access wherever you are.",
  },
] as const;

export const grannyHunterTrustPoints = [
  {
    stat: "Accepted",
    label: "Available in accepted countries",
    text: "GrannyHunter is listed here for adults in the countries it accepts.",
  },
  {
    stat: "Adults 18+",
    label: "Experienced community",
    text: "Intended for adult users seeking mature dating and meaningful conversation.",
  },
  {
    stat: "Private",
    label: "Discreet connections",
    text: "Browse and message on your terms with privacy controls on the destination site.",
  },
] as const;

export const grannyHunterFaqs = [
  {
    question: "What is GrannyHunter?",
    answer:
      "GrannyHunter is a mature dating platform for adults looking to meet experienced singles through profiles, messaging, and browsing tools. It is a third-party service, not operated by TheDateCompass.",
  },
  {
    question: "Where is GrannyHunter available?",
    answer:
      "GrannyHunter is available in 38 accepted countries, including the United States, United Kingdom, Germany, Australia, Canada, France, Italy, Spain, and the Netherlands. Top markets such as the USA, UK, Germany, Australia, and Canada also have country-specific listings on TheDateCompass (for example the USA page at https://www.thedatecompass.com/usa/grannyhunter-review). Features and signup options can still vary — confirm details on the provider site before joining.",
  },
  {
    question: "Is GrannyHunter free to join?",
    answer:
      "You can create an account and start browsing for free. Premium features may be offered on the destination site. Review current terms and pricing before signing up.",
  },
  {
    question: "Who is GrannyHunter for?",
    answer:
      "GrannyHunter is intended for adults aged 18 and older interested in mature dating, experienced singles, and conversation-focused connections online.",
  },
  {
    question: "Does TheDateCompass run GrannyHunter?",
    answer:
      "No. TheDateCompass is an independent comparison site. Links on this page are affiliate links to a third-party provider. We may earn a commission if you use those links, at no extra cost to you.",
  },
];
