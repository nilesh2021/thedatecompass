import type { OfferGeo } from "@/data/affiliateOfferRegistry";

export type BlogLocale =
  | "en"
  | "de"
  | "fr"
  | "it"
  | "nl"
  | "cs"
  | "pl"
  | "hu"
  | "pt";

export type BlogFilterId =
  | "all"
  | "usa"
  | "uk"
  | "ca-au"
  | "de"
  | "fr"
  | "nordics"
  | "it"
  | "be-nl"
  | "cz"
  | "pl"
  | "hu"
  | "pt"
  | "safety";

export type BlogFaq = { question: string; answer: string };

export type BlogLink = { href: string; label: string };

export type BlogSection = {
  heading: string;
  paragraphs: string[];
};

export type BlogProsCons = {
  name: string;
  pros: string[];
  cons: string[];
};

export type BlogUiCopy = {
  home: string;
  blog: string;
  lastUpdated: string;
  disclosure: string;
  disclosureLink: string;
  offersHeading: string;
  offersIntro: string;
  tableHeading: string;
  tableName: string;
  tableBestFor: string;
  tableAvailability: string;
  tableCta: string;
  visit: string;
  prosHeading: string;
  consHeading: string;
  faqHeading: string;
  relatedHeading: string;
  bottomHeading: string;
  bottomBody: string;
  bottomCta: string;
  switcherHeading: string;
  switcherIntro: string;
  adultsOnly: string;
  mobileOnlyBadge: string;
};

export type BlogPost = {
  slug: string;
  locale: BlogLocale;
  filters: Exclude<BlogFilterId, "all">[];
  title: string;
  h1: string;
  description: string;
  kicker: string;
  excerpt: string;
  intro: string[];
  pageSlug: string;
  geos: OfferGeo[];
  featuredSlugs: string[];
  sections: BlogSection[];
  prosCons: BlogProsCons[];
  faqs: BlogFaq[];
  related: BlogLink[];
  lastUpdated: { label: string; iso: string };
  datePublished: string;
  showCountrySwitcher?: boolean;
};
