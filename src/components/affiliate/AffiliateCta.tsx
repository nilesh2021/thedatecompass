"use client";

import type { ReactNode } from "react";
import TrackedAffiliateLink from "@/components/affiliate/TrackedAffiliateLink";

const REL = "nofollow sponsored noopener noreferrer";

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
 * Shared outbound CTA: TrackedAffiliateLink + GA4 affiliate_click.
 * Prefer this (or UsaAffiliateLink) over raw <a href="/go/...">.
 */
export default function AffiliateCta({
  href,
  placement,
  offerName,
  country,
  page,
  className,
  children,
  target = "_blank",
}: AffiliateCtaProps) {
  return (
    <TrackedAffiliateLink
      href={href}
      placement={placement}
      offerName={offerName}
      country={country}
      page={page}
      target={target}
      rel={REL}
      className={className}
    >
      {children}
    </TrackedAffiliateLink>
  );
}
