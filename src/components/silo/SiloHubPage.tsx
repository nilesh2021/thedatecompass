import Link from "next/link";
import CountryFaqSection from "@/components/country/common/CountryFaqSection";
import SiloComparisonTable from "@/components/silo/SiloComparisonTable";
import { SiloTrackingSlug } from "@/components/silo/SiloCta";
import SiloHubFilter from "@/components/silo/SiloHubFilter";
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
import SiloVerdictBox from "@/components/silo/SiloVerdictBox";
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
import type { SiloConfig, SiloHubContent } from "@/data/silo/types";
import { breadcrumbJsonLd, faqPageJsonLd, itemListJsonLd } from "@/lib/jsonLd";
import { SITE_URL } from "@/lib/sitemap";

/**
 * Silo hub. Section order: Quick Verdict, Key Specs table (every platform),
 * region filter with cards, signup or membership and billing, Pros & Cons,
 * FAQs, Bottom CTA, related reviews.
 */
export default function SiloHubPage({
  silo,
  hub,
}: {
  silo: SiloConfig;
  hub: SiloHubContent;
}) {
  const labels = siloLabels(silo, hub.locale);
  const topPick = getSiloPlatform(silo, hub.topPickId);
  const cards = silo.platforms.map((platform) => {
    const detailLang = siloPathLang(silo, platform.detailHref);
    return {
      id: platform.id,
      name: platform.name,
      goHref: platform.goHref,
      detailHref: platform.detailHref,
      detailLabel: platform.detailLabel,
      rating: platform.rating,
      bestFor: platform.bestFor,
      geoPills: platform.geoPills,
      regions: platform.regions,
      summary: platform.summary,
      notePill: platform.availabilityNote?.pill,
      note: resolveSiloNote(silo, platform),
      detailLang: detailLang === hub.locale ? undefined : detailLang,
    };
  });

  return (
    <SeoArticleChrome>
      <JsonLd
        data={breadcrumbJsonLd(siloBreadcrumbJsonLdItems(silo, hub, labels))}
      />
      <JsonLd data={faqPageJsonLd(hub.faqs, hub.locale)} />
      <JsonLd
        data={itemListJsonLd(
          hub.itemListName,
          silo.platforms.map((platform) => ({
            name: platform.name,
            url: `${SITE_URL}${platform.detailHref}`,
          })),
        )}
      />

      <SiloTrackingSlug slug={hub.trackingSlug}>
        <SiloHero silo={silo} page={hub} labels={labels}>
          <SiloVerdictBox
            silo={silo}
            platform={topPick}
            labels={labels}
            headline={hub.verdict.headline}
            ctaLabel={hub.heroCta}
            topPick={topPick.name}
          />
        </SiloHero>
        <SiloVerdictDetail verdict={hub.verdict} labels={labels} />

        <SiloSection
          id="key-specs"
          heading={hub.tableHeading}
          intro={hub.tableIntro}
          tone="alt"
          wide
        >
          <SiloComparisonTable
            silo={silo}
            labels={labels}
            caption={hub.tableHeading}
          />
        </SiloSection>

        <SiloSection
          id="by-region"
          heading={hub.filterHeading}
          intro={hub.filterIntro}
          wide
        >
          <SiloHubFilter
            cards={cards}
            filters={silo.regionFilters}
            cardPlacement={silo.placements.card}
            fallbackPlacement={silo.placements.fallback}
          />
          <p className="mt-6 text-sm text-white/70">
            {hub.crossLink.before}{" "}
            <Link href={hub.crossLink.href} className={seoLinkClass}>
              {hub.crossLink.label}
            </Link>
            {hub.crossLink.after}
          </p>
        </SiloSection>

        <SiloSection
          id="signup-billing"
          heading={labels.signupBilling}
          intro={hub.signupIntro}
          tone="alt"
        >
          <SiloSteps
            steps={hub.signupSteps}
            notesHeading={labels.billingNotes}
            notes={hub.billingNotes}
          />
        </SiloSection>

        <SiloSection
          id="pros-cons"
          heading={labels.prosCons}
          intro={hub.prosConsIntro}
        >
          <SiloProsCons pros={hub.pros} cons={hub.cons} labels={labels} />
        </SiloSection>

        <CountryFaqSection
          variant="usa"
          eyebrow={labels.faqEyebrow}
          title={hub.faqTitle}
          items={hub.faqs}
        />

        <SiloBottomCta
          silo={silo}
          platform={topPick}
          content={hub.bottomCta}
          labels={labels}
        />

        <SiloRelatedReviews silo={silo} currentPath={hub.path} labels={labels} />
      </SiloTrackingSlug>
    </SeoArticleChrome>
  );
}
