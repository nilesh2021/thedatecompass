import CountryFaqSection from "@/components/country/common/CountryFaqSection";
import CreatorComparisonTable from "@/components/creators/CreatorComparisonTable";
import CreatorRelatedReviews from "@/components/creators/CreatorRelatedReviews";
import {
  CreatorBottomCta,
  CreatorHero,
  CreatorProsCons,
  CreatorSection,
  CreatorSpecsTable,
  CreatorSteps,
  CreatorVerdictDetail,
  creatorBreadcrumbJsonLdItems,
} from "@/components/creators/CreatorSections";
import CreatorVerdictBox from "@/components/creators/CreatorVerdictBox";
import JsonLd from "@/components/seo/JsonLd";
import SeoArticleChrome from "@/components/seo/SeoArticleChrome";
import { getCreatorPlatform } from "@/data/creators/platforms";
import {
  fillName,
  type CreatorLabels,
  type CreatorReviewContent,
} from "@/data/creators/types";
import { creatorPageUrl } from "@/lib/creatorsMetadata";
import { breadcrumbJsonLd, faqPageJsonLd, reviewJsonLd } from "@/lib/jsonLd";

/**
 * Single-platform review. Section order: Quick Verdict, Key Specs, How
 * Signup & Billing Works, Pros & Cons, Alternatives table, FAQs, Bottom CTA,
 * Related Creator Reviews. The labels decide the language.
 */
export default function CreatorReviewPage({
  review,
  labels,
}: {
  review: CreatorReviewContent;
  labels: CreatorLabels;
}) {
  const platform = getCreatorPlatform(review.platformId);
  const alternativesHeading = fillName(labels.alternatives, platform.name);

  return (
    <SeoArticleChrome>
      <JsonLd
        data={breadcrumbJsonLd(creatorBreadcrumbJsonLdItems(review, labels))}
      />
      <JsonLd data={faqPageJsonLd(review.faqs, review.locale)} />
      <JsonLd
        data={reviewJsonLd({
          name: review.title,
          url: creatorPageUrl(review.path),
          itemName: platform.name,
          ratingValue: platform.rating,
          reviewBody: review.verdict.summary,
          datePublished: review.lastUpdated.iso,
          inLanguage: review.locale,
        })}
      />

      <CreatorHero page={review} labels={labels}>
        <CreatorVerdictBox
          platform={platform}
          labels={labels}
          headline={review.verdict.headline}
          ctaLabel={review.heroCta}
          fallbackCountry={review.fallbackCountry}
        />
      </CreatorHero>
      <CreatorVerdictDetail verdict={review.verdict} labels={labels} />

      <CreatorSection id="key-specs" heading={labels.keySpecs} tone="alt">
        <CreatorSpecsTable
          specs={review.specs}
          caption={`${platform.name}: ${labels.keySpecs}`}
        />
      </CreatorSection>

      <CreatorSection
        id="signup-billing"
        heading={labels.signupBilling}
        intro={review.signupIntro}
      >
        <CreatorSteps
          steps={review.signupSteps}
          notesHeading={labels.billingNotes}
          notes={review.billingNotes}
        />
      </CreatorSection>

      <CreatorSection id="pros-cons" heading={labels.prosCons} tone="alt">
        <CreatorProsCons pros={review.pros} cons={review.cons} labels={labels} />
      </CreatorSection>

      <CreatorSection
        id="alternatives"
        heading={alternativesHeading}
        intro={review.alternativesIntro}
        wide
      >
        <CreatorComparisonTable
          labels={labels}
          caption={alternativesHeading}
          highlightId={platform.id}
          fallbackCountry={review.fallbackCountry}
        />
      </CreatorSection>

      <CountryFaqSection
        variant="usa"
        eyebrow={labels.faqEyebrow}
        title={fillName(labels.faqTitle, platform.name)}
        items={review.faqs}
      />

      <CreatorBottomCta
        platform={platform}
        content={review.bottomCta}
        labels={labels}
        fallbackCountry={review.fallbackCountry}
      />

      <CreatorRelatedReviews currentPath={review.path} labels={labels} />
    </SeoArticleChrome>
  );
}
