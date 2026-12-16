"use client";

import NightOfferCard from "@/components/country/common/NightOfferCard";
import { getAustraliaReviewHref, type AustraliaOffer } from "@/data/countries/australia";

export default function AustraliaOfferCard({ offer }: { offer: AustraliaOffer }) {
  const reviewHref = getAustraliaReviewHref(offer);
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
      country="australia"
      detailHref={detailHref}
      detailLabel={detailLabel}
    />
  );
}
