"use client";

import NightOfferCard from "@/components/country/common/NightOfferCard";
import { getUkReviewHref, type UkOffer } from "@/data/countries/uk";

export default function UKOfferCard({
  offer,
  featured,
}: {
  offer: UkOffer;
  featured?: boolean;
}) {
  const isFeatured = featured ?? offer.featured;
  const reviewHref = getUkReviewHref(offer);
  return (
    <NightOfferCard
      name={offer.name}
      category={offer.category}
      description={offer.description}
      image={offer.image}
      imageAlt={offer.imageAlt}
      href={offer.href}
      country="uk"
      detailHref={reviewHref ?? undefined}
      detailLabel={reviewHref ? "Read review" : undefined}
      design="v2"
      featured={isFeatured}
      featuredLabel="Top pick"
    />
  );
}
