import Flag from "@/components/common/Flag";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Home/Header";
import Footer from "@/components/Home/Footer";
import NoiseOverlay from "@/components/theme/NoiseOverlay";
import UKFaq from "@/components/country/uk/UKFaq";
import CountryHeroCta from "@/components/country/common/CountryHeroCta";

type LinkItem = { href: string; label: string; flag?: string };

const pillLinkClass =
  "inline-flex items-center rounded-full border border-[#ff2d87]/35 bg-[#141a3d] px-4 py-2.5 text-sm font-bold tracking-wide text-cream transition duration-200 hover:bg-[#ff2d87] hover:text-white";

const heroCtaClass =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#ff2d87] px-7 py-4 text-[0.78rem] font-bold uppercase tracking-[0.1em] text-white shadow-[0_8px_24px_rgba(255,45,135,0.28)] transition duration-300 hover:-translate-y-0.5 hover:brightness-110";

const offerBandStyle = {
  background:
    "radial-gradient(ellipse 70% 55% at 8% 0%, rgba(255, 45, 135, 0.22), transparent 58%), radial-gradient(ellipse 50% 40% at 100% 80%, rgba(40, 60, 140, 0.35), transparent 55%), linear-gradient(180deg, #0c1230 0%, #141a3d 48%, #0c1230 100%)",
};

