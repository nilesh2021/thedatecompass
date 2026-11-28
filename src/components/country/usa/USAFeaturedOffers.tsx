"use client";

import CountrySectionHeading from "@/components/country/common/CountrySectionHeading";
import UsaOfferGridCard from "@/components/country/usa/UsaOfferGridCard";
import type { UsaOffer } from "@/data/usaOffers";

export default function USAFeaturedOffers({ offers }: { offers: UsaOffer[] }) {
  if (offers.length === 0) return null;

  return (
    <div className="mb-12">
      <CountrySectionHeading
        variant="usa"
        eyebrow="Top picks"
        title={
          <>
            Start with our{" "}
            <span className="italic text-brand-rose">featured USA</span> listings
          </>
        }
      />
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/60">
        These platforms are highlighted for US visitors. Compare below by category for the full
        shortlist.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {offers.map((offer, index) => (
          <UsaOfferGridCard
            key={offer.slug ?? offer.name}
            offer={offer}
            topPick={index === 0}
            topPickId={index === 0 ? "top-offer" : undefined}
          />
        ))}
      </div>
    </div>
  );
}