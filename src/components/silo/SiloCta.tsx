"use client";

import { createContext, useContext, type ReactNode } from "react";
import AffiliateCta from "@/components/affiliate/AffiliateCta";
import { visitorPageCountry } from "@/lib/visitorCountry";
import { useVisitorCountry } from "@/lib/visitorGeoCookie";

const ISO_COUNTRY = /^[a-z]{2}$/;

const VARIANT_CLASS = {
  primary:
    "inline-flex min-h-12 items-center justify-center rounded-full bg-[#ff2d87] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#e02678]",
  light:
    "inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-bold text-[#8c1d4d] transition hover:bg-white/90",
  /** Two CTAs side by side; tighter on phones so both fit one row. */
  pairPrimary:
    "inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full bg-[#ff2d87] px-3 py-3 text-[0.8125rem] font-bold text-white transition hover:bg-[#e02678] sm:px-6 sm:text-sm",
  pairOutline:
    "inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full border border-white/50 px-3 py-3 text-[0.8125rem] font-bold text-white transition hover:bg-white/10 sm:px-6 sm:text-sm",
  /** Second CTA under a light one on the pink bottom box. */
  outline:
    "inline-flex min-h-12 items-center justify-center rounded-full border border-white/70 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10",
  small:
    "inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#ff2d87] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#e02678]",
  /** Inline text link inside a sentence; inherits the text colour. */
  link: "font-bold underline underline-offset-2 hover:no-underline",
} as const;

const TrackingSlugContext = createContext<string | undefined>(undefined);

/**
 * Sets the page slug that every SiloCta below it sends as ?page=. Only
 * needed when the slug derived from the path is longer than 32 characters.
 */
export function SiloTrackingSlug({
  slug,
  children,
}: {
  slug?: string;
  children: ReactNode;
}) {
  return (
    <TrackingSlugContext.Provider value={slug}>
      {children}
    </TrackingSlugContext.Provider>
  );
}

/**
 * The country token for ?country= and GA4. Uses the same tokens as the
 * country pages (usa, uk, germany) where one exists, otherwise the visitor's
 * two-letter code. Unknown visitors get the page fallback, or no country so
 * /go/ can read the CDN geo header.
 */
function ctaCountry(
  visitorIso: string | null,
  fallback?: string,
): string | undefined {
  const code = visitorIso?.trim().toLowerCase() ?? "";
  if (!ISO_COUNTRY.test(code)) return fallback;
  const pageCountry = visitorPageCountry(code).country;
  return pageCountry === "global" ? code : pageCountry;
}

type SiloCtaProps = {
  /** Internal redirect, for example the platform's goHref. */
  href: string;
  offerName: string;
  /** One of the silo's placements; must be listed in GO_PLACEMENTS. */
  placement: string;
  fallbackCountry?: string;
  variant?: keyof typeof VARIANT_CLASS;
  className?: string;
  children: ReactNode;
};

/**
 * Outbound CTA for the review silos. AffiliateCta supplies
 * rel="sponsored nofollow noopener noreferrer", the tracked /go/ href and the
 * GA4 affiliate_click event.
 */
export default function SiloCta({
  href,
  offerName,
  placement,
  fallbackCountry,
  variant = "primary",
  className = "",
  children,
}: SiloCtaProps) {
  const visitorIso = useVisitorCountry();
  const trackingSlug = useContext(TrackingSlugContext);

  return (
    <AffiliateCta
      href={href}
      placement={placement}
      offerName={offerName}
      country={ctaCountry(visitorIso, fallbackCountry)}
      page={trackingSlug}
      className={`${VARIANT_CLASS[variant]} ${className}`.trim()}
    >
      {children}
    </AffiliateCta>
  );
}
