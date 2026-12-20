import Link from "next/link";
import CreatorCta from "@/components/creators/CreatorCta";
import CreatorDeviceNote from "@/components/creators/CreatorDeviceNote";
import { seoLinkClass } from "@/components/seo/SeoArticleChrome";
import {
  formatCreatorRating,
  type CreatorPlatform,
} from "@/data/creators/platforms";
import type { CreatorLabels } from "@/data/creators/types";

export function CreatorDisclosure({
  labels,
  className = "",
}: {
  labels: CreatorLabels;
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

export function CreatorRatingBadge({
  rating,
  labels,
}: {
  rating: number;
  labels: CreatorLabels;
}) {
  return (
    <div className="shrink-0 rounded-2xl border border-[#ff2d87]/40 bg-[#ff2d87]/10 px-3 py-2 text-center sm:px-4 sm:py-3">
      <p className="text-2xl font-extrabold leading-none text-white sm:text-3xl">
        {formatCreatorRating(rating, labels.locale)}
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

export function CreatorGeoPills({
  pills,
  label,
  devicePill,
}: {
  pills: string[];
  label?: string;
  /** Device restriction, highlighted after the GEO pills. */
  devicePill?: string;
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
        {devicePill ? (
          <li className="rounded-full border border-amber-300/50 bg-amber-300/10 px-2.5 py-0.5 text-[0.7rem] font-semibold text-amber-200">
            {devicePill}
          </li>
        ) : null}
      </ul>
    </div>
  );
}

/**
 * Above-the-fold summary: one-line verdict, rating badge, GEO pills and the
 * primary CTA (placement creators_hero). Everything above the button is kept
 * short so the button stays on screen on a phone, clear of the cookie banner.
 */
export default function CreatorVerdictBox({
  platform,
  labels,
  headline,
  ctaLabel,
  fallbackCountry,
  topPick,
}: {
  platform: CreatorPlatform;
  labels: CreatorLabels;
  headline: string;
  ctaLabel: string;
  fallbackCountry?: string;
  /** Shown after the heading on pages that cover several platforms. */
  topPick?: string;
}) {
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
        <CreatorRatingBadge rating={platform.rating} labels={labels} />
      </div>
      <p className="mt-2 text-sm leading-6 text-white/85 sm:text-base sm:leading-relaxed">
        {headline}
      </p>

      <div className="mt-3 sm:mt-4">
        <CreatorGeoPills
          pills={platform.geoPills}
          label={labels.availableIn}
          devicePill={platform.deviceLimit?.pill}
        />
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:mt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
        <CreatorCta
          href={platform.goHref}
          offerName={platform.name}
          placement="creators_hero"
          fallbackCountry={fallbackCountry}
          className="w-full shrink-0 sm:w-auto"
        >
          {ctaLabel}
        </CreatorCta>
        {/* Directly under the button on phones, full width below it on desktop. */}
        <CreatorDeviceNote
          platform={platform}
          fallbackCountry={fallbackCountry}
          className="sm:order-last sm:w-full"
        />
        <CreatorDisclosure labels={labels} className="sm:min-w-0 sm:flex-1" />
      </div>
    </section>
  );
}
