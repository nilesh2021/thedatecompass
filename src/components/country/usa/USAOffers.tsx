"use client";

import type { ReactNode } from "react";
import CountrySectionHeading from "@/components/country/common/CountrySectionHeading";
import UsaOfferGridCard from "@/components/country/usa/UsaOfferGridCard";
import type { UsaTabDefinition, UsaTabKey } from "@/components/country/usa/usaOfferTabs";
import type { UsaOffer } from "@/data/usaOffers";

const TABLIST_ID = "usa-offers-tablist";

type USAOffersProps = {
  displayedOffers: UsaOffer[];
  activeTab: UsaTabKey;
  activeTabButtonId: string;
  tabCounts: Record<UsaTabKey, number>;
  tabs: UsaTabDefinition[];
  onSelectTab: (tab: UsaTabDefinition) => void;
  featuredSlot?: ReactNode;
};

export default function USAOffers({
  displayedOffers,
  activeTab,
  activeTabButtonId,
  tabCounts,
  tabs,
  onSelectTab,
  featuredSlot,
}: USAOffersProps) {
  return (
    <section
      id="offers"
      className="relative scroll-mt-20 px-6 py-20 sm:px-8 lg:px-12"
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(145deg,#0a0b0d,#16181c_60%,#0a0b0d)]" />
      <div className="absolute -left-20 top-1/4 -z-10 h-80 w-80 rounded-full bg-brand-rose/10 blur-[120px]" />
      <div className="absolute -right-20 bottom-1/3 -z-10 h-80 w-80 rounded-full bg-brand-mint/5 blur-[120px]" />

      <span id="offers-casual" className="pointer-events-none absolute top-0" aria-hidden />
      <span id="offers-adult" className="pointer-events-none absolute top-0" aria-hidden />
      <span id="offers-mature" className="pointer-events-none absolute top-0" aria-hidden />
      <span id="offers-gay" className="pointer-events-none absolute top-0" aria-hidden />
      <span id="offers-trans" className="pointer-events-none absolute top-0" aria-hidden />

      <div className="mx-auto max-w-7xl">
        {featuredSlot}

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <CountrySectionHeading
              variant="usa"
              eyebrow="USA dating options"
              title={
                <>
                  Find your kind of{" "}
                  <span className="italic text-brand-rose">connection.</span>
                </>
              }
            />
          </div>
          <p className="max-w-md leading-relaxed text-white/60">
            Compare adult dating and social platforms listed for eligible visitors in the United
            States. Filter by category to narrow your shortlist.
          </p>
        </div>

        <div className="mt-10">
          <div
            id={TABLIST_ID}
            role="tablist"
            aria-label="Filter USA dating offers by category"
            className="inline-flex max-w-full flex-wrap gap-2 rounded-2xl border border-white/10 bg-black/40 p-1.5 backdrop-blur-md"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const count = tabCounts[tab.id];
              const tabId = `usa-tab-${tab.id.replace(/\s+/g, "-").toLowerCase()}`;

              return (
                <button
                  key={tab.id}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="usa-offers-grid"
                  onClick={() => onSelectTab(tab)}
                  className={`group inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose sm:text-sm ${
                    isActive
                      ? "bg-brand-rose text-white shadow-[0_8px_24px_rgba(255,61,110,0.4)] ring-1 ring-white/30"
                      : "bg-white/[0.03] text-white/60 hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold transition ${
                      isActive
                        ? "bg-black/25 text-white"
                        : "bg-white/10 text-white/50 group-hover:text-white"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-xs tracking-wide text-white/50 sm:text-sm">
            Showing offers in{" "}
            <span className="font-semibold text-white/80">{activeTab}</span>
            {featuredSlot ? (
              <span className="text-white/40"> · Featured picks shown above</span>
            ) : null}
          </p>
        </div>

        <div
          id="usa-offers-grid"
          role="tabpanel"
          aria-labelledby={activeTabButtonId}
          className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {displayedOffers.length === 0 ? (
            <p className="col-span-full rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-sm text-white/65">
              No additional listings in this category. Try another tab or view the featured picks
              above.
            </p>
          ) : (
            displayedOffers.map((offer) => (
              <UsaOfferGridCard key={offer.slug ?? offer.name} offer={offer} />
            ))
          )}
        </div>
      </div>
    </section>
  );
}