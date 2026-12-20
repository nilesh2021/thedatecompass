const CLICK_ID_STORAGE_KEY = "tdc_click_id";
export const CLICK_ID_COOKIE = "tdc_click_id";
const CLICK_ID_COOKIE_MAX_AGE = 60 * 60 * 24 * 30;
const GO_URL_ORIGIN = "https://www.thedatecompass.com";
/**
 * Safe token for page, country, and placement query values. aff_sub stays reserved for paid click IDs.
 * Blog page slugs such as blog-beste-casual-dating-seiten-deutschland-oesterreich-2027 need up to 80 chars.
 */
const TOKEN_PATTERN = /^[a-z0-9_-]{1,80}$/;
export const AFFILIATE_SITE_SUB = "thedatecompass";

/**
 * Placements used on the site (also sent as GA4 `placement`).
 * Keep in sync with every placement= string in CTAs.
 */
export const GO_PLACEMENTS = [
  "card",
  "table",
  "lp_hero",
  "lp_mid",
  "lp_end",
  "lp_popup",
  "lp_availability",
  "lp_signup",
  "lp_login",
  "geo_top",
  "top_picks",
  "usa_offer_card",
  "usa_comparison_table",
  "verdict",
  "alternatives",
  // /creators silo
  "creators_hero",
  "creators_table",
  "creators_card",
  "creators_end",
  "creators_fallback",
  "streaming_hero",
  "streaming_table",
  "streaming_card",
  "streaming_end",
  "streaming_fallback",
  // /blog CTAs (aff_sub4)
  "hero-card",
  "inline-table",
  "bottom-cta",
  // SinParty cams widget token (aff_sub4)
  "at_0018",
] as const;

const GO_PLACEMENT_SET: ReadonlySet<string> = new Set(GO_PLACEMENTS);

function sanitizeToken(value?: string | null): string | null {
  const token = value?.trim().toLowerCase() ?? "";
  return TOKEN_PATTERN.test(token) ? token : null;
}

/**
 * Turn a pathname into a Crak aff_sub3 page slug (max 32 chars).
 * `/offers/milf-dating` → `offers-milf-dating`
 */
export function pagePathToSlug(pathname?: string | null): string | null {
  if (!pathname) return null;
  const slug = pathname
    .trim()
    .replace(/^\/+/, "")
    .replace(/\/+$/, "")
    .replace(/\//g, "-")
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "")
    .slice(0, 80)
    .replace(/^-+|-+$/g, "");
  return sanitizeToken(slug);
}

function trimClickId(clickId?: string | null): string | null {
  const trimmed = clickId?.trim();
  return trimmed ? trimmed : null;
}

function persistClickId(value: string): void {
  try {
    sessionStorage.setItem(CLICK_ID_STORAGE_KEY, value);
  } catch {
    // Private mode / storage blocked — cookie + current URL still work.
  }

  document.cookie = `${CLICK_ID_COOKIE}=${encodeURIComponent(value)}; Path=/; Max-Age=${CLICK_ID_COOKIE_MAX_AGE}; SameSite=Lax`;
}

export function readClickIdFromSearch(search: string): string | null {
  return trimClickId(new URLSearchParams(search).get("click_id"));
}

export function readClickIdFromCookieHeader(
  cookieHeader: string | null | undefined
): string | null {
  if (!cookieHeader) return null;

  for (const part of cookieHeader.split(";")) {
    const [rawKey, ...rest] = part.trim().split("=");
    if (rawKey !== CLICK_ID_COOKIE) continue;

    try {
      return trimClickId(decodeURIComponent(rest.join("=")));
    } catch {
      return trimClickId(rest.join("="));
    }
  }

  return null;
}

export function readClickIdFromRequest(request: Request): string | null {
  const fromQuery = readClickIdFromSearch(new URL(request.url).search);
  if (fromQuery) return fromQuery;
  return readClickIdFromCookieHeader(request.headers.get("cookie"));
}

export function readPlacementFromRequest(request: Request): string | null {
  const token = sanitizeToken(new URL(request.url).searchParams.get("placement"));
  return token && GO_PLACEMENT_SET.has(token) ? token : null;
}

export function readCountryFromRequest(request: Request): string | null {
  return sanitizeToken(new URL(request.url).searchParams.get("country"));
}

export function readPageFromRequest(request: Request): string | null {
  return sanitizeToken(new URL(request.url).searchParams.get("page"));
}

/** Placeholder on internal /go/ URLs when the page did not set a country. Used for geo logic only. */
export const DEFAULT_GO_COUNTRY = "global";

const EDGE_COUNTRY_HEADERS = [
  "x-vercel-ip-country",
  "cf-ipcountry",
  "x-country-code",
] as const;

function readCountryFromEdgeHeaders(request: Request): string | null {
  for (const header of EDGE_COUNTRY_HEADERS) {
    const value = request.headers.get(header);
    const token = sanitizeToken(value?.toLowerCase());
    if (token && token !== DEFAULT_GO_COUNTRY) return token;
  }
  return null;
}

