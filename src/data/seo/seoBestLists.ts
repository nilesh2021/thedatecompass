import type { HubCountrySlug } from "@/data/seo/offerRegistry";
import type { SeoFaq, SeoLastUpdated, SeoRelatedLink, SeoSection } from "@/data/seo/seoTypes";

/**
 * Best-list template data. First batch: no entries (generateStaticParams → []).
 * Add USA/UK/Canada rows later with unique intros and ready flags.
 */
export type SeoBestListOffer = {
  slug: string;
  name: string;
  rank: number;
  blurb: string;
  reviewHref: string | null;
};

export type SeoBestListEntry = {
  ready: boolean;
  country: HubCountrySlug;
  niche: string;
  path: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  offers: SeoBestListOffer[];
  sections: SeoSection[];
  faqs: SeoFaq[];
  relatedReviews: SeoRelatedLink[];
  hubHref: string;
  hubLabel: string;
  lastUpdated: SeoLastUpdated;
};

export const seoBestLists: SeoBestListEntry[] = [];

export function getSeoBestList(path: string): SeoBestListEntry | undefined {
  return seoBestLists.find((entry) => entry.path === path);
}

export function getReadySeoBestLists(): SeoBestListEntry[] {
  return seoBestLists.filter((entry) => entry.ready);
}
