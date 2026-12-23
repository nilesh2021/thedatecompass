"use client";

import type { ReactNode } from "react";
import TrackedAffiliateLink from "@/components/affiliate/TrackedAffiliateLink";

type AffiliateCtaProps = {
  href: string;
  placement: string;
  offerName: string;
  country?: string;
  /** Page slug for aff_sub3; defaults to the current pathname. */
  page?: string;
  className?: string;
  children: ReactNode;
  target?: string;
};

/**
 * Shared outbound CTA. Renders a button so `/go/` URLs never appear as hrefs
 * in server-rendered HTML. Click opens the tracked redirect in a new tab.
 */
export default function AffiliateCta({
  href,
  placement,
  offerName,
  country,
  page,
  className,
  children,
}: AffiliateCtaProps) {
  return (
    <TrackedAffiliateLink
      href={href}
      placement={placement}
      offerName={offerName}
      country={country}
      page={page}
      className={className}
    >
      {children}
    </TrackedAffiliateLink>
  );
}
