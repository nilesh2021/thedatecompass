import { HOOKUPFINDER_TRACKING_URL } from "@/data/affiliateTracking";
import { getOfferVisuals, unsplashPhoto } from "@/data/adultOfferImages";

/**
 * HookUpFinder South Africa landing — /offers/hookupfinder
 * Public CTAs use /go/hookupfinder with country=za. The raw tracking URL stays in the go map.
 */

export const HOOKUPFINDER_AFFILIATE_URL = "/go/hookupfinder";
export const HOOKUPFINDER_COUNTRY_CODE = "za" as const;

export const hookupfinderGoDestinations: Record<string, string> = {
  hookupfinder: HOOKUPFINDER_TRACKING_URL,
};

/** Centralized South Africa dating site SEO keywords (reused by page metadata). */
export const hookupfinderSeoKeywords: string[] = [
  "South Africa dating sites",
  "South African dating sites",
  "online dating South Africa",
  "casual dating South Africa",
  "adult dating South Africa",
  "free dating sites in South Africa",
  "best dating sites in South Africa",
  "hookup sites South Africa",
  "HookUpFinder",
  "HookUpFinder South Africa",
  "HookUpFinder review South Africa",
  "meet singles in South Africa",
  "local dating South Africa",
  "South Africa singles chat",
  "no strings attached dating South Africa",
  "discreet adult dating South Africa",
  "free registration dating South Africa",
  "Cape Town dating sites",
  "Johannesburg dating sites",
  "Durban dating sites",
  "Pretoria singles",
  "Sandton dating",
  "Stellenbosch singles",
  "Gqeberha dating",
  "Bloemfontein singles",
  "Gauteng dating sites",
  "Western Cape singles",
  "KwaZulu-Natal dating",
];

export const hookupfinderAreaServedCities = [
  "Cape Town",
  "Johannesburg",
  "Durban",
  "Pretoria",
  "Gqeberha",
  "Bloemfontein",
] as const;

export const hookupfinderOffer = {
  name: "HookUpFinder",
  country: "South Africa",
  badge: "South Africa · Adults 18+",
  bestFor: "Casual dating & local chats in South Africa",
  category: "Casual dating",
  availability: "South Africa (Cape Town, Johannesburg, Durban & nationwide)",
  url: HOOKUPFINDER_AFFILIATE_URL,
  ctaLabel: "Visit HookUpFinder Free",
  description:
    "HookUpFinder is one of the South Africa dating sites listed for adults 18+ seeking casual dating, direct singles chat, and no-pressure local connections across the country.",
  highlights: [
    "South Africa focus",
    "Free registration",
    "Direct messaging",
    "Mobile & desktop",
  ],
  promo: "Free to join",
} as const;

const baseVisuals = getOfferVisuals("hookupfinder");

export const hookupfinderVisuals = {
  heroPrimary: baseVisuals.portrait,
  heroSecondary: baseVisuals.side,
  quizFeature: baseVisuals.wide,
  ogImage: baseVisuals.hero,
} as const;

export const hookupfinderCities = [
  "Cape Town",
  "Johannesburg",
  "Durban",
  "Pretoria",
  "Gqeberha (Port Elizabeth)",
  "Bloemfontein",
  "Sandton",
  "Stellenbosch",
] as const;

export const hookupfinderCardHighlights = [
  {
    title: "Free registration on HookUpFinder",
    text: "Start exploring South African dating profiles for free; optional upgrades are shown on the provider site.",
  },
  {
    title: "Nationwide South Africa reach",
    text: "Meet singles in Cape Town, Johannesburg, Durban, Pretoria, Sandton, and surrounding towns.",
  },
  {
    title: "Direct casual singles chat",
    text: "Skip long questionnaires and jump straight into relaxed, private one-on-one messaging.",
  },
  {
    title: "Mobile & desktop ready",
    text: "Use HookUpFinder smoothly on your phone, tablet, or computer anywhere in South Africa.",
  },
] as const;

export const hookupfinderSteps = [
  {
    step: "01",
    title: "Visit HookUpFinder",
    text: "Click any button on this page to open the official HookUpFinder South Africa site.",
  },
  {
    step: "02",
    title: "Set up your free profile",
    text: "Confirm you are 18+ and choose your city and dating preferences directly on HookUpFinder.",
  },
  {
    step: "03",
    title: "Message singles nearby",
    text: "Browse local South African profiles and start casual chats on your own terms.",
  },
] as const;

export type HookUpFinderRegionCard = {
  province: string;
  cities: string;
  summary: string;
};

export const hookupfinderRegions: readonly HookUpFinderRegionCard[] = [
  {
    province: "Western Cape",
    cities: "Cape Town · Stellenbosch · Sea Point",
    summary:
      "Connect with local singles in Cape Town and across the Western Cape looking for laid-back online dating, coastal meetups, and casual chat.",
  },
  {
    province: "Gauteng",
    cities: "Johannesburg · Pretoria · Sandton",
    summary:
      "Browse busy Gauteng dating scenes from Johannesburg and Sandton to Pretoria, built for direct adult introductions without endless swiping.",
  },
  {
    province: "KwaZulu-Natal",
    cities: "Durban · Umhlanga · Pietermaritzburg",
    summary:
      "Explore Durban dating sites activity and KwaZulu-Natal singles interested in spontaneous chats and no-strings local connections.",
  },
  {
    province: "Eastern Cape & Free State",
    cities: "Gqeberha (Port Elizabeth) · Bloemfontein",
    summary:
      "Reach adults across Gqeberha, Bloemfontein, and regional South African hubs through nationwide search filters on HookUpFinder.",
  },
];

