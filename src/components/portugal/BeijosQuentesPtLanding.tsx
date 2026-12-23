"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, Info, MapPin, ShieldCheck } from "lucide-react";

import Footer from "@/components/Home/Footer";
import TrackedAffiliateLink, { useTrackedAffiliateUrl } from "@/components/affiliate/TrackedAffiliateLink";
import {
  BEIJOSQUENTES_PT_COUNTRY_CODE,
  beijosquentesPtAgeQuickLinks,
  beijosquentesPtEditorialOverview,
  beijosquentesPtFaqs,
  beijosquentesPtGuidePoints,
  beijosquentesPtOffer,
  beijosquentesPtQuickFacts,
  beijosquentesPtRegions,
  beijosquentesPtSteps,
  beijosquentesPtVisuals,
} from "@/data/portugal/beijosquentesPt";
import { trackAffiliateClick } from "@/lib/analytics";

const REL = "nofollow sponsored noopener noreferrer";

function BeijosQuentesLogo({ size = "md" }: { size?: "sm" | "md" }) {
  const topClass = size === "sm" ? "text-sm" : "text-base sm:text-lg";
  const bottomClass = size === "sm" ? "text-xl" : "text-2xl sm:text-[1.75rem]";

  return (
    <span
      className="inline-flex flex-col items-start leading-none select-none"
      aria-label="BeijosQuentes"
    >
      <span
        className={`font-display font-semibold tracking-tight text-[#111111] ${topClass}`}
      >
        beijos
      </span>
      <span
        className={`-mt-1.5 font-display font-extrabold tracking-tight text-[#e60067] ${bottomClass}`}
      >
        quentes
      </span>
    </span>
  );
}

