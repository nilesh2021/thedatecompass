import type { ReactNode } from "react";
import CreatorCta from "@/components/creators/CreatorCta";
import CreatorDeviceNote from "@/components/creators/CreatorDeviceNote";
import { CreatorDisclosure } from "@/components/creators/CreatorVerdictBox";
import {
  SeoBreadcrumbs,
  SeoLastUpdatedLine,
} from "@/components/seo/SeoArticleChrome";
import {
  CREATORS_HUB_PATH,
  type CreatorPlatform,
} from "@/data/creators/platforms";
import type {
  CreatorBottomCta as CreatorBottomCtaContent,
  CreatorLabels,
  CreatorPageMeta,
  CreatorSpec,
  CreatorStep,
  CreatorVerdict,
} from "@/data/creators/types";
import { SITE_URL } from "@/lib/sitemap";

/** Breadcrumb trail for a silo page: Home, Creator Platforms, then the page. */
export function creatorBreadcrumbTrail(
  page: CreatorPageMeta,
  labels: CreatorLabels,
): { href: string; label: string }[] {
  const trail = [
    { href: "/", label: labels.home },
    { href: CREATORS_HUB_PATH, label: labels.hub },
  ];
  if (page.path !== CREATORS_HUB_PATH) {
    trail.push({ href: page.path, label: page.breadcrumbLabel });
  }
  return trail;
}

/** The same trail as absolute URLs for BreadcrumbList JSON-LD. */
export function creatorBreadcrumbJsonLdItems(
  page: CreatorPageMeta,
  labels: CreatorLabels,
): { name: string; url: string }[] {
  return creatorBreadcrumbTrail(page, labels).map((item) => ({
    name: item.label,
    url: item.href === "/" ? SITE_URL : `${SITE_URL}${item.href}`,
  }));
}

/** Breadcrumbs, last-updated line, H1 and the above-the-fold verdict box. */
export function CreatorHero({
  page,
  labels,
  children,
}: {
  page: CreatorPageMeta;
  labels: CreatorLabels;
  /** The verdict box. */
  children: ReactNode;
}) {
  return (
    <section className="px-6 pb-6 pt-5 sm:px-8 sm:pt-10 lg:px-12">
      <div className="mx-auto max-w-3xl space-y-3 sm:space-y-4">
        <SeoBreadcrumbs
          items={creatorBreadcrumbTrail(page, labels)}
          ariaLabel={labels.breadcrumbAria}
        />
        {/* Smaller on phones so the verdict box CTA stays above the fold. */}
        <h1 className="font-serif text-2xl font-bold leading-8 tracking-tight sm:text-4xl sm:leading-tight">
          {page.title}
        </h1>
        {children}
        <SeoLastUpdatedLine
          lastUpdated={page.lastUpdated}
          label={labels.lastUpdated}
        />
      </div>
    </section>
  );
}

export function CreatorSection({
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
export function CreatorVerdictDetail({
  verdict,
  labels,
}: {
  verdict: CreatorVerdict;
  labels: CreatorLabels;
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

export function CreatorSpecsTable({
  specs,
  caption,
}: {
  specs: CreatorSpec[];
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

export function CreatorSteps({
  steps,
  notesHeading,
  notes,
}: {
  steps: CreatorStep[];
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

export function CreatorProsCons({
  pros,
  cons,
  labels,
}: {
  pros: string[];
  cons: string[];
  labels: CreatorLabels;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.06] p-5">
        <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
          {labels.pros}
        </h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/85">
          {pros.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff8aa8]">
          {labels.cons}
        </h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/85">
          {cons.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Closing CTA box (placement creators_end). */
export function CreatorBottomCta({
  platform,
  content,
  labels,
  fallbackCountry,
}: {
  platform: CreatorPlatform;
  content: CreatorBottomCtaContent;
  labels: CreatorLabels;
  fallbackCountry?: string;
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
        <div className="mt-6">
          <CreatorCta
            href={platform.goHref}
            offerName={platform.name}
            placement="creators_end"
            fallbackCountry={fallbackCountry}
            variant="light"
          >
            {content.button}
          </CreatorCta>
        </div>
        <CreatorDeviceNote
          platform={platform}
          fallbackCountry={fallbackCountry}
          tone="accent"
          className="mx-auto mt-5 max-w-md"
        />
      </div>
      <CreatorDisclosure
        labels={labels}
        className="mx-auto mt-4 max-w-3xl text-center"
      />
    </section>
  );
}
