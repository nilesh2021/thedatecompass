"use client";

import { useMemo } from "react";
import CountryAffiliateDisclaimer from "@/components/country/common/CountryAffiliateDisclaimer";
import USAComparisonTable from "@/components/country/usa/USAComparisonTable";
import USAFeaturedOffers from "@/components/country/usa/USAFeaturedOffers";
import USAOffers from "@/components/country/usa/USAOffers";
import UsaOtherNiches from "@/components/country/usa/UsaOtherNiches";
import { usaCatalogOffers } from "@/components/country/usa/usaOfferTabs";
import { useUsaOfferTabs } from "@/components/country/usa/useUsaOfferTabs";
import type { UsaOffer } from "@/data/usaOffers";

type UsaOffersSectionProps = {
  allOffers: UsaOffer[];
  featuredOffers: UsaOffer[];
};

export default function UsaOffersSection({ allOffers, featuredOffers }: UsaOffersSectionProps) {
  const catalogOffers = useMemo(() => usaCatalogOffers(allOffers, true), [allOffers]);
  const { activeTab, displayedOffers, tabCounts, selectTab, activeTabButtonId, tabs } =
    useUsaOfferTabs(catalogOffers);

  return (
    <>
      <USAOffers
        displayedOffers={displayedOffers}
        activeTab={activeTab}
        activeTabButtonId={activeTabButtonId}
        tabCounts={tabCounts}
        tabs={tabs}
        onSelectTab={selectTab}
        featuredSlot={<USAFeaturedOffers offers={featuredOffers} />}
      />

      <div className="px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <USAComparisonTable offers={displayedOffers} variant="usa" />
          <UsaOtherNiches />
        </div>
      </div>

      <div className="px-6 pb-8 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <CountryAffiliateDisclaimer
            variant="usa"
            text="TheDateCompass is an independent adult dating comparison resource. We may receive referral compensation when you visit a provider through our links. We do not operate these external platforms, process payments, or manage member profiles. Always review destination terms and age rules before signing up."
          />
        </div>
      </div>
    </>
  );
}