import type { MetadataRoute } from "next";
import { australiaOffers } from "@/data/countries/australia";
import { canadaOffers } from "@/data/countries/canada";
import { creatorSiloPages } from "@/data/creators/platforms";
import { denmarkOffers } from "@/data/countries/denmark";
import { franceOffers } from "@/data/countries/france";
import { ukOffers } from "@/data/countries/uk";
import { fetishPartnerCountryPages } from "@/data/fetishPartnerCountryPages";
import { fuckFinderCountryPages } from "@/data/fuckFinderCountryPages";
import { manfinderCountryPages } from "@/data/manfinderCountryPages";
import { realSexClubCountryPages } from "@/data/realSexClubCountryPages";
import { germanyOffers } from "@/data/germanyOffers";
import { blogSitemapRoutes } from "@/data/blog/posts";
import { getReadySeoSitemapRoutes } from "@/data/seo/seoReadyRoutes";
import { streamingSiloPages } from "@/data/streaming/platforms";
import { USA_REVIEW_SLUGS } from "@/data/usaOffers";
import { SITE_URL } from "@/lib/sitemap";
import {
  getFileLastModifiedIso,
  routeToAppFile,
} from "@/lib/sitemapLastModified";

const USA_REVIEW_ROUTES = USA_REVIEW_SLUGS.map(
  (slug) => `/usa/${slug}-review`,
);

// Every published Germany review route. reviewReady false (no review page,
// or a noindex draft) stays out. Fremdgehen69 is sponsored and has no review URL.
const GERMANY_REVIEW_ROUTES = germanyOffers
  .filter((offer) => offer.reviewReady)
  .map((offer) => `/germany/${offer.slug}-review`);

const FRANCE_REVIEW_ROUTES = franceOffers
  .filter((offer) => offer.reviewReady)
  .map((offer) => `/france/${offer.slug}-review`);

const CANADA_REVIEW_ROUTES = canadaOffers
  .filter((offer) => offer.reviewReady)
  .map((offer) => `/canada/${offer.slug}-review`);

const AUSTRALIA_REVIEW_ROUTES = australiaOffers
  .filter((offer) => offer.reviewReady)
  .map((offer) => `/australia/${offer.slug}-review`);

const UK_REVIEW_ROUTES = ukOffers
  .filter((offer) => offer.reviewReady)
  .map((offer) => `/uk/${offer.slug}-review`);

const DENMARK_REVIEW_ROUTES = denmarkOffers
  .filter((offer) => offer.reviewReady)
  .map((offer) => `/denmark/${offer.slug}-review`);

// /creators silo: hub, OnlyFans alternatives and the four platform reviews.
const CREATOR_ROUTES = creatorSiloPages.map((page) => page.path);

// /streaming silo: hub, BellesaPlus vs AdultTime and the four platform reviews.
const STREAMING_ROUTES = streamingSiloPages.map((page) => page.path);

type RouteMeta = {
  changeFrequency?: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority?: number;
};

/**
 * Public indexable pages. Excludes API, private/test routes,
 * noindex drafts, redirected URLs, duplicate variants, and thin placeholders.
 */
const PUBLIC_ROUTES: string[] = [
  "/",
  "/affiliate-disclosure",
  "/australia",
  "/canada",
  "/canada/fetishpartner",
  "/cookie-policy",
  "/cozy-sites",
  "/denmark",
  "/disclaimer",
  "/france",
  "/free-gay-dating-sites",
  "/free-online-dating-usa-singles",
  "/free-usa-dating-sites",
  "/gay-dating",
  "/germany",
  "/de",
  "/fr",
  "/dk",
  "/de/fremdgehen69",
  "/de/fetishpartner",
  "/offers/beijosquentes",
  "/offers/casual-dating",
  "/offers/cheekycrush",
  "/offers/naughtycharm",
  "/offers/gonaughty-australia",
  "/offers/gay-dating-sites",
  "/offers/grannyhunter",
  "/offers/hookupfinder",
  "/offers/horucisused",
  "/offers/manfinder",
  "/offers/gay-dating-usa",
  "/offers/milf-dating",
  "/offers/realsexclub",
  "/offers/realsexclub-denmark",
  "/offers/sinparty",
  "/offers/singleflirt",
  "/offers/transdate-dating",
  "/offers/transdate-dating-sites",
  "/offers/wannahookup",
  "/pt/beijosquentes",
  "/privacy-policy",
  "/terms-and-conditions",
  "/top-offers",
  "/top-offers/adult",
  "/top-offers/mature",
  "/uk",
  "/usa",
  "/usa/gaybloom",
  "/usa-dating-sites",
  ...fetishPartnerCountryPages.map((page) => page.path),
  ...fuckFinderCountryPages.map((page) => page.path),
  ...manfinderCountryPages.map((page) => page.path),
  ...realSexClubCountryPages.map((page) => page.path),
];

