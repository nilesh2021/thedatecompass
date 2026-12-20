import BlogOfferCard from "@/components/blog/BlogOfferCard";
import {
  blogClickCountry,
  listAffiliateOffers,
  type OfferGeo,
} from "@/data/affiliateOfferRegistry";
import type { BlogLocale, BlogUiCopy } from "@/data/blog/types";

/**
 * Pulls visitor-facing offer cards from the registry.
 * Pass `country` (e.g. "US") and/or explicit `slugs`.
 * Internal fields such as payout and model are never rendered.
 */
export default function CountryOffersBox({
  country,
  countries,
  slugs,
  page,
  copy,
  locale,
  placement = "hero-card",
}: {
  country?: OfferGeo;
  countries?: OfferGeo[];
  slugs?: readonly string[];
  page: string;
  copy: BlogUiCopy;
  locale: BlogLocale;
  placement?: "hero-card" | "inline-table" | "bottom-cta";
}) {
  const geos = countries ?? (country ? [country] : []);
  const offers = slugs
    ? listAffiliateOffers({ slugs }).filter((offer) =>
        geos.length === 0
          ? true
          : offer.geos.some((geo) => geos.includes(geo)),
      )
    : geos.flatMap((geo) => listAffiliateOffers({ geo })).filter(
        (offer, index, list) =>
          list.findIndex((item) => item.slug === offer.slug) === index,
      );

  if (offers.length === 0) return null;

  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-serif text-3xl font-bold text-white">
          {copy.offersHeading}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-white/65">
          {copy.offersIntro}
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {offers.map((offer) => (
          <BlogOfferCard
            key={offer.slug}
            offer={offer}
            page={page}
            placement={placement}
            copy={copy}
            locale={locale}
            postGeos={geos}
            country={
              country?.toLowerCase() ??
              blogClickCountry(offer, geos) ??
              geos[0]?.toLowerCase()
            }
          />
        ))}
      </div>
    </section>
  );
}
