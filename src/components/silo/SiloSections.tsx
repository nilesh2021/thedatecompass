import type { ReactNode } from "react";
import SiloAvailabilityNote from "@/components/silo/SiloAvailabilityNote";
import SiloCta from "@/components/silo/SiloCta";
import { SiloDisclosure } from "@/components/silo/SiloVerdictBox";
import {
  SeoBreadcrumbs,
  SeoLastUpdatedLine,
} from "@/components/seo/SeoArticleChrome";
import { resolveSiloNote } from "@/data/silo/helpers";
import type {
  SiloBottomCta as SiloBottomCtaContent,
  SiloConfig,
  SiloLabels,
  SiloPageMeta,
  SiloPlatform,
  SiloSpec,
  SiloStep,
  SiloVerdict,
} from "@/data/silo/types";
import { SITE_URL } from "@/lib/sitemap";

/** Breadcrumb trail for a silo page: Home, the silo hub, then the page. */
export function siloBreadcrumbTrail(
  silo: SiloConfig,
  page: SiloPageMeta,
  labels: SiloLabels,
): { href: string; label: string }[] {
  const trail = [
    { href: "/", label: labels.home },
    { href: silo.hubPath, label: labels.hub },
  ];
  if (page.path !== silo.hubPath) {
    trail.push({ href: page.path, label: page.breadcrumbLabel });
  }
  return trail;
}

/** The same trail as absolute URLs for BreadcrumbList JSON-LD. */
export function siloBreadcrumbJsonLdItems(
  silo: SiloConfig,
  page: SiloPageMeta,
  labels: SiloLabels,
): { name: string; url: string }[] {
  return siloBreadcrumbTrail(silo, page, labels).map((item) => ({
    name: item.label,
    url: item.href === "/" ? SITE_URL : `${SITE_URL}${item.href}`,
  }));
}

/** Breadcrumbs, H1, the above-the-fold verdict box and the last-updated line. */
export function SiloHero({
  silo,
  page,
  labels,
  aside,
  children,
}: {
  silo: SiloConfig;
  page: SiloPageMeta;
  labels: SiloLabels;
  /**
   * Shown beside the verdict box on desktop and directly under it on
   * phones, for example a side-by-side table. Widens the hero.
   */
  aside?: ReactNode;
  /** The verdict box. */
  children: ReactNode;
}) {
  return (
    <section className="px-6 pb-6 pt-5 sm:px-8 sm:pt-10 lg:px-12">
      <div
        className={`mx-auto ${aside ? "max-w-6xl" : "max-w-3xl"} space-y-3 sm:space-y-4`}
      >
        <SeoBreadcrumbs
          items={siloBreadcrumbTrail(silo, page, labels)}
          ariaLabel={labels.breadcrumbAria}
        />
        {/* Smaller on phones so the verdict box CTA stays above the fold. */}
        <h1 className="font-serif text-2xl font-bold leading-8 tracking-tight sm:text-4xl sm:leading-tight">
          {page.title}
        </h1>
        {aside ? (
          <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start lg:gap-6">
            {children}
            {aside}
          </div>
        ) : (
          children
        )}
        <SeoLastUpdatedLine
          lastUpdated={page.lastUpdated}
          label={labels.lastUpdated}
        />
      </div>
    </section>
  );
}

