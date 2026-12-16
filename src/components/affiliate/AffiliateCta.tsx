"use client";

import type { ReactNode } from "react";
import TrackedAffiliateLink from "@/components/affiliate/TrackedAffiliateLink";

const REL = "sponsored nofollow noopener noreferrer";

type AffiliateCtaProps = {
  href: string;
  placement: string;
  offerName: string;
  country?: string;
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
      target={target}
      rel={REL}
      className={className}
    >
      {children}
    </TrackedAffiliateLink>
  );
}
