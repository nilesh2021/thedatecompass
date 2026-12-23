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
import type { SeoNicheHubEntry } from "@/data/seo/seoNicheHubs";
import { getGoHref } from "@/lib/affiliateUrl";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/jsonLd";

const SITE_URL = "https://www.thedatecompass.com";

export default function SeoNicheHubPage({ entry }: { entry: SeoNicheHubEntry }) {
  const pageUrl = `${SITE_URL}${entry.path}`;

  return (
    <SeoArticleChrome>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: SITE_URL },
          { name: entry.hubLabel, url: `${SITE_URL}${entry.hubHref}` },
          { name: "Hookup dating", url: pageUrl },
        ])}
      />
      <JsonLd
        data={itemListJsonLd(
          entry.h1,
          entry.offers.map((offer) => ({
            name: offer.name,
            url: offer.reviewHref
              ? `${SITE_URL}${offer.reviewHref}`
              : `${SITE_URL}/go/${offer.slug}`,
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
              { href: entry.path, label: "Hookup dating" },
            ]}
          />
          <SeoLastUpdatedLine lastUpdated={entry.lastUpdated} />
          <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl">
            {entry.h1}
          </h1>
          <p className="text-lg leading-relaxed text-white/75">{entry.intro}</p>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#0c1230] px-6 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl space-y-5">
          <h2 className="font-serif text-3xl font-bold">Ranked hookup options</h2>
          {entry.offers.map((offer) => (
            <article
              key={offer.slug}
              className="rounded-2xl border border-white/10 bg-black/25 p-5"
            >
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff2d87]">
                Rank #{offer.rank}
              </p>
              <h3 className="mt-2 text-2xl font-bold">{offer.name}</h3>
              <p className="mt-2 text-white/70">{offer.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                <TrackedAffiliateLink
                  href={getGoHref(offer.slug, {
                    country: entry.country,
                    placement: offer.rank === 1 ? "lp_hero" : "alternatives",
                  })}
                  placement={offer.rank === 1 ? "lp_hero" : "alternatives"}
                  country={entry.country}
                  offerName={offer.name}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="font-bold text-[#ff2d87]"
                >
                  Visit {offer.name}
                </TrackedAffiliateLink>
                {offer.reviewHref ? (
                  <Link href={offer.reviewHref} className={seoLinkClass}>
                    Review
                  </Link>
                ) : null}
                {offer.guideHref ? (
                  <Link href={offer.guideHref} className={seoLinkClass}>
                    Guide
                  </Link>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-bold">Local tips</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-white/70">
            {entry.localTips.map((tip) => (
              <li key={tip}>{tip}</li>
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
        eyebrow="FAQ"
        title={`${entry.hubLabel} hookup dating — FAQ`}
        items={entry.faqs}
      />

      <section className="border-t border-white/10 px-6 py-12 text-center sm:px-8 lg:px-12">
        <TrackedAffiliateLink
          href={getGoHref(entry.offers[0]?.slug ?? "realsexclub", {
            country: entry.country,
            placement: "lp_end",
          })}
          placement="lp_end"
          country={entry.country}
          offerName={entry.offers[0]?.name}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="inline-flex rounded-full bg-[#ff2d87] px-6 py-3 text-sm font-bold"
        >
          Visit {entry.offers[0]?.name ?? "top pick"}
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
