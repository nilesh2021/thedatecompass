"use client";

import NightOfferCard from "@/components/country/common/NightOfferCard";
import { getAustraliaReviewHref, type AustraliaOffer } from "@/data/countries/australia";

export default function AustraliaOfferCard({
  offer,
  featured,
}: {
  offer: AustraliaOffer;
  featured?: boolean;
}) {
  const isFeatured = featured ?? offer.featured;
  const reviewHref = getAustraliaReviewHref(offer);
  const detailHref = offer.guideHref ?? reviewHref ?? undefined;
  const detailLabel = offer.guideHref
    ? offer.guideLabel ?? "Learn more"
    : reviewHref
      ? "Read review"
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
      design="v2"
      featured={isFeatured}
      featuredLabel="Top pick"
    />
  );
}
