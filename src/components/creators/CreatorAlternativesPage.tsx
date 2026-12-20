import Link from "next/link";
import CountryFaqSection from "@/components/country/common/CountryFaqSection";
import CreatorComparisonTable from "@/components/creators/CreatorComparisonTable";
import CreatorCta from "@/components/creators/CreatorCta";
import CreatorDeviceNote from "@/components/creators/CreatorDeviceNote";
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
import CreatorVerdictBox, {
  CreatorGeoPills,
} from "@/components/creators/CreatorVerdictBox";
import JsonLd from "@/components/seo/JsonLd";
import SeoArticleChrome, {
  seoLinkClass,
} from "@/components/seo/SeoArticleChrome";
import { creatorLabelsEn as labels } from "@/data/creators/labels";
import type { CreatorAlternativesContent } from "@/data/creators/onlyfansAlternatives";
import {
  creatorPathLang,
  getCreatorPlatform,
} from "@/data/creators/platforms";
import { breadcrumbJsonLd, faqPageJsonLd, itemListJsonLd } from "@/lib/jsonLd";
import { SITE_URL } from "@/lib/sitemap";

/**
 * /creators/onlyfans-alternatives. Section order: Quick Verdict, quick
 * comparison table, ranked mini-reviews, How Signup & Billing Works, Pros &
 * Cons, "Which platform fits you?", FAQs, Bottom CTA, Related Creator Reviews.
 */
export default function CreatorAlternativesPage({
  content,
}: {
  content: CreatorAlternativesContent;
}) {
  const topPick = getCreatorPlatform(content.topPickId);
  const ranked = content.miniReviews
    .map((review) => ({
      review,
      platform: getCreatorPlatform(review.platformId),
    }))
    .sort((a, b) => a.platform.rank - b.platform.rank);

  return (
    <SeoArticleChrome>
      <JsonLd
        data={breadcrumbJsonLd(creatorBreadcrumbJsonLdItems(content, labels))}
      />
      <JsonLd data={faqPageJsonLd(content.faqs, content.locale)} />
      <JsonLd
        data={itemListJsonLd(
          "Best OnlyFans alternatives",
          ranked.map(({ platform }) => ({
            name: platform.name,
            url: `${SITE_URL}${platform.detailHref}`,
          })),
        )}
      />

      <CreatorHero page={content} labels={labels}>
        <CreatorVerdictBox
          platform={topPick}
          labels={labels}
          headline={content.verdict.headline}
          ctaLabel={content.heroCta}
          topPick={topPick.name}
        />
      </CreatorHero>

      <CreatorSection
        id="quick-comparison"
        heading={content.tableHeading}
        tone="alt"
        wide
      >
        <CreatorComparisonTable
          labels={labels}
          caption={content.tableHeading}
          showRank
        />
      </CreatorSection>

      <div className="pt-12">
        <CreatorVerdictDetail verdict={content.verdict} labels={labels} />
      </div>

      <CreatorSection
        id="mini-reviews"
        heading={content.miniReviewsHeading}
        intro={content.miniReviewsIntro}
      >
        <ol className="space-y-5">
          {ranked.map(({ review, platform }) => {
            const detailLang = creatorPathLang(platform.detailHref);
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
                  <CreatorGeoPills
                    pills={platform.geoPills}
                    devicePill={platform.deviceLimit?.pill}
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
                  <span className="font-semibold text-white">Choose it if </span>
                  {review.chooseIf}
                </p>
                <CreatorDeviceNote platform={platform} className="mt-3" />
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <CreatorCta
                    href={platform.goHref}
                    offerName={platform.name}
                    placement="creators_card"
                    variant="small"
                  >
                    Visit {platform.name}
                  </CreatorCta>
                  {platform.reviewPath ? (
                    <Link
                      href={platform.reviewPath}
                      hrefLang={detailLang === "en" ? undefined : detailLang}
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
      </CreatorSection>

      <CreatorSection
        id="signup-billing"
        heading={labels.signupBilling}
        intro={content.signupIntro}
        tone="alt"
      >
        <CreatorSteps
          steps={content.signupSteps}
          notesHeading={labels.billingNotes}
          notes={content.billingNotes}
        />
      </CreatorSection>

      <CreatorSection
        id="pros-cons"
        heading={labels.prosCons}
        intro={content.prosConsIntro}
      >
        <CreatorProsCons
          pros={content.pros}
          cons={content.cons}
          labels={labels}
        />
      </CreatorSection>

      <CreatorSection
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
                const platform = getCreatorPlatform(row.platformId);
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
                      <CreatorCta
                        href={platform.goHref}
                        offerName={platform.name}
                        placement="creators_table"
                        variant="small"
                      >
                        {platform.name}
                      </CreatorCta>
                    </td>
                    <td className="py-4 text-white/70">{row.why}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CreatorSection>

      <CountryFaqSection
        variant="usa"
        eyebrow={labels.faqEyebrow}
        title="OnlyFans alternatives: common questions"
        items={content.faqs}
      />

      <CreatorBottomCta
        platform={topPick}
        content={content.bottomCta}
        labels={labels}
      />

      <CreatorRelatedReviews currentPath={content.path} labels={labels} />
    </SeoArticleChrome>
  );
}
