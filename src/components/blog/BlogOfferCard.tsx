import AffiliateCta from "@/components/affiliate/AffiliateCta";
import {
  isMobileOnlyOffer,
  postGeoBadges,
  type AffiliateOffer,
  type OfferGeo,
} from "@/data/affiliateOfferRegistry";
import {
  formatLocalizedGeos,
  localizedOfferCopy,
} from "@/data/blog/offerCopy";
import type { BlogLocale, BlogUiCopy } from "@/data/blog/types";
import { getGoHref } from "@/lib/affiliateUrl";

export default function BlogOfferCard({
  offer,
  page,
  placement,
  copy,
  locale,
  country,
  postGeos,
}: {
  offer: AffiliateOffer;
  page: string;
  placement: "hero-card" | "inline-table" | "bottom-cta";
  copy: BlogUiCopy;
  locale: BlogLocale;
  country?: string;
  postGeos?: readonly OfferGeo[];
}) {
  const localized = localizedOfferCopy(offer, locale);
  const showGeoBadges = (postGeos?.length ?? 0) > 1;
  const badges = showGeoBadges
    ? postGeoBadges(offer, postGeos ?? offer.geos)
    : [];
  return (
    <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#d4af87]">
          {localized.category}
        </p>
        {badges.map((geo) => (
          <span
            key={geo}
            className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide text-white/70"
          >
            {geo}
          </span>
        ))}
        {isMobileOnlyOffer(offer) ? (
          <span className="rounded-full border border-[#d4af87]/30 bg-[#d4af87]/10 px-2 py-0.5 text-[0.65rem] font-semibold text-[#f3e6d4]">
            {copy.mobileOnlyBadge}
          </span>
        ) : null}
      </div>
      <h3 className="mt-2 font-serif text-2xl font-bold text-white">{offer.name}</h3>
      <p className="mt-3 text-sm leading-relaxed text-white/70">{localized.summary}</p>
      <p className="mt-3 text-xs text-white/50">
        {copy.tableAvailability}: {formatLocalizedGeos(offer.geos, locale)}
      </p>
      <div className="mt-auto pt-5">
        <AffiliateCta
          href={getGoHref(offer.slug)}
          placement={placement}
          offerName={offer.name}
          country={country}
          page={page}
          className="tdc-btn-primary w-full text-center"
        >
          {copy.visit} {offer.name}
        </AffiliateCta>
      </div>
    </article>
  );
}
