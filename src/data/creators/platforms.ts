/**
 * Creator / fansite platforms covered by the /creators silo.
 * Single source for the hub table, the ranked comparison, the region filter
 * and the "Alternatives" table on every review page.
 */
import { creatorLabelsDe, creatorLabelsEn } from "@/data/creators/labels";
import type {
  SiloAlternativesContent,
  SiloConfig,
  SiloHubContent,
  SiloLastUpdated,
  SiloPage,
  SiloPlatform,
  SiloRegionFilter,
  SiloReviewContent,
} from "@/data/silo/types";

export const CREATORS_HUB_PATH = "/creators";

export type CreatorPlatformId =
  | "fanvue"
  | "sextpanther"
  | "flirtbate"
  | "mymfans"
  | "4based";

/** Content types for this silo, with platform ids checked at compile time. */
export type CreatorReviewContent = SiloReviewContent<CreatorPlatformId>;
export type CreatorHubContent = SiloHubContent<CreatorPlatformId>;
export type CreatorAlternativesContent =
  SiloAlternativesContent<CreatorPlatformId>;

export const CREATORS_LAST_UPDATED: SiloLastUpdated = {
  label: "December 20, 2026",
  iso: "2026-12-20",
};

export const CREATORS_LAST_UPDATED_DE: SiloLastUpdated = {
  label: "20. Dezember 2026",
  iso: "2026-12-20",
};

/** Hub filter buttons; platforms list the region ids they belong to. */
const CREATOR_REGION_FILTERS: SiloRegionFilter[] = [
  { id: "all", label: "All" },
  { id: "anglo", label: "US / UK / CA / AU" },
  { id: "dach", label: "Germany / DACH" },
  { id: "france-eu", label: "France / EU" },
];

/**
 * Ranked as in the OnlyFans-alternatives page. `billingModel` fills the
 * "Free signup vs paid membership" column and `highlight` the "Standout
 * feature" column.
 */
export const creatorPlatforms: SiloPlatform<CreatorPlatformId>[] = [
  {
    id: "fanvue",
    name: "Fanvue",
    goHref: "/go/fanvue",
    reviewPath: "/creators/fanvue-review",
    detailHref: "/creators/fanvue-review",
    detailLabel: "Read the Fanvue review",
    rank: 1,
    rankLabel: "#1 overall",
    rating: 4.6,
    geoPills: ["Worldwide", "US", "UK", "CA", "AU", "EU"],
    regions: ["anglo", "dach", "france-eu"],
    bestFor: "Best overall fan subscription site",
    geoAvailability: "Worldwide",
    billingModel: "Free account; paid per-creator subscriptions and extras",
    highlight: "Built-in creator search and discovery",
    summary:
      "A fan subscription site with a free account, per-creator memberships and search tools that make it easy to find new creators.",
    de: {
      bestFor: "Bester Allrounder für Fan-Abos",
      geoAvailability: "Weltweit",
      billingModel: "Kostenloses Konto; Abos pro Creator und Extras kostenpflichtig",
      highlight: "Integrierte Creator-Suche",
    },
  },
  {
    id: "sextpanther",
    name: "SextPanther",
    goHref: "/go/sexpanther",
    reviewPath: "/creators/sexpanther-review",
    detailHref: "/creators/sexpanther-review",
    detailLabel: "Read the SextPanther review",
    rank: 2,
    rankLabel: "#2 for 1-on-1 chat and messaging",
    rating: 4.4,
    geoPills: ["US", "UK", "CA", "AU", "EU"],
    regions: ["anglo", "france-eu"],
    bestFor: "1-on-1 chat and messaging",
    geoAvailability: "US, UK, CA, AU, EU",
    billingModel: "Free account; prepaid credits for messages and calls",
    highlight: "Direct messages, voice calls and video calls at per-creator rates",
    summary:
      "A messaging-first platform where you pay as you go for direct conversations with creators instead of a monthly membership.",
    de: {
      bestFor: "1:1-Chat und Nachrichten",
      geoAvailability: "US, UK, CA, AU, EU",
      billingModel: "Kostenloses Konto; Guthaben für Nachrichten und Anrufe",
      highlight: "Direktnachrichten, Sprach- und Videoanrufe zu Creator-Tarifen",
    },
  },
  {
    id: "flirtbate",
    name: "Flirtbate",
    goHref: "/go/flirtbate",
    reviewPath: "/creators/flirtbate-review",
    detailHref: "/creators/flirtbate-review",
    detailLabel: "Read the Flirtbate review",
    rank: 3,
    rankLabel: "#3 for live interactive sessions",
    rating: 4.3,
    geoPills: ["US", "UK", "CA", "AU", "BR"],
    regions: ["anglo"],
    bestFor: "Live interactive sessions",
    geoAvailability: "US, UK, CA, AU, BR (iOS mobile only)",
    billingModel: "Free account; pay-as-you-go credits for live sessions",
    highlight: "Real-time 1-on-1 video sessions",
    summary:
      "A live platform built around real-time video sessions with creators, billed as you go rather than by monthly membership.",
    availabilityNote: {
      pill: "iOS only",
      note: "Flirtbate is iOS mobile only (US, UK, CA, AU, BR).",
      fallbackPrompt: "On desktop or Android? Try",
      // Fanvue first: it is worldwide, so it also covers Brazil.
      fallbackIds: ["fanvue", "sextpanther"],
    },
    de: {
      bestFor: "Interaktive Live-Sitzungen",
      geoAvailability: "US, UK, CA, AU, BR (nur iOS-Mobilgeräte)",
      billingModel: "Kostenloses Konto; Guthaben für Live-Sitzungen",
      highlight: "1:1-Videositzungen in Echtzeit",
    },
  },
  {
    id: "mymfans",
    name: "MYM.fans",
    goHref: "/go/mymfans",
    reviewPath: null,
    detailHref: "/creators/onlyfans-alternatives#mymfans",
    detailLabel: "Read the MYM.fans mini-review",
    rank: 4,
    rankLabel: "#4 for Europe and France",
    rating: 4.2,
    geoPills: ["Worldwide", "FR", "EU"],
    regions: ["france-eu"],
    bestFor: "Fans in France and wider Europe",
    geoAvailability: "Worldwide; strongest in FR and EU",
    billingModel: "Free account; paid per-creator subscriptions and private requests",
    highlight: "French-language interface and a large European creator base",
    summary:
      "A European fan subscription site with a French-language interface, creator memberships and private content requests.",
    de: {
      bestFor: "Fans in Frankreich und Europa",
      geoAvailability: "Weltweit; Schwerpunkt FR und EU",
      billingModel: "Kostenloses Konto; Abos pro Creator und private Anfragen kostenpflichtig",
      highlight: "Französische Oberfläche und viele europäische Creator",
    },
  },
  {
    id: "4based",
    name: "4Based",
    goHref: "/go/4based",
    reviewPath: "/creators/4based-erfahrungen",
    detailHref: "/creators/4based-erfahrungen",
    detailLabel: "Read the 4Based review (German)",
    rank: 5,
    rankLabel: "#5 for Germany, Austria and Switzerland",
    rating: 4.1,
    geoPills: ["DE", "AT", "CH"],
    regions: ["dach"],
    bestFor: "German-speaking fans in DE, AT and CH",
    geoAvailability: "DE, AT, CH",
    billingModel: "Free account; paid subscriptions and unlockable posts",
    highlight: "German-language platform and support",
    summary:
      "A German-language creator platform for fans in Germany, Austria and Switzerland, with memberships, unlockable posts and direct messages.",
    de: {
      bestFor: "Deutschsprachige Fans in DE, AT und CH",
      geoAvailability: "DE, AT, CH",
      billingModel: "Kostenloses Konto; Abos und freischaltbare Inhalte kostenpflichtig",
      highlight: "Deutschsprachige Plattform mit deutschem Support",
    },
  },
];

