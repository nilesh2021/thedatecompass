/**
 * Slugs that are not tied to a single country inventory map.
 * Add partner URLs here when landing pages use /go/{slug} but the slug
 * is absent from usaGoDestinations / germanyGoDestinations / etc.
 */

/** Prefix of a destination that still needs its real partner URL. */
const GO_PLACEHOLDER_PREFIX = "REPLACE_WITH_";

/** Where /go/{slug} sends visitors while a destination is still a placeholder. */
export const GO_PLACEHOLDER_FALLBACK_PATH = "/creators";

/** True while a destination is a placeholder rather than a partner URL. */
export function isGoPlaceholder(destination: string): boolean {
  return destination.startsWith(GO_PLACEHOLDER_PREFIX);
}

export const extraGoDestinations: Record<string, string> = {
  // Creator platforms (/creators silo). Replace each value with the
  // CrakRevenue tracking URL for the offer ID in its name.
  fanvue: "REPLACE_WITH_CRAKREVENUE_URL_10340", // Worldwide
  sexpanther: "REPLACE_WITH_CRAKREVENUE_URL_9768", // US, UK, CA, AU, EU
  flirtbate: "REPLACE_WITH_CRAKREVENUE_URL_10272", // US, UK, CA, AU, BR
  "4based": "REPLACE_WITH_CRAKREVENUE_URL_10465", // DE, AT, CH
  mymfans: "REPLACE_WITH_CRAKREVENUE_URL_9304", // Worldwide / FR / EU
};
