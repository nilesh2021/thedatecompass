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
  SiloSteps,
  SiloVerdictDetail,
  siloBreadcrumbJsonLdItems,
} from "@/components/silo/SiloSections";
import SiloVerdictBox, { SiloGeoPills } from "@/components/silo/SiloVerdictBox";
import JsonLd from "@/components/seo/JsonLd";
import SeoArticleChrome, {
  seoLinkClass,
} from "@/components/seo/SeoArticleChrome";
import {
  getSiloPlatform,
  resolveSiloNote,
  siloLabels,
  siloPathLang,
} from "@/data/silo/helpers";
import type { SiloAlternativesContent, SiloConfig } from "@/data/silo/types";
import { breadcrumbJsonLd, faqPageJsonLd, itemListJsonLd } from "@/lib/jsonLd";
import { SITE_URL } from "@/lib/sitemap";

/**
 * Ranked alternatives page (English). Section order: Quick Verdict, quick
 * comparison table, ranked mini-reviews, How Signup & Billing Works, Pros &
 * Cons, "Which platform fits you?", FAQs, Bottom CTA, related reviews.
 */
export default function SiloAlternativesPage({
  silo,
  content,
}: {
  silo: SiloConfig;
  content: SiloAlternativesContent;
}) {
  const labels = siloLabels(silo, content.locale);
  const topPick = getSiloPlatform(silo, content.topPickId);
  const ranked = content.miniReviews
    .map((review) => ({
      review,
      platform: getSiloPlatform(silo, review.platformId),
    }))
    .sort((a, b) => a.platform.rank - b.platform.rank);

  return (
    <SeoArticleChrome>
      <JsonLd
        data={breadcrumbJsonLd(siloBreadcrumbJsonLdItems(silo, content, labels))}
      />
      <JsonLd data={faqPageJsonLd(content.faqs, content.locale)} />
      <JsonLd
        data={itemListJsonLd(
          content.itemListName,
          ranked.map(({ platform }) => ({
            name: platform.name,
            url: `${SITE_URL}${platform.detailHref}`,
          })),
        )}
      />

      <SiloTrackingSlug slug={content.trackingSlug}>
        <SiloHero silo={silo} page={content} labels={labels}>
          <SiloVerdictBox
            silo={silo}
            platform={topPick}
            labels={labels}
            headline={content.verdict.headline}
            ctaLabel={content.heroCta}
            topPick={topPick.name}
          />
        </SiloHero>

        <SiloSection
          id="quick-comparison"
          heading={content.tableHeading}
          tone="alt"
          wide
        >
          <SiloComparisonTable
            silo={silo}
            labels={labels}
            caption={content.tableHeading}
            showRank
          />
        </SiloSection>

        <div className="pt-12">
          <SiloVerdictDetail verdict={content.verdict} labels={labels} />
        </div>

        <SiloSection
          id="mini-reviews"
          heading={content.miniReviewsHeading}
          intro={content.miniReviewsIntro}
        >
          <ol className="space-y-5">
            {ranked.map(({ review, platform }) => {
              const detailLang = siloPathLang(silo, platform.detailHref);
              return (
                <li
                  key={platform.id}
                  id={platform.id}
                  className="scroll-mt-24 rounded-2xl border border-white/10 bg-black/20 p-5 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold text-white">
                      <span className="text-[#ff8aa8]">{platform.rank}.</span>{" "}
                      {platform.name}: {review.tagline}
                    </h3>
                    <p className="shrink-0 rounded-full border border-[#ff2d87]/40 bg-[#ff2d87]/10 px-3 py-1 text-sm font-bold text-white">
                      {platform.rating.toFixed(1)}
                      <span className="text-xs font-semibold text-white/55">
                        /5
                      </span>
                    </p>
                  </div>
                  <div className="mt-3">
                    <SiloGeoPills
                      pills={platform.geoPills}
                      notePill={platform.availabilityNote?.pill}
                    />
                  </div>
                  {review.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 48)}
                      className="mt-3 text-sm leading-relaxed text-white/70"
                    >
                      {paragraph}
                    </p>
                  ))}
                  <p className="mt-3 text-sm leading-relaxed text-white/85">
                    <span className="font-semibold text-white">
                      Choose it if{" "}
                    </span>
                    {review.chooseIf}
                  </p>
                  <SiloAvailabilityNote
                    note={resolveSiloNote(silo, platform)}
                    placement={silo.placements.fallback}
                    className="mt-3"
                  />
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <SiloCta
                      href={platform.goHref}
                      offerName={platform.name}
                      placement={silo.placements.card}
                      variant="small"
                    >
                      Visit {platform.name}
                    </SiloCta>
                    {platform.reviewPath ? (
                      <Link
                        href={platform.reviewPath}
                        hrefLang={
                          detailLang === content.locale ? undefined : detailLang
                        }
                        className={`text-sm ${seoLinkClass}`}
                      >
                        {platform.detailLabel}
                      </Link>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </SiloSection>

        <SiloSection
          id="signup-billing"
          heading={labels.signupBilling}
          intro={content.signupIntro}
          tone="alt"
        >
          <SiloSteps
            steps={content.signupSteps}
            notesHeading={labels.billingNotes}
            notes={content.billingNotes}
          />
        </SiloSection>

        <SiloSection
          id="pros-cons"
          heading={labels.prosCons}
          intro={content.prosConsIntro}
        >
          <SiloProsCons
            pros={content.pros}
            cons={content.cons}
            labels={labels}
          />
        </SiloSection>

        <SiloSection
          id="which-platform"
          heading={content.fitHeading}
          intro={content.fitIntro}
          tone="alt"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
              <caption className="sr-only">{content.fitHeading}</caption>
              <thead>
                <tr className="border-b border-white/15 text-white/60">
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    If you want
                  </th>
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    Pick
                  </th>
                  <th scope="col" className="py-3 font-semibold">
                    Why
                  </th>
                </tr>
              </thead>
              <tbody>
                {content.fitRows.map((row) => {
                  const platform = getSiloPlatform(silo, row.platformId);
                  return (
                    <tr
                      key={row.platformId}
                      className="border-b border-white/10 align-top"
                    >
                      <th
                        scope="row"
                        className="py-4 pr-4 font-semibold text-white"
                      >
                        {row.need}
                      </th>
                      <td className="py-4 pr-4">
                        <SiloCta
                          href={platform.goHref}
                          offerName={platform.name}
                          placement={silo.placements.table}
                          variant="small"
                        >
                          {platform.name}
                        </SiloCta>
                      </td>
                      <td className="py-4 text-white/70">{row.why}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </SiloSection>

        <CountryFaqSection
          variant="usa"
          eyebrow={labels.faqEyebrow}
          title={content.faqTitle}
          items={content.faqs}
        />

        <SiloBottomCta
          silo={silo}
          platform={topPick}
          content={content.bottomCta}
          labels={labels}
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