function PortugalFlagBadge({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden rounded-full border border-neutral-300 shadow-xs ${className}`}
      title="Portugal"
      aria-label="Portugal"
    >
      <svg viewBox="0 0 36 36" className="h-full w-full" aria-hidden>
        <rect width="14.4" height="36" fill="#006600" />
        <rect x="14.4" width="21.6" height="36" fill="#FF0000" />
        <circle cx="14.4" cy="18" r="5.5" fill="#FFCC00" />
        <path
          d="M11.9 14.8h5v4.1c0 1.8-2.5 3-2.5 3s-2.5-1.2-2.5-3v-4.1Z"
          fill="#FFFFFF"
          stroke="#DA291C"
          strokeWidth="0.9"
        />
      </svg>
    </span>
  );
}

export default function BeijosQuentesPtLanding() {
  const heroHref = useTrackedAffiliateUrl(
    beijosquentesPtOffer.url,
    "lp_hero",
    BEIJOSQUENTES_PT_COUNTRY_CODE,
  );
  const midHref = useTrackedAffiliateUrl(
    beijosquentesPtOffer.url,
    "lp_mid",
    BEIJOSQUENTES_PT_COUNTRY_CODE,
  );
  const endHref = useTrackedAffiliateUrl(
    beijosquentesPtOffer.url,
    "lp_end",
    BEIJOSQUENTES_PT_COUNTRY_CODE,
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
    <div className="min-h-screen bg-white font-sans text-[#1a1a1a] antialiased">
      {/* TOP CLEAN WHITE BRAND BAR MATCHING REFERENCE SCREENSHOT */}
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-5xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <Link href="/" className="sr-only">
              TheDateCompass Início
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[11px] font-semibold text-neutral-700">
              <PortugalFlagBadge className="h-4 w-4" />
              <span className="hidden sm:inline">Portugal · 18+</span>
              <span className="sm:hidden">PT · 18+</span>
            </span>
          </div>

          <TrackedAffiliateLink
            href={heroHref}
            target="_blank"
            rel={REL}
            onClick={() =>
              trackAffiliateClick(
                beijosquentesPtOffer.name,
                "lp_hero",
                BEIJOSQUENTES_PT_COUNTRY_CODE,
              )
            }
            className="justify-self-center transition hover:opacity-85"
          >
            <BeijosQuentesLogo size="md" />
          </TrackedAffiliateLink>

          <div className="flex justify-end">
            <TrackedAffiliateLink
              href={heroHref}
              target="_blank"
              rel={REL}
              onClick={() =>
                trackAffiliateClick(
                  beijosquentesPtOffer.name,
                  "lp_hero",
                  BEIJOSQUENTES_PT_COUNTRY_CODE,
                )
              }
              className="inline-flex items-center gap-1 rounded-[4px] bg-[#e60067] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-[#c9005a] sm:px-4"
            >
              Entrar
              <ArrowRight size={13} />
            </TrackedAffiliateLink>
          </div>
        </div>
      </header>

      {/* SIGNATURE LIGHT-GRAY SUB-BANNER STRIP */}
      <div className="border-b border-neutral-200/80 bg-[#ececec] px-4 py-3 text-center">
        <p className="mx-auto max-w-4xl text-xs font-medium text-[#1f1f1f] sm:text-sm">
          Ela quer divertir-se. Talvez contigo?{" "}
          <TrackedAffiliateLink
            href={heroHref}
            target="_blank"
            rel={REL}
            onClick={() =>
              trackAffiliateClick(
                beijosquentesPtOffer.name,
                "lp_hero",
                BEIJOSQUENTES_PT_COUNTRY_CODE,
              )
            }
            className="font-bold text-[#e60067] underline-offset-2 hover:underline"
          >
            Entra em contacto agora!
          </TrackedAffiliateLink>
        </p>
      </div>

      <main>
        {/* SECTION 1: CLEAN WHITE 2-COLUMN HERO MATCHING SCREENSHOT */}
        <section
          ref={heroSentinelRef}
          className="bg-white px-4 py-8 sm:px-6 sm:py-12 lg:py-16"
        >
          <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            {/* LEFT: Studio Portrait with Crisp Hot-Magenta Frame */}
            <TrackedAffiliateLink
              href={heroHref}
              target="_blank"
              rel={REL}
              onClick={() =>
                trackAffiliateClick(
                  beijosquentesPtOffer.name,
                  "lp_hero",
                  BEIJOSQUENTES_PT_COUNTRY_CODE,
                )
              }
              className="group relative mx-auto block aspect-[3/4] w-full max-w-[400px] overflow-hidden border-[2px] border-[#d91b6b] bg-[#dde3e6] shadow-[0_14px_40px_rgba(230,0,103,0.1)] transition hover:shadow-[0_18px_48px_rgba(230,0,103,0.18)]"
            >
              <Image
                src={beijosquentesPtVisuals.studioPortrait}
                alt="Imagem editorial representativa de encontros casuais e chat em Portugal no BeijosQuentes"
                fill
                priority
                sizes="(max-width: 768px) 92vw, 400px"
                className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-3 left-3 rounded-[3px] bg-white/92 px-2.5 py-1 text-[11px] font-bold text-[#1a1a1a] shadow-sm backdrop-blur-xs">
                Portugal · Maiores de 18 anos
              </span>
            </TrackedAffiliateLink>

            {/* RIGHT: Clean Numbered Headline + Preference Quick-Links + SEGUINTE CTA */}
            <div className="mx-auto w-full max-w-md md:mx-0">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#e60067]">
                BeijosQuentes Portugal · Registo Gratuito
              </p>

              <h1 className="mt-3 font-display text-3xl font-bold leading-[1.15] tracking-tight text-[#141414] sm:text-4xl">
                <span className="mr-1.5 font-extrabold text-[#e60067]">1.</span>
                Qual é a tua faixa etária favorita?
              </h1>

              <p className="mt-3 text-sm leading-6 text-neutral-600 sm:text-base">
                Descobre solteiros maiores de 18 anos em{" "}
                <strong className="font-semibold text-[#141414]">
                  Lisboa, Porto, Braga, Coimbra e Faro
                </strong>{" "}
                para conversas divertidas e encontros casuais em Portugal.
              </p>

              {/* Clickable age preference quick-links (pure links — zero forms) */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {beijosquentesPtAgeQuickLinks.map((option) => (
                  <TrackedAffiliateLink
                    key={option.label}
                    href={heroHref}
                    target="_blank"
                    rel={REL}
                    onClick={() =>
                      trackAffiliateClick(
                        beijosquentesPtOffer.name,
                        "lp_hero",
                        BEIJOSQUENTES_PT_COUNTRY_CODE,
                      )
                    }
                    className="group flex items-center justify-between rounded-[4px] border border-neutral-300 bg-white px-3.5 py-2.5 text-left transition hover:border-[#e60067] hover:bg-[#fff5f9]"
                  >
                    <span className="text-xs font-bold text-[#1f1f1f] group-hover:text-[#e60067]">
                      {option.label}
                    </span>
                    <ChevronRight
                      size={15}
                      className="shrink-0 text-neutral-400 transition group-hover:translate-x-0.5 group-hover:text-[#e60067]"
                    />
                  </TrackedAffiliateLink>
                ))}
              </div>

              {/* Signature Vivid Hot-Magenta SEGUINTE CTA Button */}
              <div className="mt-4">
                <TrackedAffiliateLink
                  href={heroHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      beijosquentesPtOffer.name,
                      "lp_hero",
                      BEIJOSQUENTES_PT_COUNTRY_CODE,
                    )
                  }
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-[4px] bg-[#e60067] px-6 py-3 text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_10px_28px_rgba(230,0,103,0.28)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#cc005b]"
                >
                  SEGUINTE
                  <ArrowRight size={16} />
                </TrackedAffiliateLink>
              </div>

              <p className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-neutral-500">
                <ShieldCheck size={14} className="shrink-0 text-[#e60067]" />
                <span>
                  Página independente · Ligação de afiliado · Maiores de 18 anos.
                </span>
                <Link
                  href="/affiliate-disclosure"
                  className="font-semibold text-[#e60067] underline-offset-2 hover:underline"
                >
                  Divulgação de afiliados
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* QUICK FACTS BAR (<dl>) FOR SCANNABILITY & FEATURED SNIPPETS */}
        <section
          aria-label="Resumo rápido BeijosQuentes Portugal"
          className="border-t border-neutral-200 bg-white px-4 py-7 sm:px-6"
        >
          <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {beijosquentesPtQuickFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-lg border border-neutral-200 bg-[#fafafa] px-3.5 py-3 text-center"
              >
                <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#e60067]">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-xs font-bold text-[#141414] sm:text-sm">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* SECTION 2: HOW IT WORKS (CLEAN LIGHT GRAY BAND) */}
        <section
          aria-labelledby="bq-pt-steps-heading"
          className="border-t border-neutral-200 bg-[#f7f7f8] px-4 py-14 sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e60067]">
                Namoro Online Portugal
              </p>
              <h2
                id="bq-pt-steps-heading"
                className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#141414] sm:text-4xl"
              >
                Como Funciona o BeijosQuentes em Portugal
              </h2>
              <p className="mt-3 text-sm leading-6 text-neutral-600 sm:text-base">
                Pensado para adultos 18+ que preferem simplicidade: sem
                formulários longos, com acesso rápido a partir do telemóvel ou
                computador.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {beijosquentesPtSteps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-xl border border-neutral-200 bg-white p-6 shadow-xs transition hover:border-[#e60067]/40"
                >
                  <span className="font-display text-2xl font-extrabold text-[#e60067]">
                    {step.number}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#141414]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">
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
                    beijosquentesPtOffer.name,
                    "lp_mid",
                    BEIJOSQUENTES_PT_COUNTRY_CODE,
                  )
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] bg-[#e60067] px-7 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_10px_26px_rgba(230,0,103,0.25)] transition hover:-translate-y-0.5 hover:bg-[#cc005b]"
              >
                Visitar BeijosQuentes Grátis
                <ArrowRight size={15} />
              </TrackedAffiliateLink>
            </div>
          </div>
        </section>

        {/* SECTION 3: PORTUGAL REGIONS SEO GUIDE (CLEAN WHITE) */}
        <section
          aria-labelledby="bq-pt-regions-heading"
          className="border-t border-neutral-200 bg-white px-4 py-14 sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#e60067]">
                <MapPin size={14} />
                Sites de Encontros em Portugal
              </p>
              <h2
                id="bq-pt-regions-heading"
                className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#141414] sm:text-4xl"
              >
                Encontros Casuais em Portugal por Região
              </h2>
              <p className="mt-3 text-sm leading-6 text-neutral-600 sm:text-base">
                Explora onde adultos maiores de 18 anos se ligam no
                BeijosQuentes — de Lisboa e Setúbal ao Porto, Braga, Coimbra e
                Algarve.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {beijosquentesPtRegions.map((item) => (
                <TrackedAffiliateLink
                  key={item.region}
                  href={midHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      beijosquentesPtOffer.name,
                      "lp_mid",
                      BEIJOSQUENTES_PT_COUNTRY_CODE,
                    )
                  }
                  className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-[#fafafa] p-6 transition duration-200 hover:-translate-y-0.5 hover:border-[#e60067]/50 hover:bg-white hover:shadow-sm"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#e60067]">
                      {item.region}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-[#141414] transition group-hover:text-[#e60067]">
                      {item.cities}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-neutral-600">
                      {item.summary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#e60067]">
                    Explorar {item.region}
                    <ArrowRight size={14} />
                  </span>
                </TrackedAffiliateLink>
              ))}
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {beijosquentesPtGuidePoints.map((point) => (
                <div
                  key={point.title}
                  className="rounded-xl border border-neutral-200 bg-white p-5"
                >
                  <h3 className="font-display text-base font-bold text-[#141414]">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-neutral-600 sm:text-sm">
                    {point.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3B: EDITORIAL SEO OVERVIEW & E-E-A-T PROS/CONSIDERATIONS */}
        <section
          aria-labelledby="bq-pt-overview-heading"
          className="border-t border-neutral-200 bg-white px-4 py-14 sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-5xl">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e60067]">
                {beijosquentesPtEditorialOverview.eyebrow}
              </p>
              <h2
                id="bq-pt-overview-heading"
                className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#141414] sm:text-4xl"
              >
                {beijosquentesPtEditorialOverview.heading}
              </h2>
            </div>

            <div className="mt-6 grid gap-6 text-sm leading-7 text-neutral-700 md:grid-cols-2 sm:text-base">
              {beijosquentesPtEditorialOverview.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-6">
                <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#141414] sm:text-lg">
                  <CheckCircle2 size={18} className="shrink-0 text-emerald-600" />
                  {beijosquentesPtEditorialOverview.prosTitle}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-6 text-neutral-700">
                  {beijosquentesPtEditorialOverview.pros.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-[#fafafa] p-6">
                <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#141414] sm:text-lg">
                  <Info size={18} className="shrink-0 text-[#e60067]" />
                  {beijosquentesPtEditorialOverview.considerationsTitle}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-6 text-neutral-700">
                  {beijosquentesPtEditorialOverview.considerations.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e60067]"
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

        {/* SECTION 4: FAQ + FINAL CTA + INTERNAL LINKS */}
        <section
          id="faq"
          className="border-t border-neutral-200 bg-[#f7f7f8] px-4 py-14 sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e60067]">
                Perguntas Frequentes · Portugal
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#141414] sm:text-4xl">
                Dúvidas Comuns sobre o BeijosQuentes
              </h2>
            </div>

            <div className="mt-9 divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white">
              {beijosquentesPtFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group px-5 py-4 sm:px-6 sm:py-5"
                >
                  <summary className="cursor-pointer list-none pr-6 text-sm font-bold text-[#141414] transition group-hover:text-[#e60067] sm:text-base">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-neutral-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            {/* Bottom Clean Magenta-Accented CTA Card */}
            <div className="mt-12 rounded-2xl border-2 border-[#e60067]/25 bg-white p-7 text-center shadow-sm sm:p-10">
              <div className="mb-3 flex justify-center">
                <PortugalFlagBadge className="h-8 w-8" />
              </div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#141414] sm:text-3xl">
                Pronto para experimentar o BeijosQuentes em Portugal?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-neutral-600">
                Avança diretamente para o BeijosQuentes para criares um perfil
                gratuito, consultares os termos atuais e conheceres solteiros
                18+ perto de ti.
              </p>
              <div className="mt-6 flex justify-center">
                <TrackedAffiliateLink
                  href={endHref}
                  target="_blank"
                  rel={REL}
                  onClick={() =>
                    trackAffiliateClick(
                      beijosquentesPtOffer.name,
                      "lp_end",
                      BEIJOSQUENTES_PT_COUNTRY_CODE,
                    )
                  }
                  className="inline-flex min-h-[52px] min-w-[240px] items-center justify-center gap-2 rounded-[4px] bg-[#e60067] px-7 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_12px_30px_rgba(230,0,103,0.28)] transition hover:-translate-y-0.5 hover:bg-[#cc005b]"
                >
                  SEGUINTE — ENTRAR GRÁTIS
                  <ArrowRight size={16} />
                </TrackedAffiliateLink>
              </div>
              <p className="mt-4 text-xs text-neutral-500">
                Ligação de afiliado · Maiores de 18 anos. O TheDateCompass pode
                receber uma comissão sem custo adicional para ti.{" "}
                <Link
                  href="/affiliate-disclosure"
                  className="font-semibold text-[#e60067] underline-offset-2 hover:underline"
                >
                  Divulgação de afiliados
                </Link>
              </p>
            </div>

            {/* Topical internal links */}
            <nav
              aria-label="Mais ofertas de encontros"
              className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs"
            >
              <Link
                href="/offers/beijosquentes"
                className="rounded-full border border-neutral-300 bg-white px-3.5 py-1.5 font-semibold text-neutral-700 transition hover:border-[#e60067] hover:text-[#e60067]"
              >
                BeijosQuentes (English overview)
              </Link>
              <Link
                href="/offers/casual-dating"
                className="rounded-full border border-neutral-300 bg-white px-3.5 py-1.5 font-semibold text-neutral-700 transition hover:border-[#e60067] hover:text-[#e60067]"
              >
                Casual dating offers
              </Link>
              <Link
                href="/top-offers/adult"
                className="rounded-full border border-neutral-300 bg-white px-3.5 py-1.5 font-semibold text-neutral-700 transition hover:border-[#e60067] hover:text-[#e60067]"
              >
                Top adult dating offers
              </Link>
            </nav>
          </div>
        </section>
      </main>

      {/* MOBILE STICKY HOT-MAGENTA CTA */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white/95 p-3 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] backdrop-blur-md transition duration-300 lg:hidden ${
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
              beijosquentesPtOffer.name,
              "lp_end",
              BEIJOSQUENTES_PT_COUNTRY_CODE,
            )
          }
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] bg-[#e60067] px-5 text-xs font-extrabold uppercase tracking-[0.12em] text-white"
        >
          SEGUINTE — BEIJOSQUENTES
          <ArrowRight size={15} />
        </TrackedAffiliateLink>
      </div>

      <Footer />
    </div>
  );
}
