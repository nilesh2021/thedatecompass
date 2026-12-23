import Link from "next/link";
import TrackedAffiliateLink from "@/components/affiliate/TrackedAffiliateLink";
import CountryFaqSection from "@/components/country/common/CountryFaqSection";
import JsonLd from "@/components/seo/JsonLd";
import SeoArticleChrome, {
  SeoBreadcrumbs,
  SeoLastUpdatedLine,
  SeoRelatedBlock,
  seoLinkClass,
} from "@/components/seo/SeoArticleChrome";
import type { SeoAlternativesEntry } from "@/data/seo/seoAlternatives";
import { HUB_COUNTRY_LABELS } from "@/data/seo/offerRegistry";
import { getGoHref } from "@/lib/affiliateUrl";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/jsonLd";

const SITE_URL = "https://www.thedatecompass.com";

export default function SeoAlternativesPage({
  entry,
}: {
  entry: SeoAlternativesEntry;
}) {
  const pageUrl = `${SITE_URL}${entry.path}`;
  const breadcrumbs = [
    { name: "Home", url: SITE_URL },
    { name: "Alternatives", url: `${SITE_URL}/alternatives/${entry.offerSlug}` },
    { name: entry.offerName, url: pageUrl },
  ];

  return (
    <SeoArticleChrome>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <JsonLd
        data={itemListJsonLd(
          `${entry.offerName} alternatives`,
          entry.alternatives.map((alt) => ({
            name: alt.name,
            url: alt.reviewHref
              ? `${SITE_URL}${alt.reviewHref}`
              : `${SITE_URL}/go/${alt.slug}`,
          })),
        )}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: entry.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />

      <section className="px-6 pb-10 pt-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl space-y-6">
          <SeoBreadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: entry.hubHref, label: entry.hubLabel },
              { href: entry.path, label: `${entry.offerName} alternatives` },
            ]}
          />
          <SeoLastUpdatedLine lastUpdated={entry.lastUpdated} />
          <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl">
            {entry.h1}
          </h1>
          <p className="text-lg leading-relaxed text-white/75">{entry.intro}</p>
          <TrackedAffiliateLink
            href={getGoHref(entry.offerSlug, {
              country: entry.ctaCountry === "global" ? undefined : entry.ctaCountry,
              placement: "lp_hero",
            })}
            placement="lp_hero"
            country={entry.ctaCountry === "global" ? undefined : entry.ctaCountry}
            offerName={entry.offerName}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="inline-flex rounded-full bg-[#ff2d87] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#e02678]"
          >
            Visit {entry.offerName}
          </TrackedAffiliateLink>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-bold">{entry.whyHeading}</h2>
          {entry.whyParagraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="mt-4 leading-relaxed text-white/70">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#0c1230] px-6 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-bold">
            {entry.alternatives.length} alternatives to compare
          </h2>
          <p className="mt-3 text-sm text-white/55">{entry.comparisonNotes}</p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/15 text-white/60">
                  <th className="py-3 pr-4 font-semibold">Site</th>
                  <th className="py-3 pr-4 font-semibold">Why consider</th>
                  <th className="py-3 font-semibold">Countries (TDC hubs)</th>
                </tr>
              </thead>
              <tbody>
                {entry.alternatives.map((alt) => (
                  <tr key={alt.slug} className="border-b border-white/10 align-top">
                    <td className="py-4 pr-4 font-semibold text-white">
                      {alt.name}
                      <div className="mt-2 flex flex-wrap gap-3">
                        <TrackedAffiliateLink
                          href={getGoHref(alt.slug, {
                            country:
                              entry.ctaCountry === "global"
                                ? undefined
                                : entry.ctaCountry,
                            placement: "table",
                          })}
                          placement="table"
                          country={
                            entry.ctaCountry === "global"
                              ? undefined
                              : entry.ctaCountry
                          }
                          offerName={alt.name}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className={seoLinkClass}
                        >
                          Visit
                        </TrackedAffiliateLink>
                        {alt.reviewHref ? (
                          <Link href={alt.reviewHref} className={seoLinkClass}>
                            Review
                          </Link>
                        ) : null}
                      </div>
                    </td>
                    <td className="py-4 pr-4 text-white/70">{alt.blurb}</td>
                    <td className="py-4 text-white/70">
                      {alt.countries.map((c) => HUB_COUNTRY_LABELS[c]).join(", ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-8 space-y-4">
            {entry.alternatives.map((alt) => (
              <li
                key={`${alt.slug}-card`}
                className="rounded-2xl border border-white/10 bg-black/20 p-5"
              >
                <h3 className="text-xl font-bold">{alt.name}</h3>
                <p className="mt-2 text-white/70">{alt.blurb}</p>
                <TrackedAffiliateLink
                  href={getGoHref(alt.slug, {
                    country:
                      entry.ctaCountry === "global" ? undefined : entry.ctaCountry,
                    placement: "alternatives",
                  })}
                  placement="alternatives"
                  country={
                    entry.ctaCountry === "global" ? undefined : entry.ctaCountry
                  }
                  offerName={alt.name}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="mt-4 inline-flex text-sm font-bold text-[#ff2d87]"
                >
                  Visit {alt.name}
                </TrackedAffiliateLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {entry.sections.map((section) => (
        <section
          key={section.heading}
          className="border-t border-white/10 px-6 py-12 sm:px-8 lg:px-12"
        >
          <div className="mx-auto max-w-3xl">
            <h2 className="font-serif text-3xl font-bold">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="mt-4 leading-relaxed text-white/70"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      ))}

      <CountryFaqSection
        variant="usa"
        eyebrow={`FAQ · ${entry.offerName}`}
        title={`${entry.offerName} alternatives — common questions`}
        items={entry.faqs}
      />

      <section className="border-t border-white/10 px-6 py-12 text-center sm:px-8 lg:px-12">
        <TrackedAffiliateLink
          href={getGoHref(entry.offerSlug, {
            country: entry.ctaCountry === "global" ? undefined : entry.ctaCountry,
            placement: "lp_end",
          })}
          placement="lp_end"
          country={entry.ctaCountry === "global" ? undefined : entry.ctaCountry}
          offerName={entry.offerName}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="inline-flex rounded-full bg-[#ff2d87] px-6 py-3 text-sm font-bold text-white"
        >
          Continue to {entry.offerName}
        </TrackedAffiliateLink>
      </section>

      <SeoRelatedBlock
        hubHref={entry.hubHref}
        hubLabel={entry.hubLabel}
        reviews={entry.relatedReviews}
      />
    </SeoArticleChrome>
  );
}
