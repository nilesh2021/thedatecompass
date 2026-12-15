"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import TrackedAffiliateLink from "@/components/affiliate/TrackedAffiliateLink";
import { trackAffiliateClick } from "@/lib/analytics";

type UsaAffiliateLinkProps = {
  href: string;
  offerName: string;
  placement:
    | "card"
    | "table"
    | "lp_hero"
    | "lp_end"
    | "geo_top"
    | "top_picks"
    | "usa_offer_card"
    | "usa_comparison_table";
  country?: "usa" | "germany" | "france" | "canada" | "australia" | "uk" | "denmark";
  className?: string;
  children?: ReactNode;
  compact?: boolean;
};

export default function UsaAffiliateLink({
  href,
  offerName,
  placement,
  country = "usa",
  className,
  children,
  compact = false,
}: UsaAffiliateLinkProps) {
  const label = children ?? (compact ? "Visit" : `Visit ${offerName}`);
  // Accessible name starts with the visible text (WCAG 2.5.3 label in name).
  const visibleText = typeof label === "string" ? label : "Visit";
  const ariaLabel = visibleText.includes(offerName)
    ? `${visibleText} (opens in new tab)`
    : `${visibleText} ${offerName} (opens in new tab)`;

  return (
    <TrackedAffiliateLink
      href={href}
      placement={placement}
      country={country}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      onClick={() => trackAffiliateClick(offerName, placement, country)}
      aria-label={ariaLabel}
      className={className}
    >
      {label}
      {compact ? (
        <ArrowUpRight size={14} className="inline-block shrink-0" aria-hidden />
      ) : null}
    </TrackedAffiliateLink>
  );
}
