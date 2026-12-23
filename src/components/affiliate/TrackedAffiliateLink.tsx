"use client";

import { usePathname } from "next/navigation";
import {
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
} from "react";
import {
  appendGoParams,
  buildTrackedAffiliateUrl,
  captureClickId,
  getClickId,
  pagePathToSlug,
} from "@/lib/affiliateUrl";
import { trackAffiliateClick } from "@/lib/analytics";

export function useTrackedAffiliateUrl(
  baseUrl: string,
  placement?: string,
  country?: string,
  page?: string | null
): string {
  const pathname = usePathname();
  const pageSlug = pagePathToSlug(page ?? pathname);
  const located = appendGoParams(baseUrl, {
    placement,
    country,
    page: pageSlug,
  });
  const [href, setHref] = useState(located);

  useEffect(() => {
    captureClickId();
    setHref(buildTrackedAffiliateUrl(located, getClickId()));
  }, [located]);

  return href;
}

type TrackedAffiliateLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  placement?: string;
  country?: string;
  /** Optional override; defaults to current pathname slug for aff_sub3. */
  page?: string;
  /** When set, fires GA4 affiliate_click on click. */
  offerName?: string;
};

export default function TrackedAffiliateLink({
  href,
  placement,
  country,
  page,
  offerName,
  onClick,
  ...props
}: TrackedAffiliateLinkProps) {
  const trackedHref = useTrackedAffiliateUrl(href, placement, country, page);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (offerName && placement) {
      trackAffiliateClick(offerName, placement, country);
    } else if (offerName) {
      trackAffiliateClick(offerName, placement ?? "card", country);
    }
    onClick?.(event);
  };

  return (
    <a
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      {...props}
      href={trackedHref}
      onClick={handleClick}
    />
  );
}
