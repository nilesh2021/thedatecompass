/**
 * Premium streaming and membership platforms covered by the /streaming silo.
 * Single source for the hub table, the region filter, the head-to-head page
 * and the "Alternatives" table on every review page.
 */
import { streamingLabelsEn, streamingLabelsFr } from "@/data/streaming/labels";
import type {
  SiloConfig,
  SiloHubContent,
  SiloLastUpdated,
  SiloPage,
  SiloPlatform,
  SiloRegionFilter,
  SiloReviewContent,
  SiloVersusContent,
} from "@/data/silo/types";

export const STREAMING_HUB_PATH = "/streaming";

export type StreamingPlatformId =
  | "adulttime"
  | "bellesaplus"
  | "dorcelclub"
  | "playboytv";

/** Content types for this silo, with platform ids checked at compile time. */
export type StreamingReviewContent = SiloReviewContent<StreamingPlatformId>;
export type StreamingHubContent = SiloHubContent<StreamingPlatformId>;
export type StreamingVersusContent = SiloVersusContent<StreamingPlatformId>;

export const STREAMING_LAST_UPDATED: SiloLastUpdated = {
  label: "December 20, 2026",
  iso: "2026-12-20",
};

export const STREAMING_LAST_UPDATED_FR: SiloLastUpdated = {
  label: "20 décembre 2026",
  iso: "2026-12-20",
};

/** Hub filter buttons; platforms list the region ids they belong to. */
const STREAMING_REGION_FILTERS: SiloRegionFilter[] = [
  { id: "all", label: "All" },
  { id: "anglo", label: "US / UK / CA / AU" },
  { id: "europe", label: "Europe / FR / DE" },
];

/**
 * Ranked as on the hub. `billingModel` fills the "Billing model" column and
 * `highlight` the "Device support" column. GEO pills are kept to six short
 * entries so they fit one row on a phone.
 */
export const streamingPlatforms: SiloPlatform<StreamingPlatformId>[] = [
  {
    id: "adulttime",
    name: "AdultTime",
    goHref: "/go/adulttime",
    reviewPath: "/streaming/adulttime-review",
    detailHref: "/streaming/adulttime-review",
    detailLabel: "Read the AdultTime review",
    rank: 1,
    rankLabel: "#1 overall",
    rating: 4.5,
    // Five pills plus "Worldwide" fit one row on a phone; DE is named in
    // the availability copy and the table.
    geoPills: ["Worldwide", "US", "UK", "CA", "AU"],
    regions: ["anglo", "europe"],
    bestFor: "Best overall: a broad multi-channel catalog",
    geoAvailability: "Worldwide",
    billingModel: "Recurring membership covering every channel; monthly or longer terms",
    highlight: "All devices: desktop, mobile and tablet",
    summary:
      "A subscription video-on-demand platform that gathers many channels and original series under one membership, available worldwide.",
    fr: {
      bestFor: "Meilleur choix global : un catalogue multi-chaînes",
      geoAvailability: "Monde entier",
      billingModel: "Abonnement reconductible pour toutes les chaînes ; mensuel ou longue durée",
      highlight: "Tous les appareils : ordinateur, mobile et tablette",
    },
  },
  {
    id: "bellesaplus",
    name: "BellesaPlus",
    goHref: "/go/bellesaplus",
    reviewPath: "/streaming/bellesa-plus-review",
    detailHref: "/streaming/bellesa-plus-review",
    detailLabel: "Read the BellesaPlus review",
    rank: 2,
    rankLabel: "#2 for a curated catalog",
    rating: 4.4,
    geoPills: ["US", "UK", "CA", "AU", "NZ"],
    regions: ["anglo"],
    bestFor: "A curated catalog made with women and couples in mind",
    geoAvailability: "US, UK, CA, AU and NZ only",
    billingModel: "Recurring membership covering the full catalog; monthly or longer terms",
    highlight: "All devices: desktop, mobile and tablet",
    summary:
      "A curated streaming membership built around original films and a smaller, hand-picked catalog, for viewers in five English-speaking countries.",
    availabilityNote: {
      pill: "5 countries",
      note: "BellesaPlus is available in the US, UK, CA, AU and NZ only.",
      fallbackPrompt: "Elsewhere? Try",
      // AdultTime first: it is worldwide and in English.
      fallbackIds: ["adulttime", "dorcelclub"],
    },
    fr: {
      bestFor: "Un catalogue sélectionné, pensé pour les femmes et les couples",
      geoAvailability: "US, UK, CA, AU et NZ uniquement",
      billingModel: "Abonnement reconductible pour tout le catalogue ; mensuel ou longue durée",
      highlight: "Tous les appareils : ordinateur, mobile et tablette",
    },
  },
  {
    id: "dorcelclub",
    name: "Dorcel Club",
    goHref: "/go/dorcelclub",
    reviewPath: "/streaming/dorcel-club-avis",
    detailHref: "/streaming/dorcel-club-avis",
    detailLabel: "Read the Dorcel Club review (French)",
    rank: 3,
    rankLabel: "#3 for France, Belgium and Switzerland",
    rating: 4.3,
    geoPills: ["Worldwide", "FR", "BE", "CH", "DE"],
    regions: ["europe"],
    bestFor: "French-speaking viewers in FR, BE and CH",
    geoAvailability: "Worldwide; strongest in FR, BE, CH and DE",
    billingModel: "Recurring membership to the studio catalog; monthly or longer terms",
    highlight: "Mobile and desktop",
    summary:
      "The membership site of a long-established French studio, with a French-language interface and a catalog of its own productions.",
    fr: {
      bestFor: "Le public francophone en France, Belgique et Suisse",
      geoAvailability: "Monde entier ; surtout FR, BE, CH et DE",
      billingModel: "Abonnement reconductible au catalogue du studio ; mensuel ou longue durée",
      highlight: "Mobile et ordinateur",
    },
  },
  {
    id: "playboytv",
    name: "PlayboyTV",
    goHref: "/go/playboytv",
    reviewPath: "/streaming/playboytv-review",
    detailHref: "/streaming/playboytv-review",
    detailLabel: "Read the PlayboyTV review",
    rank: 4,
    rankLabel: "#4 for original series",
    rating: 4.2,
    geoPills: ["Worldwide", "US", "UK", "CA", "AU"],
    regions: ["anglo"],
    bestFor: "Original series from a well-known brand",
    geoAvailability: "Worldwide; strongest in US, UK, CA, AU and NZ",
    billingModel: "Recurring membership covering every show; monthly or longer terms",
    highlight: "All devices: desktop, mobile and tablet",
    summary:
      "The streaming membership of a long-running television brand, built around episodic shows and series rather than a large film library.",
    fr: {
      bestFor: "Les séries originales d'une marque connue",
      geoAvailability: "Monde entier ; surtout US, UK, CA, AU et NZ",
      billingModel: "Abonnement reconductible pour toutes les émissions ; mensuel ou longue durée",
      highlight: "Tous les appareils : ordinateur, mobile et tablette",
    },
  },
];

