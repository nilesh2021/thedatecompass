import Link from "next/link";
import CountryFaqSection from "@/components/country/common/CountryFaqSection";
import SiloAvailabilityNote from "@/components/silo/SiloAvailabilityNote";
import SiloComparisonTable from "@/components/silo/SiloComparisonTable";
import SiloCta, { SiloTrackingSlug } from "@/components/silo/SiloCta";
import SiloRelatedReviews from "@/components/silo/SiloRelatedReviews";
import {
  SiloBottomCta,
  SiloHero,
  SiloProsCons,
  SiloSection,
  SiloVerdictDetail,
  siloBreadcrumbJsonLdItems,
} from "@/components/silo/SiloSections";
import SiloVerdictBox from "@/components/silo/SiloVerdictBox";
import JsonLd from "@/components/seo/JsonLd";
import SeoArticleChrome, {
  seoLinkClass,
} from "@/components/seo/SeoArticleChrome";
import {
  fillName,
  formatSiloRating,
  getSiloPlatform,
  resolveSiloNote,
  siloLabels,
  siloPlatformCopy,
} from "@/data/silo/helpers";
import type { SiloConfig, SiloVersusContent } from "@/data/silo/types";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/jsonLd";

/**
 * Head-to-head page for two platforms. Section order: Quick Verdict with a
 * CTA for each platform and the side-by-side table (both above the fold on
 * desktop), membership and billing, who each suits, Pros & Cons, Alternatives
 * table, FAQs, Bottom CTA, related reviews.
 */
export default function SiloVersusPage({
  silo,
  content,
}: {
  silo: SiloConfig;
  content: SiloVersusContent;
}) {
  const labels = siloLabels(silo, content.locale);
  const sides = content.sides.map((side) => ({
    ...side,
    platform: getSiloPlatform(silo, side.platformId),
  }));
  const winner = getSiloPlatform(silo, content.winnerId);
  const runnerUp =
    sides.find((side) => side.platformId !== content.winnerId)?.platform ??
    winner;
  const visit = (name: string) => fillName(labels.table.visit, name);

  const sideBySide = (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4 sm:p-6">
      <h2
        id="at-a-glance-heading"
        className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff8aa8]"
      >
        {content.tableHeading}
      </h2>
      <table
        aria-labelledby="at-a-glance-heading"
        className="mt-3 w-full table-fixed border-collapse text-left text-[0.8125rem] leading-5 sm:text-sm"
      >
        <thead>
          <tr className="border-b border-white/15 align-bottom">
            <td className="w-[28%] py-2 pr-3" />
            {sides.map((side) => (
              <th
                key={side.platformId}
                scope="col"
                className="py-2 pr-3 font-bold text-white last:pr-0"
              >
                {side.platform.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-white/10 align-top">
            <th scope="row" className="py-2 pr-3 font-semibold text-white/60">
              {labels.editorialRating}
            </th>
            {sides.map((side) => (
              <td
                key={side.platformId}
                className="py-2 pr-3 font-semibold text-white last:pr-0"
              >
                {formatSiloRating(side.platform.rating, labels.locale)}/5
              </td>
            ))}
          </tr>
          {content.tableRows.map((row) => (
            <tr
              key={row.label}
              className="border-b border-white/10 align-top last:border-b-0"
            >
              <th scope="row" className="py-2 pr-3 font-semibold text-white/60">
                {row.label}
              </th>
              {row.values.map((value, index) => (
                <td
                  key={sides[index].platformId}
                  className="py-2 pr-3 text-white/85 last:pr-0"
                >
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <SeoArticleChrome>
      <JsonLd
        data={breadcrumbJsonLd(
          siloBreadcrumbJsonLdItems(silo, content, labels),
        )}
      />
      <JsonLd data={faqPageJsonLd(content.faqs, content.locale)} />

      <SiloTrackingSlug slug={content.trackingSlug}>
        <SiloHero silo={silo} page={content} labels={labels} aside={sideBySide}>
          <SiloVerdictBox
            silo={silo}
            platform={winner}
            labels={labels}
            headline={content.verdict.headline}
            ctaLabel={visit(winner.name)}
            topPick={winner.name}
            secondary={{ platform: runnerUp, ctaLabel: visit(runnerUp.name) }}
          />
        </SiloHero>
        <SiloVerdictDetail verdict={content.verdict} labels={labels} />

        <SiloSection
          id="signup-billing"
          heading={labels.signupBilling}
          intro={content.billingIntro}
          tone="alt"
          wide
        >
          <div className="grid gap-4 md:grid-cols-2">
            {sides.map((side) => (
              <div
                key={side.platformId}
                className="rounded-2xl border border-white/10 bg-black/20 p-5"
              >
                <h3 className="text-lg font-bold text-white">
                  {side.platform.name}
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/70">
                  {side.billing.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <h3 className="mt-8 text-lg font-bold text-white">
            {labels.billingNotes}
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/70">
            {content.billingNotes.map((note) => (
              <li key={note.slice(0, 48)}>{note}</li>
            ))}
          </ul>
        </SiloSection>

        <SiloSection
          id="who-its-for"
          heading={content.suitsHeading}
          intro={content.suitsIntro}
          wide
        >
          <ul className="grid gap-4 md:grid-cols-2">
            {sides.map((side) => (
              <li
                key={side.platformId}
                className="flex flex-col rounded-2xl border border-white/10 bg-black/20 p-5"
              >
                <h3 className="text-xl font-bold text-white">
                  {side.platform.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#ff8aa8]">
                  {siloPlatformCopy(side.platform, labels.locale).bestFor}
                </p>
                <ul className="mt-3 flex-1 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/70">
                  {side.suits.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <SiloAvailabilityNote
                  note={resolveSiloNote(silo, side.platform)}
                  placement={silo.placements.fallback}
                  className="mt-3"
                />
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <SiloCta
                    href={side.platform.goHref}
                    offerName={side.platform.name}
                    placement={silo.placements.card}
                    variant="small"
                  >
                    {visit(side.platform.name)}
                  </SiloCta>
                  <Link href={side.platform.detailHref} className={seoLinkClass}>
                    {fillName(labels.table.review, side.platform.name)}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </SiloSection>

        <SiloSection
          id="pros-cons"
          heading={labels.prosCons}
          intro={content.prosConsIntro}
          tone="alt"
        >
          <div className="space-y-8">
            {sides.map((side) => (
              <div key={side.platformId}>
                <h3 className="mb-3 text-lg font-bold text-white">
                  {side.platform.name}
                </h3>
                <SiloProsCons
                  pros={side.pros}
                  cons={side.cons}
                  labels={labels}
                  headingLevel="h4"
                />
              </div>
            ))}
          </div>
        </SiloSection>

        <SiloSection
          id="alternatives"
          heading={content.alternativesHeading}
          intro={content.alternativesIntro}
          wide
        >
          <SiloComparisonTable
            silo={silo}
            labels={labels}
            caption={content.alternativesHeading}
          />
        </SiloSection>

        <CountryFaqSection
          variant="usa"
          eyebrow={labels.faqEyebrow}
          title={content.faqTitle}
          items={content.faqs}
        />

        <SiloBottomCta
          silo={silo}
          platform={winner}
          content={{ ...content.bottomCta, button: visit(winner.name) }}
          labels={labels}
          secondary={{ platform: runnerUp, button: visit(runnerUp.name) }}
        />

        <SiloRelatedReviews
          silo={silo}
          currentPath={content.path}
          labels={labels}
        />
      </SiloTrackingSlug>
    </SeoArticleChrome>
  );
}
