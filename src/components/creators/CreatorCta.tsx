"use client";

import type { ReactNode } from "react";
import AffiliateCta from "@/components/affiliate/AffiliateCta";
import type { CreatorPlacement } from "@/data/creators/platforms";
import { visitorPageCountry } from "@/lib/visitorCountry";
import { useVisitorCountry } from "@/lib/visitorGeoCookie";

const ISO_COUNTRY = /^[a-z]{2}$/;

const VARIANT_CLASS = {
  primary:
    "inline-flex min-h-12 items-center justify-center rounded-full bg-[#ff2d87] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#e02678]",
  light:
    "inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-bold text-[#8c1d4d] transition hover:bg-white/90",
  small:
    "inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#ff2d87] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#e02678]",
  /** Inline text link inside a sentence; inherits the text colour. */
  link: "font-bold underline underline-offset-2 hover:no-underline",
} as const;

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

type CreatorCtaProps = {
  /** Internal redirect, for example the platform's goHref. */
  href: string;
  offerName: string;
  placement: CreatorPlacement;
  fallbackCountry?: string;
  variant?: keyof typeof VARIANT_CLASS;
  className?: string;
  children: ReactNode;
};

/**
 * Outbound CTA for the /creators silo. AffiliateCta supplies
 * rel="sponsored nofollow noopener noreferrer", the tracked /go/ href and the
 * GA4 affiliate_click event.
 */
export default function CreatorCta({
  href,
  offerName,
  placement,
  fallbackCountry,
  variant = "primary",
  className = "",
  children,
}: CreatorCtaProps) {
  const visitorIso = useVisitorCountry();

  return (
    <AffiliateCta
      href={href}
      placement={placement}
      offerName={offerName}
      country={ctaCountry(visitorIso, fallbackCountry)}
      className={`${VARIANT_CLASS[variant]} ${className}`.trim()}
    >
      {children}
    </AffiliateCta>
  );
}