/** The six indexable pages of the silo, in hub-first order. */
export const streamingSiloPages: SiloPage[] = [
  {
    path: STREAMING_HUB_PATH,
    lang: "en",
    label: "Best Premium Streaming & Membership Platforms (2027 Guide)",
    blurb: "The hub: all four platforms in one table, filterable by region.",
    fr: {
      label: "Les meilleures plateformes de streaming premium 2027 (en anglais)",
      blurb: "La vue d'ensemble : les quatre plateformes dans un tableau, avec filtre par région.",
    },
  },
  {
    path: "/streaming/bellesa-plus-vs-adulttime",
    lang: "en",
    label: "BellesaPlus vs AdultTime (2027)",
    blurb: "Side-by-side comparison of billing, catalog and who each one suits.",
    fr: {
      label: "BellesaPlus vs AdultTime 2027 (en anglais)",
      blurb: "Comparatif côte à côte : facturation, catalogue et public visé.",
    },
  },
  {
    path: "/streaming/bellesa-plus-review",
    lang: "en",
    label: "BellesaPlus Review 2027",
    blurb: "Pricing model, features, availability and whether it is worth it.",
    fr: {
      label: "Avis BellesaPlus 2027 (en anglais)",
      blurb: "Modèle tarifaire, fonctionnalités et pays couverts.",
    },
  },
  {
    path: "/streaming/adulttime-review",
    lang: "en",
    label: "AdultTime Review 2027",
    blurb: "Membership plans, catalog, billing and pros and cons.",
    fr: {
      label: "Avis AdultTime 2027 (en anglais)",
      blurb: "Formules d'abonnement, catalogue, facturation, avantages et inconvénients.",
    },
  },
  {
    path: "/streaming/playboytv-review",
    lang: "en",
    label: "PlayboyTV Review 2027",
    blurb: "Streaming plans, features and a plain-English billing guide.",
    fr: {
      label: "Avis PlayboyTV 2027 (en anglais)",
      blurb: "Formules de streaming, fonctionnalités et guide de facturation.",
    },
  },
  {
    path: "/streaming/dorcel-club-avis",
    lang: "fr",
    label: "Dorcel Club Avis 2027 (French)",
    blurb: "French-language review for France, Belgium and Switzerland.",
    fr: {
      label: "Dorcel Club Avis 2027",
      blurb: "Prix, abonnement, fiabilité et alternatives pour la France, la Belgique et la Suisse.",
    },
  },
];

/** Everything the shared templates in src/components/silo need. */
export const streamingSilo: SiloConfig = {
  hubPath: STREAMING_HUB_PATH,
  platforms: streamingPlatforms,
  pages: streamingSiloPages,
  regionFilters: STREAMING_REGION_FILTERS,
  placements: {
    hero: "streaming_hero",
    table: "streaming_table",
    card: "streaming_card",
    end: "streaming_end",
    fallback: "streaming_fallback",
  },
  labels: { en: streamingLabelsEn, fr: streamingLabelsFr },
};