export const hookupfinderGuidePoints = [
  {
    title: "Free-to-join South African dating",
    text: "Among free dating sites in South Africa, HookUpFinder lets adults register and explore profiles first before deciding whether any paid features on the provider site fit them.",
  },
  {
    title: "Casual & no-strings local chat",
    text: "Unlike traditional marriage-focused platforms, HookUpFinder centers on casual dating in South Africa — ideal for straightforward South Africa singles chat and relaxed meetups.",
  },
  {
    title: "Discreet 18+ adult dating in SA",
    text: "Online adult dating in South Africa is strictly for adults 18+. Review HookUpFinder's privacy controls, keep personal financial details private, and meet first in public places.",
  },
] as const;

export type HookUpFinderPreviewProfile = {
  handle: string;
  age: number;
  city: string;
  bio: string;
  image: string;
};

/**
 * Illustrative category preview cards — clearly labeled as sample previews;
 * live member profiles are hosted exclusively on the HookUpFinder provider site.
 */
export const hookupfinderPreviewProfiles: readonly HookUpFinderPreviewProfile[] = [
  {
    handle: "CapeBreeze29",
    age: 29,
    city: "Cape Town",
    bio: "Looking for someone easygoing who enjoys good conversation, sunset drinks near Sea Point, and keeping things honest.",
    image: unsplashPhoto("photo-1531123897727-8f129e1688ce", { w: 420, h: 420 }),
  },
  {
    handle: "CasualVibesZA",
    age: 34,
    city: "Johannesburg",
    bio: "Let's skip the small talk. We're both adults who know what we want — send a direct hello and let's see if we click.",
    image: unsplashPhoto("photo-1524250502761-1ac6f2e30d43", { w: 420, h: 420 }),
  },
  {
    handle: "DurbanGlow23",
    age: 23,
    city: "Durban",
    bio: "Here for fun chats, spontaneous evening plans, and someone with a great sense of humour who doesn't take life too seriously.",
    image: unsplashPhoto("photo-1517365830460-955ce3ccd263", { w: 420, h: 420 }),
  },
  {
    handle: "SandtonSpark",
    age: 27,
    city: "Sandton",
    bio: "Not overly picky — confidence, a strong personality, and respectful direct messaging go a long way with me.",
    image: unsplashPhoto("photo-1529626455594-4ff0802cfb7e", { w: 420, h: 420 }),
  },
  {
    handle: "PretoriaNight",
    age: 25,
    city: "Pretoria",
    bio: "Usually online in the evenings after work. Open to flirting, late-night messages, and meeting up when the vibe feels right.",
    image: unsplashPhoto("photo-1534751516642-a1af1ef26a56", { w: 420, h: 420 }),
  },
  {
    handle: "WildCoast32",
    age: 32,
    city: "Stellenbosch",
    bio: "Independent, adventurous, and looking for no-pressure company with singles nearby. Say hi if you're in South Africa.",
    image: unsplashPhoto("photo-1494790108377-be9c29b29330", { w: 420, h: 420 }),
  },
];

export const hookupfinderFaqs = [
  {
    question: "Is HookUpFinder available among South Africa dating sites?",
    answer:
      "Yes. HookUpFinder is listed for eligible adults aged 18 and older looking for casual dating and online dating in South Africa. Always confirm current regional features directly on the HookUpFinder provider site.",
  },
  {
    question:
      "Can I meet singles in Cape Town, Johannesburg, Durban, and Pretoria?",
    answer:
      "Yes. HookUpFinder supports South African visitors nationwide, including Cape Town and Stellenbosch in the Western Cape, Johannesburg, Sandton, and Pretoria in Gauteng, Durban in KwaZulu-Natal, as well as Gqeberha and Bloemfontein.",
  },
  {
    question: "Is HookUpFinder a free dating site in South Africa?",
    answer:
      "Initial registration on HookUpFinder is free so you can look around first. Optional paid upgrades or messaging features may be offered on the destination site — always check HookUpFinder's live terms and pricing before purchasing.",
  },
  {
    question: "What kind of dating does HookUpFinder focus on in South Africa?",
    answer:
      "HookUpFinder focuses on casual dating, flirty South Africa singles chat, and no-strings adult connections rather than long matchmaking questionnaires.",
  },
  {
    question: "Is online adult dating legal and discreet in South Africa?",
    answer:
      "Yes. Adults aged 18 and over may use online dating sites in South Africa. Privacy settings and moderation rules vary by platform, so review HookUpFinder's privacy policy and take normal personal safety precautions before meeting anyone.",
  },
  {
    question: "How do I join HookUpFinder from this page?",
    answer:
      "TheDateCompass is an independent offer showcase site and does not collect signups or store account details. Click any Visit or Continue button on this page to redirect directly to HookUpFinder via an affiliate link.",
  },
  {
    question: "Are the profile cards on this page real live accounts?",
    answer:
      "No. The profile cards shown here are illustrative category previews to give you a feel for South African casual dating listings. Live member profiles, search filters, and private messaging are available only on HookUpFinder.",
  },
] as const;
