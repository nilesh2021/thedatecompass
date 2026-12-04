"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import { getSinPartyCamWidgetScriptSrc } from "@/data/sinpartyOffers";

export default function SinPartyCamsWidget() {
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current) return;
    const src = getSinPartyCamWidgetScriptSrc();
    if (document.querySelector(`script[src="${src}"]`)) {
      loadedRef.current = true;
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.defer = true;
    script.async = true;
    document.body.appendChild(script);
    loadedRef.current = true;
  }, []);

  return (
    <section
      id="live-preview"
      aria-labelledby="sinparty-widget-heading"
      className="scroll-mt-24 border-b border-white/10 bg-[#12080d] px-5 py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-brand-rose-soft">
          Live preview
        </p>
        <h2
          id="sinparty-widget-heading"
          className="text-center text-2xl font-black tracking-tight text-cream sm:text-3xl"
        >
          Prerecorded cams widget
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-6 text-fog">
          Third-party promo from our affiliate partner. Clicks from the widget
          open SinParty with separate tracking (AT_0018). Main buttons on this
          page still use /go/sinparty.
        </p>

        <div
          className="mt-10 min-h-[280px] rounded-2xl border border-white/10 bg-[#1a0c12] p-4 sm:p-6"
          data-sinparty-widget-host
        />

        <p className="mx-auto mt-6 max-w-xl text-center text-[11px] leading-5 text-fog/70">
          Adults 18+ only. TheDateCompass does not host live streams.{" "}
          <Link
            href="/affiliate-disclosure"
            className="font-semibold text-brand-rose-soft underline-offset-2 hover:underline"
          >
            Affiliate disclosure
          </Link>
        </p>
      </div>
    </section>
  );
}