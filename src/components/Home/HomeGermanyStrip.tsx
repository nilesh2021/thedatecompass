"use client";

import GermanySponsoredStrip from "@/components/country/germany/GermanySponsoredStrip";
import { showGermanySponsoredStrip } from "@/lib/geoTopOffers";
import { useVisitorCountry } from "@/lib/visitorGeoCookie";

export default function HomeGermanyStrip() {
  const country = useVisitorCountry();
  if (!country || !showGermanySponsoredStrip(country)) return null;
  return <GermanySponsoredStrip />;
}
