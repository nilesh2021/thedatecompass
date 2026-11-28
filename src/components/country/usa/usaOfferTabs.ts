import type { UsaOffer } from "@/data/usaOffers";

export type UsaTabKey = "All" | "Gay Dating" | "Casual & Adult" | "Mature" | "Trans";

export interface UsaTabDefinition {
  id: UsaTabKey;
  label: string;
  hash: string;
  match: (offer: UsaOffer) => boolean;
}

export const USA_OFFER_TABS: UsaTabDefinition[] = [
  { id: "All", label: "All Offers", hash: "offers", match: () => true },
  {
    id: "Gay Dating",
    label: "Gay Dating",
    hash: "offers-gay",
    match: (o) => o.category.toLowerCase().includes("gay"),
  },
  {
    id: "Casual & Adult",
    label: "Casual & Adult",
    hash: "offers-casual",
    match: (o) => {
      const c = o.category.toLowerCase();
      return c.includes("casual") || c.includes("adult");
    },
  },
  {
    id: "Mature",
    label: "Mature",
    hash: "offers-mature",
    match: (o) => o.category.toLowerCase().includes("mature"),
  },
  {
    id: "Trans",
    label: "Trans",
    hash: "offers-trans",
    match: (o) => o.category.toLowerCase().includes("trans"),
  },
];

export const USA_HASH_TO_TAB: Record<string, UsaTabKey> = {
  offers: "All",
  "offers-gay": "Gay Dating",
  "offers-casual": "Casual & Adult",
  "offers-adult": "Casual & Adult",
  "offers-mature": "Mature",
  "offers-trans": "Trans",
};

export function usaCatalogOffers(
  offers: UsaOffer[],
  excludeFeaturedFromGrid: boolean,
): UsaOffer[] {
  if (!excludeFeaturedFromGrid) return offers;
  return offers.filter((offer) => !offer.featured);
}

export function usaOffersForTab(offers: UsaOffer[], tabId: UsaTabKey): UsaOffer[] {
  const tab = USA_OFFER_TABS.find((t) => t.id === tabId) ?? USA_OFFER_TABS[0];
  return offers.filter(tab.match);
}

export function usaTabCounts(offers: UsaOffer[]): Record<UsaTabKey, number> {
  const counts: Record<UsaTabKey, number> = {
    All: offers.length,
    "Gay Dating": 0,
    "Casual & Adult": 0,
    Mature: 0,
    Trans: 0,
  };
  for (const tab of USA_OFFER_TABS) {
    if (tab.id === "All") continue;
    counts[tab.id] = offers.filter(tab.match).length;
  }
  return counts;
}