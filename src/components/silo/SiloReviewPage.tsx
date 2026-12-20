import CountryFaqSection from "@/components/country/common/CountryFaqSection";
import SiloComparisonTable from "@/components/silo/SiloComparisonTable";
import { SiloTrackingSlug } from "@/components/silo/SiloCta";
import SiloRelatedReviews from "@/components/silo/SiloRelatedReviews";
import {
  SiloBottomCta,
  SiloHero,
  SiloProsCons,
  SiloSection,
  SiloSpecsTable,
  SiloSteps,
  SiloVerdictDetail,
  siloBreadcrumbJsonLdItems,
} from "@/components/silo/SiloSections";
import SiloVerdictBox from "@/components/silo/SiloVerdictBox";
import JsonLd from "@/components/seo/JsonLd";
import SeoArticleChrome from "@/components/seo/SeoArticleChrome";
import { fillName, getSiloPlatform, siloLabels } from "@/data/silo/helpers";
import type { SiloConfig, SiloReviewContent } from "@/data/silo/types";
import { breadcrumbJsonLd, faqPageJsonLd, reviewJsonLd } from "@/lib/jsonLd";
import { siloPageUrl } from "@/lib/siloMetadata";

/**
 * Single-platform review. Section order: Quick Verdict, Key Specs, signup or
 * membership and billing, Pros & Cons, Alternatives table, FAQs, Bottom CTA,
 * related reviews. The page locale decides the language of the labels.
 */
export default function SiloReviewPage({
  silo,
  review,
}: {
  silo: SiloConfig;
  review: SiloReviewContent;
}) {
  const labels = siloLabels(silo, review.locale);
  const platform = getSiloPlatform(silo, review.platformId);
  const alternativesHeading = fillName(labels.alternatives, platform.name);

  return (
    <SeoArticleChrome>
      <JsonLd
        data={breadcrumbJsonLd(siloBreadcrumbJsonLdItems(silo, review, labels))}
      />
      <JsonLd data={faqPageJsonLd(review.faqs, review.locale)} />
      <JsonLd
        data={reviewJsonLd({
          name: review.title,
          url: siloPageUrl(review.path),
          itemName: platform.name,
          ratingValue: platform.rating,
          reviewBody: review.verdict.summary,
          datePublished: review.lastUpdated.iso,
          inLanguage: review.locale,
        })}
      />

      <SiloTrackingSlug slug={review.trackingSlug}>
        <SiloHero silo={silo} page={review} labels={labels}>
          <SiloVerdictBox
            silo={silo}
            platform={platform}
            labels={labels}
            headline={review.verdict.headline}
            ctaLabel={review.heroCta}
            fallbackCountry={review.fallbackCountry}
          />
        </SiloHero>
        <SiloVerdictDetail verdict={review.verdict} labels={labels} />

        <SiloSection id="key-specs" heading={labels.keySpecs} tone="alt">
          <SiloSpecsTable
            specs={review.specs}
            caption={`${platform.name}: ${labels.keySpecs}`}
          />
        </SiloSection>

        <SiloSection
          id="signup-billing"
          heading={labels.signupBilling}
          intro={review.signupIntro}
        >
          <SiloSteps
            steps={review.signupSteps}
            notesHeading={labels.billingNotes}
            notes={review.billingNotes}
          />
        </SiloSection>

        <SiloSection id="pros-cons" heading={labels.prosCons} tone="alt">
          <SiloProsCons pros={review.pros} cons={review.cons} labels={labels} />
        </SiloSection>

        <SiloSection
          id="alternatives"
          heading={alternativesHeading}
          intro={review.alternativesIntro}
          wide
        >
          <SiloComparisonTable
            silo={silo}
            labels={labels}
            caption={alternativesHeading}
            highlightId={platform.id}
            fallbackCountry={review.fallbackCountry}
          />
        </SiloSection>

        <CountryFaqSection
          variant="usa"
          eyebrow={labels.faqEyebrow}
          title={fillName(labels.faqTitle, platform.name)}
          items={review.faqs}
        />

        <SiloBottomCta
          silo={silo}
          platform={platform}
          content={review.bottomCta}
          labels={labels}
          fallbackCountry={review.fallbackCountry}
        />

        <SiloRelatedReviews
          silo={silo}
          currentPath={review.path}
          labels={labels}
        />
      </SiloTrackingSlug>
    </SeoArticleChrome>
  );
}
