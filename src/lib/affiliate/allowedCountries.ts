/**
 * ISO-3166 alpha-2 codes allowed to reach CrakRevenue from /go/[slug].
 * Vercel sends GB for the United Kingdom; offer data may still say UK.
 */
export const AFFILIATE_ALLOWED_COUNTRIES = [
  "US",
  "GB",
  "CA",
  "AU",
  "NZ",
  "IE",
  "DE",
  "AT",
  "CH",
  "LI",
  "FR",
  "BE",
  "NL",
  "IT",
  "DK",
  "NO",
  "SE",
  "FI",
  "CZ",
  "PL",
  "HU",
  "PT",
] as const;

export type AffiliateAllowedCountry = (typeof AFFILIATE_ALLOWED_COUNTRIES)[number];

const ALLOWED_COUNTRY_SET = new Set<string>(AFFILIATE_ALLOWED_COUNTRIES);

const COUNTRY_BLOG_PATH: Record<string, string> = {
  US: "/blog/best-casual-dating-sites-usa-2027",
  GB: "/blog/best-casual-dating-sites-uk-2027",
  CA: "/blog/best-casual-dating-sites-canada-australia-2027",
  AU: "/blog/best-casual-dating-sites-canada-australia-2027",
  DE: "/blog/beste-casual-dating-seiten-deutschland-oesterreich-2027",
  AT: "/blog/beste-casual-dating-seiten-deutschland-oesterreich-2027",
  FR: "/blog/meilleurs-sites-rencontre-france-2027",
  IT: "/blog/migliori-siti-incontri-italia-2027",
  DK: "/blog/best-casual-dating-sites-nordics-2027",
  NO: "/blog/best-casual-dating-sites-nordics-2027",
  SE: "/blog/best-casual-dating-sites-nordics-2027",
  FI: "/blog/best-casual-dating-sites-nordics-2027",
  BE: "/blog/beste-datingsites-nederland-belgie-2027",
  NL: "/blog/beste-datingsites-nederland-belgie-2027",
  CZ: "/blog/nejlepsi-seznamky-cesko-2027",
  PL: "/blog/najlepsze-portale-randkowe-polska-2027",
  HU: "/blog/legjobb-tarskereso-oldalak-magyarorszag-2027",
  PT: "/blog/melhores-sites-encontros-portugal-2027",
};

/** Map CrakRevenue "UK" and mixed-case codes onto the Vercel ISO-2 header. */
export function normalizeAffiliateCountry(
  code: string | null | undefined,
): string | null {
  const raw = code?.trim().toUpperCase() ?? "";
  if (!raw) return null;
  const iso = raw === "UK" ? "GB" : raw;
  return /^[A-Z]{2}$/.test(iso) ? iso : null;
}

export function isAffiliateAllowedCountry(
  code: string | null | undefined,
): boolean {
  const iso = normalizeAffiliateCountry(code);
  return Boolean(iso && ALLOWED_COUNTRY_SET.has(iso));
}

/**
 * Visitor country for the /go allowlist. Reads only `x-vercel-ip-country`.
 * Query params are ignored. `present` is false when the header is missing so
 * local/preview traffic can still redirect.
 */
export function readVercelIpCountry(request: Request): {
  present: boolean;
  iso: string | null;
} {
  const raw = request.headers.get("x-vercel-ip-country");
  if (raw == null || raw.trim() === "") {
    return { present: false, iso: null };
  }
  return { present: true, iso: normalizeAffiliateCountry(raw) };
}

/** Country blog when we have one; otherwise the blog index. */
export function blogPathForCountry(code: string | null | undefined): string {
  const iso = normalizeAffiliateCountry(code);
  if (!iso) return "/blog";
  return COUNTRY_BLOG_PATH[iso] ?? "/blog";
}
