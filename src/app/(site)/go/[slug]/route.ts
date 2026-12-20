import {
  GO_PLACEHOLDER_FALLBACK_PATH,
  isGoPlaceholder,
} from "@/data/extraGoDestinations";
import { germanyGoDestinations } from "@/data/germanyOffers";
import { lookupGoDestination } from "@/data/resolveGoDestination";
import {
  buildTrackedAffiliateUrl,
  readClickIdFromRequest,
  readPageFromRequest,
  readPlacementFromRequest,
  resolveAffiliateCountryFromRequest,
  withAffiliateSourceTags,
} from "@/lib/affiliateUrl";
import { isGoBotUserAgent } from "@/lib/goBot";
import { notFound, redirect } from "next/navigation";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

/** Direct SOI links for DACH — avoids offer-group fallback when Singleflirt geo rules miss. */
const DACH_COUNTRIES = new Set(["de", "at"]);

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

export async function GET(request: Request, context: RouteContext) {
  if (isGoBotUserAgent(request.headers.get("user-agent"))) {
    return new Response(null, { status: 204 });
  }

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

  const outbound = resolveGoDestination(key, destination, affiliateCountry);

  // aff_sub2 = thedatecompass; aff_sub3 = page slug; aff_sub4 = placement;
  // aff_sub = click_id. Country is for geo rewrite / GA only — not Crak aff_sub3.
  const located = withAffiliateSourceTags(outbound, {
    page: readPageFromRequest(request),
    placement: readPlacementFromRequest(request),
  });

  redirect(buildTrackedAffiliateUrl(located, readClickIdFromRequest(request)));
}