const ROUTE_META: Record<string, RouteMeta> = {
  "/": { priority: 1, changeFrequency: "weekly" },
  "/offers/realsexclub": { priority: 0.9, changeFrequency: "weekly" },
  "/offers/realsexclub-denmark": { priority: 0.9, changeFrequency: "weekly" },
  "/gay-dating": { priority: 0.85, changeFrequency: "weekly" },
  "/free-gay-dating-sites": { priority: 0.85, changeFrequency: "weekly" },
  "/free-online-dating-usa-singles": { priority: 0.85, changeFrequency: "weekly" },
  "/free-usa-dating-sites": { priority: 0.85, changeFrequency: "weekly" },
  "/usa-dating-sites": { priority: 0.85, changeFrequency: "weekly" },
  "/cozy-sites": { priority: 0.8, changeFrequency: "weekly" },
  "/usa": { priority: 0.85, changeFrequency: "weekly" },
  "/usa/gaybloom": { priority: 0.85, changeFrequency: "weekly" },
  "/germany": { priority: 0.85, changeFrequency: "weekly" },
  "/de/fremdgehen69": { priority: 0.85, changeFrequency: "weekly" },
  "/de/fetishpartner": { priority: 0.85, changeFrequency: "weekly" },
  "/france": { priority: 0.85, changeFrequency: "weekly" },
  "/canada": { priority: 0.85, changeFrequency: "weekly" },
  "/canada/fetishpartner": { priority: 0.85, changeFrequency: "weekly" },
  "/australia": { priority: 0.85, changeFrequency: "weekly" },
  "/uk": { priority: 0.85, changeFrequency: "weekly" },
  "/denmark": { priority: 0.85, changeFrequency: "weekly" },
  "/de": { priority: 0.85, changeFrequency: "weekly" },
  "/fr": { priority: 0.85, changeFrequency: "weekly" },
  "/dk": { priority: 0.85, changeFrequency: "weekly" },
  ...Object.fromEntries(
    fetishPartnerCountryPages.map((page) => [
      page.path,
      { priority: 0.85, changeFrequency: "weekly" as const },
    ]),
  ),
  ...Object.fromEntries(
    fuckFinderCountryPages.map((page) => [
      page.path,
      { priority: 0.85, changeFrequency: "weekly" as const },
    ]),
  ),
  ...Object.fromEntries(
    manfinderCountryPages.map((page) => [
      page.path,
      { priority: 0.85, changeFrequency: "weekly" as const },
    ]),
  ),
  ...Object.fromEntries(
    realSexClubCountryPages.map((page) => [
      page.path,
      { priority: 0.85, changeFrequency: "weekly" as const },
    ]),
  ),
  "/privacy-policy": { priority: 0.3, changeFrequency: "yearly" },
  "/terms-and-conditions": { priority: 0.3, changeFrequency: "yearly" },
  "/cookie-policy": { priority: 0.3, changeFrequency: "yearly" },
  "/disclaimer": { priority: 0.3, changeFrequency: "yearly" },
  "/affiliate-disclosure": { priority: 0.3, changeFrequency: "yearly" },
};

function getRouteMeta(route: string): RouteMeta {
  if (ROUTE_META[route]) {
    return ROUTE_META[route];
  }

  if (route.startsWith("/category/")) {
    return { priority: 0.85, changeFrequency: "weekly" };
  }

  if (route.startsWith("/top-offers")) {
    return { priority: 0.8, changeFrequency: "weekly" };
  }

  if (route === "/creators" || route.startsWith("/creators/")) {
    return { priority: 0.8, changeFrequency: "weekly" };
  }

  if (route === "/streaming" || route.startsWith("/streaming/")) {
    return { priority: 0.8, changeFrequency: "weekly" };
  }

  if (route === "/blog" || route.startsWith("/blog/")) {
    return { priority: 0.8, changeFrequency: "weekly" };
  }

  if (
    route.startsWith("/alternatives/") ||
    route.startsWith("/compare/") ||
    route.startsWith("/guides") ||
    route.endsWith("-dating") ||
    route.includes("/best-")
  ) {
    return { priority: 0.8, changeFrequency: "weekly" };
  }

  if (route.startsWith("/offers/")) {
    return { priority: 0.85, changeFrequency: "weekly" };
  }

  if (route.startsWith("/pt/")) {
    return { priority: 0.85, changeFrequency: "weekly" };
  }

  if (route.startsWith("/usa/") && route.endsWith("-review")) {
    return { priority: 0.8, changeFrequency: "weekly" };
  }

  if (route.startsWith("/germany/") && route.endsWith("-review")) {
    return { priority: 0.8, changeFrequency: "weekly" };
  }

  if (route.startsWith("/france/") && route.endsWith("-review")) {
    return { priority: 0.8, changeFrequency: "weekly" };
  }

  if (
    (route.startsWith("/canada/") ||
      route.startsWith("/australia/") ||
      route.startsWith("/uk/") ||
      route.startsWith("/denmark/")) &&
    route.endsWith("-review")
  ) {
    return { priority: 0.8, changeFrequency: "weekly" };
  }

  return { priority: 0.7, changeFrequency: "monthly" };
}

function getRouteLastModified(route: string): Date | undefined {
  const iso = getFileLastModifiedIso(routeToAppFile(route));
  return iso ? new Date(iso) : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ...PUBLIC_ROUTES,
    ...USA_REVIEW_ROUTES,
    ...GERMANY_REVIEW_ROUTES,
    ...FRANCE_REVIEW_ROUTES,
    ...CANADA_REVIEW_ROUTES,
    ...AUSTRALIA_REVIEW_ROUTES,
    ...UK_REVIEW_ROUTES,
    ...DENMARK_REVIEW_ROUTES,
    ...CREATOR_ROUTES,
    ...STREAMING_ROUTES,
    ...blogSitemapRoutes(),
    ...getReadySeoSitemapRoutes(),
  ].filter((route) => route !== "/go" && !route.startsWith("/go/"));

  return routes.map((route) => {
    const meta = getRouteMeta(route);

    return {
      url: route === "/" ? SITE_URL : `${SITE_URL}${route}`,
      lastModified: getRouteLastModified(route),
      changeFrequency: meta.changeFrequency ?? "monthly",
      priority: meta.priority ?? 0.7,
    };
  });
}