/** ISO-style country for geo rewrite / GA: explicit ?country= wins; otherwise CDN geo headers. */
export function resolveAffiliateCountryFromRequest(
  request: Request
): string | null {
  const fromQuery = readCountryFromRequest(request);
  if (fromQuery && fromQuery !== DEFAULT_GO_COUNTRY) return fromQuery;
  return readCountryFromEdgeHeaders(request);
}

/**
 * Append country/placement/page on an internal /go/ href. Leaves existing keys and
 * external URLs unchanged. Does not invent country=global — omit country so
 * `/go/` can use CDN geo for Singleflirt DACH rewrite only.
 */
export function appendGoParams(
  href: string,
  params?: {
    country?: string | null;
    placement?: string | null;
    page?: string | null;
  }
): string {
  if (!href.startsWith("/go/")) return href;

  const url = new URL(href, GO_URL_ORIGIN);
  const country = sanitizeToken(params?.country);
  const placement = sanitizeToken(params?.placement);
  const page = sanitizeToken(params?.page);
  const needsCountry = Boolean(country) && !url.searchParams.has("country");
  const needsPlacement =
    Boolean(placement) && !url.searchParams.has("placement");
  const needsPage = Boolean(page) && !url.searchParams.has("page");

  if (!needsCountry && !needsPlacement && !needsPage) return href;

  if (needsCountry && country) {
    url.searchParams.set("country", country);
  }
  if (needsPlacement && placement) {
    url.searchParams.set("placement", placement);
  }
  if (needsPage && page) {
    url.searchParams.set("page", page);
  }
  return `${url.pathname}${url.search}`;
}

/** Append ?placement= on an internal /go/ href. Leaves external URLs unchanged. */
export function appendGoPlacement(
  href: string,
  placement?: string | null
): string {
  return appendGoParams(href, { placement });
}

export function getGoHref(
  slug: string,
  params?: {
    country?: string | null;
    placement?: string | null;
    page?: string | null;
  }
): string {
  return appendGoParams(`/go/${slug}`, params);
}

/**
 * Record site, page, and placement on the destination.
 * aff_sub2 is always thedatecompass.
 * aff_sub3 = page path slug; aff_sub4 = placement.
 * Does not set aff_sub (reserved for paid click IDs) or rewrite po / aff_sub5.
 * Country is not written to Crak sub IDs (IP geo covers it).
 */
export function withAffiliateSourceTags(
  destination: string,
  params?: { page?: string | null; placement?: string | null }
): string {
  try {
    const url = new URL(destination);
    url.searchParams.set("aff_sub2", AFFILIATE_SITE_SUB);
    const page = sanitizeToken(params?.page);
    const placement = sanitizeToken(params?.placement);
    if (page) url.searchParams.set("aff_sub3", page);
    if (placement) url.searchParams.set("aff_sub4", placement);
    return url.toString();
  } catch {
    return destination;
  }
}

/**
 * Record which on-page control was clicked.
 * Writes aff_sub4 only. Does not set aff_sub (reserved for paid click IDs).
 */
export function withAffiliatePlacement(
  destination: string,
  placement: string | null
): string {
  const token = sanitizeToken(placement);
  if (!token) return destination;

  try {
    const url = new URL(destination);
    url.searchParams.set("aff_sub4", token);
    return url.toString();
  } catch {
    return destination;
  }
}

export function captureClickId(): void {
  if (typeof window === "undefined") return;

  const fromUrl = readClickIdFromSearch(window.location.search);
  if (fromUrl) persistClickId(fromUrl);
}

export function getClickId(): string | null {
  if (typeof window === "undefined") return null;

  const fromUrl = readClickIdFromSearch(window.location.search);
  if (fromUrl) {
    persistClickId(fromUrl);
    return fromUrl;
  }

  try {
    const stored = trimClickId(sessionStorage.getItem(CLICK_ID_STORAGE_KEY));
    if (stored) return stored;
  } catch {
    // Ignore blocked storage.
  }

  return readClickIdFromCookieHeader(document.cookie);
}

/**
 * Attach a TrafficStars click_id to an affiliate destination as aff_sub.
 * Existing query params (aff_sub5, po, existing aff_sub) are left intact.
 * Internal /go/ slugs receive click_id so the redirect route can map it.
 */
export function buildTrackedAffiliateUrl(
  baseUrl: string,
  clickId?: string | null
): string {
  const trimmed = trimClickId(clickId);
  if (!trimmed || !baseUrl || baseUrl === "#") return baseUrl;

  if (baseUrl.startsWith("/go/")) {
    const url = new URL(baseUrl, GO_URL_ORIGIN);
    if (!url.searchParams.has("click_id")) {
      url.searchParams.set("click_id", trimmed);
    }
    return `${url.pathname}${url.search}`;
  }

  try {
    const url = new URL(baseUrl);
    if (!url.searchParams.has("aff_sub")) {
      url.searchParams.set("aff_sub", trimmed);
    }
    return url.toString();
  } catch {
    return baseUrl;
  }
}
