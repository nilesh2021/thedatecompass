import {
  GO_PLACEHOLDER_FALLBACK_PATH,
  isGoPlaceholder,
} from "@/data/extraGoDestinations";
import { germanyGoDestinations } from "@/data/goDestinations";
import { lookupGoDestination } from "@/data/resolveGoDestination";
import {
  buildTrackedAffiliateUrl,
  readClickIdFromRequest,
  readPageFromRequest,
  readPlacementFromRequest,
  resolveAffiliateCountryFromRequest,
  withAffiliateSourceTags,
} from "@/lib/affiliateUrl";
import {
  isAffiliateAllowedCountry,
  readVercelIpCountry,
} from "@/lib/affiliate/allowedCountries";
import {
  geoReroutePlacement,
  offerAllowedOnDevice,
  pickGeoFallbackOffer,
} from "@/lib/affiliate/geoFallback";
import { offerAcceptsCountry } from "@/lib/affiliate/offerCountries";
import {
  isAuthenticGoBrowserRequest,
  isGoBotUserAgent,
  shouldSkipGoRedirect,
} from "@/lib/goBot";
import { notFound, redirect } from "next/navigation";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

/** Direct SOI links for DACH — avoids offer-group fallback when Singleflirt geo rules miss. */
const DACH_COUNTRIES = new Set(["de", "at"]);

const NO_STORE_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow",
  "Cache-Control": "no-store",
} as const;

const HUMAN_REDIRECT_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow",
  "Cache-Control": "private, no-store, no-cache, must-revalidate",
} as const;

const GEO_BLOCK_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow",
  "Cache-Control": "private, no-store",
} as const;

function resolveGoDestination(
  slug: string,
  destination: string,
  country: string | null
): string {
  if (slug !== "singleflirt" || !country || !DACH_COUNTRIES.has(country)) {
    return destination;
  }
  return germanyGoDestinations.fremdgehen69 ?? destination;
}

function skipResponse(): Response {
  return new Response(null, { status: 204, headers: NO_STORE_HEADERS });
}

function botResponse(): Response {
  return new Response("Forbidden", { status: 403, headers: NO_STORE_HEADERS });
}

function geoBlockRedirect(request: Request, path: string): NextResponse {
  const response = NextResponse.redirect(new URL(path, request.url), 302);
  response.headers.set("X-Robots-Tag", GEO_BLOCK_HEADERS["X-Robots-Tag"]);
  response.headers.set("Cache-Control", GEO_BLOCK_HEADERS["Cache-Control"]);
  return response;
}

function guardGoRequest(request: Request): Response | null {
  if (shouldSkipGoRedirect(request)) return skipResponse();
  if (isGoBotUserAgent(request.headers.get("user-agent"))) return botResponse();
  if (!isAuthenticGoBrowserRequest(request)) return botResponse();
  return null;
}

export async function HEAD() {
  return skipResponse();
}

export async function GET(request: Request, context: RouteContext) {
  const blocked = guardGoRequest(request);
  if (blocked) return blocked;

  const { slug } = await context.params;
  const key = slug.toLowerCase();
  const affiliateCountry = resolveAffiliateCountryFromRequest(request);
  const destination = lookupGoDestination(key);

  if (!destination) {
    notFound();
  }

  // Partner URL not filled in yet: keep the visitor on the site instead of
  // redirecting to a broken address.
  if (isGoPlaceholder(destination)) {
    redirect(GO_PLACEHOLDER_FALLBACK_PATH);
  }

  // Allowlist uses only x-vercel-ip-country. Missing header (local/preview)
  // keeps the existing CrakRevenue redirect. Query ?country= is ignored here.
  const visitorCountry = readVercelIpCountry(request);
  const userAgent = request.headers.get("user-agent");
  const originalPlacement = readPlacementFromRequest(request);
  let outboundSlug = key;
  let outboundDestination = destination;
  let placement = originalPlacement;

  if (visitorCountry.present) {
    if (!visitorCountry.iso || !isAffiliateAllowedCountry(visitorCountry.iso)) {
      return geoBlockRedirect(request, "/blog");
    }

    const clickedOfferFits =
      offerAcceptsCountry(key, visitorCountry.iso) &&
      offerAllowedOnDevice(key, userAgent);

    if (!clickedOfferFits) {
      const fallbackSlug = pickGeoFallbackOffer(visitorCountry.iso, userAgent);
      const fallbackDestination = fallbackSlug
        ? lookupGoDestination(fallbackSlug)
        : undefined;
      if (!fallbackSlug || !fallbackDestination || isGoPlaceholder(fallbackDestination)) {
        return geoBlockRedirect(request, "/blog");
      }
      outboundSlug = fallbackSlug;
      outboundDestination = fallbackDestination;
      placement = geoReroutePlacement(originalPlacement);
    }
  }

  const outbound = resolveGoDestination(
    outboundSlug,
    outboundDestination,
    affiliateCountry,
  );

  // aff_sub2 = thedatecompass; aff_sub3 = page slug; aff_sub4 = placement;
  // aff_sub = click_id. Country is for geo rewrite / GA only — not Crak aff_sub3.
  // page and placement are independent: both are forwarded whenever present.
  // Geo reroutes keep aff_sub2/aff_sub3 and mark aff_sub4 as "<placement>-geo".
  const located = withAffiliateSourceTags(outbound, {
    page: readPageFromRequest(request),
    placement,
  });

  const tracked = buildTrackedAffiliateUrl(
    located,
    readClickIdFromRequest(request),
  );
  const response = NextResponse.redirect(tracked, 307);
  response.headers.set("X-Robots-Tag", HUMAN_REDIRECT_HEADERS["X-Robots-Tag"]);
  response.headers.set("Cache-Control", HUMAN_REDIRECT_HEADERS["Cache-Control"]);
  return response;
}
