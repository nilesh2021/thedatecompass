import Image from "next/image";
import Link from "next/link";
import {
  getAustraliaReviewHref,
  type AustraliaOffer,
} from "@/data/countries/australia";
import {
  getCanadaReviewHref,
  type CanadaOffer,
} from "@/data/countries/canada";
import {
  getDenmarkReviewHref,
  type DenmarkOffer,
} from "@/data/countries/denmark";
import {
  getFranceReviewHref,
  type FranceOffer,
} from "@/data/countries/france";
import { getUkReviewHref, type UkOffer } from "@/data/countries/uk";
import {
  GERMANY_SPONSORED_LABEL,
  getGermanyReviewHref,
  getGermanyTrackedHref,
  type GermanyOffer,
} from "@/data/germanyOffers";
import {
  getUsaReviewHref,
  type UsaOffer,
  usaOffers,
} from "@/data/usaOffers";
import CountrySectionHeading from "@/components/country/common/CountrySectionHeading";
import UsaAffiliateLink, {
  type AffiliateCountry,
} from "@/components/country/usa/UsaAffiliateLink";

function usaAvailabilityLabel(country?: string): string {
  return country === "USA" ? "Yes" : "—";
}

function keyFocusForOffer(offer: UsaOffer): string {
  return offer.keyFocus ?? "—";
}

function ratingLabel(rating: number | null | undefined): string {
  return typeof rating === "number" ? rating.toFixed(1) : "—";
}

type NightCompareOffer = {
  name: string;
  slug: string;
  keyFocus: string;
  priceNote: string;
  privacyNote: string;
  rating: number | null;
  href: string;
  guideHref?: string;
  guideLabel?: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
};

type NightCompareVariant = "canada" | "australia" | "uk" | "denmark" | "france";

const nightCompareCopy: Record<
  NightCompareVariant,
  { id: string; countryLabel: string; placement: "table"; country: AffiliateCountry }
> = {
  canada: { id: "canada", countryLabel: "Canada", placement: "table", country: "canada" },
  australia: { id: "australia", countryLabel: "Australia", placement: "table", country: "australia" },
  uk: { id: "uk", countryLabel: "the UK", placement: "table", country: "uk" },
  denmark: { id: "denmark", countryLabel: "Denmark", placement: "table", country: "denmark" },
  france: { id: "france", countryLabel: "France", placement: "table", country: "france" },
};

