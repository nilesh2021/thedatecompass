import { australiaOffers } from "@/data/countries/australia";
import { canadaOffers } from "@/data/countries/canada";
import { countries } from "@/data/countries";
import { denmarkOffers } from "@/data/countries/denmark";
import { franceOffers } from "@/data/countries/france";
import { ukOffers } from "@/data/countries/uk";
import { casualDatingOffer } from "@/data/casualDatingOffers";
import { germanyOffers } from "@/data/germanyOffers";
import { grannyHunterOffer } from "@/data/grannyHunterOffers";
import { manFinderOffer } from "@/data/manFinderOffers";
import { milfDatingOffer } from "@/data/milfDatingOffers";
import { naughtycharmOffer } from "@/data/naughtycharmOffers";
import { realSexClubOffer } from "@/data/realSexClubOffer";
import { transDateOffer } from "@/data/transDateDatingOffers";
import { fetishPartnerCountryPages } from "@/data/fetishPartnerCountryPages";
import { fuckFinderCountryPages } from "@/data/fuckFinderCountryPages";
import { manfinderCountryPages } from "@/data/manfinderCountryPages";
import { realSexClubCountryPages } from "@/data/realSexClubCountryPages";
import { usaOffers } from "@/data/usaOffers";
import { hubOgLocale, isHubSlug } from "@/lib/countryHubs";

export const SITE_NAME = "TheDateCompass";
export const SITE_URL = "https://www.thedatecompass.com";

export const SEO_YEAR = new Date().getFullYear();

export type OgLocale =
  | "en_US"
  | "en_GB"
  | "en_AU"
  | "en_CA"
  | "de_DE"
  | "fr_FR"
  | "da_DK"
  | "pt_PT";

const DESC_MIN = 120;
const DESC_MAX = 155;
const TITLE_MAX = 60;

export type BrandSeo = {
  title: string;
  headline: string;
  description: string;
  locale: OgLocale;
};

type BrandPage = {
  path: string;
  brand: string;
  country?: string;
  category?: string;
  keyFocus?: string;
  german?: boolean;
  localeHint?: string;
};

type OfferLike = {
  name: string;
  slug?: string;
  category: string;
  country?: string;
  keyFocus?: string;
};

const COUNTRY_TOKEN_LABELS: Record<string, string> = {
  australia: "Australia",
  austria: "Austria",
  canada: "Canada",
  "czech-republic": "Czech Republic",
  denmark: "Denmark",
  finland: "Finland",
  france: "France",
  germany: "Germany",
  hungary: "Hungary",
  ireland: "Ireland",
  italy: "Italy",
  netherlands: "Netherlands",
  "new-zealand": "New Zealand",
  norway: "Norway",
  sweden: "Sweden",
  switzerland: "Switzerland",
  uk: "UK",
  usa: "USA",
};

