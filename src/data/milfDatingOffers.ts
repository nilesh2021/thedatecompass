/**
 * MilfFinder single-offer page — /offers/milf-dating
 */

export const MILF_DATING_AFFILIATE_URL = "/go/milffinder";

/** Search metadata only. Do not render this full list on the page. */
export const milfDatingAcceptedCountries = [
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

import { getOfferVisuals } from "@/data/adultOfferImages";

export const milfDatingOffer = {
  name: "MilfFinder",
  badge: "Mature singles",
  bestFor: "Mature dating & conversations",
  category: "Mature dating",
  availability: "Accepted countries",
  url: MILF_DATING_AFFILIATE_URL,
  ctaLabel: "Join MilfFinder Free",
  description:
    "MilfFinder connects adults with mature singles who value real conversation, chemistry, and low-pressure dating — browse profiles, message privately, and connect on your terms.",
  highlights: [
    "Mature audience",
    "Accepted countries",
    "Private messaging",
    "Easy signup",
  ],
  promo: "Free to join",
} as const;

const milfVisuals = getOfferVisuals("milffinder");
export const milfDatingVisuals = milfVisuals;

export const milfDatingExploreCards = [
  {
    title: "Mature singles",
    text: "Browse profiles from adults who prefer meaningful, low-pressure connections.",
    image: milfVisuals.portrait,
    objectPosition: "center 20%",
  },
  {
    title: "Private messaging",
    text: "Start conversations privately and explore chemistry at your own pace.",
    image: milfVisuals.wide,
    objectPosition: "center top",
  },
  {
    title: "Accepted countries",
    text: "Open it where MilfFinder accepts members, then connect from there.",
    image: milfVisuals.side,
    objectPosition: "center 30%",
  },
  {
    title: "Quick signup",
    text: "Create a profile in minutes on desktop or mobile and start browsing.",
    image: milfVisuals.hero,
    objectPosition: "center top",
  },
] as const;

export const milfDatingFeatures = [
  {
    title: "Mature dating focus",
    text: "Built for adults seeking connections with experienced, mature singles.",
  },
  {
    title: "Profile discovery",
    text: "Browse member profiles and find people who match what you are looking for.",
  },
  {
    title: "Secure messaging",
    text: "Contact other members through private messaging on the destination site.",
  },
  {
    title: "Fast registration",
    text: "A streamlined signup flow so you can start exploring profiles quickly.",
  },
  {
    title: "Mobile & desktop",
    text: "Use MilfFinder on your phone or computer for flexible access.",
  },
] as const;

export const milfDatingTrustPoints = [
  {
    stat: "Accepted",
    label: "Available in accepted countries",
    text: "MilfFinder is listed here for adults in the countries it accepts.",
  },
  {
    stat: "Adults 18+",
    label: "Mature audience",
    text: "Intended for adult users seeking mature dating and genuine conversation.",
  },
  {
    stat: "Private",
    label: "Discreet connections",
    text: "Browse and message on your terms with privacy tools on the destination site.",
  },
] as const;

/** Visible “last updated” on /offers/milf-dating (not used in title/meta). */
export const milfDatingLastUpdated = {
  label: "December 2026",
  iso: "2026-12-16",
} as const;

export const milfDatingVerdict = {
  summary:
    "MilfFinder is listed for adults who want mature dating with conversation and chemistry rather than a long questionnaire. You can create an account and start browsing for free; premium features, if any, appear on the destination site. TheDateCompass does not operate MilfFinder—confirm current terms outbound.",
  bestFor:
    "Adults 18+ interested in mature singles, private messaging, and low-pressure dating.",
  notFor:
    "People seeking a TheDateCompass-operated platform, guaranteed local density data, or published membership prices on this page.",
} as const;

export const milfDatingPros = [
  "Mature dating focus for adults seeking conversation and chemistry",
  "Private messaging to explore connections at your own pace",
  "Free to join and start browsing; premium options may appear on the destination site",
  "Streamlined signup that works on mobile and desktop",
] as const;

export const milfDatingCons = [
  "TheDateCompass does not publish MilfFinder pricing—fees appear only on the provider site",
  "We do not operate MilfFinder, host profiles, or moderate accounts",
  "Regional features and eligibility can change; verify terms when you visit",
] as const;

export const milfDatingSignupSteps = [
  "Open MilfFinder through the tracked visit button on this page (adults 18+).",
  "Create an account with the destination site’s signup flow.",
  "Add a profile and browse mature singles who match what you are looking for.",
  "Start private conversations and review any premium options before you pay.",
] as const;

export const milfDatingAvailability = [
  {
    country: "USA",
    hubHref: "/usa",
    hubLabel: "USA dating hub",
    reviewHref: "/usa/milffinder-review",
    reviewLabel: "MilfFinder USA review",
  },
  {
    country: "Canada",
    hubHref: "/canada",
    hubLabel: "Canada dating hub",
    reviewHref: "/canada/milffinder-review",
    reviewLabel: "MilfFinder Canada review",
  },
  {
    country: "Australia",
    hubHref: "/australia",
    hubLabel: "Australia dating hub",
    reviewHref: "/australia/milffinder-review",
    reviewLabel: "MilfFinder Australia review",
  },
  {
    country: "UK",
    hubHref: "/uk",
    hubLabel: "UK dating hub",
    reviewHref: "/uk/milffinder-review",
    reviewLabel: "MilfFinder UK review",
  },
] as const;

export const milfDatingAlternatives = [
  {
    name: "GrannyHunter",
    slug: "grannyhunter",
    category: "Mature dating",
    text: "Mature dating focused on age-specific preferences and connections with experienced adults.",
    reviewHref: "/usa/grannyhunter-review",
    href: "/go/grannyhunter",
  },
  {
    name: "CheekyCrush",
    slug: "cheekycrush",
    category: "Casual dating",
    text: "Casual adult dating for people exploring new, low-pressure connections.",
    reviewHref: "/usa/cheekycrush-review",
    href: "/go/cheekycrush",
  },
  {
    name: "RealSexClub",
    slug: "realsexclub",
    category: "Adult dating",
    text: "Adult social and dating for people looking for direct, open-minded connections.",
    reviewHref: "/usa/realsexclub-review",
    href: "/go/realsexclub",
  },
] as const;

export const milfDatingLegitPoints = [
  "MilfFinder is a third-party dating platform; TheDateCompass lists it for comparison and does not operate accounts or support.",
  "Listings are intended for adults aged 18 and older seeking mature dating.",
  "Our offer copy notes free signup and browsing, with premium features possible on the destination site.",
  "Always read the provider’s terms, privacy policy, and billing details before you pay.",
] as const;

export const milfDatingSafetyTips = [
  "Treat unexpected requests for money or personal financial details as a red flag.",
  "Watch for profiles that push you off-platform quickly or refuse normal chat.",
  "Share only what you are comfortable publishing; review privacy settings on the destination site.",
  "Read billing and cancellation terms before unlocking any paid features.",
] as const;

export const milfDatingFaqs = [
  {
    question: "What is MilfFinder?",
    answer:
      "MilfFinder is a mature dating platform for adults looking to meet experienced singles through profiles, messaging, and browsing tools. It is a third-party service, not operated by TheDateCompass.",
  },
  {
    question: "Where is MilfFinder available?",
    answer:
      "MilfFinder is available in accepted countries. Specific features may still vary. Check the destination site for current details.",
  },
  {
    question: "Is MilfFinder free to join?",
    answer:
      "You can create an account and start browsing for free. Premium features may be offered on the destination site. Review current terms and pricing before signing up. TheDateCompass does not publish live membership prices—confirm fees, upgrades, and billing rules on the provider site before you pay.",
  },
  {
    question: "Who is MilfFinder for?",
    answer:
      "MilfFinder is intended for adults aged 18 and older interested in mature dating, conversation-focused connections, and meeting experienced singles online.",
  },
  {
    question: "Does TheDateCompass run MilfFinder?",
    answer:
      "No. TheDateCompass is an independent comparison site. Links on this page are affiliate links to a third-party provider. We may earn a commission if you use those links, at no extra cost to you.",
  },
  {
    question: "Is MilfFinder legit?",
    answer:
      "MilfFinder is a real third-party dating site we list for comparison—not a site TheDateCompass operates. We can verify that it is positioned for adults 18+, that free signup and browsing are described in our offer materials, and that premium features may appear outbound. Confirm current terms, privacy, and billing on the destination site before joining.",
  },
  {
    question: "What are the best MilfFinder alternatives?",
    answer:
      "On TheDateCompass, nearby options for mature or adult audiences include GrannyHunter (mature dating), CheekyCrush (casual adult dating), and RealSexClub (adult social dating). Compare each review and destination terms before you join—none of these platforms are operated by TheDateCompass.",
  },
];
