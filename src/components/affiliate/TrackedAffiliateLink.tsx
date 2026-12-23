"use client";

import { usePathname } from "next/navigation";
import {
  useEffect,
  useState,
  type ButtonHTMLAttributes,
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

function goParamsFromHref(href: string): {
  slug?: string;
  placement?: string;
  page?: string;
  country?: string;
} {
  try {
    const url = new URL(href, "https://www.thedatecompass.com");
    if (!url.pathname.startsWith("/go/")) return {};
    return {
      slug: url.pathname.slice("/go/".length) || undefined,
      placement: url.searchParams.get("placement") ?? undefined,
      page: url.searchParams.get("page") ?? undefined,
      country: url.searchParams.get("country") ?? undefined,
    };
  } catch {
    return {};
  }
}

type TrackedAffiliateLinkProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "href"
> & {
  href: string;
  placement?: string;
  country?: string;
  /** Optional override; defaults to current pathname slug for aff_sub3. */
  page?: string;
  /** When set, fires GA4 affiliate_click on click. */
  offerName?: string;
  /** Kept for call-site compatibility; buttons always open a new tab. */
  target?: string;
  rel?: string;
};

export default function TrackedAffiliateLink({
  href,
  placement,
  country,
  page,
  offerName,
  onClick,
  className,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  target: _target,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  rel: _rel,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  type: _type,
  ...props
}: TrackedAffiliateLinkProps) {
  const trackedHref = useTrackedAffiliateUrl(href, placement, country, page);
  const go = goParamsFromHref(trackedHref);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (offerName && placement) {
      trackAffiliateClick(offerName, placement, country);
    } else if (offerName) {
      trackAffiliateClick(offerName, placement ?? "card", country);
    }
    onClick?.(event);
    if (event.defaultPrevented) return;
    window.open(trackedHref, "_blank", "noopener,noreferrer");
  };

  return (
    <button
      {...props}
      type="button"
      className={["tdc-affiliate-cta", className].filter(Boolean).join(" ")}
      data-affiliate-cta=""
      data-offer-slug={go.slug}
      data-placement={go.placement ?? placement}
      data-page={go.page}
      data-country={go.country ?? country}
      onClick={handleClick}
    />
  );
}
