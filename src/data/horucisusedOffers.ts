import { HORUCISUSED_TRACKING_URL } from "@/data/affiliateTracking";
import { getOfferVisuals, unsplashPhoto } from "@/data/adultOfferImages";

/**
 * Horúci Sused (HotNeighbor) Slovakia landing — /offers/horucisused
 * Public CTAs use /go/horucisused with country=sk. Raw tracker URL stays in the go map.
 */

export const HORUCISUSED_AFFILIATE_URL = "/go/horucisused";
export const HORUCISUSED_COUNTRY_CODE = "sk" as const;

export const horucisusedGoDestinations: Record<string, string> = {
  horucisused: HORUCISUSED_TRACKING_URL,
};

/** Centralized Slovakia dating SEO keywords (EN + key SK brand/geo terms). */
export const horucisusedSeoKeywords: string[] = [
  "Horúci Sused",
  "HoruciSused",
  "HotNeighbor Slovakia",
  "Slovakia dating sites",
  "Slovak dating sites",
  "online dating Slovakia",
  "casual dating Slovakia",
  "adult dating Slovakia",
  "free dating sites in Slovakia",
  "mature dating Slovakia",
  "meet singles in Slovakia",
  "Slovakia singles chat",
  "Bratislava dating sites",
  "Košice singles",
  "Prešov dating",
  "Žilina singles",
  "Nitra dating",
  "Banská Bystrica singles",
  "Trnava dating",
  "zoznamka Slovensko",
  "online zoznamka Slovensko",
  "flirt Slovensko",
  "adults 18+",
];

export const horucisusedAreaServedCities = [
  "Bratislava",
  "Košice",
  "Prešov",
  "Žilina",
  "Nitra",
  "Banská Bystrica",
  "Trnava",
] as const;

export const horucisusedOffer = {
  name: "Horúci Sused",
  brandAlt: "HotNeighbor",
  country: "Slovakia",
  badge: "Slovakia · Adults 18+",
  bestFor: "Casual & mature online dating in Slovakia",
  category: "Casual dating",
  availability: "Slovakia (Bratislava, Košice, Žilina, Nitra & nationwide)",
  url: HORUCISUSED_AFFILIATE_URL,
  ctaLabel: "Visit Horúci Sused",
  secondaryCtaLabel: "Join Free (18+)",
  description:
    "Horúci Sused (HotNeighbor) is a Slovakia dating platform for adults 18+ seeking passionate chats, mature singles, and relaxed local connections across Bratislava, Košice, and nationwide.",
  promo: "Free to register",
} as const;

const baseVisuals = getOfferVisuals("horucisused");

export const horucisusedVisuals = {
  ogImage: baseVisuals.hero,
  mobileSpotlight: baseVisuals.wide,
  heroSideAccent: baseVisuals.side,
} as const;

export type HoruciSusedPreviewCard = {
  handle: string;
  city: string;
  age: number;
  image: string;
};

/**
 * 5-card square strip directly below the hero buttons (matches reference layout).
 * Illustrative category previews — live profiles are hosted on Horúci Sused.
 */
export const horucisusedHeroStrip: readonly HoruciSusedPreviewCard[] = [
  {
    handle: "PetraBA",
    city: "Bratislava",
    age: 34,
    image: unsplashPhoto("photo-1502823403499-6ccfcf4fb453", { w: 360, h: 360 }),
  },
  {
    handle: "LuciaSpark",
    city: "Košice",
    age: 31,
    image: unsplashPhoto("photo-1509967419530-da38b4704bc6", { w: 360, h: 360 }),
  },
  {
    handle: "ZuzkaGlow",
    city: "Žilina",
    age: 37,
    image: unsplashPhoto("photo-1517841905240-472988babdf9", { w: 360, h: 360 }),
  },
  {
    handle: "MonikaSK",
    city: "Nitra",
    age: 29,
    image: unsplashPhoto("photo-1524504388940-b1c1722653e1", { w: 360, h: 360 }),
  },
  {
    handle: "KatkaVibe",
    city: "Trnava",
    age: 36,
    image: unsplashPhoto("photo-1534528741775-53994a69daeb", { w: 360, h: 360 }),
  },
];

/**
 * 10-card vertical portrait gallery (5x2 on desktop, matching reference bottom gallery).
 * Illustrative category examples only; live members live on Horúci Sused.
 */