export default function CountryNightPage({
  eyebrow,
  title,
  subtitle,
  lastUpdated,
  lede,
  note,
  ctaLabel,
  ctaHref = "#offers",
  ctaPlacement,
  ctaCountry,
  ctaTarget,
  ctaTrackName,
  ctaSecondary,
  image,
  imageAlt,
  offerEyebrow,
  offerTitle,
  offerDescription,
  offerBanner,
  offers,
  afterOffers,
  methodology,
  disclaimer,
  checklistTitle = "What to consider when choosing a platform",
  checklistHeading = "h3",
  checklist,
  faqEyebrow,
  faqTitle,
  faqSubtitle,
  faqs,
  guideId,
  guideEyebrow,
  guideTitle,
  guideDescription,
  guide,
  categoriesId,
  categoriesTitle,
  categoriesDescription,
  categories,
  countriesTitleId,
  countries,
  extra,
  closing,
  design,
}: {
  /** Opt-in redesigned layout. Omit to keep the original page. */
  design?: "v2";
  /** Closing CTA block rendered after the guide. */
  closing?: ReactNode;
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  lastUpdated?: ReactNode;
  lede: string;
  note?: string;
  ctaLabel: string;
  /** Defaults to the on-page #offers band. Use a /go/ href for a tracked offer CTA. */
  ctaHref?: string;
  ctaPlacement?: string;
  ctaCountry?: string;
  ctaTarget?: "_self" | "_blank";
  ctaTrackName?: string;
  ctaSecondary?: ReactNode;
  image: string;
  imageAlt: string;
  offerEyebrow: string;
  offerTitle: string;
  offerDescription: string;
  offerBanner?: ReactNode;
  offers: ReactNode;
  afterOffers?: ReactNode;
  methodology?: ReactNode;
  disclaimer: string;
  checklistTitle?: string;
  /** Defaults to h3 so existing country pages keep their heading outline. */
  checklistHeading?: "h2" | "h3";
  checklist?: ReactNode;
  faqEyebrow: string;
  faqTitle: string;
  faqSubtitle: string;
  faqs: { question: string; answer: string }[];
  guideId: string;
  guideEyebrow: string;
  guideTitle: string;
  guideDescription: string;
  guide: ReactNode;
  categoriesId: string;
  categoriesTitle: string;
  categoriesDescription: string;
  categories: LinkItem[];
  countriesTitleId: string;
  countries: LinkItem[];
  extra?: ReactNode;
}) {
  const v2 = design === "v2";
  const heroCta = (
    <div
      className={
        v2
          ? "mt-7 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center"
          : "mt-8 flex flex-col items-stretch gap-4 sm:mt-10 sm:flex-row sm:items-center"
      }
    >
      {ctaHref.startsWith("/go/") ? (
        <CountryHeroCta
          href={ctaHref}
          label={ctaLabel}
          placement={ctaPlacement}
          country={ctaCountry}
          trackName={ctaTrackName}
          target={ctaTarget}
        />
      ) : (
        <a
          href={ctaHref}
          className={
            v2
              ? `${heroCtaClass} min-h-[52px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98]`
              : heroCtaClass
          }
        >
          {ctaLabel}
          <ArrowRight size={18} className="transition group-hover:translate-x-1" aria-hidden />
        </a>
      )}
      {ctaSecondary}
    </div>
  );

  return (
    <>
      <Header tone="home" />
      <div className="relative bg-[#0c1230]">
        <NoiseOverlay />
        <main
          className={`relative min-h-screen font-display text-cream ${v2 ? "overflow-x-clip" : "overflow-hidden"}`}
        >
          <section className="relative overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden
              style={{
                background:
                  "radial-gradient(ellipse 55% 50% at 78% 42%, rgba(255,45,135,0.28), transparent 62%), radial-gradient(ellipse 40% 35% at 12% 80%, rgba(40,70,160,0.2), transparent 55%)",
              }}
            />
            <div
              className={`relative mx-auto grid max-w-7xl items-center px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-20 ${v2 ? "gap-8 py-8 sm:py-14" : "gap-8 py-10 sm:gap-12 sm:py-16"}`}
            >
              {v2 ? (
                <div>
                  <div className="relative mb-6 h-40 overflow-hidden rounded-2xl border border-[#ff2d87]/30 sm:h-56 lg:hidden">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 1px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c1230]/80 via-transparent to-transparent" aria-hidden />
                </div>
                  <p className="mb-4 flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#ff5ca3]">
                    <span className="h-px w-10 bg-[#ff2d87]" aria-hidden />
                    {eyebrow}
                  </p>
                  <h1 className="text-[2.5rem] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-5xl md:text-6xl">
                    {title}
                  </h1>
                  {subtitle ? (
                    <p className="mt-3 max-w-xl font-serif-accent text-xl italic leading-snug text-[#ff5ca3] sm:text-3xl">
                      {subtitle}
                    </p>
                  ) : null}
                  {heroCta}
                  <p className="mt-7 max-w-xl text-base font-medium leading-relaxed text-cream/80 sm:text-lg">
                    {lede}
                  </p>
                  {note ? (
                    <p className="mt-3 max-w-xl text-sm leading-7 text-cream/70">{note}</p>
                  ) : null}
                  {lastUpdated ? (
                    <p className="mt-3 text-sm text-cream/70">{lastUpdated}</p>
                  ) : null}
                </div>
              ) : (
                <div>
                  <div className="relative mb-6 h-40 overflow-hidden rounded-2xl border border-[#ff2d87]/30 sm:h-56 lg:hidden">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 1px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c1230]/80 via-transparent to-transparent" aria-hidden />
                </div>
                  <p className="mb-4 flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#ff2d87] sm:mb-6">
                    <span className="h-px w-10 bg-[#ff2d87]" aria-hidden />
                    {eyebrow}
                  </p>
                  <h1 className="text-4xl font-extrabold leading-[0.95] tracking-[-0.045em] sm:text-5xl md:text-6xl">
                    {title}
                  </h1>
                  {subtitle ? (
                    <p className="mt-5 max-w-xl font-serif-accent text-2xl italic leading-snug text-[#ff2d87] sm:text-3xl">
                      {subtitle}
                    </p>
                  ) : null}
                  {lastUpdated ? (
                    <p className="mt-4 text-sm text-cream/70">{lastUpdated}</p>
                  ) : null}
                  <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-cream/78 sm:mt-7 sm:text-lg">
                    {lede}
                  </p>
                  {note ? (
                    <p className="mt-4 max-w-xl text-sm leading-7 text-cream/70">{note}</p>
                  ) : null}
                  {heroCta}
                </div>
              )}
              <div className="relative hidden lg:block">
                <div className="group relative overflow-hidden rounded-3xl border border-[#ff2d87]/30">
                  <Image
                    src={image}
                    alt={imageAlt}
                    width={1200}
                    height={800}
                    priority={false}
                    sizes={v2 ? "(min-width: 1024px) 600px, 1px" : undefined}
                    className="h-[520px] w-full object-cover object-top transition duration-700 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c1230] via-transparent to-black/10" />
                  <div className="absolute inset-0 bg-[#ff2d87]/0 mix-blend-multiply transition duration-500 group-hover:bg-[#ff2d87]/20" />
                </div>
              </div>
            </div>
          </section>

          <section id="offers" className="relative scroll-mt-20 overflow-x-clip py-16 sm:py-24" style={offerBandStyle}>
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#ff2d87]">
                  {offerEyebrow}
                </p>
                <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl">
                  {offerTitle}
                </h2>
                <p className="mx-auto mt-5 max-w-xl font-serif-accent text-lg italic leading-relaxed text-cream/70 sm:text-xl">
                  {offerDescription}
                </p>
              </div>
              {offerBanner}
              <div className={`mt-8 grid sm:mt-10 sm:grid-cols-2 xl:grid-cols-3 ${v2 ? "gap-4 sm:gap-6" : "gap-5"}`}>{offers}</div>
              <p className={`mx-auto mt-10 max-w-3xl text-center text-xs leading-6 text-cream/70`}>
                {disclaimer}
              </p>
              {afterOffers}
              {checklist ? (
                <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-[#ff2d87]/35 bg-[#141a3d] p-6 text-left sm:p-8">
                  {checklistHeading === "h2" ? (
                    <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                      {checklistTitle}
                    </h2>
                  ) : (
                    <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                      {checklistTitle}
                    </h3>
                  )}
                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-cream/70 sm:text-base">
                    {checklist}
                  </ul>
                </div>
              ) : null}
            </div>
          </section>

          {methodology}

          <UKFaq items={faqs} eyebrow={faqEyebrow} title={faqTitle} subtitle={faqSubtitle} />

          <section id={guideId} className="scroll-mt-20 border-t border-[#ff2d87]/15 py-16 sm:py-20">
            <div className="mx-auto max-w-3xl px-6">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#ff2d87]">
                {guideEyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
                {guideTitle}
              </h2>
              <p className="mt-5 font-serif-accent text-lg italic text-cream/65 sm:text-xl">
                {guideDescription}
              </p>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-cream/70">{guide}</div>
              {extra}
            </div>
          </section>

          {closing}

          <section className="border-t border-[#ff2d87]/15 py-16 sm:py-20">
            <div className="mx-auto max-w-7xl space-y-16 px-6">
              <div id={categoriesId}>
                <div className="mx-auto max-w-3xl text-center">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#ff2d87]">
                    Related categories
                  </p>
                  <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl">
                    {categoriesTitle}
                  </h2>
                  <p className="mx-auto mt-5 max-w-xl font-serif-accent text-lg italic text-cream/65 sm:text-xl">
                    {categoriesDescription}
                  </p>
                </div>
                <ul className="mt-8 flex flex-wrap justify-center gap-3">
                  {categories.map((category) => (
                    <li key={category.href}>
                      <Link href={category.href} className={pillLinkClass}>
                        {category.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="mx-auto max-w-3xl text-center">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#ff2d87]">
                    More countries
                  </p>
                  <h2 id={countriesTitleId} className="mt-4 text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl">
                    Explore other countries
                  </h2>
                  <p className="mx-auto mt-5 max-w-xl font-serif-accent text-lg italic text-cream/65 sm:text-xl">
                    Compare similar shortlists on our other active country pages.
                  </p>
                </div>
                <ul className="mt-8 flex flex-wrap justify-center gap-3">
                  {countries.map((country) => (
                    <li key={country.href}>
                      <Link href={country.href} className={pillLinkClass}>
                        <span className="inline-flex items-center gap-2"><Flag emoji={country.flag} />{country.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </main>
      </div>
      <Footer tone="home" />
    </>
  );
}
