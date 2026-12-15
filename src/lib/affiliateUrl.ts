const CLICK_ID_STORAGE_KEY = "tdc_click_id";
export const CLICK_ID_COOKIE = "tdc_click_id";
const CLICK_ID_COOKIE_MAX_AGE = 60 * 60 * 24 * 30;
const GO_URL_ORIGIN = "https://www.thedatecompass.com";
/** Safe token for country and placement query values. aff_sub stays reserved for paid click IDs. */
const TOKEN_PATTERN = /^[a-z0-9_-]{1,32}$/;
export const AFFILIATE_SITE_SUB = "thedatecompass";

/** Placements already used on the site, plus the homepage geo block. */
export const GO_PLACEMENTS = [
  "card",
  "table",
  "lp_hero",
  "lp_mid",
  "lp_end",
  "lp_popup",
  "geo_top",
  // /usa page (standardized names, also sent as the GA4 `placement` value)
  "top_picks",
  "usa_offer_card",
  "usa_comparison_table",
] as const;

const GO_PLACEMENT_SET: ReadonlySet<string> = new Set(GO_PLACEMENTS);

function sanitizeToken(value?: string | null): string | null {
  const token = value?.trim().toLowerCase() ?? "";
  return TOKEN_PATTERN.test(token) ? token : null;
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

/** Placeholder on internal /go/ URLs when the page did not set a country. Forwarded as aff_sub3 when the request includes it. */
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

/** ISO-style country for aff_sub3: explicit ?country= wins; otherwise infer from CDN geo headers. */
export function resolveAffiliateCountryFromRequest(
  request: Request
): string | null {
  const fromQuery = readCountryFromRequest(request);
  if (fromQuery && fromQuery !== DEFAULT_GO_COUNTRY) return fromQuery;
  return readCountryFromEdgeHeaders(request);
}

function countryForAffiliateSub(country?: string | null): string | null {
  return sanitizeToken(country);
}

/**
 * Append country/placement on an internal /go/ href. Leaves existing keys and
 * external URLs unchanged. Does not invent country=global — omit country so
 * `/go/` can fill aff_sub3 from the visitor's CDN geo header.
 */
export function appendGoParams(
  href: string,
  params?: { country?: string | null; placement?: string | null }
): string {
  if (!href.startsWith("/go/")) return href;

  const url = new URL(href, GO_URL_ORIGIN);
  const hasCountry = url.searchParams.has("country");
  const country = sanitizeToken(params?.country);
  const placement = sanitizeToken(params?.placement);
  const needsCountry = Boolean(country) && !hasCountry;
  const needsPlacement = Boolean(placement) && !url.searchParams.has("placement");

  if (!needsCountry && !needsPlacement) return href;

  if (needsCountry && country) {
    url.searchParams.set("country", country);
  }
  if (needsPlacement && placement) {
    url.searchParams.set("placement", placement);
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
  params?: { country?: string | null; placement?: string | null }
): string {
  return appendGoParams(`/go/${slug}`, params);
}

/**
 * Record site, country, and placement on the destination.
 * aff_sub2 is always thedatecompass. aff_sub3/aff_sub4 only when tokens are valid.
 * Does not set aff_sub (reserved for paid click IDs) or rewrite po / aff_sub5.
 */
export function withAffiliateSourceTags(
  destination: string,
  params?: { country?: string | null; placement?: string | null }
): string {
  try {
    const url = new URL(destination);
    url.searchParams.set("aff_sub2", AFFILIATE_SITE_SUB);
    const country = countryForAffiliateSub(params?.country);
    const placement = sanitizeToken(params?.placement);
    if (country) url.searchParams.set("aff_sub3", country);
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
  placement: string | null,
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
