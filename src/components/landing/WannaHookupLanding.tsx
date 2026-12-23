"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame, MapPin, ShieldCheck, Sparkles } from "lucide-react";

import Footer from "@/components/Home/Footer";
import TrackedAffiliateLink, { useTrackedAffiliateUrl } from "@/components/affiliate/TrackedAffiliateLink";
import {
  WANNAHOOKUP_COUNTRY_CODE,
  wannahookupFaqs,
  wannahookupGuidePoints,
  wannahookupHighlights,
  wannahookupOffer,
  wannahookupRegions,
  wannahookupVisuals,
} from "@/data/wannahookupOffers";
import { trackAffiliateClick } from "@/lib/analytics";

const REL = "nofollow sponsored noopener noreferrer";

function WannaHookupWordmark({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizeClass = {
    sm: "text-lg",
    md: "text-xl sm:text-2xl",
    lg: "text-2xl sm:text-3xl",
  }[size];

  return (
    <span
      className={`font-display inline-flex items-baseline font-extrabold tracking-tight text-white ${sizeClass}`}
      aria-label="WannaHookup"
    >
      Wanna
      <span className="text-[#f7c548]">Hookup</span>
    </span>
  );
}

function UsFlagBadge({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden rounded-full border border-white/25 shadow-sm ${className}`}
      title="United States"
      aria-label="United States"
    >
      <svg viewBox="0 0 36 36" className="h-full w-full" aria-hidden>
        <rect width="36" height="36" fill="#B22234" />
        <rect y="3" width="36" height="3" fill="#FFFFFF" />
        <rect y="9" width="36" height="3" fill="#FFFFFF" />
        <rect y="15" width="36" height="3" fill="#FFFFFF" />
        <rect y="21" width="36" height="3" fill="#FFFFFF" />
        <rect y="27" width="36" height="3" fill="#FFFFFF" />
        <rect y="33" width="36" height="3" fill="#FFFFFF" />
        <rect width="16" height="19" fill="#3C3B6E" />
        <g fill="#FFFFFF">
          <circle cx="3.2" cy="3.5" r="0.9" />
          <circle cx="7.8" cy="3.5" r="0.9" />
          <circle cx="12.4" cy="3.5" r="0.9" />
          <circle cx="5.5" cy="7" r="0.9" />
          <circle cx="10.1" cy="7" r="0.9" />
          <circle cx="3.2" cy="10.5" r="0.9" />
          <circle cx="7.8" cy="10.5" r="0.9" />
          <circle cx="12.4" cy="10.5" r="0.9" />
          <circle cx="5.5" cy="14" r="0.9" />
          <circle cx="10.1" cy="14" r="0.9" />
        </g>
      </svg>
    </span>
  );
}

export default function WannaHookupLanding() {
  const heroHref = useTrackedAffiliateUrl(
    wannahookupOffer.url,
    "lp_hero",
    WANNAHOOKUP_COUNTRY_CODE,
  );
  const midHref = useTrackedAffiliateUrl(
    wannahookupOffer.url,
    "lp_mid",
    WANNAHOOKUP_COUNTRY_CODE,
  );
  const endHref = useTrackedAffiliateUrl(
    wannahookupOffer.url,
    "lp_end",
    WANNAHOOKUP_COUNTRY_CODE,
  );

  const heroSentinelRef = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const node = heroSentinelRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowSticky(!entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#070606] font-sans text-white antialiased">
      {/* TOP OBSIDIAN UTILITY BAR */}
      <header className="sticky top-0 z-40 border-b border-[#f7c548]/15 bg-[#070606]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3.5">
            <Link href="/" className="sr-only">
              TheDateCompass Home
            </Link>
            <WannaHookupWordmark size="md" />
            <span className="hidden items-center gap-2 rounded-full border border-[#f7c548]/20 bg-[#f7c548]/[0.06] px-3 py-1 text-xs font-medium text-neutral-200 md:inline-flex">
              <UsFlagBadge className="h-4 w-4" />
              United States · Adults 18+
            </span>
          </div>

          <TrackedAffiliateLink
            href={heroHref}
            target="_blank"
            rel={REL}
            onClick={() =>
              trackAffiliateClick(
                wannahookupOffer.name,
                "lp_hero",
                WANNAHOOKUP_COUNTRY_CODE,
              )
            }
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#f7c548] px-4 py-2 text-xs font-bold tracking-wide text-[#0b0907] shadow-[0_8px_24px_rgba(247,197,72,0.28)] transition hover:bg-[#ffd25e]"
          >
            Enter now
            <ArrowRight size={14} />
          </TrackedAffiliateLink>
        </div>
      </header>

      <main>
        {/* SECTION 1: 50/50 SPLIT-SCREEN NOIR + GOLDEN SPARKS HERO */}
        <section
          ref={heroSentinelRef}
          className="relative grid min-h-[78vh] overflow-hidden border-b border-white/10 bg-[#070504] lg:min-h-[84vh] lg:grid-cols-2"
        >
          {/* LEFT PANEL: Warm Golden Bokeh Sparks + Bold Stacked Headline + Gold CTA */}
          <div className="relative flex flex-col justify-center overflow-hidden px-6 py-16 sm:px-12 lg:px-16 xl:px-24">
            {/* Warm golden bokeh sparks photo layer */}
            <div className="pointer-events-none absolute inset-0" aria-hidden>
              <Image
                src={wannahookupVisuals.sparksBackdrop}
                alt=""
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center opacity-55 brightness-90 saturate-150"
              />
              {/* Warm amber ember glow + dark noir vignette matching screenshot */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 68% 58% at 54% 58%, rgba(247, 179, 43, 0.34) 0%, rgba(168, 92, 12, 0.24) 44%, rgba(7, 5, 4, 0.92) 82%), linear-gradient(180deg, rgba(7,5,4,0.84) 0%, rgba(7,5,4,0.46) 45%, rgba(7,5,4,0.88) 100%)",
                }}
              />
            </div>

            <div className="relative z-10 mx-auto w-full max-w-md lg:mx-0">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#f7c548]/30 bg-black/55 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#fde08d] backdrop-blur-sm">
                <UsFlagBadge className="h-4 w-4" />
                USA Casual Chat · Adults 18+
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)] sm:text-5xl xl:text-[3.45rem]">
                The most
                <span className="block text-[#f7c548]">exciting chats</span>
                <span className="block">you&apos;ve ever had!</span>
              </h1>

              {/* Primary signature golden-yellow bar CTA */}
              <div className="mt-7">
                <TrackedAffiliateLink
                  href={heroHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      wannahookupOffer.name,
                      "lp_hero",
                      WANNAHOOKUP_COUNTRY_CODE,
                    )
                  }
                  className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-[3px] bg-[#f7c548] px-7 py-3.5 text-base font-bold text-[#0b0907] shadow-[0_14px_38px_rgba(247,197,72,0.38)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ffd25e]"
                >
                  Enter now
                  <ArrowRight size={17} />
                </TrackedAffiliateLink>

                <p className="mt-3.5 text-center text-base font-semibold text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                  It&apos;s free to join!
                </p>
              </div>

              <p className="mt-6 text-sm leading-6 text-neutral-200/90">
                Explore <strong className="font-semibold text-white">WannaHookup</strong>{" "}
                for fast, flirty adult chats and local US singles across New York,
                Los Angeles, Miami, Chicago, and nationwide.
              </p>

              <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-400">
                <ShieldCheck size={14} className="shrink-0 text-[#f7c548]" />
                <span>Independent offer showcase · Affiliate link · 18+ only.</span>
                <Link
                  href="/affiliate-disclosure"
                  className="font-semibold text-[#f7c548] underline-offset-2 hover:underline"
                >
                  Affiliate disclosure
                </Link>
              </p>
            </div>
          </div>

          {/* RIGHT PANEL: Moody Chiaroscuro Intimate Portrait */}
          <div className="relative min-h-[380px] overflow-hidden bg-[#0a0706] lg:min-h-full">
            <Image
              src={wannahookupVisuals.heroPortrait}
              alt="Intimate warm candlelit couple silhouette representing late-night casual chats on WannaHookup USA"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center brightness-[0.86] contrast-[1.08]"
            />
            {/* Seamless noir edge fade into left panel + warm shadow depth */}
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden
              style={{
                background:
                  "linear-gradient(90deg, rgba(7,5,4,0.92) 0%, rgba(7,5,4,0.28) 24%, rgba(7,5,4,0.06) 60%, rgba(7,5,4,0.45) 100%), linear-gradient(180deg, rgba(7,5,4,0.35) 0%, transparent 25%, transparent 72%, rgba(7,5,4,0.75) 100%)",
              }}
            />

            {/* Minimal bottom-right direct offer tag */}
            <div className="absolute bottom-5 right-5 z-10 hidden sm:block">
              <TrackedAffiliateLink
                href={heroHref}
                target="_blank"
                rel={REL}
                onClick={() =>
                  trackAffiliateClick(
                    wannahookupOffer.name,
                    "lp_hero",
                    WANNAHOOKUP_COUNTRY_CODE,
                  )
                }
                className="inline-flex items-center gap-2 rounded-full border border-[#f7c548]/35 bg-black/70 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:border-[#f7c548] hover:text-[#f7c548]"
              >
                <span className="h-2 w-2 rounded-full bg-[#f7c548]" aria-hidden />
                Instant access · US Adults 18+
                <ArrowRight size={13} />
              </TrackedAffiliateLink>
            </div>
          </div>
        </section>

        {/* SECTION 2: WHY US SINGLES PICK WANNAHOOKUP + WARM GOLD SPOTLIGHT */}
        <section
          aria-labelledby="wh-highlights-heading"
          className="relative overflow-hidden bg-[#0b0a09] px-4 py-16 sm:px-6 lg:py-22"
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-64"
            aria-hidden
            style={{
              background:
                "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(247, 197, 72, 0.11), transparent 70%)",
            }}
          />

          <div className="relative mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#f7c548]">
                <Flame size={14} />
                Online Hookup Chat USA
              </p>
              <h2
                id="wh-highlights-heading"
                className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
              >
                Why US Singles Choose WannaHookup
              </h2>
              <p className="mt-3 text-sm leading-6 text-neutral-300 sm:text-base">
                Built for adults 18+ across the United States who want exciting
                late-night conversation, direct profiles, and fast casual dating
                without weeks of awkward small talk.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {wannahookupHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#f7c548]/15 bg-[#12100e] p-6 shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition hover:border-[#f7c548]/40"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#f7c548]">
                    {item.eyebrow}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-neutral-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Warm Amber Editorial Spotlight Card */}
            <div className="mt-10 overflow-hidden rounded-2xl border border-[#f7c548]/25 bg-gradient-to-br from-[#1b1409] via-[#120f0c] to-[#0b0a09] shadow-[0_24px_60px_rgba(0,0,0,0.65)] lg:grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#f7c548]">
                  <Sparkles size={14} />
                  Spontaneous 18+ Chemistry
                </p>
                <h3 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Start chatting tonight from phone or desktop
                </h3>
                <p className="mt-3 text-sm leading-6 text-neutral-300 sm:text-base">
                  Skip lengthy personality quizzes. Head straight to WannaHookup,
                  set up a free profile in minutes, and browse US singles looking
                  for flirty chats and casual dating near you.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <TrackedAffiliateLink
                    href={midHref}
                    target="_blank"
                    rel={REL}
                    onClick={() =>
                      trackAffiliateClick(
                        wannahookupOffer.name,
                        "lp_mid",
                        WANNAHOOKUP_COUNTRY_CODE,
                      )
                    }
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[3px] bg-[#f7c548] px-6 py-3 text-sm font-bold text-[#0b0907] shadow-[0_10px_30px_rgba(247,197,72,0.3)] transition hover:-translate-y-0.5 hover:bg-[#ffd25e]"
                  >
                    Enter WannaHookup Free
                    <ArrowRight size={15} />
                  </TrackedAffiliateLink>
                  <span className="text-xs font-medium text-neutral-400">
                    Free initial signup · Adults 18+
                  </span>
                </div>
              </div>

              <div className="relative min-h-[260px] overflow-hidden lg:min-h-full">
                <Image
                  src={wannahookupVisuals.spotlightImage}
                  alt="Warm evening atmosphere representing casual dating and online chat in the United States"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center brightness-90"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#120f0c]/85 via-transparent to-transparent lg:block" />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: US CITIES & REGIONS SEO GUIDE */}
        <section
          aria-labelledby="wh-regions-heading"
          className="border-t border-white/10 bg-[#0e0c0a] px-4 py-16 sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#f7c548]">
                <MapPin size={14} />
                United States Regional Guide
              </p>
              <h2
                id="wh-regions-heading"
                className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
              >
                Casual Dating &amp; Hookup Chat Across US Cities
              </h2>
              <p className="mt-3 text-sm leading-6 text-neutral-300 sm:text-base">
                Compare how adults 18+ use WannaHookup among US hookup sites and
                casual dating platforms — from East Coast nightlife hubs to West
                Coast and Sun Belt metros.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {wannahookupRegions.map((item) => (
                <TrackedAffiliateLink
                  key={item.region}
                  href={midHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      wannahookupOffer.name,
                      "lp_mid",
                      WANNAHOOKUP_COUNTRY_CODE,
                    )
                  }
                  className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#14110e] p-6 transition duration-200 hover:-translate-y-0.5 hover:border-[#f7c548]/50"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f7c548]">
                      {item.region}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-white transition group-hover:text-[#fde08d]">
                      {item.cities}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-neutral-300">
                      {item.summary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#f7c548]">
                    Explore {item.region}
                    <ArrowRight size={14} />
                  </span>
                </TrackedAffiliateLink>
              ))}
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {wannahookupGuidePoints.map((point) => (
                <div
                  key={point.title}
                  className="rounded-xl border border-white/10 bg-[#12100d] p-5"
                >
                  <h3 className="font-display text-base font-bold text-white">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-neutral-300 sm:text-sm">
                    {point.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: US FAQ + FINAL GOLD-NOIR CTA + TOPICAL INTERNAL LINKS */}
        <section
          id="faq"
          className="border-t border-white/10 bg-[#080706] px-4 py-16 sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f7c548]">
                WannaHookup USA FAQ
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                Common Questions About WannaHookup
              </h2>
            </div>

            <div className="mt-9 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#12100e]">
              {wannahookupFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group px-5 py-4 sm:px-6 sm:py-5"
                >
                  <summary className="cursor-pointer list-none pr-6 text-sm font-bold text-white transition group-hover:text-[#f7c548] sm:text-base">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-neutral-300">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            {/* Bottom Gold-Noir CTA Card */}
            <div className="mt-12 rounded-2xl border border-[#f7c548]/35 bg-gradient-to-br from-[#231907] via-[#130f0a] to-[#080706] p-7 text-center sm:p-10">
              <div className="mb-3 flex justify-center">
                <UsFlagBadge className="h-9 w-9" />
              </div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Ready for the most exciting chats in the US?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-neutral-300">
                Continue directly to WannaHookup to join free, review current
                site terms, and start connecting with local US singles 18+.
              </p>
              <div className="mt-6 flex justify-center">
                <TrackedAffiliateLink
                  href={endHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      wannahookupOffer.name,
                      "lp_end",
                      WANNAHOOKUP_COUNTRY_CODE,
                    )
                  }
                  className="inline-flex min-h-[52px] min-w-[240px] items-center justify-center gap-2 rounded-[3px] bg-[#f7c548] px-7 text-sm font-bold text-[#0b0907] shadow-[0_14px_34px_rgba(247,197,72,0.32)] transition hover:-translate-y-0.5 hover:bg-[#ffd25e]"
                >
                  Enter WannaHookup Now
                  <ArrowRight size={16} />
                </TrackedAffiliateLink>
              </div>
              <p className="mt-4 text-xs text-neutral-400">
                Affiliate link · Adults 18+. TheDateCompass may earn a
                commission if you visit through this link, at no extra cost to
                you.{" "}
                <Link
                  href="/affiliate-disclosure"
                  className="font-semibold text-[#f7c548] underline-offset-2 hover:underline"
                >
                  Affiliate disclosure
                </Link>
              </p>
            </div>

            {/* Topical internal links into US dating cluster */}
            <nav
              aria-label="More US dating offers and guides"
              className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs"
            >
              <Link
                href="/usa"
                className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-semibold text-neutral-200 transition hover:border-[#f7c548]/45 hover:text-[#f7c548]"
              >
                USA dating hub
              </Link>
              <Link
                href="/usa-dating-sites"
                className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-semibold text-neutral-200 transition hover:border-[#f7c548]/45 hover:text-[#f7c548]"
              >
                Best USA dating sites
              </Link>
              <Link
                href="/offers/casual-dating"
                className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-semibold text-neutral-200 transition hover:border-[#f7c548]/45 hover:text-[#f7c548]"
              >
                Casual dating offers
              </Link>
              <Link
                href="/top-offers/adult"
                className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-semibold text-neutral-200 transition hover:border-[#f7c548]/45 hover:text-[#f7c548]"
              >
                Top adult dating offers
              </Link>
            </nav>
          </div>
        </section>
      </main>

      {/* MOBILE STICKY CTA */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#f7c548]/25 bg-[#070606]/95 p-3 backdrop-blur-md transition duration-300 lg:hidden ${
          showSticky
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-full opacity-0"
        }`}
      >
        <TrackedAffiliateLink
          href={endHref}
          target="_blank"
          rel={REL}
          onClick={() =>
            trackAffiliateClick(
              wannahookupOffer.name,
              "lp_end",
              WANNAHOOKUP_COUNTRY_CODE,
            )
          }
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[3px] bg-[#f7c548] px-5 text-sm font-bold text-[#0b0907]"
        >
          Enter WannaHookup Free
          <ArrowRight size={15} />
        </TrackedAffiliateLink>
      </div>

      <Footer />
    </div>
  );
}
