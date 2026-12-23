"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin, ShieldCheck } from "lucide-react";

import Footer from "@/components/Home/Footer";
import TrackedAffiliateLink, { useTrackedAffiliateUrl } from "@/components/affiliate/TrackedAffiliateLink";
import {
  HOOKUPFINDER_COUNTRY_CODE,
  hookupfinderCardHighlights,
  hookupfinderCities,
  hookupfinderFaqs,
  hookupfinderGuidePoints,
  hookupfinderOffer,
  hookupfinderPreviewProfiles,
  hookupfinderRegions,
  hookupfinderSteps,
  hookupfinderVisuals,
} from "@/data/hookupfinderOffers";
import { trackAffiliateClick } from "@/lib/analytics";

const REL = "nofollow sponsored noopener noreferrer";

function HookUpFinderWordmark({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const textClass = {
    sm: "text-lg",
    md: "text-xl sm:text-2xl",
    lg: "text-2xl sm:text-3xl",
  }[size];

  return (
    <span
      className={`inline-flex items-center font-display font-black tracking-tight ${textClass}`}
      aria-label="HookUpFinder"
    >
      <span className="text-[#F4B829]">H</span>
      <span className="relative mx-[1px] inline-flex items-center justify-center text-[#F4B829]">
        <svg
          viewBox="0 0 28 28"
          className="h-[0.95em] w-[0.95em]"
          fill="none"
          aria-hidden
        >
          <circle
            cx="12.5"
            cy="12"
            r="7.5"
            stroke="currentColor"
            strokeWidth="2.8"
          />
          <path
            d="M12.5 15.6s-3.3-2.1-3.3-4.3a2 2 0 0 1 3.3-1.4 2 2 0 0 1 3.3 1.4c0 2.2-3.3 4.3-3.3 4.3Z"
            fill="currentColor"
          />
          <path
            d="m18 18 5.2 5.2"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="text-[#F4B829]">okUp</span>
      <span className="text-white">Finder</span>
    </span>
  );
}

function SouthAfricaFlagBadge({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden rounded-full border border-white/25 shadow-sm ${className}`}
      title="South Africa"
      aria-label="South Africa"
    >
      <svg viewBox="0 0 36 36" className="h-full w-full" aria-hidden>
        <rect width="36" height="18" fill="#E03C31" />
        <rect y="18" width="36" height="18" fill="#001489" />
        <path d="M0 11.5h15.5L2 0H0v11.5Z" fill="#FFFFFF" />
        <path d="M0 24.5h15.5L2 36H0V24.5Z" fill="#FFFFFF" />
        <path d="M0 0l16.5 13.5H36v9H16.5L0 36V0Z" fill="#FFFFFF" />
        <path d="M0 2.5l14.5 12H36v7H14.5L0 33.5v-31Z" fill="#007749" />
        <path d="M0 7l11 11L0 29V7Z" fill="#FFB81C" />
        <path d="M0 10.2 7.8 18 0 25.8V10.2Z" fill="#000000" />
      </svg>
    </span>
  );
}

export default function HookUpFinderLanding() {
  const heroHref = useTrackedAffiliateUrl(
    hookupfinderOffer.url,
    "lp_hero",
    HOOKUPFINDER_COUNTRY_CODE,
  );
  const midHref = useTrackedAffiliateUrl(
    hookupfinderOffer.url,
    "lp_mid",
    HOOKUPFINDER_COUNTRY_CODE,
  );
  const endHref = useTrackedAffiliateUrl(
    hookupfinderOffer.url,
    "lp_end",
    HOOKUPFINDER_COUNTRY_CODE,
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
    <div className="min-h-screen bg-[#3E3112] font-sans text-white antialiased">
      {/* TOP UTILITY BAR */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0b0c]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Link href="/" className="sr-only">
              TheDateCompass Home
            </Link>
            <HookUpFinderWordmark size="md" />
            <span className="hidden items-center gap-2 text-xs font-medium text-neutral-300 md:inline-flex">
              <span
                className="h-2 w-2 rounded-full bg-emerald-400"
                aria-hidden
              />
              South Africa · Adults 18+
            </span>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <SouthAfricaFlagBadge className="h-8 w-8" />
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
              ZA
            </span>
          </div>

          <TrackedAffiliateLink
            href={heroHref}
            target="_blank"
            rel={REL}
            onClick={() =>
              trackAffiliateClick(
                hookupfinderOffer.name,
                "lp_hero",
                HOOKUPFINDER_COUNTRY_CODE,
              )
            }
            className="inline-flex items-center gap-1.5 rounded-md bg-[#F4B829] px-3.5 py-2 text-xs font-bold text-[#14110b] transition hover:bg-[#ffca47] sm:px-4 sm:text-sm"
          >
            <span>Visit HookUpFinder</span>
            <ArrowRight size={14} />
          </TrackedAffiliateLink>
        </div>
      </header>

      <main>
        {/* SECTION 1: BRIGHT GOLD HERO + WHITE OFFER SUMMARY CARD (NO FORM) */}
        <section
          ref={heroSentinelRef}
          className="relative overflow-hidden bg-gradient-to-br from-[#F6BE2D] via-[#F2B321] to-[#E59F15] text-[#17130a]"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-white/20 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:py-14">
            {/* Left Visuals + ZA Headlines */}
            <div className="flex flex-col items-center lg:items-start">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#14110b]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#14110b]">
                <SouthAfricaFlagBadge className="h-4 w-4" />
                South Africa Dating Sites · Casual &amp; Adult 18+
              </div>

              <h1 className="text-center font-display text-3xl font-black leading-[1.02] tracking-tight text-[#14110b] sm:text-4xl lg:text-left lg:text-[2.85rem]">
                HookUpFinder South Africa: Meet Local Singles Online
              </h1>

              <p className="mt-3 max-w-xl text-center text-sm leading-6 text-[#2d230d]/90 sm:text-base lg:text-left">
                Explore one of the free-to-join casual dating sites in South
                Africa for adults 18+. Connect for local dating and singles chat
                across Cape Town, Johannesburg, Durban, and Pretoria.
              </p>

              {/* Dual editorial portraits echoing Image 1 */}
              <div className="relative mt-7 grid w-full max-w-lg grid-cols-2 gap-3 sm:gap-4">
                <TrackedAffiliateLink
                  href={heroHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      hookupfinderOffer.name,
                      "lp_hero",
                      HOOKUPFINDER_COUNTRY_CODE,
                    )
                  }
                  className="group relative aspect-[3/4] overflow-hidden rounded-2xl border-2 border-white/60 bg-[#2b200a] shadow-xl"
                >
                  <Image
                    src={hookupfinderVisuals.heroPrimary}
                    alt="Online dating South Africa — Cape Town singles"
                    fill
                    priority
                    sizes="(max-width: 768px) 46vw, 250px"
                    className="object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F4B829] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#14110b]">
                      <MapPin size={10} />
                      Cape Town
                    </span>
                  </div>
                </TrackedAffiliateLink>

                <TrackedAffiliateLink
                  href={heroHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      hookupfinderOffer.name,
                      "lp_hero",
                      HOOKUPFINDER_COUNTRY_CODE,
                    )
                  }
                  className="group relative mt-5 aspect-[3/4] overflow-hidden rounded-2xl border-2 border-white/60 bg-[#2b200a] shadow-xl"
                >
                  <Image
                    src={hookupfinderVisuals.heroSecondary}
                    alt="South African dating sites — Johannesburg and Durban singles"
                    fill
                    priority
                    sizes="(max-width: 768px) 46vw, 250px"
                    className="object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#14110b]">
                      <MapPin size={10} />
                      Johannesburg
                    </span>
                  </div>
                </TrackedAffiliateLink>
              </div>
            </div>

            {/* Right White Offer Highlight & Direct CTA Card (No Form) */}
            <div className="rounded-xl bg-white p-6 text-neutral-900 shadow-[0_24px_60px_rgba(20,17,11,0.22)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4B829]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#7a5600]">
                  Free to join · South Africa
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <ShieldCheck size={15} aria-hidden />
                  Adults 18+
                </span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-neutral-900">
                Meet Local Singles Across South Africa
              </h2>
              <p className="mt-2 text-sm leading-6 text-neutral-600">
                {hookupfinderOffer.description}
              </p>

              <ul className="mt-6 space-y-3.5">
                {hookupfinderCardHighlights.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D94A4A]/12 text-[#D94A4A]">
                      <Check size={13} strokeWidth={2.75} />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-neutral-900">
                        {item.title}
                      </p>
                      <p className="text-xs leading-5 text-neutral-500">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <TrackedAffiliateLink
                href={heroHref}
                target="_blank"
                rel={REL}
                onClick={() =>
                  trackAffiliateClick(
                    hookupfinderOffer.name,
                    "lp_hero",
                    HOOKUPFINDER_COUNTRY_CODE,
                  )
                }
                className="mt-7 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-md bg-[#D94A4A] px-5 py-3.5 text-sm font-bold uppercase tracking-[0.08em] text-white shadow-sm transition hover:bg-[#c63d3d]"
              >
                <span>{hookupfinderOffer.ctaLabel}</span>
                <ArrowRight size={17} />
              </TrackedAffiliateLink>

              <p className="mt-4 text-center text-[11px] leading-5 text-neutral-500">
                Independent showcase by TheDateCompass. Clicking opens
                HookUpFinder via an affiliate link.{" "}
                <Link
                  href="/affiliate-disclosure"
                  className="font-semibold text-[#D94A4A] underline-offset-2 hover:underline"
                >
                  Affiliate disclosure
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* WHITE TRANSITION STRIP (Image 1) */}
        <section className="border-b border-neutral-200 bg-white px-4 py-10 text-center text-neutral-900 sm:px-6 sm:py-12">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">
              Register free on HookUpFinder
            </h2>
            <p className="mt-2 text-sm font-medium text-neutral-600 sm:text-base">
              Browse South African singles and start chatting on the provider
              site
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {hookupfinderCities.slice(0, 6).map((city) => (
                <TrackedAffiliateLink
                  key={city}
                  href={heroHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      hookupfinderOffer.name,
                      "lp_hero",
                      HOOKUPFINDER_COUNTRY_CODE,
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-xs font-semibold text-neutral-700 transition hover:border-[#F4B829] hover:bg-[#F4B829]/15"
                >
                  <MapPin size={11} className="text-[#D94A4A]" />
                  {city}
                </TrackedAffiliateLink>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: DARK OLIVE-GOLD OFFER SPOTLIGHT + 3-STEP PANEL (Image 2) */}
        <section
          aria-labelledby="hf-spotlight-heading"
          className="bg-gradient-to-b from-[#4A3B17] via-[#423414] to-[#362A0F] px-4 py-14 sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-5xl">
            {/* Image 2 Sub-bar */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <HookUpFinderWordmark size="lg" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-100/80">
                No strings attached · South Africa
              </span>
            </div>

            {/* Feature Banner + Black Direct CTA Panel */}
            <div className="grid overflow-hidden rounded-2xl border border-white/10 bg-[#0b0a07] shadow-[0_24px_60px_rgba(0,0,0,0.45)] lg:grid-cols-[0.95fr_1fr_1.05fr]">
              {/* Left portrait */}
              <div className="relative min-h-[260px] lg:min-h-[360px]">
                <Image
                  src={hookupfinderVisuals.quizFeature}
                  alt="Casual dating South Africa — HookUpFinder singles chat"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a07] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0b0a07]" />
              </div>

              {/* Center Copy */}
              <div className="flex flex-col justify-center px-6 py-8 sm:px-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F4B829]">
                  Direct contact
                </p>
                <h2
                  id="hf-spotlight-heading"
                  className="mt-2 font-display text-2xl font-extrabold leading-snug text-white sm:text-[1.65rem]"
                >
                  South African singles are waiting for you.
                </h2>
                <p className="mt-3 text-base font-semibold text-amber-100">
                  Get started now!
                </p>
                <p className="mt-3 text-sm leading-6 text-neutral-300">
                  Skip crowded bars and complicated signups. Go straight to
                  HookUpFinder to explore active profiles and message on your
                  terms.
                </p>
              </div>

              {/* Right Black 3-Step Direct CTA Panel */}
              <div className="flex flex-col justify-center border-t border-white/10 bg-[#050504] px-6 py-8 sm:px-8 lg:border-l lg:border-t-0">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F4B829]">
                  How it works
                </p>

                <ol className="mt-4 space-y-4">
                  {hookupfinderSteps.map((item) => (
                    <li key={item.step} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F4B829]/15 font-display text-xs font-black text-[#F4B829]">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-white">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-5 text-neutral-400">
                          {item.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                <TrackedAffiliateLink
                  href={midHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      hookupfinderOffer.name,
                      "lp_mid",
                      HOOKUPFINDER_COUNTRY_CODE,
                    )
                  }
                  className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#F4B829] px-4 py-3 text-xs font-black uppercase tracking-[0.12em] text-[#14110b] transition hover:bg-[#ffca47]"
                >
                  <span>Continue to HookUpFinder</span>
                  <ArrowRight size={15} />
                </TrackedAffiliateLink>
              </div>
            </div>

            {/* SECTION 3: 2-COLUMN PROFILE PREVIEW GRID (Image 2) */}
            <div className="mt-14">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    Explore South Africa Dating Previews
                  </h3>
                  <p className="mt-1 text-xs text-amber-100/75">
                    Illustrative category examples — live member profiles and
                    messaging are hosted on HookUpFinder.
                  </p>
                </div>
                <TrackedAffiliateLink
                  href={midHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      hookupfinderOffer.name,
                      "lp_mid",
                      HOOKUPFINDER_COUNTRY_CODE,
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#F4B829] hover:underline"
                >
                  Browse live site
                  <ArrowRight size={14} />
                </TrackedAffiliateLink>
              </div>

              <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
                {hookupfinderPreviewProfiles.map((profile) => (
                  <TrackedAffiliateLink
                    key={profile.handle}
                    href={midHref}
                    target="_blank"
                    rel={REL}
                    onClick={() =>
                      trackAffiliateClick(
                        hookupfinderOffer.name,
                        "lp_mid",
                        HOOKUPFINDER_COUNTRY_CODE,
                      )
                    }
                    className="group flex items-start gap-4 rounded-xl border border-white/10 bg-[#2d230c]/65 p-3.5 transition duration-200 hover:-translate-y-0.5 hover:border-[#F4B829]/45 hover:bg-[#2a200a]"
                  >
                    <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-lg bg-[#1c1507] sm:h-32 sm:w-32">
                      <Image
                        src={profile.image}
                        alt={`${profile.handle} illustrative preview in ${profile.city}`}
                        fill
                        sizes="128px"
                        className="object-cover object-top transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-lg font-bold text-white transition group-hover:text-[#F4B829] sm:text-xl">
                        {profile.handle}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-amber-200/80">
                        {profile.age} years old · {profile.city}
                      </p>
                      <p className="mt-2 line-clamp-3 text-xs leading-5 text-amber-50/85 sm:text-sm">
                        {profile.bio}
                      </p>
                    </div>
                  </TrackedAffiliateLink>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3.5: ONLINE DATING IN SOUTH AFRICA — CITIES, PROVINCES & GUIDE */}
        <section
          id="south-africa-dating-guide"
          aria-labelledby="hf-sa-guide-heading"
          className="border-t border-white/10 bg-[#241c0d] px-4 py-14 sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F4B829]">
                Online Dating South Africa
              </p>
              <h2
                id="hf-sa-guide-heading"
                className="mt-2 font-display text-2xl font-black tracking-tight text-white sm:text-4xl"
              >
                South African Dating Sites by City &amp; Province
              </h2>
              <p className="mt-3 text-sm leading-6 text-amber-50/80 sm:text-base">
                Whether you are comparing the best dating sites in South Africa
                for casual chat or exploring local adult dating in major metros,
                HookUpFinder connects eligible adults 18+ nationwide.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {hookupfinderRegions.map((region) => (
                <TrackedAffiliateLink
                  key={region.province}
                  href={midHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      hookupfinderOffer.name,
                      "lp_mid",
                      HOOKUPFINDER_COUNTRY_CODE,
                    )
                  }
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1a1408] p-6 transition duration-200 hover:-translate-y-0.5 hover:border-[#F4B829]/45"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F4B829]">
                      {region.province}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-white transition group-hover:text-[#F4B829]">
                      {region.cities}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-neutral-300">
                      {region.summary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#F4B829]">
                    Explore {region.province} singles
                    <ArrowRight size={14} />
                  </span>
                </TrackedAffiliateLink>
              ))}
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {hookupfinderGuidePoints.map((point) => (
                <div
                  key={point.title}
                  className="rounded-2xl border border-white/10 bg-[#171209] p-5"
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

        {/* SECTION 4: SOUTH AFRICA FAQ + FINAL CTA */}
        <section
          id="faq"
          className="border-t border-white/10 bg-[#171209] px-4 py-14 sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F4B829]">
                South Africa FAQ
              </p>
              <h2 className="mt-2 font-display text-2xl font-black tracking-tight text-white sm:text-4xl">
                Common questions about HookUpFinder
              </h2>
            </div>

            <div className="mt-9 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#211a0d]">
              {hookupfinderFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group px-5 py-4 sm:px-6 sm:py-5"
                >
                  <summary className="cursor-pointer list-none pr-6 text-sm font-bold text-white transition group-hover:text-[#F4B829] sm:text-base">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-neutral-300">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            {/* Bottom CTA Card */}
            <div className="mt-12 rounded-2xl border border-[#F4B829]/30 bg-gradient-to-br from-[#2e240f] to-[#171209] p-7 text-center sm:p-10">
              <div className="mb-3 flex justify-center">
                <SouthAfricaFlagBadge className="h-9 w-9" />
              </div>
              <h2 className="font-display text-2xl font-black tracking-tight text-white sm:text-3xl">
                Ready to explore HookUpFinder in South Africa?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-neutral-300">
                Continue directly to HookUpFinder to browse profiles, review
                current terms, and connect with singles near you.
              </p>
              <div className="mt-6 flex justify-center">
                <TrackedAffiliateLink
                  href={endHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      hookupfinderOffer.name,
                      "lp_end",
                      HOOKUPFINDER_COUNTRY_CODE,
                    )
                  }
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-[#F4B829] px-7 text-sm font-black uppercase tracking-[0.1em] text-[#14110b] shadow-[0_14px_34px_rgba(244,184,41,0.28)] transition hover:-translate-y-0.5 hover:bg-[#ffca47]"
                >
                  <span>{hookupfinderOffer.ctaLabel}</span>
                  <ArrowRight size={17} />
                </TrackedAffiliateLink>
              </div>
              <p className="mx-auto mt-5 max-w-md text-[11px] leading-5 text-neutral-400">
                Affiliate link · Adults 18+. TheDateCompass may earn a
                commission if you visit through this link, at no extra cost to
                you.{" "}
                <Link
                  href="/affiliate-disclosure"
                  className="font-semibold text-[#F4B829] underline-offset-2 hover:underline"
                >
                  Affiliate disclosure
                </Link>
              </p>
            </div>

            {/* Topical internal links */}
            <nav
              aria-label="More dating offer categories"
              className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs text-neutral-400"
            >
              <span>Compare more dating offers:</span>
              <Link
                href="/offers/casual-dating"
                className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-semibold text-neutral-200 transition hover:border-[#F4B829]/40 hover:text-[#F4B829]"
              >
                Casual dating offers
              </Link>
              <Link
                href="/top-offers/adult"
                className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-semibold text-neutral-200 transition hover:border-[#F4B829]/40 hover:text-[#F4B829]"
              >
                Top adult dating offers
              </Link>
            </nav>
          </div>
        </section>
      </main>

      {/* Mobile Sticky CTA */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 border-t border-white/15 bg-[#0b0b0c]/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-lg transition-transform duration-300 lg:hidden ${
          showSticky ? "translate-y-0" : "pointer-events-none translate-y-full"
        }`}
        role="region"
        aria-label="HookUpFinder South Africa call to action"
        aria-hidden={!showSticky}
      >
        <TrackedAffiliateLink
          href={endHref}
          target="_blank"
          rel={REL}
          onClick={() =>
            trackAffiliateClick(
              hookupfinderOffer.name,
              "lp_end",
              HOOKUPFINDER_COUNTRY_CODE,
            )
          }
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#F4B829] px-5 text-sm font-black uppercase tracking-[0.1em] text-[#14110b]"
        >
          <span>{hookupfinderOffer.ctaLabel}</span>
          <ArrowRight size={16} />
        </TrackedAffiliateLink>
      </div>

      <Footer />
    </div>
  );
}
