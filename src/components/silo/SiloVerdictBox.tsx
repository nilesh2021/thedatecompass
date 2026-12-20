import Link from "next/link";
import SiloAvailabilityNote from "@/components/silo/SiloAvailabilityNote";
import SiloCta from "@/components/silo/SiloCta";
import { seoLinkClass } from "@/components/seo/SeoArticleChrome";
import { formatSiloRating, resolveSiloNote } from "@/data/silo/helpers";
import type { SiloConfig, SiloLabels, SiloPlatform } from "@/data/silo/types";

export function SiloDisclosure({
  labels,
  className = "",
}: {
  labels: SiloLabels;
  className?: string;
}) {
  return (
    <p className={`text-xs leading-5 text-white/50 ${className}`.trim()}>
      {labels.disclosure}{" "}
      <Link href="/affiliate-disclosure" className={seoLinkClass}>
        {labels.disclosureLink}
      </Link>
    </p>
  );
}

export function SiloRatingBadge({
  rating,
  labels,
}: {
  rating: number;
  labels: SiloLabels;
}) {
  return (
    <div className="shrink-0 rounded-2xl border border-[#ff2d87]/40 bg-[#ff2d87]/10 px-3 py-2 text-center sm:px-4 sm:py-3">
      <p className="text-2xl font-extrabold leading-none text-white sm:text-3xl">
        {formatSiloRating(rating, labels.locale)}
        <span className="text-sm font-semibold text-white/55 sm:text-base">
          /5
        </span>
      </p>
      <p className="mt-1 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-[#ff8aa8] sm:mt-1.5 sm:text-[0.62rem]">
        {labels.editorialRating}
      </p>
    </div>
  );
}

export function SiloGeoPills({
  pills,
  label,
  notePill,
}: {
  pills: string[];
  label?: string;
  /** Device or country restriction, highlighted after the GEO pills. */
  notePill?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Hidden on phones so the pills fit one row; the list keeps the name. */}
      {label ? (
        <span
          aria-hidden="true"
          className="hidden text-xs font-semibold text-white/55 sm:inline"
        >
          {label}
        </span>
      ) : null}
      <ul aria-label={label} className="flex flex-wrap gap-1.5">
        {pills.map((pill) => (
          <li
            key={pill}
            className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[0.7rem] font-semibold text-white/80"
          >
            {pill}
          </li>
        ))}
        {notePill ? (
          <li className="rounded-full border border-amber-300/50 bg-amber-300/10 px-2.5 py-0.5 text-[0.7rem] font-semibold text-amber-200">
            {notePill}
          </li>
        ) : null}
      </ul>
    </div>
  );
}

/**
 * Above-the-fold summary: one-line verdict, rating badge, GEO pills and the
 * primary CTA (the silo's hero placement). Everything above the button is
 * kept short so the button stays on screen on a phone, clear of the cookie
 * banner.
 */
export default function SiloVerdictBox({
  silo,
  platform,
  labels,
  headline,
  ctaLabel,
  fallbackCountry,
  topPick,
  secondary,
}: {
  silo: SiloConfig;
  platform: SiloPlatform;
  labels: SiloLabels;
  headline: string;
  ctaLabel: string;
  fallbackCountry?: string;
  /** Shown after the heading on pages that cover several platforms. */
  topPick?: string;
  /** Second platform with its own CTA, on head-to-head pages. */
  secondary?: { platform: SiloPlatform; ctaLabel: string };
}) {
  const cta = (
    <SiloCta
      href={platform.goHref}
      offerName={platform.name}
      placement={silo.placements.hero}
      fallbackCountry={fallbackCountry}
      variant={secondary ? "pairPrimary" : "primary"}
      className={secondary ? "" : "w-full shrink-0 sm:w-auto"}
    >
      {ctaLabel}
    </SiloCta>
  );

  return (
    <section
      id="quick-verdict"
      aria-labelledby="quick-verdict-heading"
      className="rounded-2xl border border-[#ff2d87]/35 bg-[#0c1230] p-4 sm:p-6"
    >
      <div className="flex items-center justify-between gap-4">
        <h2
          id="quick-verdict-heading"
          className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff8aa8]"
        >
          {labels.quickVerdict}
          {topPick ? `: ${topPick}` : ""}
        </h2>
        <SiloRatingBadge rating={platform.rating} labels={labels} />
      </div>
      <p className="mt-2 text-sm leading-5 text-white/85 sm:text-base sm:leading-relaxed">
        {headline}
      </p>

      <div className="mt-3 sm:mt-4">
        <SiloGeoPills
          pills={platform.geoPills}
          label={labels.availableIn}
          notePill={platform.availabilityNote?.pill}
        />
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:mt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
        {secondary ? (
          // Side by side even on phones, so both stay above the fold.
          <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:gap-3">
            {cta}
            <SiloCta
              href={secondary.platform.goHref}
              offerName={secondary.platform.name}
              placement={silo.placements.hero}
              fallbackCountry={fallbackCountry}
              variant="pairOutline"
            >
              {secondary.ctaLabel}
            </SiloCta>
          </div>
        ) : (
          cta
        )}
        {/* Directly under the button on phones, full width below it on desktop. */}
        <SiloAvailabilityNote
          note={resolveSiloNote(silo, platform)}
          placement={silo.placements.fallback}
          fallbackCountry={fallbackCountry}
          className="sm:order-last sm:w-full"
        />
        {secondary ? (
          <SiloAvailabilityNote
            note={resolveSiloNote(silo, secondary.platform)}
            placement={silo.placements.fallback}
            fallbackCountry={fallbackCountry}
            className="sm:order-last sm:w-full"
          />
        ) : null}
        <SiloDisclosure labels={labels} className="sm:min-w-0 sm:flex-1" />
      </div>
    </section>
  );
}
