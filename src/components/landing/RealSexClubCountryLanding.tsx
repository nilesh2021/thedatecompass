"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Flame,
  Info,
  MapPin,
  ShieldCheck,
} from "lucide-react";

import {
  CompareMoreCountrySites,
  CountryHubBreadcrumb,
} from "@/components/country/common/CountryHubCrossLinks";
import Footer from "@/components/Home/Footer";
import JsonLd from "@/components/seo/JsonLd";
import TrackedAffiliateLink, { useTrackedAffiliateUrl } from "@/components/affiliate/TrackedAffiliateLink";
import {
  REALSEXCLUB_GENERAL_PATH,
  REALSEXCLUB_SITE_URL,
  realSexClubCountryPages,
  realSexClubCountryVisuals,
  type RealSexClubCountryPage,
} from "@/data/realSexClubCountryPages";
import { trackAffiliateClick } from "@/lib/analytics";
import { breadcrumbJsonLd } from "@/lib/jsonLd";

const REL = "nofollow sponsored noopener noreferrer";

function RealSexClubWordmark() {
  return (
    <span
      className="inline-flex items-center gap-2 select-none"
      aria-label="RealSexClub"
    >
      <span className="grid h-7 w-7 place-items-center rounded-[3px] bg-[#9b0f13] text-white shadow-[0_4px_14px_rgba(155,15,19,0.5)]">
        <Flame size={16} aria-hidden />
      </span>
      <span className="font-display text-lg font-extrabold tracking-tight text-[#d91e26] sm:text-xl">
        Real<span className="text-white">Sex</span>Club
      </span>
    </span>
  );
}

