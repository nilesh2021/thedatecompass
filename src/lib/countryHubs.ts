import { australiaOffers } from "@/data/countries/australia";
import { canadaOffers } from "@/data/countries/canada";
import { denmarkOffers } from "@/data/countries/denmark";
import { franceOffers } from "@/data/countries/france";
import { ukOffers } from "@/data/countries/uk";
import { fetishPartnerCountryPages } from "@/data/fetishPartnerCountryPages";
import { fuckFinderCountryPages } from "@/data/fuckFinderCountryPages";
import { germanyOffers } from "@/data/germanyOffers";
import { manfinderCountryPages } from "@/data/manfinderCountryPages";
import { USA_REVIEW_SLUGS, usaOffers } from "@/data/usaOffers";
import type { OgLocale } from "@/lib/pageSeo";

const SITE_URL = "https://www.thedatecompass.com";

export type HubSlug =
  | "usa"
  | "uk"
  | "canada"
  | "australia"
  | "germany"
  | "france"
  | "denmark";

/** English hubs. DE/FR/DK English hubs are en-<region>; their local-language twins are below. */
const HUB_HREFLANG: Record<HubSlug, string> = {
  usa: "en-US",
  uk: "en-GB",
  canada: "en-CA",
  australia: "en-AU",
  germany: "en-DE",
  france: "en-FR",
  denmark: "en-DK",
};

const HUB_OG_LOCALE: Record<HubSlug, OgLocale> = {
  usa: "en_US",
  uk: "en_GB",
  canada: "en_CA",
  australia: "en_AU",
  germany: "de_DE",
  france: "fr_FR",
  denmark: "da_DK",
};

export function isHubSlug(slug: string): slug is HubSlug {
  return slug in HUB_HREFLANG;
}

export function hubOgLocale(slug: HubSlug): OgLocale {
  return HUB_OG_LOCALE[slug];
}

export type LocalHubSlug = "de" | "fr" | "dk";

export type LocalHubInfo = {
  slug: LocalHubSlug;
  hreflang: string;
  ogLocale: OgLocale;
  englishHub: HubSlug;
  /** Native country label used in navigation. */
  label: string;
};

export const LOCAL_HUBS: Record<LocalHubSlug, LocalHubInfo> = {
  de: { slug: "de", hreflang: "de-DE", ogLocale: "de_DE", englishHub: "germany", label: "Deutschland" },
  fr: { slug: "fr", hreflang: "fr-FR", ogLocale: "fr_FR", englishHub: "france", label: "France (français)" },
  dk: { slug: "dk", hreflang: "da-DK", ogLocale: "da_DK", englishHub: "denmark", label: "Danmark" },
};

export function localHubForEnglishHub(slug: HubSlug): LocalHubInfo | undefined {
  return Object.values(LOCAL_HUBS).find((hub) => hub.englishHub === slug);
}

/**
 * Reciprocal hreflang set shared by every English and local-language hub
 * and the homepage (x-default). Each page lists all of them, itself included.
 */
export function hubLanguageAlternates(): Record<string, string> {
  return {
    ...Object.fromEntries(
      (Object.entries(HUB_HREFLANG) as [HubSlug, string][]).map(([slug, lang]) => [
        lang,
        `${SITE_URL}/${slug}`,
      ]),
    ),
    ...Object.fromEntries(
      Object.values(LOCAL_HUBS).map((hub) => [hub.hreflang, `${SITE_URL}/${hub.slug}`]),
    ),
    "x-default": SITE_URL,
  };
}

export function hubAlternates(slug: HubSlug | LocalHubSlug) {
  return {
    canonical: `${SITE_URL}/${slug}`,
    languages: hubLanguageAlternates(),
  };
}

export type HubLink = { href: string; label: string };

type ReviewOffer = { name: string; slug?: string; reviewReady?: boolean };

function reviewLinks(hub: HubSlug, offers: readonly ReviewOffer[]): HubLink[] {
  return offers
    .filter((offer) => offer.slug && offer.reviewReady)
    .map((offer) => ({
      href: `/${hub}/${offer.slug}-review`,
      label: `${offer.name} review`,
    }));
}

const usaReviewLinks: HubLink[] = USA_REVIEW_SLUGS.map((slug) => {
  const offer = usaOffers.find((item) => item.slug === slug);
  return { href: `/usa/${slug}-review`, label: `${offer?.name ?? slug} review` };
});

const REVIEW_LINKS: Record<HubSlug, HubLink[]> = {
  usa: usaReviewLinks,
  uk: reviewLinks("uk", ukOffers),
  canada: reviewLinks("canada", canadaOffers),
  australia: reviewLinks("australia", australiaOffers),
  germany: reviewLinks("germany", germanyOffers),
  france: reviewLinks("france", franceOffers),
  denmark: reviewLinks("denmark", denmarkOffers),
};

/** Local guides that live outside the brand country-page datasets. */
const EXTRA_GUIDES: Record<HubSlug, HubLink[]> = {
  usa: [{ href: "/usa/gaybloom", label: "GayBloom guide" }],
  uk: [],
  canada: [{ href: "/canada/fetishpartner", label: "FetishPartner guide" }],
  australia: [{ href: "/offers/gonaughty-australia", label: "GoNaughty guide" }],
  germany: [
    { href: "/de/fremdgehen69", label: "Fremdgehen69 Ratgeber (Deutsch)" },
    { href: "/de/fetishpartner", label: "FetishPartner Ratgeber (Deutsch)" },
  ],
  france: [],
  denmark: [{ href: "/offers/realsexclub-denmark", label: "RealSexClub guide" }],
};

type BrandCountryPage = { path: string; countryToken: string };

function brandGuides(
  hub: HubSlug,
  brand: string,
  pages: readonly BrandCountryPage[],
): HubLink[] {
  return pages
    .filter((page) => page.countryToken === hub)
    .map((page) => ({ href: page.path, label: `${brand} guide` }));
}

export function getHubGuideLinks(hub: HubSlug): HubLink[] {
  const links = [
    ...brandGuides(hub, "FuckFinder", fuckFinderCountryPages),
    ...brandGuides(hub, "Manfinder", manfinderCountryPages),
    ...brandGuides(hub, "FetishPartner", fetishPartnerCountryPages),
    ...EXTRA_GUIDES[hub],
  ];
  const seen = new Set<string>();
  return links.filter((link) => (seen.has(link.href) ? false : (seen.add(link.href), true)));
}

export function getHubReviewLinks(hub: HubSlug): HubLink[] {
  return REVIEW_LINKS[hub];
}

export const HUB_COUNTRY_LINKS: (HubLink & { slug: HubSlug })[] = [
  { slug: "usa", href: "/usa", label: "United States" },
  { slug: "uk", href: "/uk", label: "United Kingdom" },
  { slug: "canada", href: "/canada", label: "Canada" },
  { slug: "australia", href: "/australia", label: "Australia" },
  { slug: "germany", href: "/germany", label: "Germany" },
  { slug: "france", href: "/france", label: "France" },
  { slug: "denmark", href: "/denmark", label: "Denmark" },
];
