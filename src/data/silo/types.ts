import type { OgLocale } from "@/lib/pageSeo";
import type { SeoFaq } from "@/data/seo/seoTypes";

/**
 * Shared types for the review silos (/creators, /streaming). A silo is a hub
 * page, a comparison page and one review per platform, all built from the
 * templates in src/components/silo.
 */

export type SiloLocale = "en" | "de" | "fr";

type TranslatedLocale = Exclude<SiloLocale, "en">;

export type SiloLastUpdated = { label: string; iso: string };

/** Comparison table cells that differ by language. */
export type SiloPlatformCopy = {
  bestFor: string;
  geoAvailability: string;
  billingModel: string;
  /** Last data column; its heading is `labels.table.highlight`. */
  highlight: string;
};

/** A platform that only takes some visitors, with where to send the rest. */
export type SiloAvailabilityNote<Id extends string = string> = {
  /** Short pill shown with the GEO pills. */
  pill: string;
  /** One sentence shown next to every CTA card for the platform. */
  note: string;
  /** Lead-in to the fallback links, for example "Elsewhere? Try". */
  fallbackPrompt: string;
  /** Platforms that take the other visitors, best first. */
  fallbackIds: Id[];
};

/** An availability note with its fallback platforms looked up. */
export type SiloResolvedNote = {
  note: string;
  fallbackPrompt: string;
  fallbacks: { name: string; goHref: string }[];
};

export type SiloPlatform<Id extends string = string> = SiloPlatformCopy & {
  id: Id;
  name: string;
  /** Internal redirect; the slug must exist in extraGoDestinations. */
  goHref: string;
  /** Full review page, or null when the platform only has a mini-review. */
  reviewPath: string | null;
  /** Where hub cards and table rows link for more detail. */
  detailHref: string;
  detailLabel: string;
  /** Position in the silo ranking. */
  rank: number;
  rankLabel: string;
  /** Editorial score out of 5, shown in the badge and in Review schema. */
  rating: number;
  geoPills: string[];
  /** Ids of the region filters the platform appears under. */
  regions: string[];
  summary: string;
  /** Set when the platform only works for some devices or countries. */
  availabilityNote?: SiloAvailabilityNote<Id>;
} & Partial<Record<TranslatedLocale, SiloPlatformCopy>>;

export type SiloPageCopy = { label: string; blurb: string };

/** An indexable page of the silo, as listed in the related-reviews block. */
export type SiloPage = SiloPageCopy & {
  path: string;
  /** hreflang of the page, set on links that cross languages. */
  lang: SiloLocale;
} & Partial<Record<TranslatedLocale, SiloPageCopy>>;

/** Placements sent as ?placement= (GA4 `placement`, Crak aff_sub4). */
export type SiloPlacements = {
  hero: string;
  table: string;
  card: string;
  end: string;
  /** Links to another platform for visitors a limited one cannot take. */
  fallback: string;
};

export type SiloRegionFilter = { id: string; label: string };

/** UI strings for the shared templates. `{name}` is replaced with the platform name. */
export type SiloLabels = {
  locale: SiloLocale;
  home: string;
  hub: string;
  breadcrumbAria: string;
  lastUpdated: string;
  quickVerdict: string;
  editorialRating: string;
  availableIn: string;
  bestFor: string;
  notIdealFor: string;
  disclosure: string;
  disclosureLink: string;
  keySpecs: string;
  signupBilling: string;
  billingNotes: string;
  prosCons: string;
  pros: string;
  cons: string;
  alternatives: string;
  faqEyebrow: string;
  faqTitle: string;
  relatedHeading: string;
  relatedIntro: string;
  table: {
    platform: string;
    bestFor: string;
    geo: string;
    billing: string;
    highlight: string;
    action: string;
    visit: string;
    review: string;
    current: string;
  };
};

export type SiloConfig = {
  hubPath: string;
  platforms: SiloPlatform[];
  pages: SiloPage[];
  /** Hub filter buttons; the first one ("all") shows every platform. */
  regionFilters: SiloRegionFilter[];
  placements: SiloPlacements;
  labels: { en: SiloLabels } & Partial<Record<TranslatedLocale, SiloLabels>>;
};

export type SiloSpec = { label: string; value: string };

export type SiloStep = { title: string; text: string };