export default function RealSexClubCountryLanding({
  page,
}: {
  page: RealSexClubCountryPage;
}) {
  const goPath = `/go/${page.goSlug}`;
  const heroHref = useTrackedAffiliateUrl(goPath, "lp_hero", page.countryToken);
  const midHref = useTrackedAffiliateUrl(goPath, "lp_mid", page.countryToken);
  const endHref = useTrackedAffiliateUrl(goPath, "lp_end", page.countryToken);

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

  const canonicalUrl = `${REALSEXCLUB_SITE_URL}${page.path}`;

  return (
    <div className="min-h-screen bg-[#080d14] pb-20 font-sans text-white antialiased lg:pb-0">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: page.ui.homeLabel, url: REALSEXCLUB_SITE_URL },
          {
            name: page.ui.offersLabel,
            url: page.hubHref
              ? `${REALSEXCLUB_SITE_URL}${page.hubHref}`
              : `${REALSEXCLUB_SITE_URL}/top-offers`,
          },
          { name: page.ui.breadcrumbLabel, url: canonicalUrl },
        ])}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: page.title,
          description: page.description,
          url: canonicalUrl,
          inLanguage: page.hreflang,
          datePublished: "2026-12-15",
          dateModified: "2026-12-15",
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: realSexClubCountryVisuals.ogImage,
            width: 1200,
            height: 630,
          },
          audience: {
            "@type": "PeopleAudience",
            suggestedMinAge: 18,
          },
          about: page.aboutTopics.map((name) => ({ "@type": "Thing", name })),
          areaServed: [
            {
              "@type": "Country",
              name: page.areaServedCountry,
            },
            ...page.areaServedCities.map((city) => ({
              "@type": "City",
              name: city,
              containedInPlace: {
                "@type": "Country",
                name: page.areaServedCountry,
              },
            })),
          ],
          isPartOf: {
            "@type": "WebSite",
            name: "TheDateCompass",
            url: REALSEXCLUB_SITE_URL,
          },
        }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.ui.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }}
      />

      {/* TOP OBSIDIAN BAR WITH CRIMSON BOTTOM HAIRLINE (MATCHING SCREENSHOT) */}
      <header className="sticky top-0 z-40 border-b border-[#8b1115]/65 bg-[#07080a]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="sr-only">
              TheDateCompass
            </Link>
            <TrackedAffiliateLink
              href={heroHref}
              target="_blank"
              rel={REL}
              onClick={() =>
                trackAffiliateClick("RealSexClub", "lp_hero", page.countryToken)
              }
            >
              <RealSexClubWordmark />
            </TrackedAffiliateLink>
            <span className="hidden items-center gap-1.5 rounded-[3px] border border-[#8b1115]/40 bg-[#9b0f13]/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-rose-200 sm:inline-flex">
              {page.ui.countryBadge}
            </span>
          </div>

          <TrackedAffiliateLink
            href={heroHref}
            target="_blank"
            rel={REL}
            onClick={() =>
              trackAffiliateClick("RealSexClub", "lp_hero", page.countryToken)
            }
            className="inline-flex items-center gap-1.5 rounded-[3px] bg-[#9b0f13] px-4 py-2 text-xs font-bold tracking-wide text-white shadow-[0_6px_18px_rgba(155,15,19,0.45)] transition hover:bg-[#b81419]"
          >
            {page.ui.headerCta}
            <ArrowRight size={13} />
          </TrackedAffiliateLink>
        </div>
      </header>

      {page.hubHref ? (
        <CountryHubBreadcrumb
          hubPath={page.hubHref}
          currentPageLabel={page.ui.breadcrumbLabel}
          className="border-[#8b1115]/40 bg-[#07080a]"
        />
      ) : null}

      <main>
        {/* SECTION 1: FULL-BLEED SMOKY CHARCOAL HERO + FLOATING BLACK VELVET CARD */}
        <section
          ref={heroSentinelRef}
          className="relative overflow-hidden bg-[#181b1d]"
        >
          {/* Full-bleed smoky moody studio backdrop */}
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <Image
              src={realSexClubCountryVisuals.heroPortrait}
              alt={page.ui.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_22%] brightness-[0.82] contrast-[1.08]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(16,19,21,0.88) 0%, rgba(16,19,21,0.28) 38%, rgba(8,10,12,0.52) 66%, rgba(6,7,9,0.88) 100%), linear-gradient(180deg, rgba(7,8,10,0.45) 0%, transparent 25%, transparent 78%, rgba(8,13,20,0.98) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 mx-auto grid min-h-[540px] max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 lg:min-h-[600px] lg:grid-cols-[1fr_430px] lg:py-16">
            {/* Left breathing space over dramatic portrait with clean badge & H1 */}
            <div className="max-w-lg">
              <span className="inline-flex items-center gap-2 rounded-[3px] border border-white/15 bg-black/55 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-rose-200 backdrop-blur-sm">
                <span
                  className="h-2 w-2 rounded-full bg-[#d91e26]"
                  aria-hidden
                />
                {page.ui.countryBadge}
              </span>
              <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)] sm:text-5xl">
                {page.ui.breadcrumbLabel}
              </h1>
              <p className="mt-3 max-w-md text-sm leading-6 text-neutral-200 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-base">
                {page.ui.cardSubtitle}
              </p>
            </div>

            {/* Right-aligned Pure Black Velvet Panel (Matching Screenshot — Zero Forms) */}
            <div className="w-full rounded-[4px] border border-[#8b1115]/45 bg-[#050506]/95 p-6 shadow-[0_28px_80px_rgba(0,0,0,0.85)] backdrop-blur-sm sm:p-8">
              <p className="text-center font-display text-2xl font-extrabold uppercase tracking-[0.14em] text-[#cc181f]">
                {page.ui.cardHeading}
              </p>

              {/* Clickable dark-charcoal intent bars (pure links, zero inputs) */}
              <div className="mt-5 space-y-2.5">
                {page.ui.cardIntents.map((intent) => (
                  <TrackedAffiliateLink
                    key={intent}
                    href={heroHref}
                    target="_blank"
                    rel={REL}
                    onClick={() =>
                      trackAffiliateClick(
                        "RealSexClub",
                        "lp_hero",
                        page.countryToken,
                      )
                    }
                    className="group flex items-center justify-between rounded-[3px] border border-white/10 bg-[#26272a] px-4 py-3 text-sm font-medium text-neutral-200 transition hover:border-[#cc181f]/75 hover:bg-[#303136] hover:text-white"
                  >
                    <span>{intent}</span>
                    <ChevronRight
                      size={16}
                      className="shrink-0 text-neutral-400 transition group-hover:translate-x-0.5 group-hover:text-[#e53940]"
                    />
                  </TrackedAffiliateLink>
                ))}
              </div>

              {/* Signature Deep-Crimson Full-Width CTA Bar */}
              <div className="mt-5">
                <TrackedAffiliateLink
                  href={heroHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      "RealSexClub",
                      "lp_hero",
                      page.countryToken,
                    )
                  }
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-[3px] bg-[#9b0f13] px-6 py-3 text-sm font-extrabold uppercase tracking-[0.14em] text-white shadow-[0_12px_30px_rgba(155,15,19,0.5)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#b81419]"
                >
                  {page.ui.heroCta}
                  <ArrowRight size={16} />
                </TrackedAffiliateLink>
                <p className="mt-3 text-center text-xs font-medium text-neutral-400">
                  {page.ui.heroNote}
                </p>
              </div>

              <p className="mt-4 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 border-t border-white/10 pt-4 text-center text-[11px] leading-5 text-neutral-400">
                <ShieldCheck size={13} className="shrink-0 text-[#cc181f]" />
                <span>{page.ui.disclosurePrefix}</span>
                <Link
                  href="/affiliate-disclosure"
                  className="font-semibold text-rose-300 underline-offset-2 hover:underline"
                >
                  {page.ui.disclosureLink}
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* SIGNATURE MIDNIGHT-NAVY WELCOME STATEMENT BAND (MATCHING SCREENSHOT) */}
        <section className="border-t border-[#8b1115]/35 bg-[#080d14] px-4 py-10 sm:px-6 lg:py-12">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-base leading-8 text-neutral-200 sm:text-lg">
              {page.ui.welcomeStatement}
            </p>
          </div>
        </section>

        {/* QUICK FACTS (<dl>) BAR */}
        <section
          aria-label={page.ui.quickFactsLabel}
          className="border-t border-white/10 bg-[#0b1018] px-4 py-8 sm:px-6"
        >
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {page.ui.quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-lg border border-white/10 bg-[#111722] px-3.5 py-3 text-center"
              >
                <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#e53940]">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-xs font-bold text-white sm:text-sm">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 3-STEP DIRECT GUIDE */}
        <section
          aria-labelledby="rsc-steps-heading"
          className="border-t border-white/10 bg-[#080d14] px-4 py-14 sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e53940]">
                {page.ui.stepsEyebrow}
              </p>
              <h2
                id="rsc-steps-heading"
                className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
              >
                {page.ui.stepsHeading}
              </h2>
              <p className="mt-3 text-sm leading-6 text-neutral-300 sm:text-base">
                {page.ui.stepsIntro}
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {page.ui.steps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-xl border border-white/10 bg-[#0f1520] p-6 transition hover:border-[#cc181f]/50"
                >
                  <span className="font-display text-2xl font-extrabold text-[#cc181f]">
                    {step.number}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-300">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 text-center">
              <TrackedAffiliateLink
                href={midHref}
                target="_blank"
                rel={REL}
                onClick={() =>
                  trackAffiliateClick(
                    "RealSexClub",
                    "lp_mid",
                    page.countryToken,
                  )
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[3px] bg-[#9b0f13] px-7 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_10px_28px_rgba(155,15,19,0.4)] transition hover:-translate-y-0.5 hover:bg-[#b81419]"
              >
                {page.ui.midCta}
                <ArrowRight size={15} />
              </TrackedAffiliateLink>
            </div>
          </div>
        </section>

        {/* LOCAL CITIES & REGIONS SEO SECTION */}
        <section
          aria-labelledby="rsc-regions-heading"
          className="border-t border-white/10 bg-[#0c121b] px-4 py-14 sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#e53940]">
                <MapPin size={14} />
                {page.ui.regionsEyebrow}
              </p>
              <h2
                id="rsc-regions-heading"
                className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
              >
                {page.ui.regionsHeading}
              </h2>
              <p className="mt-3 text-sm leading-6 text-neutral-300 sm:text-base">
                {page.ui.regionsIntro}
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {page.ui.regions.map((item) => (
                <TrackedAffiliateLink
                  key={item.region}
                  href={midHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      "RealSexClub",
                      "lp_mid",
                      page.countryToken,
                    )
                  }
                  className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#121925] p-6 transition duration-200 hover:-translate-y-0.5 hover:border-[#cc181f]/55"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#e53940]">
                      {item.region}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-white transition group-hover:text-rose-300">
                      {item.cities}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-neutral-300">
                      {item.summary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#e53940]">
                    {page.ui.regionExplorePrefix} {item.region}
                    <ArrowRight size={14} />
                  </span>
                </TrackedAffiliateLink>
              ))}
            </div>
          </div>
        </section>

        {/* E-E-A-T EDITORIAL OVERVIEW & PROS / CONSIDERATIONS */}
        <section
          aria-labelledby="rsc-editorial-heading"
          className="border-t border-white/10 bg-[#080d14] px-4 py-14 sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e53940]">
                {page.ui.editorialEyebrow}
              </p>
              <h2
                id="rsc-editorial-heading"
                className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
              >
                {page.ui.editorialHeading}
              </h2>
            </div>

            <div className="mt-6 grid gap-6 text-sm leading-7 text-neutral-300 md:grid-cols-2 sm:text-base">
              {page.ui.editorialParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 30)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-6">
                <h3 className="flex items-center gap-2 font-display text-base font-bold text-white sm:text-lg">
                  <CheckCircle2
                    size={18}
                    className="shrink-0 text-emerald-400"
                  />
                  {page.ui.prosTitle}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-6 text-neutral-300">
                  {page.ui.pros.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0f1520] p-6">
                <h3 className="flex items-center gap-2 font-display text-base font-bold text-white sm:text-lg">
                  <Info size={18} className="shrink-0 text-[#e53940]" />
                  {page.ui.considerationsTitle}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-6 text-neutral-300">
                  {page.ui.considerations.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e53940]"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ + FINAL CRIMSON CTA + CROSS-MARKET LINKS */}
        <section
          id="faq"
          className="border-t border-white/10 bg-[#0b1018] px-4 py-14 sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e53940]">
                {page.ui.faqEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                {page.ui.faqHeading}
              </h2>
            </div>

            <div className="mt-9 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#111722]">
              {page.ui.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group px-5 py-4 sm:px-6 sm:py-5"
                >
                  <summary className="cursor-pointer list-none pr-6 text-sm font-bold text-white transition group-hover:text-rose-300 sm:text-base">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-neutral-300">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            {/* Bottom Crimson-Velvet CTA Card */}
            <div className="mt-12 rounded-2xl border border-[#8b1115]/50 bg-gradient-to-br from-[#23080b] via-[#120b10] to-[#080d14] p-7 text-center sm:p-10">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {page.ui.finalHeading}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-neutral-300">
                {page.ui.finalBody}
              </p>
              <div className="mt-6 flex justify-center">
                <TrackedAffiliateLink
                  href={endHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      "RealSexClub",
                      "lp_end",
                      page.countryToken,
                    )
                  }
                  className="inline-flex min-h-[52px] min-w-[240px] items-center justify-center gap-2 rounded-[3px] bg-[#9b0f13] px-7 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-[0_14px_34px_rgba(155,15,19,0.45)] transition hover:-translate-y-0.5 hover:bg-[#b81419]"
                >
                  {page.ui.finalCta}
                  <ArrowRight size={16} />
                </TrackedAffiliateLink>
              </div>
              <p className="mt-4 text-xs text-neutral-400">
                {page.ui.disclosurePrefix}{" "}
                <Link
                  href="/affiliate-disclosure"
                  className="font-semibold text-rose-300 underline-offset-2 hover:underline"
                >
                  {page.ui.disclosureLink}
                </Link>
              </p>
            </div>

            {/* Cross-country RealSexClub links */}
            <nav
              aria-label={page.ui.otherMarketsLabel}
              className="mt-10 flex flex-wrap items-center justify-center gap-2.5 text-xs"
            >
              {realSexClubCountryPages
                .filter((other) => other.id !== page.id)
                .map((other) => (
                  <Link
                    key={other.id}
                    href={other.path}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-semibold text-neutral-300 transition hover:border-[#cc181f]/60 hover:text-white"
                  >
                    {other.ui.countryBadge}
                  </Link>
                ))}
              <Link
                href={REALSEXCLUB_GENERAL_PATH}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-semibold text-neutral-300 transition hover:border-[#cc181f]/60 hover:text-white"
              >
                Global (EN)
              </Link>
            </nav>
          </div>
        </section>

        {page.hubHref ? (
          <CompareMoreCountrySites
            hubPath={page.hubHref}
            className="border-[#8b1115]/30 bg-[#080d14]"
          />
        ) : null}
      </main>

      {/* MOBILE STICKY DEEP-CRIMSON CTA */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#8b1115]/60 bg-[#07080a]/95 p-3 backdrop-blur-md transition duration-300 lg:hidden ${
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
            trackAffiliateClick("RealSexClub", "lp_end", page.countryToken)
          }
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[3px] bg-[#9b0f13] px-5 text-xs font-extrabold uppercase tracking-[0.12em] text-white"
        >
          {page.ui.stickyCta}
          <ArrowRight size={15} />
        </TrackedAffiliateLink>
      </div>

      <Footer />
    </div>
  );
}
