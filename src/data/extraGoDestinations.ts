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
  // Creator platforms (/creators silo): CrakRevenue tracking URLs. /go/ keeps
  // aff_sub5 and adds aff_sub2 (site), aff_sub3 (page) and aff_sub4 (placement).
  fanvue: "https://t.othsk5.com/358917/10340/0?aff_sub5=SF_006OG000004lmDN", // Worldwide
  sexpanther: "https://t.othsk5.com/358917/7127?aff_sub5=SF_006OG000004lmDN", // US, UK, CA, AU, EU
  flirtbate: "https://t.othsk5.com/358917/7950?aff_sub5=SF_006OG000004lmDN", // iOS mobile only: US, UK, CA, AU, BR
  "4based": "https://t.othsk5.com/358917/10465/0?aff_sub5=SF_006OG000004lmDN", // DE, AT, CH
  mymfans: "https://t.othsk5.com/358917/9304/0?aff_sub5=SF_006OG000004lmDN", // Worldwide / FR / EU

  // Streaming platforms (/streaming silo): CrakRevenue tracking URLs. /go/
  // keeps the existing parameters (aff_sub5, po) and adds aff_sub2/3/4.
  bellesaplus: "https://t.othsk5.com/358917/7378?aff_sub5=SF_006OG000004lmDN", // US, UK, CA, AU, NZ; all devices
  dorcelclub: "https://t.othsk5.com/358917/5063/0?po=6532&aff_sub5=SF_006OG000004lmDN", // Worldwide; best in FR, BE, DE, CH, US, UK; mobile and desktop
  adulttime: "https://t.othsk5.com/358917/7582?aff_sub5=SF_006OG000004lmDN", // Worldwide; best in US, UK, CA, AU, NZ, DE, SE; all devices
  playboytv: "https://t.othsk5.com/358917/8036?aff_sub5=SF_006OG000004lmDN", // Worldwide; best in US, UK, CA, AU, NZ; all devices
};