export type SiloVerdict = {
  /**
   * One line inside the above-the-fold box. Keep it under 80 characters so
   * the CTA below it stays on screen on a phone.
   */
  headline: string;
  /** Fuller verdict shown directly below the box; also the Review body. */
  summary: string;
  bestFor: string;
  notIdealFor: string;
  /** Longer paragraphs below the box. */
  detail: string[];
};

export type SiloBottomCta = {
  heading: string;
  text: string;
  button: string;
};

/** Fields every page in a silo needs for metadata and chrome. */
export type SiloPageMeta = {
  path: string;
  locale: SiloLocale;
  ogLocale: OgLocale;
  /** Used verbatim as <title> and as the H1. */
  title: string;
  metaDescription: string;
  breadcrumbLabel: string;
  lastUpdated: SiloLastUpdated;
  /**
   * Page slug sent as ?page= (Crak aff_sub3) when the slug derived from the
   * path would be cut at the 32-character limit.
   */
  trackingSlug?: string;
};

export type SiloReviewContent<Id extends string = string> = SiloPageMeta & {
  platformId: Id;
  /** Sent as ?country= until the visitor's own country is known. */
  fallbackCountry?: string;
  heroCta: string;
  verdict: SiloVerdict;
  specs: SiloSpec[];
  signupIntro: string;
  signupSteps: SiloStep[];
  billingNotes: string[];
  pros: string[];
  cons: string[];
  alternativesIntro: string;
  faqs: SeoFaq[];
  bottomCta: SiloBottomCta;
};

export type SiloHubContent<Id extends string = string> = SiloPageMeta & {
  /** Platform behind the hero and bottom CTAs. */
  topPickId: Id;
  heroCta: string;
  verdict: SiloVerdict;
  /** Name of the ItemList in JSON-LD. */
  itemListName: string;
  tableHeading: string;
  tableIntro: string;
  filterHeading: string;
  filterIntro: string;
  /** Sentence under the cards that links to the silo's comparison page. */
  crossLink: { before: string; href: string; label: string; after: string };
  signupIntro: string;
  signupSteps: SiloStep[];
  billingNotes: string[];
  prosConsIntro: string;
  pros: string[];
  cons: string[];
  faqTitle: string;
  faqs: SeoFaq[];
  bottomCta: SiloBottomCta;
};

export type SiloMiniReview<Id extends string = string> = {
  platformId: Id;
  /** Heading after the rank number, for example "best overall". */
  tagline: string;
  paragraphs: string[];
  chooseIf: string;
};

export type SiloFitRow<Id extends string = string> = {
  need: string;
  platformId: Id;
  why: string;
};

/** Ranked "alternatives" page: every platform with a mini-review. */
export type SiloAlternativesContent<Id extends string = string> =
  SiloPageMeta & {
    topPickId: Id;
    heroCta: string;
    verdict: SiloVerdict;
    /** Name of the ItemList in JSON-LD. */
    itemListName: string;
    tableHeading: string;
    miniReviewsHeading: string;
    miniReviewsIntro: string;
    miniReviews: SiloMiniReview<Id>[];
    signupIntro: string;
    signupSteps: SiloStep[];
    billingNotes: string[];
    prosConsIntro: string;
    pros: string[];
    cons: string[];
    fitHeading: string;
    fitIntro: string;
    fitRows: SiloFitRow<Id>[];
    faqTitle: string;
    faqs: SeoFaq[];
    bottomCta: SiloBottomCta;
  };

/** One side of a head-to-head page. */
export type SiloVersusSide<Id extends string = string> = {
  platformId: Id;
  /** Membership and billing points for this platform. */
  billing: string[];
  /** Who this platform suits. */
  suits: string[];
  pros: string[];
  cons: string[];
};

/** Head-to-head page for two platforms. */
export type SiloVersusContent<Id extends string = string> = SiloPageMeta & {
  /** Platform behind the primary CTAs. */
  winnerId: Id;
  /** Left and right columns of the side-by-side table. */
  sides: [SiloVersusSide<Id>, SiloVersusSide<Id>];
  verdict: SiloVerdict;
  tableHeading: string;
  /** Rows of the side-by-side table; values follow the order of `sides`. */
  tableRows: { label: string; values: [string, string] }[];
  billingIntro: string;
  billingNotes: string[];
  suitsHeading: string;
  suitsIntro: string;
  prosConsIntro: string;
  alternativesHeading: string;
  alternativesIntro: string;
  faqTitle: string;
  faqs: SeoFaq[];
  bottomCta: { heading: string; text: string };
};
