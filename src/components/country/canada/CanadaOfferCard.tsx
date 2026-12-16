"use client";

import NightOfferCard from "@/components/country/common/NightOfferCard";
import { getCanadaReviewHref, type CanadaOffer } from "@/data/countries/canada";

export default function CanadaOfferCard({ offer }: { offer: CanadaOffer }) {
  const reviewHref = getCanadaReviewHref(offer);
  const detailHref = reviewHref ?? offer.guideHref ?? undefined;
  const detailLabel = reviewHref
    ? "Read review"
    : offer.guideHref
      ? offer.guideLabel ?? "Learn more"
      : undefined;
  return (
    <NightOfferCard
      name={offer.name}
      category={offer.category}
      description={offer.description}
      image={offer.image}
      imageAlt={offer.imageAlt}
      href={offer.href}
      country="canada"
      detailHref={detailHref}
      detailLabel={detailLabel}
      design="v2"
      featured={offer.featured}
      featuredLabel="Top pick"
    />
  );
}