/** The six indexable pages of the silo, in hub-first order. */
export const creatorSiloPages: SiloPage[] = [
  {
    path: CREATORS_HUB_PATH,
    lang: "en",
    label: "Best Creator & Fansite Platforms (2027 Guide)",
    blurb: "The hub: all five platforms in one table, filterable by region.",
    de: {
      label: "Die besten Creator- und Fan-Plattformen 2027 (englisch)",
      blurb: "Die Übersicht: alle fünf Plattformen in einer Tabelle, nach Region filterbar.",
    },
  },
  {
    path: "/creators/onlyfans-alternatives",
    lang: "en",
    label: "Best OnlyFans Alternatives in 2027",
    blurb: "A ranked comparison with a mini-review of each platform.",
    de: {
      label: "Die besten OnlyFans-Alternativen 2027 (englisch)",
      blurb: "Ranking mit Kurzbewertung jeder Plattform.",
    },
  },
  {
    path: "/creators/fanvue-review",
    lang: "en",
    label: "Fanvue Review 2027",
    blurb: "Pricing model, features, billing and whether it is legit.",
    de: {
      label: "Fanvue Review 2027 (englisch)",
      blurb: "Preismodell, Funktionen, Abrechnung und Seriosität.",
    },
  },
  {
    path: "/creators/sexpanther-review",
    lang: "en",
    label: "SextPanther Review 2027",
    blurb: "How pay-as-you-go messaging works, what it costs, pros and cons.",
    de: {
      label: "SextPanther Review 2027 (englisch)",
      blurb: "So funktionieren Nachrichten gegen Guthaben, Kosten, Vor- und Nachteile.",
    },
  },
  {
    path: "/creators/flirtbate-review",
    lang: "en",
    label: "Flirtbate Review 2027",
    blurb: "Live session features, pricing model and who it suits.",
    de: {
      label: "Flirtbate Review 2027 (englisch)",
      blurb: "Live-Sitzungen, Preismodell und für wen es sich eignet.",
    },
  },
  {
    path: "/creators/4based-erfahrungen",
    lang: "de",
    label: "4Based Erfahrungen 2027 (German)",
    blurb: "German-language review for Germany, Austria and Switzerland.",
    de: {
      label: "4Based Erfahrungen 2027",
      blurb: "Kosten, Seriosität und Alternativen für DE, AT und CH.",
    },
  },
];

/** Everything the shared templates in src/components/silo need. */
export const creatorsSilo: SiloConfig = {
  hubPath: CREATORS_HUB_PATH,
  platforms: creatorPlatforms,
  pages: creatorSiloPages,
  regionFilters: CREATOR_REGION_FILTERS,
  placements: {
    hero: "creators_hero",
    table: "creators_table",
    card: "creators_card",
    end: "creators_end",
    fallback: "creators_fallback",
  },
  labels: { en: creatorLabelsEn, de: creatorLabelsDe },
};