function renderNightComparison(
  variant: NightCompareVariant,
  rows: NightCompareOffer[],
  reviewHrefFor: (offer: NightCompareOffer) => string | null,
  detailLabelFor: (offer: NightCompareOffer) => string = () => "Read review",
) {
  const copy = nightCompareCopy[variant];
  const showRating = rows.some((offer) => offer.rating != null);

  return (
    <section
      id={`${copy.id}-comparison`}
      aria-labelledby={`${copy.id}-comparison-heading`}
      className="mt-12 border-t border-[#ff2d87]/25 pt-12"
    >
      <CountrySectionHeading
        variant="germany"
        eyebrow="Side-by-side overview"
        title={
          <span id={`${copy.id}-comparison-heading`}>
            Compare adult dating platforms in {copy.countryLabel}
          </span>
        }
        description="A quick reference using information already shown in our listings. Visit each provider for full terms, privacy, and pricing."
      />
      <div className="mt-10 hidden overflow-x-auto rounded-2xl border border-[#ff2d87]/25 bg-[#141a3d] md:block">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <caption className="sr-only">
            Comparison of adult dating platforms listed for {copy.countryLabel} visitors
          </caption>
          <thead>
            <tr className="border-b border-[#ff2d87]/20 bg-[#0c1230]/70">
              <th scope="col" className="px-4 py-3 font-bold text-cream">Site</th>
              <th scope="col" className="px-4 py-3 font-bold text-cream">Best for</th>
              <th scope="col" className="px-4 py-3 font-bold text-cream">Free trial/Price</th>
              <th scope="col" className="px-4 py-3 font-bold text-cream">Privacy features</th>
              {showRating ? <th scope="col" className="px-4 py-3 font-bold text-cream">Rating</th> : null}
              <th scope="col" className="px-4 py-3 font-bold text-cream">CTA</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((offer) => {
              const reviewHref = reviewHrefFor(offer);
              return (
                <tr key={offer.name} className="border-b border-white/5 transition-colors hover:bg-white/[0.03]">
                  <th scope="row" className="px-4 py-3.5 font-semibold text-cream">
                    <span className="block">{offer.name}</span>
                    {reviewHref ? (
                      <Link href={reviewHref} className={`${germanyReviewLinkClass} mt-1 inline-block text-xs`}>
                        {detailLabelFor(offer)}
                      </Link>
                    ) : null}
                  </th>
                  <td className="max-w-[200px] px-4 py-3.5 text-cream/70">{offer.keyFocus}</td>
                  <td className="px-4 py-3.5 text-cream/70">{offer.priceNote}</td>
                  <td className="px-4 py-3.5 text-cream/70">{offer.privacyNote}</td>
                  {showRating ? <td className="px-4 py-3.5 text-cream/70">{ratingLabel(offer.rating)}</td> : null}
                  <td className="px-4 py-3.5">
                    <UsaAffiliateLink
                      href={offer.href}
                      offerName={offer.name}
                      placement={copy.placement}
                      country={copy.country}
                      compact
                      className="inline-flex items-center gap-1 rounded-lg border border-[#ff2d87]/40 bg-[#ff2d87]/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-cream transition hover:border-[#ff2d87] hover:bg-[#ff2d87]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d87]"
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <ul className="mt-10 space-y-4 md:hidden">
        {rows.map((offer) => {
          const reviewHref = reviewHrefFor(offer);
          return (
            <li key={offer.name} className="rounded-2xl border border-[#ff2d87]/25 bg-[#141a3d] p-5">
              <h3 className="text-xl font-extrabold text-cream">{offer.name}</h3>
              {reviewHref ? (
                <Link href={reviewHref} className={`${germanyReviewLinkClass} mt-2 inline-block text-sm`}>
                  {detailLabelFor(offer)}
                </Link>
              ) : null}
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-cream/50">Best for</dt>
                  <dd className="mt-1 text-cream/80">{offer.keyFocus}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-cream/50">Free trial/Price</dt>
                  <dd className="text-right font-medium text-cream/80">{offer.priceNote}</dd>
                </div>
                <div>
                  <dt className="text-cream/50">Privacy features</dt>
                  <dd className="mt-1 text-cream/80">{offer.privacyNote}</dd>
                </div>
                {showRating ? (
                  <div className="flex justify-between gap-4">
                    <dt className="text-cream/50">Rating</dt>
                    <dd className="text-right font-medium text-cream/80">{ratingLabel(offer.rating)}</dd>
                  </div>
                ) : null}
                <div className="border-t border-[#ff2d87]/20 pt-4">
                  <UsaAffiliateLink
                    href={offer.href}
                    offerName={offer.name}
                    placement={copy.placement}
                    country={copy.country}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#ff2d87] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d87]"
                  />
                </div>
              </dl>
            </li>
          );
        })}
      </ul>
      <p className="mt-8 text-center text-xs leading-relaxed text-cream/55 sm:text-sm">
        TheDateCompass may earn a commission when visitors use certain links.
        This does not mean every platform is suitable for every visitor.{" "}
        <Link href="/affiliate-disclosure" className="font-semibold text-[#ff8aa8] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d87]">
          Affiliate disclosure
        </Link>
      </p>
    </section>
  );
}

const v2ReviewLinkClass =
  "rounded font-semibold text-[#ff8aa8] underline decoration-[#ff2d87]/40 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d87]";

const v2CtaClass =
  "inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#ff2d87] px-4 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(255,45,135,0.25)] transition hover:brightness-110 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function renderNightComparisonV2(
  variant: NightCompareVariant,
  rows: NightCompareOffer[],
  reviewHrefFor: (offer: NightCompareOffer) => string | null,
  detailLabelFor: (offer: NightCompareOffer) => string = () => "Read review",
  featuredLabel = "Featured",
) {
  const copy = nightCompareCopy[variant];
  const showRating = rows.some((offer) => offer.rating != null);

  return (
    <section
      id={`${copy.id}-comparison`}
      aria-labelledby={`${copy.id}-comparison-heading`}
      className="mt-14 scroll-mt-20 border-t border-[#ff2d87]/25 pt-14"
    >
      <CountrySectionHeading
        variant="germany"
        eyebrow="Side-by-side overview"
        title={
          <span id={`${copy.id}-comparison-heading`}>
            Compare adult dating platforms in {copy.countryLabel}
          </span>
        }
        description="A quick reference using information already shown in our listings. Visit each provider for full terms, privacy, and pricing."
      />
      <div className="mt-10 hidden rounded-2xl border border-[#ff2d87]/25 bg-[#141a3d] md:block">
        <table className="w-full border-separate border-spacing-0 text-left text-sm">
          <caption className="sr-only">
            Comparison of adult dating platforms listed for {copy.countryLabel} visitors
          </caption>
          <thead>
            <tr>
              {["Site", "Best for", "Free trial/Price", "Privacy features", ...(showRating ? ["Rating"] : [])].map(
                (label, i) => (
                  <th
                    key={label}
                    scope="col"
                    className={`sticky top-[3.625rem] z-10 border-b border-[#ff2d87]/30 bg-[#0c1230] px-4 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-cream/85 lg:top-16 ${i === 0 ? "rounded-tl-2xl" : ""}`}
                  >
                    {label}
                  </th>
                ),
              )}
              <th
                scope="col"
                className="sticky top-[3.625rem] z-10 rounded-tr-2xl border-b border-[#ff2d87]/30 bg-[#0c1230] px-4 py-3.5 text-right text-xs font-bold uppercase tracking-[0.12em] text-cream/85 lg:top-16"
              >
                <span className="sr-only">Visit site</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((offer, index) => {
              const reviewHref = reviewHrefFor(offer);
              const rowBg = offer.featured
                ? "bg-[#ff2d87]/[0.08]"
                : index % 2 === 1
                  ? "bg-white/[0.025]"
                  : "";
              return (
                <tr key={offer.name} className={`${rowBg} transition-colors hover:bg-white/[0.05]`}>
                  <th
                    scope="row"
                    className={`border-b border-white/5 px-4 py-4 align-top font-semibold text-cream ${offer.featured ? "border-l-4 border-l-[#ff2d87]" : "border-l-4 border-l-transparent"}`}
                  >
                    <div className="flex items-start gap-3">
                      {offer.image ? (
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#ff2d87]/25">
                          <Image
                            src={offer.image}
                            alt={offer.imageAlt ?? ""}
                            width={56}
                            height={56}
                            sizes="56px"
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                      ) : null}
                      <div className="min-w-0">
                        <span className="block text-base font-extrabold">{offer.name}</span>
                        {offer.featured ? (
                          <span className="mt-1 inline-flex rounded-full bg-[#ff2d87] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                            {featuredLabel}
                          </span>
                        ) : null}
                        {reviewHref ? (
                          <Link href={reviewHref} className={`${v2ReviewLinkClass} mt-1.5 block w-fit text-xs`}>
                            {detailLabelFor(offer)}
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  </th>
                  <td className="max-w-[220px] border-b border-white/5 px-4 py-4 align-top text-cream/80">{offer.keyFocus}</td>
                  <td className="border-b border-white/5 px-4 py-4 align-top text-cream/80">{offer.priceNote}</td>
                  <td className="border-b border-white/5 px-4 py-4 align-top text-cream/80">{offer.privacyNote}</td>
                  {showRating ? (
                    <td className="border-b border-white/5 px-4 py-4 align-top text-cream/80">{ratingLabel(offer.rating)}</td>
                  ) : null}
                  <td className="border-b border-white/5 px-4 py-4 text-right align-middle">
                    <UsaAffiliateLink
                      href={offer.href}
                      offerName={offer.name}
                      placement={copy.placement}
                      country={copy.country}
                      compact
                      className={`${v2CtaClass} whitespace-nowrap`}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <ul className="mt-8 space-y-4 md:hidden">
        {rows.map((offer) => {
          const reviewHref = reviewHrefFor(offer);
          return (
            <li
              key={offer.name}
              className={`overflow-hidden rounded-2xl border bg-[#141a3d] ${offer.featured ? "border-[#ff2d87] shadow-[0_10px_30px_rgba(255,45,135,0.2)]" : "border-[#ff2d87]/25"}`}
            >
              {offer.image ? (
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={offer.image}
                    alt={offer.imageAlt ?? ""}
                    width={640}
                    height={360}
                    sizes="100vw"
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#141a3d] via-transparent to-transparent"
                    aria-hidden
                  />
                </div>
              ) : null}
              <div className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-extrabold text-cream">{offer.name}</h3>
                {offer.featured ? (
                  <span className="rounded-full bg-[#ff2d87] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                    {featuredLabel}
                  </span>
                ) : null}
              </div>
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2.5 text-sm">
                <dt className="text-cream/65">Best for</dt>
                <dd className="text-cream/90">{offer.keyFocus}</dd>
                <dt className="text-cream/65">Free trial/Price</dt>
                <dd className="text-cream/90">{offer.priceNote}</dd>
                <dt className="text-cream/65">Privacy</dt>
                <dd className="text-cream/90">{offer.privacyNote}</dd>
                {showRating ? (
                  <>
                    <dt className="text-cream/65">Rating</dt>
                    <dd className="text-cream/90">{ratingLabel(offer.rating)}</dd>
                  </>
                ) : null}
              </dl>
              <UsaAffiliateLink
                href={offer.href}
                offerName={offer.name}
                placement={copy.placement}
                country={copy.country}
                className={`${v2CtaClass} mt-4 w-full min-h-[48px] text-sm`}
              />
              {reviewHref ? (
                <Link href={reviewHref} className={`${v2ReviewLinkClass} mt-3 block w-fit text-sm`}>
                  {detailLabelFor(offer)}
                </Link>
              ) : null}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-8 text-center text-xs leading-relaxed text-cream/70 sm:text-sm">
        TheDateCompass may earn a commission when visitors use certain links.
        This does not mean every platform is suitable for every visitor.{" "}
        <Link href="/affiliate-disclosure" className={v2ReviewLinkClass}>
          Affiliate disclosure
        </Link>
      </p>
    </section>
  );
}

type USAComparisonTableProps = {
  /** Opt-in redesigned layout for night-theme variants. */
  design?: "v2";
  offers?: UsaOffer[];
  germanyOffers?: GermanyOffer[];
  franceOffers?: FranceOffer[];
  canadaOffers?: CanadaOffer[];
  australiaOffers?: AustraliaOffer[];
  ukOffers?: UkOffer[];
  denmarkOffers?: DenmarkOffer[];
  variant?: "usa" | "germany" | "france" | NightCompareVariant;
  featuredLabel?: string;
};

const usaReviewLinkClass =
  "font-semibold text-brand-rose-soft underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose";

const germanyReviewLinkClass =
  "font-semibold text-[#ff8aa8] underline decoration-[#ff2d87]/40 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d87]";

export default function USAComparisonTable({
  offers = usaOffers,
  germanyOffers = [],
  franceOffers = [],
  canadaOffers = [],
  australiaOffers = [],
  ukOffers = [],
  denmarkOffers = [],
  variant = "usa",
  design,
  featuredLabel,
}: USAComparisonTableProps) {
  if (variant === "canada") {
    const reviewHrefFor = (offer: NightCompareOffer) =>
      offer.guideHref ?? getCanadaReviewHref(offer as CanadaOffer);
    const detailLabelFor = (offer: NightCompareOffer) =>
      offer.guideHref ? offer.guideLabel ?? "Learn more" : "Read review";
  if (design === "v2") {
    return renderNightComparisonV2(
      variant,
      canadaOffers,
      reviewHrefFor,
      detailLabelFor,
      featuredLabel,
    );
  }
    return renderNightComparison(variant, canadaOffers, reviewHrefFor, detailLabelFor);
  }
  if (variant === "australia") {
    const reviewHrefFor = (offer: NightCompareOffer) =>
      offer.guideHref ?? getAustraliaReviewHref(offer as AustraliaOffer);
    const detailLabelFor = (offer: NightCompareOffer) =>
      offer.guideHref ? offer.guideLabel ?? "Learn more" : "Read review";
    if (design === "v2") {
      return renderNightComparisonV2(
        variant,
        australiaOffers,
        reviewHrefFor,
        detailLabelFor,
        featuredLabel,
      );
    }
    return renderNightComparison(variant, australiaOffers, reviewHrefFor, detailLabelFor);
  }
  if (variant === "uk") {
    if (design === "v2") {
      return renderNightComparisonV2(variant, ukOffers, getUkReviewHref, () => "Read review", featuredLabel);
    }
    return renderNightComparison(variant, ukOffers, getUkReviewHref);
  }
  if (variant === "denmark") {
    if (design === "v2") {
      return renderNightComparisonV2(
        variant,
        denmarkOffers,
        getDenmarkReviewHref,
        () => "Read review",
        featuredLabel,
      );
    }
    return renderNightComparison(variant, denmarkOffers, getDenmarkReviewHref);
  }

  if (variant === "france") {
    if (design === "v2") {
      return renderNightComparisonV2(
        "france",
        franceOffers,
        (offer) => offer.guideHref ?? getFranceReviewHref(offer as FranceOffer),
        (offer) => (offer.guideHref ? offer.guideLabel ?? "Learn more" : "Read review"),
        featuredLabel,
      );
    }
    const showRating = franceOffers.some((offer) => offer.rating != null);

    return (
      <section
        id="france-comparison"
        aria-labelledby="france-comparison-heading"
        className="mt-12 border-t border-[#ff2d87]/25 pt-12"
      >
        <CountrySectionHeading
          variant="germany"
          eyebrow="Side-by-side overview"
          title={
            <span id="france-comparison-heading">
              Compare adult dating platforms in France
            </span>
          }
          description="A quick reference using information already shown in our listings. Visit each provider for full terms, privacy, and pricing."
        />

        <div className="mt-10 hidden overflow-x-auto rounded-2xl border border-[#ff2d87]/25 bg-[#141a3d] md:block">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Comparison of adult dating platforms listed for France visitors
            </caption>
            <thead>
              <tr className="border-b border-[#ff2d87]/20 bg-[#0c1230]/70">
                <th scope="col" className="px-4 py-3 font-bold text-cream">
                  Site
                </th>
                <th scope="col" className="px-4 py-3 font-bold text-cream">
                  Best for
                </th>
                <th scope="col" className="px-4 py-3 font-bold text-cream">
                  Free trial/Price
                </th>
                <th scope="col" className="px-4 py-3 font-bold text-cream">
                  Privacy features
                </th>
                {showRating ? (
                  <th scope="col" className="px-4 py-3 font-bold text-cream">
                    Rating
                  </th>
                ) : null}
                <th scope="col" className="px-4 py-3 font-bold text-cream">
                  CTA
                </th>
              </tr>
            </thead>
            <tbody>
              {franceOffers.map((offer) => {
                const reviewHref = offer.guideHref ?? getFranceReviewHref(offer);
                const reviewLabel = offer.guideHref ? offer.guideLabel ?? "Learn more" : "Read review";
                return (
                  <tr
                    key={offer.name}
                    className="border-b border-white/5 transition-colors hover:bg-white/[0.03]"
                  >
                    <th scope="row" className="px-4 py-3.5 font-semibold text-cream">
                      <span className="block">{offer.name}</span>
                      {reviewHref ? (
                        <Link href={reviewHref} className={`${germanyReviewLinkClass} mt-1 inline-block text-xs`}>
                          {reviewLabel}
                        </Link>
                      ) : null}
                    </th>
                    <td className="max-w-[200px] px-4 py-3.5 text-cream/70">
                      {offer.keyFocus}
                    </td>
                    <td className="px-4 py-3.5 text-cream/70">{offer.priceNote}</td>
                    <td className="px-4 py-3.5 text-cream/70">{offer.privacyNote}</td>
                    {showRating ? (
                      <td className="px-4 py-3.5 text-cream/70">{ratingLabel(offer.rating)}</td>
                    ) : null}
                    <td className="px-4 py-3.5">
                      <UsaAffiliateLink
                        href={offer.href}
                        offerName={offer.name}
                        placement="table"
                        country="france"
                        compact
                        className="inline-flex items-center gap-1 rounded-lg border border-[#ff2d87]/40 bg-[#ff2d87]/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-cream transition hover:border-[#ff2d87] hover:bg-[#ff2d87]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d87]"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <ul className="mt-10 space-y-4 md:hidden">
          {franceOffers.map((offer) => {
            const reviewHref = offer.guideHref ?? getFranceReviewHref(offer);
            const reviewLabel = offer.guideHref ? offer.guideLabel ?? "Learn more" : "Read review";
            return (
              <li
                key={offer.name}
                className="rounded-2xl border border-[#ff2d87]/25 bg-[#141a3d] p-5"
              >
                <h3 className="text-xl font-extrabold text-cream">{offer.name}</h3>
                {reviewHref ? (
                  <Link href={reviewHref} className={`${germanyReviewLinkClass} mt-2 inline-block text-sm`}>
                    {reviewLabel}
                  </Link>
                ) : null}
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-cream/50">Best for</dt>
                    <dd className="mt-1 text-cream/80">{offer.keyFocus}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-cream/50">Free trial/Price</dt>
                    <dd className="text-right font-medium text-cream/80">
                      {offer.priceNote}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-cream/50">Privacy features</dt>
                    <dd className="mt-1 text-cream/80">{offer.privacyNote}</dd>
                  </div>
                  {showRating ? (
                    <div className="flex justify-between gap-4">
                      <dt className="text-cream/50">Rating</dt>
                      <dd className="text-right font-medium text-cream/80">
                        {ratingLabel(offer.rating)}
                      </dd>
                    </div>
                  ) : null}
                  <div className="border-t border-[#ff2d87]/20 pt-4">
                    <UsaAffiliateLink
                      href={offer.href}
                      offerName={offer.name}
                      placement="table"
                      country="france"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#ff2d87] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d87]"
                    />
                  </div>
                </dl>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 text-center text-xs leading-relaxed text-cream/55 sm:text-sm">
          TheDateCompass may earn a commission when visitors use certain links.
          This does not mean every platform is suitable for every visitor.{" "}
          <Link
            href="/affiliate-disclosure"
            className="font-semibold text-[#ff8aa8] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d87]"
          >
            Affiliate disclosure
          </Link>
        </p>
      </section>
    );
  }

  if (variant === "germany") {
    const showRating = germanyOffers.some((offer) => offer.rating != null);

    return (
      <section
        id="germany-comparison"
        aria-labelledby="germany-comparison-heading"
        className="mt-12 border-t border-[#ff2d87]/25 pt-12"
      >
        <CountrySectionHeading
          variant="germany"
          eyebrow="Side-by-side overview"
          title={
            <span id="germany-comparison-heading">
              Compare adult dating platforms in Germany
            </span>
          }
          description="A quick reference using information already shown in our listings. Visit each provider for full terms, privacy, and pricing."
        />

        <div className="mt-10 hidden overflow-x-auto rounded-2xl border border-[#ff2d87]/25 bg-[#141a3d] md:block">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Comparison of adult dating platforms listed for Germany visitors
            </caption>
            <thead>
              <tr className="border-b border-[#ff2d87]/20 bg-[#0c1230]/70">
                <th scope="col" className="px-4 py-3 font-bold text-cream">
                  Site
                </th>
                <th scope="col" className="px-4 py-3 font-bold text-cream">
                  Best for
                </th>
                <th scope="col" className="px-4 py-3 font-bold text-cream">
                  Free trial/Price
                </th>
                <th scope="col" className="px-4 py-3 font-bold text-cream">
                  Privacy features
                </th>
                {showRating ? (
                  <th scope="col" className="px-4 py-3 font-bold text-cream">
                    Rating
                  </th>
                ) : null}
                <th scope="col" className="px-4 py-3 font-bold text-cream">
                  CTA
                </th>
              </tr>
            </thead>
            <tbody>
              {germanyOffers.map((offer) => {
                const reviewHref = offer.guideHref ?? getGermanyReviewHref(offer);
                const reviewLabel = offer.guideHref
                  ? offer.guideLabel ?? "Mehr erfahren"
                  : "Read review";
                return (
                  <tr
                    key={offer.name}
                    className="border-b border-white/5 transition-colors hover:bg-white/[0.03]"
                  >
                    <th scope="row" className="px-4 py-3.5 font-semibold text-cream">
                      <span className="block">{offer.name}</span>
                      {offer.sponsored ? (
                        <span className="mt-1 inline-flex rounded-full border border-cream/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-cream/75">
                          {GERMANY_SPONSORED_LABEL} · DE & AT
                        </span>
                      ) : null}
                      {reviewHref ? (
                        <Link href={reviewHref} className={`${germanyReviewLinkClass} mt-1 inline-block text-xs`}>
                          {reviewLabel}
                        </Link>
                      ) : null}
                    </th>
                    <td className="max-w-[200px] px-4 py-3.5 text-cream/70">
                      {offer.keyFocus}
                    </td>
                    <td className="px-4 py-3.5 text-cream/70">{offer.priceNote}</td>
                    <td className="px-4 py-3.5 text-cream/70">{offer.privacyNote}</td>
                    {showRating ? (
                      <td className="px-4 py-3.5 text-cream/70">{ratingLabel(offer.rating)}</td>
                    ) : null}
                    <td className="px-4 py-3.5">
                      <UsaAffiliateLink
                        href={getGermanyTrackedHref(offer, "table")}
                        offerName={offer.name}
                        placement="table"
                        country="germany"
                        compact
                        className="inline-flex items-center gap-1 rounded-lg border border-[#ff2d87]/40 bg-[#ff2d87]/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-cream transition hover:border-[#ff2d87] hover:bg-[#ff2d87]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d87]"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <ul className="mt-10 space-y-4 md:hidden">
          {germanyOffers.map((offer) => {
            const reviewHref = offer.guideHref ?? getGermanyReviewHref(offer);
            const reviewLabel = offer.guideHref
              ? offer.guideLabel ?? "Mehr erfahren"
              : "Read review";
            return (
              <li
                key={offer.name}
                className="rounded-2xl border border-[#ff2d87]/25 bg-[#141a3d] p-5"
              >
                <h3 className="text-xl font-extrabold text-cream">{offer.name}</h3>
                {offer.sponsored ? (
                  <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-cream/70">
                    {GERMANY_SPONSORED_LABEL} · DE & AT
                  </p>
                ) : null}
                {reviewHref ? (
                  <Link href={reviewHref} className={`${germanyReviewLinkClass} mt-2 inline-block text-sm`}>
                    {reviewLabel}
                  </Link>
                ) : null}
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-cream/50">Best for</dt>
                    <dd className="mt-1 text-cream/80">{offer.keyFocus}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-cream/50">Free trial/Price</dt>
                    <dd className="text-right font-medium text-cream/80">
                      {offer.priceNote}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-cream/50">Privacy features</dt>
                    <dd className="mt-1 text-cream/80">{offer.privacyNote}</dd>
                  </div>
                  {showRating ? (
                    <div className="flex justify-between gap-4">
                      <dt className="text-cream/50">Rating</dt>
                      <dd className="text-right font-medium text-cream/80">
                        {ratingLabel(offer.rating)}
                      </dd>
                    </div>
                  ) : null}
                  <div className="border-t border-[#ff2d87]/20 pt-4">
                    <UsaAffiliateLink
                      href={getGermanyTrackedHref(offer, "table")}
                      offerName={offer.name}
                      placement="table"
                      country="germany"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#ff2d87] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d87]"
                    />
                  </div>
                </dl>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 text-center text-xs leading-relaxed text-cream/55 sm:text-sm">
          TheDateCompass may earn a commission when visitors use certain links.
          This does not mean every platform is suitable for every visitor.{" "}
          <Link
            href="/affiliate-disclosure"
            className="font-semibold text-[#ff8aa8] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d87]"
          >
            Affiliate disclosure
          </Link>
        </p>
      </section>
    );
  }

  return (
    <section
      id="usa-comparison"
      aria-labelledby="usa-comparison-heading"
      className="border-t border-white/10 bg-ink px-6 py-16 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <CountrySectionHeading
          variant="usa"
          eyebrow="Side-by-side overview"
          title={
            <span id="usa-comparison-heading">
              Compare adult dating platforms in the USA
            </span>
          }
          description="A quick reference using information already shown in our listings. Visit each provider for full terms, privacy, and pricing."
        />

        {/* Desktop table */}
        <div className="mt-10 hidden overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02] md:block">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Comparison of adult dating platforms listed for USA visitors
            </caption>
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.04]">
                <th scope="col" className="px-4 py-3 font-bold text-white/90">
                  Platform
                </th>
                <th scope="col" className="px-4 py-3 font-bold text-white/90">
                  Category
                </th>
                <th scope="col" className="px-4 py-3 font-bold text-white/90">
                  Available in USA
                </th>
                <th scope="col" className="px-4 py-3 font-bold text-white/90">
                  Key focus
                </th>
                <th scope="col" className="px-4 py-3 font-bold text-white/90">
                  Review
                </th>
                <th scope="col" className="px-4 py-3 font-bold text-white/90">
                  Visit
                </th>
              </tr>
            </thead>
            <tbody>
              {offers.map((offer) => {
                const reviewHref = offer.guideHref ?? getUsaReviewHref(offer);
                const reviewLabel = offer.guideHref ? offer.guideLabel ?? "Learn more" : "Read review";
                return (
                  <tr
                    key={offer.name}
                    className="border-b border-white/5 transition-colors hover:bg-white/[0.03]"
                  >
                    <th
                      scope="row"
                      className="px-4 py-3.5 font-semibold text-white"
                    >
                      {offer.name}
                    </th>
                    <td className="px-4 py-3.5 text-white/70">{offer.category}</td>
                    <td className="px-4 py-3.5 text-white/70">
                      {usaAvailabilityLabel(offer.country)}
                    </td>
                    <td className="max-w-[200px] px-4 py-3.5 text-white/65">
                      {keyFocusForOffer(offer)}
                    </td>
                    <td className="px-4 py-3.5">
                      {reviewHref ? (
                        <Link href={reviewHref} className={usaReviewLinkClass}>
                          {reviewLabel}
                        </Link>
                      ) : (
                        <span className="text-white/45">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <UsaAffiliateLink
                        href={offer.href}
                        offerName={offer.name}
                        placement="table"
                        compact
                        className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white transition hover:border-brand-rose/50 hover:bg-brand-rose/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <ul className="mt-10 space-y-4 md:hidden">
          {offers.map((offer) => {
            const reviewHref = offer.guideHref ?? getUsaReviewHref(offer);
            const reviewLabel = offer.guideHref ? offer.guideLabel ?? "Learn more" : "Read review";
            return (
              <li
                key={offer.name}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <h3 className="font-serif text-xl font-bold text-white">
                  {offer.name}
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-white/50">Category</dt>
                    <dd className="text-right font-medium text-white/80">
                      {offer.category}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-white/50">Available in USA</dt>
                    <dd className="text-right font-medium text-white/80">
                      {usaAvailabilityLabel(offer.country)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-white/50">Key focus</dt>
                    <dd className="mt-1 text-white/75">
                      {keyFocusForOffer(offer)}
                    </dd>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div>
                      <dt className="sr-only">Review</dt>
                      <dd>
                        {reviewHref ? (
                          <Link href={reviewHref} className={`text-sm ${usaReviewLinkClass}`}>
                            {reviewLabel}
                          </Link>
                        ) : (
                          <span className="text-sm text-white/45">Review —</span>
                        )}
                      </dd>
                    </div>
                    <UsaAffiliateLink
                      href={offer.href}
                      offerName={offer.name}
                      placement="table"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand-rose px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose"
                    />
                  </div>
                </dl>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 text-center text-xs leading-relaxed text-white/55 sm:text-sm">
          TheDateCompass may earn a commission when visitors use certain links.
          This does not mean every platform is suitable for every visitor.{" "}
          <Link
            href="/affiliate-disclosure"
            className="font-semibold text-brand-rose-soft underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose"
          >
            Affiliate disclosure
          </Link>
        </p>
      </div>
    </section>
  );
}
