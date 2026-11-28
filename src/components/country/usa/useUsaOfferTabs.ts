"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { UsaOffer } from "@/data/usaOffers";
import {
  USA_HASH_TO_TAB,
  USA_OFFER_TABS,
  usaOffersForTab,
  usaTabCounts,
  type UsaTabDefinition,
  type UsaTabKey,
} from "@/components/country/usa/usaOfferTabs";

export function useUsaOfferTabs(catalogOffers: UsaOffer[]) {
  const [activeTab, setActiveTab] = useState<UsaTabKey>("All");

  useEffect(() => {
    const handleHash = () => {
      const rawHash = window.location.hash.replace("#", "").toLowerCase();
      if (rawHash in USA_HASH_TO_TAB) {
        setActiveTab(USA_HASH_TO_TAB[rawHash]);
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const tabCounts = useMemo(() => usaTabCounts(catalogOffers), [catalogOffers]);

  const displayedOffers = useMemo(
    () => usaOffersForTab(catalogOffers, activeTab),
    [catalogOffers, activeTab],
  );

  const selectTab = useCallback((tab: UsaTabDefinition) => {
    setActiveTab(tab.id);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${tab.hash}`);
    }
  }, []);

  const activeTabButtonId = `usa-tab-${activeTab.replace(/\s+/g, "-").toLowerCase()}`;

  return {
    activeTab,
    displayedOffers,
    tabCounts,
    selectTab,
    activeTabButtonId,
    tabs: USA_OFFER_TABS,
  };
}