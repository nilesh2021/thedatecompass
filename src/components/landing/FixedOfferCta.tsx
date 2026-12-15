"use client";

import { useEffect } from "react";
import TrackedAffiliateLink from "@/components/affiliate/TrackedAffiliateLink";
import { trackAffiliateClick } from "@/lib/analytics";

type FixedOfferCtaProps = {
  offer: {
    name: string;
    url: string;
    promo: string;
  };
  placement: string;
  ctaLabel?: string;
  country?: string;
};

export default function FixedOfferCta({
  offer,
  placement,
  ctaLabel,
  country,
}: FixedOfferCtaProps) {
  // Lets the floating scroll-to-top button move clear of this bar (see globals.css).
  useEffect(() => {
    document.body.dataset.stickyCta = "1";
    return () => {
      delete document.body.dataset.stickyCta;
    };
  }, []);

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-cream/10 bg-[#0c1230]/95 px-4 py-3 shadow-[0_-8px_30px_rgba(0,0,0,0.35)] pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
      role="region"
      aria-label="Offer call to action"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3">
        <p className="hidden shrink-0 text-sm font-medium text-cream/75 sm:block">
          {offer.promo}
        </p>

        <TrackedAffiliateLink
          href={offer.url}
          placement={placement}
          country={country}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          onClick={() => trackAffiliateClick(offer.name, placement)}
          className="tdc-btn-primary min-h-12 min-w-0 flex-1 sm:px-8 !py-3.5 !text-sm"
        >
          {ctaLabel ?? `Start chatting on ${offer.name}`}
        </TrackedAffiliateLink>
      </div>
    </div>
  );
}
