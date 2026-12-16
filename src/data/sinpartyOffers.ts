import { SINPARTY_TRACKING_URL } from "@/data/affiliateTracking";
import { getOfferVisuals } from "@/data/adultOfferImages";

/**
 * SinParty landing — /offers/sinparty
 * Public CTAs use /go/sinparty. The tracking URL stays in the go map.
 * Do not render full accepted-country lists on the page (250+ geos).
 */

export const SINPARTY_AFFILIATE_URL = "/go/sinparty";

/** Network accepted geo count — copy and FAQ only, not a page keyword dump. */
export const sinpartyAcceptedRegionsCount = 253;
export const sinpartyAcceptedRegionsNote = "250+" as const;

export const sinpartyTopPerformingMarkets = [
  "United States",
  "France",
  "United Kingdom",
  "Canada",
  "Germany",
] as const;

export const sinpartyOptimizedMarkets = [
  "Canada",
  "Germany",
  "United Kingdom",
  "United States",
] as const;

export type SinPartyHubCountryLink = {
  href: string;
  label: string;
  country: string;
};

export const sinpartyHubCountryLinks: SinPartyHubCountryLink[] = [
  {
    country: "United States",
    href: "/usa",
    label: "Adult offers in the USA",
  },
  {
    country: "United Kingdom",
    href: "/uk",
    label: "Adult offers in the UK",
  },
  {
    country: "Germany",
    href: "/germany",
    label: "Adult offers in Germany",
  },
  {
    country: "France",
    href: "/france",
    label: "Adult offers in France",
  },
  {
    country: "Canada",
    href: "/canada",
    label: "Adult offers in Canada",
  },
];

/** Crak cams widget placement token (aff_sub4 via /go/ allowlist). */
export const SINPARTY_CAM_WIDGET_PLACEMENT = "at_0018";

/**
 * Outbound URL embedded in the im_jerky widget.
 * Goes through /go/sinparty so aff_sub2/3/4 match the rest of the site.
 */
export function buildSinPartyCamWidgetOutlink(): string {
  const url = new URL("https://www.thedatecompass.com/go/sinparty");
  url.searchParams.set("placement", SINPARTY_CAM_WIDGET_PLACEMENT);
  url.searchParams.set("page", "offers-sinparty");
  return url.toString();
}

export function getSinPartyCamWidgetScriptSrc(): string {
  const outlink = encodeURIComponent(buildSinPartyCamWidgetOutlink());
  return `https://crxcra.com/cams-widget-ext/im_jerky?lang=en&mode=prerecorded&outlinkUrl=${outlink}`;
}

export const sinpartyGoDestinations: Record<string, string> = {
  sinparty: SINPARTY_TRACKING_URL,
};

export const sinpartyOffer = {
  name: "SinParty",
  badge: "Live cam",
  bestFor: "Freemium live cam",
  category: "Live cam",
  availability: "Phone, tablet, and desktop",
  url: SINPARTY_AFFILIATE_URL,
  ctaLabel: "Visit SinParty",
  description:
    "SinParty is a new freemium live cam platform for adults. Start free, watch in private, and open a room on your phone or desktop.",
  highlights: ["Free to start", "Private", "Live cam", "Adults 18+"],
  promo: "Free to start",
} as const;

const sinpartyVisualSet = getOfferVisuals("sinparty");

export const sinpartyVisuals = {
  hero: sinpartyVisualSet.hero,
  portrait: sinpartyVisualSet.portrait,
  wide: sinpartyVisualSet.wide,
} as const;

export const sinpartySteps = [
  {
    step: "01",
    title: "Confirm you are 18+",
    text: "SinParty is for adults only. Check the age rule on the destination site before you continue.",
  },
  {
    step: "02",
    title: "Open SinParty",
    text: "Continue from this page to the SinParty site. TheDateCompass does not host the live rooms.",
  },
  {
    step: "03",
    title: "Start free",
    text: "Create an account and look around. Paid features, if any, are shown on SinParty before you pay.",
  },
] as const;

export const sinpartySparks = [
  {
    title: "Free to start",
    text: "SinParty is freemium. You can begin without paying, then review any paid options on the site.",
  },
  {
    title: "Watch in private",
    text: "Open a live room and keep the session on your own screen. Review privacy settings on SinParty.",
  },
  {
    title: "Phone or desktop",
    text: "The same visit works on a phone, tablet, or desktop.",
  },
] as const;

export const sinpartyFeatures = [
  {
    title: "A new live cam platform",
    text: "SinParty is a freemium live cam site for adults who want to start without a long signup.",
  },
  {
    title: "Free to begin",
    text: "Browse and start an account first. Current fees stay on the provider site, not on this page.",
  },
  {
    title: "Private by default",
    text: "Use the privacy and account tools on SinParty. Do not share payment details until you are on that site.",
  },
  {
    title: "Adults 18+ only",
    text: "This listing is for adults. Confirm you meet the age requirement before you continue.",
  },
  {
    title: "Phone or desktop",
    text: "Open SinParty on the device you already use. Layout follows the screen you are on.",
  },
] as const;

export const sinpartyFaqs = [
  {
    question: "What is SinParty?",
    answer:
      "SinParty is a freemium live cam platform for adults. It is a third-party site, not a service run by TheDateCompass.",
  },
  {
    question: "Is SinParty for adults only?",
    answer:
      "Yes. SinParty is for adults 18 and over. Confirm the age rule on the destination site before you continue.",
  },
  {
    question: "Where is SinParty available?",
    answer:
      "SinParty is accepted in more than 250 countries according to network listings. Top-performing markets include the United States, France, the United Kingdom, Canada, and Germany. Access and features can still vary by location — confirm on the SinParty site before you sign up.",
  },
  {
    question: "How much does SinParty cost?",
    answer:
      "TheDateCompass does not publish SinParty pricing. It is described as freemium. Current fees are shown only on the provider site.",
  },
  {
    question: "What is the live preview widget on this page?",
    answer:
      "A third-party prerecorded cams widget may appear on this listing. Clicks from the widget use a separate affiliate outlink from the main Visit buttons. Adults 18+ only.",
  },
  {
    question: "Does TheDateCompass run SinParty?",
    answer:
      "No. Links on this page are affiliate links to a third-party provider. We may earn a commission if you use them, at no extra cost to you.",
  },
] as const;