"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";

import Footer from "@/components/Home/Footer";
import TrackedAffiliateLink, { useTrackedAffiliateUrl } from "@/components/affiliate/TrackedAffiliateLink";
import {
  HORUCISUSED_COUNTRY_CODE,
  horucisusedFaqs,
  horucisusedGalleryProfiles,
  horucisusedGuidePoints,
  horucisusedHeroStrip,
  horucisusedOffer,
  horucisusedRegions,
  horucisusedVisuals,
} from "@/data/horucisusedOffers";
import { trackAffiliateClick } from "@/lib/analytics";

const REL = "nofollow sponsored noopener noreferrer";

function HoruciSusedWordmark({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizeClass = {
    sm: "text-xl",
    md: "text-2xl sm:text-[1.7rem]",
    lg: "text-3xl sm:text-4xl",
  }[size];

  return (
    <span
      className={`font-serif-accent inline-flex items-baseline font-normal italic tracking-normal text-white ${sizeClass}`}
      aria-label="Horúci Sused"
    >
      Horúci{" "}
      <span className="ml-1.5 text-[#f05c76]">Sused</span>
    </span>
  );
}

function SlovakiaFlagBadge({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden rounded-full border border-white/25 shadow-sm ${className}`}
      title="Slovakia"
      aria-label="Slovakia"
    >
      <svg viewBox="0 0 36 36" className="h-full w-full" aria-hidden>
        <rect width="36" height="12" fill="#FFFFFF" />
        <rect y="12" width="36" height="12" fill="#0B4EA2" />
        <rect y="24" width="36" height="12" fill="#EE1C25" />
        {/* Stylized coat-of-arms shield */}
        <path
          d="M8.5 11.5h7.8v6.2c0 3.1-3.9 5-3.9 5s-3.9-1.9-3.9-5v-6.2Z"
          fill="#EE1C25"
          stroke="#FFFFFF"
          strokeWidth="0.9"
        />
        <path
          d="M12.4 13v6.2M10.7 14.8h3.4M10.3 16.8h4.2"
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export default function HoruciSusedLanding() {
  const heroHref = useTrackedAffiliateUrl(
    horucisusedOffer.url,
    "lp_hero",
    HORUCISUSED_COUNTRY_CODE,
  );
  const midHref = useTrackedAffiliateUrl(
    horucisusedOffer.url,
    "lp_mid",
    HORUCISUSED_COUNTRY_CODE,
  );
  const endHref = useTrackedAffiliateUrl(
    horucisusedOffer.url,
    "lp_end",
    HORUCISUSED_COUNTRY_CODE,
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
    <div className="min-h-screen bg-[#141418] font-sans text-white antialiased">
      {/* TOP DARK UTILITY BAR */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#111115]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Link href="/" className="sr-only">
              TheDateCompass Home
            </Link>
            <HoruciSusedWordmark size="md" />
            <span className="hidden items-center gap-2 text-xs font-medium text-neutral-300 md:inline-flex">
              <SlovakiaFlagBadge className="h-5 w-5" />
              Slovakia · Adults 18+
            </span>
          </div>

          <TrackedAffiliateLink
            href={heroHref}
            target="_blank"
            rel={REL}
            onClick={() =>
              trackAffiliateClick(
                horucisusedOffer.name,
                "lp_hero",
                HORUCISUSED_COUNTRY_CODE,
              )
            }
            className="inline-flex items-center gap-1.5 rounded-md bg-[#d9425b] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-white transition hover:bg-[#e8536c] sm:text-xs"
          >
            <span>{horucisusedOffer.ctaLabel}</span>
            <ArrowRight size={14} />
          </TrackedAffiliateLink>
        </div>
      </header>

      <main>
        {/* SECTION 1: CENTERED DARK HERO + 5-CARD HORIZONTAL PORTRAIT STRIP */}
        <section
          ref={heroSentinelRef}
          className="relative overflow-hidden bg-[#141418] px-4 pb-16 pt-12 sm:px-6 lg:pb-20 lg:pt-16"
        >
          {/* Subtle atmospheric top glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-72 w-[540px] -translate-x-1/2 rounded-full bg-[#c92a4d]/12 blur-[110px]"
          />

          <div className="relative mx-auto max-w-4xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-200">
              <SlovakiaFlagBadge className="h-4 w-4" />
              <span>Horúci Sused · HotNeighbor Slovakia · 18+</span>
            </div>

            <h1 className="mx-auto max-w-3xl font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
              Are you looking for a passionate date in Slovakia?
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-neutral-300 sm:text-base">
              Creating an account on{" "}
              <strong className="font-semibold text-white">Horúci Sused</strong>{" "}
              (HotNeighbor) is free and takes under a minute. Connect with
              mature and local singles across Bratislava, Košice, Žilina, and
              nationwide.
            </p>

            {/* Reference-matched dual direct affiliate CTA buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <TrackedAffiliateLink
                href={heroHref}
                target="_blank"
                rel={REL}
                onClick={() =>
                  trackAffiliateClick(
                    horucisusedOffer.name,
                    "lp_hero",
                    HORUCISUSED_COUNTRY_CODE,
                  )
                }
                className="inline-flex min-h-[46px] w-full min-w-[200px] items-center justify-center gap-2 rounded-md bg-[#d9425b] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.1em] text-white shadow-[0_12px_32px_rgba(217,66,91,0.35)] transition hover:-translate-y-0.5 hover:bg-[#e8536c] sm:w-auto"
              >
                <span>{horucisusedOffer.ctaLabel}</span>
                <ArrowRight size={15} />
              </TrackedAffiliateLink>

              <TrackedAffiliateLink
                href={heroHref}
                target="_blank"
                rel={REL}
                onClick={() =>
                  trackAffiliateClick(
                    horucisusedOffer.name,
                    "lp_hero",
                    HORUCISUSED_COUNTRY_CODE,
                  )
                }
                className="inline-flex min-h-[46px] w-full min-w-[190px] items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-xs font-extrabold uppercase tracking-[0.1em] text-[#141418] transition hover:-translate-y-0.5 hover:bg-neutral-100 sm:w-auto"
              >
                <span>{horucisusedOffer.secondaryCtaLabel}</span>
              </TrackedAffiliateLink>
            </div>

            <p className="mx-auto mt-4 max-w-md text-[11px] leading-5 text-neutral-400">
              Independent offer showcase · Affiliate link · Adults 18+.{" "}
              <Link
                href="/affiliate-disclosure"
                className="font-semibold text-[#f05c76] underline-offset-2 hover:underline"
              >
                Affiliate disclosure
              </Link>
            </p>

            {/* 5-Card Horizontal Square Portrait Strip (Reference Top Row) */}
            <div className="mx-auto mt-10 max-w-3xl">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {horucisusedHeroStrip.map((member) => (
                  <TrackedAffiliateLink
                    key={member.handle}
                    href={heroHref}
                    target="_blank"
                    rel={REL}
                    onClick={() =>
                      trackAffiliateClick(
                        horucisusedOffer.name,
                        "lp_hero",
                        HORUCISUSED_COUNTRY_CODE,
                      )
                    }
                    className="group relative aspect-square overflow-hidden rounded-md border border-white/10 bg-[#1e1e24] shadow-lg"
                  >
                    <Image
                      src={member.image}
                      alt={`Slovakia online dating preview — ${member.handle} in ${member.city}`}
                      fill
                      priority
                      sizes="(max-width: 640px) 46vw, 150px"
                      className="object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                    <span
                      className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border border-black/40 bg-emerald-400"
                      aria-hidden
                    />
                    <div className="absolute inset-x-0 bottom-0 p-2 text-left">
                      <p className="truncate text-xs font-bold text-white group-hover:text-[#ff8aa0]">
                        {member.handle}
                      </p>
                      <p className="truncate text-[10px] text-neutral-300">
                        {member.city} · {member.age}
                      </p>
                    </div>
                  </TrackedAffiliateLink>
                ))}
              </div>
              <p className="mt-2.5 text-[11px] text-neutral-500">
                Illustrative category previews · Live profiles and messaging are
                on Horúci Sused.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2: GLOWING CRIMSON HORIZONTAL SPOTLIGHT BAND (Reference Middle) */}
        <section
          aria-labelledby="hs-why-heading"
          className="relative overflow-hidden px-4 py-16 sm:px-6 lg:py-24"
          style={{
            background:
              "linear-gradient(180deg, #141418 0%, #5c0e22 22%, #a81c3e 48%, #b92446 53%, #5c0e22 80%, #141418 100%)",
          }}
        >
          <div className="relative mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-rose-200">
              Online Dating Slovakia · Zoznamka Slovensko
            </p>
            <h2
              id="hs-why-heading"
              className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              Why Horúci Sused (HotNeighbor)?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-rose-50/95 sm:text-base">
              Looking for casual flirting, mature singles, or exciting online
              connections in Slovakia? Horúci Sused brings together adults 18+
              across Bratislava, Košice, Prešov, and Žilina who prefer direct
              chat and relaxed introductions without endless questionnaires.
            </p>

            {/* Centered Wide Lifestyle Mobile-Chat Centerpiece */}
            <div className="mx-auto mt-9 max-w-xl overflow-hidden rounded-xl border border-white/20 bg-[#141418] shadow-[0_24px_65px_rgba(0,0,0,0.55)]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={horucisusedVisuals.mobileSpotlight}
                  alt="Online dating Slovakia on mobile — chat on Horúci Sused"
                  fill
                  sizes="(max-width: 768px) 92vw, 576px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 p-4 text-left">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                    <ShieldCheck size={15} className="text-[#ff7b93]" />
                    Discreet mobile &amp; desktop access · 18+
                  </span>
                  <TrackedAffiliateLink
                    href={midHref}
                    target="_blank"
                    rel={REL}
                    onClick={() =>
                      trackAffiliateClick(
                        horucisusedOffer.name,
                        "lp_mid",
                        HORUCISUSED_COUNTRY_CODE,
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-md bg-white px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#141418] transition hover:bg-rose-50"
                  >
                    <span>Explore Site</span>
                    <ArrowRight size={13} />
                  </TrackedAffiliateLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: 5-COLUMN VERTICAL MEMBER PREVIEW GALLERY (Reference Bottom) */}
        <section
          aria-labelledby="hs-gallery-heading"
          className="bg-[#141418] px-4 py-16 sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <h2
                id="hs-gallery-heading"
                className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                Explore Local Slovakia Previews — See for Yourself!
              </h2>
              <p className="mx-auto mt-2.5 max-w-xl text-xs leading-5 text-neutral-400 sm:text-sm">
                Illustrative category examples representing casual &amp; mature
                dating in Slovakia. Click any preview to visit live member
                profiles on Horúci Sused.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {horucisusedGalleryProfiles.map((profile) => (
                <TrackedAffiliateLink
                  key={profile.handle}
                  href={midHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      horucisusedOffer.name,
                      "lp_mid",
                      HORUCISUSED_COUNTRY_CODE,
                    )
                  }
                  className="group relative aspect-[3/4] overflow-hidden rounded-md border border-white/10 bg-[#1e1e24] transition duration-200 hover:-translate-y-0.5 hover:border-[#d9425b]/60"
                >
                  <Image
                    src={profile.image}
                    alt={`${profile.handle} illustrative Slovakia dating preview in ${profile.city}`}
                    fill
                    sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 190px"
                    className="object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 text-left">
                    <p className="truncate text-xs font-bold text-white group-hover:text-[#ff8aa0]">
                      {profile.handle}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 truncate text-[10px] text-neutral-300">
                      <MapPin size={10} className="shrink-0 text-[#f05c76]" />
                      {profile.city} · {profile.age}
                    </p>
                  </div>
                </TrackedAffiliateLink>
              ))}
            </div>

            <div className="mt-9 flex justify-center">
              <TrackedAffiliateLink
                href={midHref}
                target="_blank"
                rel={REL}
                onClick={() =>
                  trackAffiliateClick(
                    horucisusedOffer.name,
                    "lp_mid",
                    HORUCISUSED_COUNTRY_CODE,
                  )
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#d9425b] px-7 py-3 text-xs font-extrabold uppercase tracking-[0.1em] text-white shadow-[0_12px_32px_rgba(217,66,91,0.3)] transition hover:-translate-y-0.5 hover:bg-[#e8536c]"
              >
                <span>Browse Live Profiles on Horúci Sused</span>
                <ArrowRight size={15} />
              </TrackedAffiliateLink>
            </div>
          </div>
        </section>

        {/* SECTION 4: SLOVAKIA DATING SITES BY CITY & REGION (SEO GUIDE) */}
        <section
          id="slovakia-dating-guide"
          aria-labelledby="hs-regions-heading"
          className="border-t border-white/10 bg-[#18181f] px-4 py-14 sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f05c76]">
                Slovakia Dating Sites · Regional Guide
              </p>
              <h2
                id="hs-regions-heading"
                className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
              >
                Online Dating in Slovakia by City &amp; Region
              </h2>
              <p className="mt-3 text-sm leading-6 text-neutral-300 sm:text-base">
                Compare where adults 18+ connect on Horúci Sused (online
                zoznamka Slovensko) — from Bratislava and Trnava in the west to
                Košice and Prešov in the east.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {horucisusedRegions.map((item) => (
                <TrackedAffiliateLink
                  key={item.region}
                  href={midHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      horucisusedOffer.name,
                      "lp_mid",
                      HORUCISUSED_COUNTRY_CODE,
                    )
                  }
                  className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#111116] p-6 transition duration-200 hover:-translate-y-0.5 hover:border-[#d9425b]/50"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f05c76]">
                      {item.region}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-white transition group-hover:text-[#ff8aa0]">
                      {item.cities}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-neutral-300">
                      {item.summary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#f05c76]">
                    Explore {item.region}
                    <ArrowRight size={14} />
                  </span>
                </TrackedAffiliateLink>
              ))}
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {horucisusedGuidePoints.map((point) => (
                <div
                  key={point.title}
                  className="rounded-xl border border-white/10 bg-[#111116] p-5"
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

        {/* SECTION 5: SLOVAKIA FAQ + FINAL CTA + TOPICAL INTERNAL LINKS */}
        <section
          id="faq"
          className="border-t border-white/10 bg-[#121216] px-4 py-14 sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f05c76]">
                Slovakia FAQ
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                Common questions about Horúci Sused
              </h2>
            </div>

            <div className="mt-9 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#191920]">
              {horucisusedFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group px-5 py-4 sm:px-6 sm:py-5"
                >
                  <summary className="cursor-pointer list-none pr-6 text-sm font-bold text-white transition group-hover:text-[#ff8aa0] sm:text-base">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-neutral-300">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            {/* Bottom CTA Card */}
            <div className="mt-12 rounded-2xl border border-[#d9425b]/35 bg-gradient-to-br from-[#2c111b] via-[#1b1218] to-[#121216] p-7 text-center sm:p-10">
              <div className="mb-3 flex justify-center">
                <SlovakiaFlagBadge className="h-9 w-9" />
              </div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Ready to explore Horúci Sused in Slovakia?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-neutral-300">
                Continue directly to Horúci Sused (HotNeighbor) to create a free
                profile, review current terms, and connect with singles near
                you.
              </p>
              <div className="mt-6 flex justify-center">
                <TrackedAffiliateLink
                  href={endHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      horucisusedOffer.name,
                      "lp_end",
                      HORUCISUSED_COUNTRY_CODE,
                    )
                  }
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md bg-[#d9425b] px-7 text-xs font-extrabold uppercase tracking-[0.1em] text-white shadow-[0_14px_34px_rgba(217,66,91,0.35)] transition hover:-translate-y-0.5 hover:bg-[#e8536c]"
                >
                  <span>{horucisusedOffer.ctaLabel} Free</span>
                  <ArrowRight size={16} />
                </TrackedAffiliateLink>
              </div>
              <p className="mx-auto mt-5 max-w-md text-[11px] leading-5 text-neutral-400">
                Affiliate link · Adults 18+. TheDateCompass may earn a
                commission if you visit through this link, at no extra cost to
                you.{" "}
                <Link
                  href="/affiliate-disclosure"
                  className="font-semibold text-[#f05c76] underline-offset-2 hover:underline"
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
                className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-semibold text-neutral-200 transition hover:border-[#f05c76]/45 hover:text-[#ff8aa0]"
              >
                Casual dating offers
              </Link>
              <Link
                href="/top-offers/mature"
                className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-semibold text-neutral-200 transition hover:border-[#f05c76]/45 hover:text-[#ff8aa0]"
              >
                Mature dating offers
              </Link>
              <Link
                href="/top-offers/adult"
                className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-semibold text-neutral-200 transition hover:border-[#f05c76]/45 hover:text-[#ff8aa0]"
              >
                Top adult dating offers
              </Link>
            </nav>
          </div>
        </section>
      </main>

      {/* Mobile Sticky CTA */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 border-t border-white/15 bg-[#111115]/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-lg transition-transform duration-300 lg:hidden ${
          showSticky ? "translate-y-0" : "pointer-events-none translate-y-full"
        }`}
        role="region"
        aria-label="Horúci Sused Slovakia call to action"
        aria-hidden={!showSticky}
      >
        <TrackedAffiliateLink
          href={endHref}
          target="_blank"
          rel={REL}
          onClick={() =>
            trackAffiliateClick(
              horucisusedOffer.name,
              "lp_end",
              HORUCISUSED_COUNTRY_CODE,
            )
          }
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#d9425b] px-5 text-xs font-extrabold uppercase tracking-[0.1em] text-white"
        >
          <span>{horucisusedOffer.ctaLabel} Free</span>
          <ArrowRight size={15} />
        </TrackedAffiliateLink>
      </div>

      <Footer />
    </div>
  );
}