export function SiloSection({
  id,
  heading,
  intro,
  tone = "plain",
  wide = false,
  children,
}: {
  id: string;
  heading: string;
  intro?: string;
  tone?: "plain" | "alt";
  /** Wider container for tables. */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`border-t border-white/10 px-6 py-12 sm:px-8 lg:px-12 ${tone === "alt" ? "bg-[#0c1230]" : ""}`}
    >
      <div className={`mx-auto ${wide ? "max-w-5xl" : "max-w-3xl"}`}>
        <h2 id={`${id}-heading`} className="font-serif text-3xl font-bold">
          {heading}
        </h2>
        {intro ? (
          <p className="mt-3 leading-relaxed text-white/70">{intro}</p>
        ) : null}
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

/** Full verdict, best for / not ideal for and detail below the hero box. */
export function SiloVerdictDetail({
  verdict,
  labels,
}: {
  verdict: SiloVerdict;
  labels: SiloLabels;
}) {
  return (
    <section className="px-6 pb-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-3xl">
        <p className="text-lg leading-relaxed text-white/85">
          {verdict.summary}
        </p>
        <dl className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.05] p-4">
            <dt className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
              {labels.bestFor}
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-white/80">
              {verdict.bestFor}
            </dd>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <dt className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff8aa8]">
              {labels.notIdealFor}
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-white/80">
              {verdict.notIdealFor}
            </dd>
          </div>
        </dl>
        {verdict.detail.map((paragraph) => (
          <p
            key={paragraph.slice(0, 48)}
            className="mt-5 leading-relaxed text-white/70"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}

export function SiloSpecsTable({
  specs,
  caption,
}: {
  specs: SiloSpec[];
  caption: string;
}) {
  return (
    <table className="w-full border-collapse text-left text-sm">
      <caption className="sr-only">{caption}</caption>
      <tbody>
        {specs.map((spec) => (
          <tr key={spec.label} className="border-b border-white/10 align-top">
            <th
              scope="row"
              className="w-2/5 py-3 pr-4 font-semibold text-white sm:w-1/3"
            >
              {spec.label}
            </th>
            <td className="py-3 text-white/70">{spec.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function SiloSteps({
  steps,
  notesHeading,
  notes,
}: {
  steps: SiloStep[];
  notesHeading: string;
  notes: string[];
}) {
  return (
    <>
      <ol className="space-y-3">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="flex gap-4 rounded-2xl border border-white/10 bg-black/20 p-5"
          >
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#ff2d87]/15 text-sm font-bold text-[#ff2d87]"
            >
              {index + 1}
            </span>
            <div>
              <h3 className="text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                {step.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <h3 className="mt-8 text-lg font-bold text-white">{notesHeading}</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/70">
        {notes.map((note) => (
          <li key={note.slice(0, 48)}>{note}</li>
        ))}
      </ul>
    </>
  );
}

export function SiloProsCons({
  pros,
  cons,
  labels,
  headingLevel: Heading = "h3",
}: {
  pros: string[];
  cons: string[];
  labels: SiloLabels;
  /** h4 when the block sits under a per-platform h3. */
  headingLevel?: "h3" | "h4";
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.06] p-5">
        <Heading className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
          {labels.pros}
        </Heading>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/85">
          {pros.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <Heading className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff8aa8]">
          {labels.cons}
        </Heading>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/85">
          {cons.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Closing CTA box (the silo's end placement). */
export function SiloBottomCta({
  silo,
  platform,
  content,
  labels,
  fallbackCountry,
  secondary,
}: {
  silo: SiloConfig;
  platform: SiloPlatform;
  content: SiloBottomCtaContent;
  labels: SiloLabels;
  fallbackCountry?: string;
  /** Second platform with its own CTA, on head-to-head pages. */
  secondary?: { platform: SiloPlatform; button: string };
}) {
  return (
    <section
      aria-labelledby="bottom-cta-heading"
      className="border-t border-white/10 px-6 py-12 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-3xl rounded-[2rem] bg-gradient-to-br from-[#ff2d87] via-[#d11f6e] to-[#8c1d4d] px-6 py-10 text-center sm:px-10">
        <h2
          id="bottom-cta-heading"
          className="font-serif text-3xl font-bold text-white"
        >
          {content.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/85">
          {content.text}
        </p>
        {secondary ? (
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <SiloCta
              href={platform.goHref}
              offerName={platform.name}
              placement={silo.placements.end}
              fallbackCountry={fallbackCountry}
              variant="light"
            >
              {content.button}
            </SiloCta>
            <SiloCta
              href={secondary.platform.goHref}
              offerName={secondary.platform.name}
              placement={silo.placements.end}
              fallbackCountry={fallbackCountry}
              variant="outline"
            >
              {secondary.button}
            </SiloCta>
          </div>
        ) : (
          <div className="mt-6">
            <SiloCta
              href={platform.goHref}
              offerName={platform.name}
              placement={silo.placements.end}
              fallbackCountry={fallbackCountry}
              variant="light"
            >
              {content.button}
            </SiloCta>
          </div>
        )}
        {[platform, secondary?.platform].map((entry) =>
          entry ? (
            <SiloAvailabilityNote
              key={entry.id}
              note={resolveSiloNote(silo, entry)}
              placement={silo.placements.fallback}
              fallbackCountry={fallbackCountry}
              tone="accent"
              className="mx-auto mt-5 max-w-md"
            />
          ) : null,
        )}
      </div>
      <SiloDisclosure
        labels={labels}
        className="mx-auto mt-4 max-w-3xl text-center"
      />
    </section>
  );
}