export function seoCountryLabel(token: string): string {
  const key = token.trim().toLowerCase();
  if (COUNTRY_TOKEN_LABELS[key]) return COUNTRY_TOKEN_LABELS[key];
  return key
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function ogLocaleForCountry(country?: string): OgLocale {
  const key = (country ?? "").trim().toLowerCase();
  if (key === "uk" || key === "united kingdom" || key === "gb") return "en_GB";
  if (key === "australia" || key === "au") return "en_AU";
  if (key === "canada" || key === "ca") return "en_CA";
  if (key === "de" || key === "deutsch" || key === "deutschland") return "de_DE";
  if (key === "pt" || key === "portugal") return "pt_PT";
  return "en_US";
}

function clipToMax(sentence: string): string {
  if (sentence.length <= DESC_MAX) return sentence;
  const slice = sentence.slice(0, DESC_MAX);
  const cut = slice.lastIndexOf(" ");
  let clipped = (cut >= DESC_MIN ? slice.slice(0, cut) : slice).replace(/[\s,;:-]+$/, "").trim();
  if (!/[.!?]$/.test(clipped)) clipped = `${clipped}.`;
  return clipped.length <= DESC_MAX ? clipped : clipped.slice(0, DESC_MAX).trim();
}

/** Join complete sentences so the result stays inside 120–155 characters. */
export function fitDescription(sentences: string[]): string {
  const parts = sentences.map((sentence) => sentence.replace(/\s+/g, " ").trim()).filter(Boolean);
  let text = "";

  for (const part of parts) {
    const next = text ? `${text} ${part}` : part;
    if (next.length <= DESC_MAX) text = next;
    else if (!text) text = clipToMax(part);
  }

  if (text.length >= DESC_MIN) return text;

  const pads = [
    "Offers are third-party listings.",
    "Confirm details on the provider site.",
  ];
  for (const pad of pads) {
    if (text.length >= DESC_MIN) break;
    const next = `${text} ${pad}`.trim();
    if (next.length <= DESC_MAX) text = next;
  }

  return text;
}

function keyFocusSnippet(page: BrandPage): string {
  if (page.keyFocus) {
    const focus = page.keyFocus.replace(/\s+/g, " ").trim();
    if (focus.length <= 48) return focus.charAt(0).toLowerCase() + focus.slice(1);
    const cut = focus.slice(0, 45).replace(/\s+\S*$/, "");
    return cut.charAt(0).toLowerCase() + cut.slice(1);
  }
  if (page.category) {
    const cat = page.category.replace(/\s+/g, " ").trim().toLowerCase();
    if (cat.length <= 40) return cat;
    return cat.slice(0, 40).replace(/\s+\S*$/, "");
  }
  return "how signup works";
}

function isHungarianProviderPage(page: BrandPage): boolean {
  return page.path.startsWith("/hu/");
}

function trimTitleToMax(title: string): string {
  if (title.length <= TITLE_MAX) return title;
  const withoutSite = title.replace(` | ${SITE_NAME}`, "").trim();
  if (withoutSite.length <= TITLE_MAX) return withoutSite;
  const withoutLegit = withoutSite.replace(/: Is It Legit\?/, "").replace(/: Megbízható\?/, "");
  if (withoutLegit.length <= TITLE_MAX) return withoutLegit;
  return withoutLegit.slice(0, TITLE_MAX).replace(/\s+\S*$/, "").trim();
}

export function buildReviewProviderTitle(
  page: BrandPage,
  year: number = SEO_YEAR,
  disambiguator?: string,
): string {
  const hu = isHungarianProviderPage(page);
  const suffix = disambiguator ? ` (${disambiguator})` : "";
  const countryPart = page.country ? ` ${page.country}` : "";

  let core: string;
  if (hu) {
    core = `${page.brand} értékelés${countryPart} ${year}: Megbízható?${suffix}`;
  } else if (page.country) {
    core = `${page.brand} Review${countryPart} ${year}: Is It Legit?${suffix}`;
  } else {
    core = `${page.brand} Review ${year}: Is It Legit?${suffix}`;
  }

  return trimTitleToMax(`${core} | ${SITE_NAME}`);
}

export function buildReviewProviderDescription(page: BrandPage, year: number = SEO_YEAR): string {
  const focus = keyFocusSnippet(page);

  if (isHungarianProviderPage(page)) {
    const huFocus =
      page.keyFocus && /[áéíóöőúüű]/i.test(page.keyFocus)
        ? page.keyFocus
        : "réteg- és fétisérdeklődésű kapcsolatok";
    return fitDescription([
      `Megbízható a ${page.brand}? ${year}-es értékelésünk bemutatja, kinek szól, a ${huFocus} fókuszt és mit érdemes ellenőrizni.`,
      "Csak 18 éven felülieknek. A feltételeket a szolgáltatónál ellenőrizze.",
    ]);
  }

  const core = `Is ${page.brand} legit? Our ${year} ${page.brand} review covers who it's for, ${focus}, and what to check before joining. 18+ only.`;
  if (core.length <= DESC_MAX && core.length >= DESC_MIN) return core;
  return fitDescription([
    `Is ${page.brand} legit? Our ${year} ${page.brand} review covers who it's for, ${focus}, and what to check before joining.`,
    "18+ only.",
  ]);
}

function reviewPages(offers: OfferLike[], hub: string, fallbackCountry: string): BrandPage[] {
  return offers.flatMap((offer) => {
    if (!offer.slug) return [];
    return [
      {
        path: `/${hub}/${offer.slug}-review`,
        brand: offer.name,
        country: offer.country || fallbackCountry,
        category: offer.category,
        keyFocus: offer.keyFocus,
        localeHint: hub,
      },
    ];
  });
}

function offerBySlug<T extends { slug?: string }>(offers: T[], slug: string): T | undefined {
  return offers.find((offer) => offer.slug === slug);
}

const gonaughty = offerBySlug(australiaOffers, "gonaughty");
const gayBloom = offerBySlug(usaOffers, "gaybloom");
const fremdgehen = offerBySlug(germanyOffers, "fremdgehen69");
const fetishPartner = offerBySlug(germanyOffers, "fetishpartner");
const fetishPartnerCanada = offerBySlug(canadaOffers, "fetishpartner");

const INDEXABLE_OFFERS = new Set([
  "/offers/manfinder",
  "/offers/gay-dating-usa",
  "/offers/grannyhunter",
  "/offers/milf-dating",
  "/offers/casual-dating",
  "/offers/transdate-dating",
  "/offers/realsexclub",
  "/offers/realsexclub-denmark",
  "/offers/gonaughty-australia",
  "/offers/transdate-dating-sites",
  "/offers/hookupfinder",
  "/offers/horucisused",
  "/offers/wannahookup",
  "/offers/naughtycharm",
  "/pt/beijosquentes",
  "/usa/gaybloom",
  "/de/fremdgehen69",
  "/de/fetishpartner",
  "/canada/fetishpartner",
  ...fetishPartnerCountryPages.map((page) => page.path),
  ...fuckFinderCountryPages.map((page) => page.path),
  ...manfinderCountryPages.map((page) => page.path),
  ...realSexClubCountryPages.map((page) => page.path),
]);

const brandPages: BrandPage[] = [
  ...reviewPages(usaOffers, "usa", "USA"),
  ...reviewPages(germanyOffers, "germany", "Germany"),
  ...reviewPages(franceOffers, "france", "France"),
  ...reviewPages(canadaOffers, "canada", "Canada"),
  ...reviewPages(australiaOffers, "australia", "Australia"),
  ...reviewPages(ukOffers, "uk", "UK"),
  ...reviewPages(denmarkOffers, "denmark", "Denmark"),
  {
    path: "/offers/manfinder",
    brand: manFinderOffer.name,
    category: manFinderOffer.category,
    keyFocus: "gay men seeking connections",
  },
  {
    path: "/offers/manfinder-v2",
    brand: manFinderOffer.name,
    category: manFinderOffer.category,
    keyFocus: "gay men seeking connections",
  },
  {
    path: "/offers/grannyhunter",
    brand: grannyHunterOffer.name,
    category: grannyHunterOffer.category,
    keyFocus: "mature dating preferences",
  },
  {
    path: "/offers/milf-dating",
    brand: milfDatingOffer.name,
    category: milfDatingOffer.category,
    keyFocus: "mature singles and low-pressure dating",
  },
  {
    path: "/offers/casual-dating",
    brand: casualDatingOffer.name,
    category: casualDatingOffer.category,
    keyFocus: "casual adult connections",
  },
  {
    path: "/offers/transdate-dating",
    brand: transDateOffer.name,
    category: transDateOffer.category,
    keyFocus: "inclusive transgender connections",
  },
  {
    path: "/offers/realsexclub",
    brand: realSexClubOffer.name,
    category: realSexClubOffer.category,
    keyFocus: "adult dating and social listings",
  },
  {
    path: "/offers/naughtycharm",
    brand: naughtycharmOffer.name,
    category: naughtycharmOffer.category,
    keyFocus: "discreet casual dating for US adults",
  },
  {
    path: "/offers/realsexclub-denmark",
    brand: realSexClubOffer.name,
    country: "Denmark",
    category: realSexClubOffer.category,
    keyFocus: "adult dating and social listings",
    localeHint: "denmark",
  },
  {
    path: "/offers/gonaughty-australia",
    brand: gonaughty?.name ?? "GoNaughty",
    country: gonaughty?.country ?? "Australia",
    category: gonaughty?.category,
    keyFocus: gonaughty?.keyFocus,
    localeHint: "australia",
  },
  {
    path: "/offers/transdate-dating-sites",
    brand: transDateOffer.name,
    country: "Norway",
    category: transDateOffer.category,
    keyFocus: "inclusive transgender connections",
  },
  {
    path: "/offers/free-dating-sites-for-gay",
    brand: manFinderOffer.name,
    category: manFinderOffer.category,
    keyFocus: "gay men seeking connections",
  },
  {
    path: "/offers/gay-dating-usa",
    brand: manFinderOffer.name,
    country: "USA",
    category: manFinderOffer.category,
    keyFocus: "gay men seeking connections",
    localeHint: "usa",
  },
  {
    path: "/usa/gaybloom",
    brand: gayBloom?.name ?? "GayBloom",
    country: "USA",
    category: gayBloom?.category,
    keyFocus: gayBloom?.keyFocus,
    localeHint: "usa",
  },
  {
    path: "/de/fremdgehen69",
    brand: fremdgehen?.name ?? "Fremdgehen69",
    country: "Germany",
    category: fremdgehen?.category,
    keyFocus: fremdgehen?.keyFocus,
    german: true,
    localeHint: "de",
  },
  {
    path: "/de/fetishpartner",
    brand: fetishPartner?.name ?? "FetishPartner",
    country: "Germany",
    category: fetishPartner?.category,
    keyFocus: fetishPartner?.keyFocus,
    german: true,
    localeHint: "de",
  },
  {
    path: "/canada/fetishpartner",
    brand: fetishPartnerCanada?.name ?? "FetishPartner",
    country: "Canada",
    category: fetishPartnerCanada?.category,
    keyFocus: fetishPartnerCanada?.keyFocus,
    localeHint: "canada",
  },
  {
    path: "/offers/hookupfinder",
    brand: "HookUpFinder",
    country: "South Africa",
    category: "Casual dating",
    keyFocus: "casual dating connections",
  },
  {
    path: "/offers/horucisused",
    brand: "Horúci Sused",
    country: "Slovakia",
    category: "Casual dating",
    keyFocus: "casual dating connections",
  },
  {
    path: "/offers/wannahookup",
    brand: "WannaHookup",
    country: "USA",
    category: "Casual dating",
    keyFocus: "casual hookups and messaging",
    localeHint: "usa",
  },
  {
    path: "/pt/beijosquentes",
    brand: "BeijosQuentes",
    country: "Portugal",
    category: "Encontros casuais",
    keyFocus: "casual dating in Portugal",
    localeHint: "pt",
  },
  ...fetishPartnerCountryPages.map((page) => ({
    path: page.path,
    brand: "FetishPartner",
    country:
      page.countryToken === "hungary"
        ? "Magyarország"
        : seoCountryLabel(page.countryToken),
    category: "Adult social",
    keyFocus:
      page.countryToken === "hungary"
        ? "réteg- és fétisérdeklődésű kapcsolatok"
        : "niche adult interests and connections",
  })),
  ...fuckFinderCountryPages.map((page) => ({
    path: page.path,
    brand: "FuckFinder",
    country: seoCountryLabel(page.countryToken),
    category: "Casual dating",
    keyFocus: "casual adult encounters and messaging",
    german: false,
  })),
  ...manfinderCountryPages.map((page) => ({
    path: page.path,
    brand: "Manfinder",
    country: seoCountryLabel(page.countryToken),
    category: "Gay dating",
    keyFocus: "men looking to meet other men",
    german: false,
  })),
  ...realSexClubCountryPages.map((page) => ({
    path: page.path,
    brand: "RealSexClub",
    country: page.areaServedCountry,
    category: "Adult dating",
    keyFocus: "adult dating and social listings",
    german: page.hreflang.startsWith("de"),
    localeHint: page.countryToken,
  })),
];

function pageRank(page: BrandPage): number {
  if (page.path.includes("-review")) return 0;
  if (INDEXABLE_OFFERS.has(page.path)) return 1;
  return 2;
}

function shortCategory(category?: string): string | undefined {
  if (!category) return undefined;
  const trimmed = category.trim();
  if (trimmed.length <= 24) return trimmed;
  return trimmed.slice(0, 24).replace(/\s+\S*$/, "");
}

const titleByPath = new Map<string, string>();
const seenTitles = new Set<string>();

for (const page of [...brandPages].sort((a, b) => pageRank(a) - pageRank(b))) {
  let title = buildReviewProviderTitle(page);
  if (seenTitles.has(title)) {
    title = buildReviewProviderTitle(page, SEO_YEAR, shortCategory(page.category));
  }
  seenTitles.add(title);
  titleByPath.set(page.path, title);
}

/** Unique title/meta for the four expanded country reviews only. */
const EXPANDED_REVIEW_SEO: Record<string, { titleCore: string; description: string }> = {
  "/canada/milffinder-review": {
    titleCore: "MilfFinder Canada Review 2026: Mature Dating",
    description:
      "Is MilfFinder legit in Canada? Our 2026 mature dating review covers who it suits, CAD pricing honesty, signup, safety, and alternatives. 18+ only.",
  },
  "/canada/manfinder-review": {
    titleCore: "Manfinder Canada Review 2026: Gay Dating Guide",
    description:
      "Is Manfinder legit in Canada? Our 2026 gay dating review covers messaging, CAD pricing honesty, signup steps, safety tips, and local alternatives. 18+ only.",
  },
  "/australia/milffinder-review": {
    titleCore: "MilfFinder Australia Review 2026: Mature Dating",
    description:
      "Is MilfFinder legit in Australia? Our 2026 mature dating review covers who it suits, AUD pricing honesty, signup, safety, and Aussie alternatives. 18+ only.",
  },
  "/uk/milffinder-review": {
    titleCore: "MilfFinder UK Review 2026: Mature Dating Guide",
    description:
      "Is MilfFinder legit in the UK? Our 2026 mature dating review covers who it suits, GBP pricing honesty, signup, safety tips, and UK alternatives. 18+ only.",
  },
  "/uk/transdate-review": {
    titleCore: "TransDate UK Review 2026: Inclusive Dating",
    description:
      "Is TransDate legit in the UK? Our 2026 inclusive transgender dating review covers who it suits, GBP pricing honesty, signup, safety, and UK alternatives. 18+ only.",
  },
  "/australia/gonaughty-review": {
    titleCore: "GoNaughty AU Review 2026: Casual Dating",
    description:
      "Is GoNaughty legit in Australia? Our 2026 casual dating review covers who it suits, AUD pricing honesty, signup, safety tips, and Aussie alternatives. 18+ only.",
  },
  "/australia/fuckfinder-review": {
    titleCore: "FuckFinder AU Review 2026: Casual Dating",
    description:
      "Is FuckFinder legit in Australia? Our 2026 casual dating review covers who it suits, AUD pricing honesty, signup, safety, and local alternatives. 18+ only.",
  },
  "/france/manfinder-review": {
    titleCore: "Manfinder France Review 2026: Gay Dating",
    description:
      "Is Manfinder legit in France? Our 2026 gay dating review covers who it suits, EUR pricing honesty, signup steps, safety tips, and French alternatives. 18+ only.",
  },
};

for (const [path, override] of Object.entries(EXPANDED_REVIEW_SEO)) {
  const previous = titleByPath.get(path);
  if (previous) seenTitles.delete(previous);
  const title = trimTitleToMax(`${override.titleCore} | ${SITE_NAME}`);
  titleByPath.set(path, title);
  seenTitles.add(title);
}

const pageByPath = new Map(brandPages.map((page) => [page.path, page]));

export function getBrandSeo(path: string): BrandSeo | null {
  const page = pageByPath.get(path);
  const title = titleByPath.get(path);
  if (!page || !title) return null;

  const override = EXPANDED_REVIEW_SEO[path];
  const headline = title.replace(` | ${SITE_NAME}`, "");
  return {
    title,
    headline,
    description: override
      ? fitDescription([override.description])
      : buildReviewProviderDescription(page),
    locale: ogLocaleForCountry(page.german ? "de" : page.localeHint ?? page.country),
  };
}

export function getHubSeo(slug: string): BrandSeo | null {
  const country = countries.find((entry) => entry.slug === slug);
  if (!country) return null;

  const title = `${country.title} | ${SITE_NAME}`;
  return {
    title,
    headline: country.title,
    description: fitDescription([country.description]),
    locale: isHubSlug(slug) ? hubOgLocale(slug) : ogLocaleForCountry(slug),
  };
}

export function topicSeo(title: string, description: string, locale: OgLocale = "en_US"): BrandSeo {
  const absolute = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  return {
    title: absolute.replace(/\s+/g, " ").trim(),
    headline: absolute.replace(` | ${SITE_NAME}`, "").trim(),
    description: fitDescription([description]),
    locale,
  };
}