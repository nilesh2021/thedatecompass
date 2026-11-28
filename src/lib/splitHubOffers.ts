/** Split hub listings so featured picks render once above the tab/grid + table. */
export function splitHubOffers<T extends { featured?: boolean }>(offers: readonly T[]) {
  const featured = offers.filter((offer) => offer.featured);
  const catalog = offers.filter((offer) => !offer.featured);
  return { featured, catalog };
}