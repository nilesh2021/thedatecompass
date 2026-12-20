import type {
  CreatorLastUpdated,
  CreatorLocale,
  CreatorPlatformId,
} from "@/data/creators/platforms";
import type { OgLocale } from "@/lib/pageSeo";
import type { SeoFaq } from "@/data/seo/seoTypes";

export type CreatorSpec = { label: string; value: string };

export type CreatorStep = { title: string; text: string };

export type CreatorVerdict = {
  /**
   * One line inside the above-the-fold box. Keep it under about 100
   * characters so the CTA below it stays on screen on a phone.
   */
  headline: string;
  /** Fuller verdict shown directly below the box; also the Review body. */
  summary: string;
  bestFor: string;
  notIdealFor: string;
  /** Longer paragraphs below the box. */
  detail: string[];
};

export type CreatorBottomCta = {
  heading: string;
  text: string;
  button: string;
};

/** Fields every page in the silo needs for metadata and chrome. */
export type CreatorPageMeta = {
  path: string;
  locale: CreatorLocale;
  ogLocale: OgLocale;
  /** Used verbatim as <title> and as the H1. */
  title: string;
  metaDescription: string;
  breadcrumbLabel: string;
  lastUpdated: CreatorLastUpdated;
};

export type CreatorReviewContent = CreatorPageMeta & {
  platformId: CreatorPlatformId;
  /** Sent as ?country= until the visitor's own country is known. */
  fallbackCountry?: string;
  heroCta: string;
  verdict: CreatorVerdict;
  specs: CreatorSpec[];
  signupIntro: string;
  signupSteps: CreatorStep[];
  billingNotes: string[];
  pros: string[];
  cons: string[];
  alternativesIntro: string;
  faqs: SeoFaq[];
  bottomCta: CreatorBottomCta;
};

/** UI strings for the shared templates. `{name}` is replaced with the platform name. */
export type CreatorLabels = {
  locale: CreatorLocale;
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
    signup: string;
    standout: string;
    action: string;
    visit: string;
    review: string;
    current: string;
  };
};

export function fillName(template: string, name: string): string {
  return template.replace(/\{name\}/g, name);
}