export const horucisusedGalleryProfiles: readonly HoruciSusedPreviewCard[] = [
  {
    handle: "Martina33",
    city: "Bratislava",
    age: 33,
    image: unsplashPhoto("photo-1544005313-94ddf0286df2", { w: 420, h: 560 }),
  },
  {
    handle: "SimonaKE",
    city: "Košice",
    age: 28,
    image: unsplashPhoto("photo-1488426862026-3ee34a7d66df", { w: 420, h: 560 }),
  },
  {
    handle: "ElenaNight",
    city: "Prešov",
    age: 39,
    image: unsplashPhoto("photo-1529626455594-4ff0802cfb7e", { w: 420, h: 560 }),
  },
  {
    handle: "VeronikaZA",
    city: "Žilina",
    age: 35,
    image: unsplashPhoto("photo-1519699047748-de8e457a634e", { w: 420, h: 560 }),
  },
  {
    handle: "JanaSweet",
    city: "Nitra",
    age: 32,
    image: unsplashPhoto("photo-1531746020798-e6953c6e8e04", { w: 420, h: 560 }),
  },
  {
    handle: "NatalkaBB",
    city: "Banská Bystrica",
    age: 30,
    image: unsplashPhoto("photo-1494790108377-be9c29b29330", { w: 420, h: 560 }),
  },
  {
    handle: "AndreaTT",
    city: "Trnava",
    age: 38,
    image: unsplashPhoto("photo-1524250502761-1ac6f2e30d43", { w: 420, h: 560 }),
  },
  {
    handle: "KlaraFlirt",
    city: "Bratislava",
    age: 27,
    image: unsplashPhoto("photo-1517365830460-955ce3ccd263", { w: 420, h: 560 }),
  },
  {
    handle: "Tereza41",
    city: "Košice",
    age: 41,
    image: unsplashPhoto("photo-1508214751196-bcfd4ca60f91", { w: 420, h: 560 }),
  },
  {
    handle: "LenkaStar",
    city: "Trenčín",
    age: 34,
    image: unsplashPhoto("photo-1534751516642-a1af1ef26a56", { w: 420, h: 560 }),
  },
];

export type HoruciSusedRegionCard = {
  region: string;
  cities: string;
  summary: string;
};

export const horucisusedRegions: readonly HoruciSusedRegionCard[] = [
  {
    region: "Western Slovakia",
    cities: "Bratislava · Trnava · Senec",
    summary:
      "Connect with singles across Bratislava dating sites and Western Slovakia interested in casual flirting, mature chats, and quick evening meetups.",
  },
  {
    region: "Eastern Slovakia",
    cities: "Košice · Prešov · Poprad",
    summary:
      "Explore active online dating in Košice and Prešov for adults 18+ looking for straightforward conversation and relaxed local connections.",
  },
  {
    region: "Northern Slovakia",
    cities: "Žilina · Trenčín · Martin",
    summary:
      "Browse local profiles across Žilina and Trenčín without endless swiping — start free on Horúci Sused from phone or desktop.",
  },
  {
    region: "Central & Southern Slovakia",
    cities: "Banská Bystrica · Nitra · Zvolen",
    summary:
      "Meet experienced and casual singles in Banská Bystrica and Nitra through nationwide Slovakia search filters on Horúci Sused.",
  },
];

export const horucisusedGuidePoints = [
  {
    title: "Fast, free initial signup",
    text: "Among free dating sites in Slovakia (online zoznamka Slovensko), Horúci Sused lets adults register quickly and browse profiles before deciding on any optional paid features.",
  },
  {
    title: "Casual flirting & mature singles",
    text: "Known internationally as HotNeighbor, Horúci Sused centers on casual dating, mature connections, and direct messaging without heavy compatibility questionnaires.",
  },
  {
    title: "Discreet 18+ browsing in Slovakia",
    text: "Intended exclusively for adults aged 18+. Review privacy settings on the destination site, keep financial details private, and choose public venues for first meetups.",
  },
] as const;

export const horucisusedFaqs = [
  {
    question: "What is Horúci Sused (HotNeighbor) in Slovakia?",
    answer:
      "Horúci Sused (HotNeighbor) is an adult online dating platform listed for Slovakia visitors seeking casual flirting, mature connections, and private messaging. TheDateCompass does not operate the site.",
  },
  {
    question: "Which Slovak cities can use Horúci Sused?",
    answer:
      "Eligible adults 18+ across Slovakia can access Horúci Sused, including Bratislava, Košice, Prešov, Žilina, Nitra, Banská Bystrica, Trnava, and surrounding towns.",
  },
  {
    question: "Is Horúci Sused free to join in Slovakia?",
    answer:
      "Creating an account to look around is free, while optional premium messaging or membership upgrades may be offered on the provider site. Always review current terms and pricing directly on Horúci Sused.",
  },
  {
    question: "Who is Horúci Sused best suited for?",
    answer:
      "It is geared toward adults 18+ in Slovakia who want relaxed casual dating, mature singles chat, and local connections rather than formal long-term matchmaking.",
  },
  {
    question: "Is online adult dating legal and private in Slovakia?",
    answer:
      "Yes. Adults aged 18 and over may use online dating platforms (online zoznamka) in Slovakia. Privacy tools vary by service, so review Horúci Sused's privacy policy and stay cautious when sharing personal information.",
  },
  {
    question: "Does this page collect my registration details?",
    answer:
      "No. This page is an independent offer showcase on TheDateCompass with no signup forms. Clicking any button redirects you straight to Horúci Sused via an affiliate link, and we may earn a commission at no extra cost to you.",
  },
  {
    question: "Are the member photos on this page live Horúci Sused accounts?",
    answer:
      "No. All portrait strips and gallery cards on this page are illustrative category previews. Real member profiles, search tools, and private chat are hosted exclusively on Horúci Sused.",
  },
] as const;
