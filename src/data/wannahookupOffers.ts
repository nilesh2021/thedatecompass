import { WANNAHOOKUP_TRACKING_URL } from "@/data/affiliateTracking";
import { getOfferVisuals, unsplashPhoto } from "@/data/adultOfferImages";

/** Public redirect path — hides upstream affiliate tracking parameters in HTML. */
export const WANNAHOOKUP_AFFILIATE_URL = "/go/wannahookup";

/** Country code passed to `/go/wannahookup?country=us` (`aff_sub3=us`). */
export const WANNAHOOKUP_COUNTRY_CODE = "us";

/** Affiliate destination resolved by `/go/wannahookup`. */
export const wannahookupGoDestinations: Record<string, string> = {
  wannahookup: WANNAHOOKUP_TRACKING_URL,
};

export const wannahookupSeoKeywords: string[] = [
  "WannaHookup",
  "WannaHookup USA",
  "WannaHookup review",
  "US hookup sites",
  "casual dating sites USA",
  "online hookup chat USA",
  "adult dating sites United States",
  "free hookup sites USA",
  "flirty chat sites USA",
  "meet local singles USA",
  "no strings attached dating USA",
  "casual encounters United States",
  "New York casual dating",
  "Los Angeles hookup sites",
  "Miami singles chat",
  "Chicago adult dating",
  "Dallas casual dating",
  "Houston singles",
  "Atlanta hookup chat",
  "Las Vegas dating sites",
];

export const wannahookupAreaServedCities: string[] = [
  "New York",
  "Los Angeles",
  "Chicago",
  "Miami",
  "Dallas",
  "Houston",
  "Atlanta",
  "Las Vegas",
];

export const wannahookupOffer = {
  name: "WannaHookup",
  slug: "wannahookup",
  url: WANNAHOOKUP_AFFILIATE_URL,
  country: "United States",
  category: "Casual dating & flirty chat",
} as const;

const baseVisuals = getOfferVisuals("wannahookup");

export const wannahookupVisuals = {
  ...baseVisuals,
  /** Warm amber bokeh sparks backdrop for the left hero panel. */
  sparksBackdrop: unsplashPhoto("photo-1513151233558-d860c5398176", {
    w: 1400,
    q: 80,
  }),
  /** Moody candlelit intimate close-up for the right hero panel. */
  heroPortrait: baseVisuals.hero,
  /** Editorial evening spotlight image. */
  spotlightImage: unsplashPhoto("photo-1504196606672-aef5c9cefc92", {
    w: 1400,
    h: 900,
    q: 82,
  }),
  ogImage: unsplashPhoto("photo-1516589091380-5d8e87df6999", {
    w: 1200,
    h: 630,
    q: 82,
  }),
} as const;

export type WannaHookupHighlight = {
  eyebrow: string;
  title: string;
  description: string;
};

export const wannahookupHighlights: WannaHookupHighlight[] = [
  {
    eyebrow: "Direct Messaging",
    title: "Exciting late-night chats without endless swiping",
    description:
      "Jump straight into spontaneous, adult 18+ conversation with US singles who prefer fast chemistry over long compatibility questionnaires.",
  },
  {
    eyebrow: "Quick Entry",
    title: "Free to join on mobile or desktop",
    description:
      "Create your WannaHookup profile in minutes at no upfront cost, explore local US listings, and review any optional upgrades directly on the provider site.",
  },
  {
    eyebrow: "Nationwide USA",
    title: "Active metros from New York to Los Angeles",
    description:
      "Filter by US city and preferences — whether you are browsing in NYC, Miami, Chicago, Dallas, Atlanta, Las Vegas, or smaller nearby towns.",
  },
];

export type WannaHookupRegion = {
  region: string;
  cities: string;
  summary: string;
};

export const wannahookupRegions: WannaHookupRegion[] = [
  {
    region: "Northeast",
    cities: "New York · Boston · Philadelphia",
    summary:
      "Connect with fast-paced East Coast singles exploring casual dating sites in NYC, Boston, and Philadelphia for spontaneous evening chats and local meetups.",
  },
  {
    region: "West Coast",
    cities: "Los Angeles · San Francisco · Seattle",
    summary:
      "Discover open-minded adults 18+ across California and the Pacific Northwest looking for relaxed flirty chats and no-pressure casual connections.",
  },
  {
    region: "South & Sun Belt",
    cities: "Miami · Dallas · Houston · Atlanta",
    summary:
      "Explore lively late-night chat activity across Miami, Texas, and Atlanta — built for straightforward conversation from phone or browser.",
  },
  {
    region: "Midwest & Mountain",
    cities: "Chicago · Las Vegas · Denver",
    summary:
      "Browse local US singles across Chicago, Las Vegas, and Denver using city-level search filters on WannaHookup.",
  },
];

export type WannaHookupGuidePoint = {
  title: string;
  text: string;
};

export const wannahookupGuidePoints: WannaHookupGuidePoint[] = [
  {
    title: "How US casual chat sites differ from swipe apps",
    text: "Traditional dating apps often push multi-week small talk. Casual platforms like WannaHookup center on upfront adult intentions, direct messaging, and faster filtering by location.",
  },
  {
    title: "Free entry vs. optional paid features",
    text: "Registering on WannaHookup is free so US visitors can look around first. Like most adult dating sites in the United States, optional messaging credits or premium memberships may apply — always check current terms on the destination site.",
  },
  {
    title: "Privacy & smart 18+ dating habits",
    text: "Use a dedicated username, review account privacy controls on WannaHookup, never share financial details in chat, and choose well-lit public spots if you decide to meet in person.",
  },
];

export type WannaHookupFaq = {
  question: string;
  answer: string;
};

export const wannahookupFaqs: WannaHookupFaq[] = [
  {
    question: "What is WannaHookup in the United States?",
    answer:
      "WannaHookup is an adult 18+ casual dating and flirty chat platform listed for US visitors seeking exciting online conversations and no-pressure local connections. TheDateCompass is an independent showcase and does not operate the platform.",
  },
  {
    question: "Which US cities and states can join WannaHookup?",
    answer:
      "Eligible adults 18+ across the United States can visit WannaHookup, including major metros such as New York, Los Angeles, Chicago, Miami, Dallas, Houston, Atlanta, Las Vegas, and surrounding suburbs nationwide.",
  },
  {
    question: "Is WannaHookup really free to join?",
    answer:
      "Creating an initial account on WannaHookup is free so you can explore the interface before committing. Optional paid features or premium messaging plans may be offered on the provider site — always review pricing and terms directly before upgrading.",
  },
  {
    question: "What kind of dating experience does WannaHookup focus on?",
    answer:
      "WannaHookup focuses on casual adult chat, spontaneous flirting, and relaxed 18+ connections rather than formal marriage-oriented matchmaking.",
  },
  {
    question: "Is WannaHookup mobile-friendly and discreet?",
    answer:
      "Yes. You can open WannaHookup from modern iOS, Android, or desktop browsers without installing a heavy app. Review the site's privacy policy and billing descriptor details directly on WannaHookup before choosing any paid tier.",
  },
  {
    question: "Does this page collect my signup info?",
    answer:
      "No. This page on TheDateCompass contains zero signup forms and collects no personal account information. Clicking any Enter button redirects you directly to WannaHookup.",
  },
  {
    question: "How does TheDateCompass earn from WannaHookup links?",
    answer:
      "Outbound links to WannaHookup are affiliate links. If you visit or sign up through our link, TheDateCompass may earn a commission at no extra cost to you.",
  },
];
