import Link from "next/link";
import CountryFaqSection from "@/components/country/common/CountryFaqSection";
import CreatorComparisonTable from "@/components/creators/CreatorComparisonTable";
import CreatorHubFilter from "@/components/creators/CreatorHubFilter";
import CreatorRelatedReviews from "@/components/creators/CreatorRelatedReviews";
import {
  CreatorBottomCta,
  CreatorHero,
  CreatorProsCons,
  CreatorSection,
  CreatorSteps,
  CreatorVerdictDetail,
  creatorBreadcrumbJsonLdItems,
} from "@/components/creators/CreatorSections";
import CreatorVerdictBox from "@/components/creators/CreatorVerdictBox";
import JsonLd from "@/components/seo/JsonLd";
import SeoArticleChrome, {
  seoLinkClass,
} from "@/components/seo/SeoArticleChrome";
import type { CreatorHubContent } from "@/data/creators/hub";
import { creatorLabelsEn as labels } from "@/data/creators/labels";
import {
  creatorPathLang,
  creatorPlatforms,
  getCreatorPlatform,
} from "@/data/creators/platforms";
import { breadcrumbJsonLd, faqPageJsonLd, itemListJsonLd } from "@/lib/jsonLd";
import { SITE_URL } from "@/lib/sitemap";

/**
 * /creators hub. Section order: Quick Verdict, Key Specs table (all five
 * platforms), region filter with cards, How Signup & Billing Works, Pros &
 * Cons, FAQs, Bottom CTA, Related Creator Reviews.
 */
export default function CreatorHubPage({ hub }: { hub: CreatorHubContent }) {
  const topPick = getCreatorPlatform(hub.topPickId);
  const cards = creatorPlatforms.map((platform) => {
    const detailLang = creatorPathLang(platform.detailHref);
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
      deviceLimit: platform.deviceLimit,
      detailLang: detailLang === "en" ? undefined : detailLang,
    };
  });

  return (
    <SeoArticleChrome>
      <JsonLd data={breadcrumbJsonLd(creatorBreadcrumbJsonLdItems(hub, labels))} />
      <JsonLd data={faqPageJsonLd(hub.faqs, hub.locale)} />
      <JsonLd
        data={itemListJsonLd(
          "Best creator and fansite platforms",
          creatorPlatforms.map((platform) => ({
            name: platform.name,
            url: `${SITE_URL}${platform.detailHref}`,
          })),
        )}
      />

      <CreatorHero page={hub} labels={labels}>
        <CreatorVerdictBox
          platform={topPick}
          labels={labels}
          headline={hub.verdict.headline}
          ctaLabel={hub.heroCta}
          topPick={topPick.name}
        />
      </CreatorHero>
      <CreatorVerdictDetail verdict={hub.verdict} labels={labels} />

      <CreatorSection
        id="key-specs"
        heading={hub.tableHeading}
        intro={hub.tableIntro}
        tone="alt"
        wide
      >
        <CreatorComparisonTable labels={labels} caption={hub.tableHeading} />
      </CreatorSection>

      <CreatorSection
        id="by-region"
        heading={hub.filterHeading}
        intro={hub.filterIntro}
        wide
      >
        <CreatorHubFilter cards={cards} />
        <p className="mt-6 text-sm text-white/70">
          Coming from another platform? See our ranked list of the{" "}
          <Link href="/creators/onlyfans-alternatives" className={seoLinkClass}>
            best OnlyFans alternatives
          </Link>
          .
        </p>
      </CreatorSection>

      <CreatorSection
        id="signup-billing"
        heading={labels.signupBilling}
        intro={hub.signupIntro}
        tone="alt"
      >
        <CreatorSteps
          steps={hub.signupSteps}
          notesHeading={labels.billingNotes}
          notes={hub.billingNotes}
        />
      </CreatorSection>

      <CreatorSection
        id="pros-cons"
        heading={labels.prosCons}
        intro={hub.prosConsIntro}
      >
        <CreatorProsCons pros={hub.pros} cons={hub.cons} labels={labels} />
      </CreatorSection>

      <CountryFaqSection
        variant="usa"
        eyebrow={labels.faqEyebrow}
        title="Creator platforms: common questions"
        items={hub.faqs}
      />

      <CreatorBottomCta
        platform={topPick}
        content={hub.bottomCta}
        labels={labels}
      />

      <CreatorRelatedReviews currentPath={hub.path} labels={labels} />
    </SeoArticleChrome>
  );
}
