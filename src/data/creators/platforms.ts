/**
 * Creator / fansite platforms covered by the /creators silo.
 * Single source for the hub table, the ranked comparison, the region filter
 * and the "Alternatives" table on every review page.
 */

export const CREATORS_HUB_PATH = "/creators";

export type CreatorPlatformId =
  | "fanvue"
  | "sextpanther"
  | "flirtbate"
  | "mymfans"
  | "4based";

export type CreatorRegion = "anglo" | "dach" | "france-eu";

export type CreatorLocale = "en" | "de";

/** Placements sent as ?placement= (GA4 `placement`, Crak aff_sub4). */
export type CreatorPlacement =
  | "creators_hero"
  | "creators_table"
  | "creators_card"
  | "creators_end"
  /** Link to another platform for visitors a device-limited one cannot take. */
  | "creators_fallback";

export type CreatorLastUpdated = { label: string; iso: string };

export const CREATORS_LAST_UPDATED: CreatorLastUpdated = {
  label: "December 20, 2026",
  iso: "2026-12-20",
};

export const CREATORS_LAST_UPDATED_DE: CreatorLastUpdated = {
  label: "20. Dezember 2026",
  iso: "2026-12-20",
};

export const CREATOR_REGION_FILTERS: {
  id: "all" | CreatorRegion;
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "anglo", label: "US / UK / CA / AU" },
  { id: "dach", label: "Germany / DACH" },
  { id: "france-eu", label: "France / EU" },
];

/** Table cells that differ by language. */
export type CreatorPlatformCopy = {
  bestFor: string;
  geoAvailability: string;
  signupModel: string;
  standout: string;
};

/** A platform that only works on some devices, with where to send the rest. */
export type CreatorDeviceLimit = {
  /** Short pill shown with the GEO pills. */
  pill: string;
  /** One sentence shown next to every CTA card for the platform. */
  note: string;
  /** Lead-in to the fallback links, for example "On desktop or Android? Try". */
  fallbackPrompt: string;
  /** Platforms that take the other devices, best first. */
  fallbackIds: CreatorPlatformId[];
};

export type CreatorPlatform = CreatorPlatformCopy & {
  id: CreatorPlatformId;
  name: string;
  /** Internal redirect; the slug must exist in extraGoDestinations. */
  goHref: string;
  /** Full review page, or null when the platform only has a mini-review. */
  reviewPath: string | null;
  /** Where hub cards and table rows link for more detail. */
  detailHref: string;
  detailLabel: string;
  /** Position in the OnlyFans-alternatives ranking. */
  rank: number;
  rankLabel: string;
  /** Editorial score out of 5, shown in the badge and in Review schema. */
  rating: number;
  geoPills: string[];
  regions: CreatorRegion[];
  summary: string;
  /** Set when the platform only works on some devices. */
  deviceLimit?: CreatorDeviceLimit;
  de: CreatorPlatformCopy;
};

export const creatorPlatforms: CreatorPlatform[] = [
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
    signupModel: "Free account; paid per-creator subscriptions and extras",
    standout: "Built-in creator search and discovery",
    summary:
      "A fan subscription site with a free account, per-creator memberships and search tools that make it easy to find new creators.",
    de: {
      bestFor: "Bester Allrounder für Fan-Abos",
      geoAvailability: "Weltweit",
      signupModel: "Kostenloses Konto; Abos pro Creator und Extras kostenpflichtig",
      standout: "Integrierte Creator-Suche",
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
    signupModel: "Free account; prepaid credits for messages and calls",
    standout: "Direct messages, voice calls and video calls at per-creator rates",
    summary:
      "A messaging-first platform where you pay as you go for direct conversations with creators instead of a monthly membership.",
    de: {
      bestFor: "1:1-Chat und Nachrichten",
      geoAvailability: "US, UK, CA, AU, EU",
      signupModel: "Kostenloses Konto; Guthaben für Nachrichten und Anrufe",
      standout: "Direktnachrichten, Sprach- und Videoanrufe zu Creator-Tarifen",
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
    signupModel: "Free account; pay-as-you-go credits for live sessions",
    standout: "Real-time 1-on-1 video sessions",
    summary:
      "A live platform built around real-time video sessions with creators, billed as you go rather than by monthly membership.",
    deviceLimit: {
      pill: "iOS only",
      note: "Flirtbate is iOS mobile only (US, UK, CA, AU, BR).",
      fallbackPrompt: "On desktop or Android? Try",
      // Fanvue first: it is worldwide, so it also covers Brazil.
      fallbackIds: ["fanvue", "sextpanther"],
    },
    de: {
      bestFor: "Interaktive Live-Sitzungen",
      geoAvailability: "US, UK, CA, AU, BR (nur iOS-Mobilgeräte)",
      signupModel: "Kostenloses Konto; Guthaben für Live-Sitzungen",
      standout: "1:1-Videositzungen in Echtzeit",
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
    signupModel: "Free account; paid per-creator subscriptions and private requests",
    standout: "French-language interface and a large European creator base",
    summary:
      "A European fan subscription site with a French-language interface, creator memberships and private content requests.",
    de: {
      bestFor: "Fans in Frankreich und Europa",
      geoAvailability: "Weltweit; Schwerpunkt FR und EU",
      signupModel: "Kostenloses Konto; Abos pro Creator und private Anfragen kostenpflichtig",
      standout: "Französische Oberfläche und viele europäische Creator",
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
    signupModel: "Free account; paid subscriptions and unlockable posts",
    standout: "German-language platform and support",
    summary:
      "A German-language creator platform for fans in Germany, Austria and Switzerland, with memberships, unlockable posts and direct messages.",
    de: {
      bestFor: "Deutschsprachige Fans in DE, AT und CH",
      geoAvailability: "DE, AT, CH",
      signupModel: "Kostenloses Konto; Abos und freischaltbare Inhalte kostenpflichtig",
      standout: "Deutschsprachige Plattform mit deutschem Support",
    },
  },
];

export function getCreatorPlatform(id: CreatorPlatformId): CreatorPlatform {
  const platform = creatorPlatforms.find((entry) => entry.id === id);
  if (!platform) throw new Error(`Unknown creator platform: ${id}`);
  return platform;
}

/** Language-specific table cells for a platform. */
export function creatorPlatformCopy(
  platform: CreatorPlatform,
  locale: CreatorLocale,
): CreatorPlatformCopy {
  return locale === "de" ? platform.de : platform;
}

export type CreatorSiloPage = {
  path: string;
  /** hreflang of the page, set on links that cross languages. */
  lang: CreatorLocale;
  label: string;
  blurb: string;
  de: { label: string; blurb: string };
};

/** Rating as shown to readers: 4.6/5 in English, 4,6/5 in German. */
export function formatCreatorRating(
  rating: number,
  locale: CreatorLocale,
): string {
  const value = rating.toFixed(1);
  return locale === "de" ? value.replace(".", ",") : value;
}

/** The six indexable pages of the silo, in hub-first order. */
export const creatorSiloPages: CreatorSiloPage[] = [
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

/**
 * Language of a silo page, for hreflang on links that cross languages.
 * Accepts a path with an optional #fragment.
 */
export function creatorPathLang(href: string): CreatorLocale {
  const path = href.split("#")[0];
  return creatorSiloPages.find((page) => page.path === path)?.lang ?? "en";
}
