import TrackedAffiliateLink from "@/components/affiliate/TrackedAffiliateLink";
import CountryFaqSection from "@/components/country/common/CountryFaqSection";
import JsonLd from "@/components/seo/JsonLd";
import SeoArticleChrome, {
  SeoBreadcrumbs,
  SeoLastUpdatedLine,
  SeoRelatedBlock,
} from "@/components/seo/SeoArticleChrome";
import type { SeoVersusEntry } from "@/data/seo/seoVersus";
import { getGoHref } from "@/lib/affiliateUrl";
import { breadcrumbJsonLd } from "@/lib/jsonLd";

const SITE_URL = "https://www.thedatecompass.com";

export default function SeoVersusPage({ entry }: { entry: SeoVersusEntry }) {
  const pageUrl = `${SITE_URL}${entry.path}`;
  const country =
    entry.ctaCountry === "global" ? undefined : entry.ctaCountry;

  return (
    <SeoArticleChrome>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: SITE_URL },
          { name: "Compare", url: pageUrl },
          { name: `${entry.nameA} vs ${entry.nameB}`, url: pageUrl },
        ])}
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
              { href: entry.path, label: `${entry.nameA} vs ${entry.nameB}` },
            ]}
          />
          <SeoLastUpdatedLine lastUpdated={entry.lastUpdated} />
          {entry.usaOnly ? (
            <p className="inline-flex rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-200">
              USA only comparison
            </p>
          ) : null}
          <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl">
            {entry.h1}
          </h1>
          <p className="text-lg leading-relaxed text-white/75">{entry.intro}</p>
          <div className="flex flex-wrap gap-3">
            <TrackedAffiliateLink
              href={getGoHref(entry.offerA, { country, placement: "lp_hero" })}
              placement="lp_hero"
              country={country}
              offerName={entry.nameA}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="inline-flex rounded-full bg-[#ff2d87] px-5 py-3 text-sm font-bold text-white"
            >
              Visit {entry.nameA}
            </TrackedAffiliateLink>
            <TrackedAffiliateLink
              href={getGoHref(entry.offerB, { country, placement: "lp_hero" })}
              placement="lp_hero"
              country={country}
              offerName={entry.nameB}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="inline-flex rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white"
            >
              Visit {entry.nameB}
            </TrackedAffiliateLink>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#0c1230] px-6 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl rounded-2xl border border-[#ff2d87]/35 bg-black/30 p-6">
          <h2 className="font-serif text-2xl font-bold">Verdict</h2>
          <p className="mt-4 leading-relaxed text-white/80">{entry.verdict}</p>
          <p className="mt-3 text-sm text-white/55">{entry.audienceNote}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <TrackedAffiliateLink
              href={getGoHref(entry.offerA, { country, placement: "verdict" })}
              placement="verdict"
              country={country}
              offerName={entry.nameA}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="inline-flex rounded-full bg-[#ff2d87] px-4 py-2 text-sm font-bold text-white"
            >
              Choose {entry.nameA}
            </TrackedAffiliateLink>
            <TrackedAffiliateLink
              href={getGoHref(entry.offerB, { country, placement: "verdict" })}
              placement="verdict"
              country={country}
              offerName={entry.nameB}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="inline-flex rounded-full border border-white/20 px-4 py-2 text-sm font-bold"
            >
              Choose {entry.nameB}
            </TrackedAffiliateLink>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-bold">Side-by-side</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/15 text-white/60">
                  <th className="py-3 pr-4">Factor</th>
                  <th className="py-3 pr-4">{entry.nameA}</th>
                  <th className="py-3">{entry.nameB}</th>
                </tr>
              </thead>
              <tbody>
                {entry.table.map((row) => (
                  <tr key={row.label} className="border-b border-white/10 align-top">
                    <td className="py-3 pr-4 font-semibold text-white/80">
                      {row.label}
                    </td>
                    <td className="py-3 pr-4 text-white/70">{row.a}</td>
                    <td className="py-3 text-white/70">{row.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <TrackedAffiliateLink
              href={getGoHref(entry.offerA, { country, placement: "table" })}
              placement="table"
              country={country}
              offerName={entry.nameA}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="font-bold text-[#ff2d87]"
            >
              Visit {entry.nameA}
            </TrackedAffiliateLink>
            <TrackedAffiliateLink
              href={getGoHref(entry.offerB, { country, placement: "table" })}
              placement="table"
              country={country}
              offerName={entry.nameB}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="font-bold text-[#ff2d87]"
            >
              Visit {entry.nameB}
            </TrackedAffiliateLink>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-3xl gap-8 sm:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl font-bold">
              Who should pick {entry.nameA}
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-white/70">
              {entry.whoShouldPickA.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold">
              Who should pick {entry.nameB}
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-white/70">
              {entry.whoShouldPickB.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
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
        title={`${entry.nameA} vs ${entry.nameB} — common questions`}
        items={entry.faqs}
      />

      <section className="border-t border-white/10 px-6 py-12 text-center sm:px-8 lg:px-12">
        <div className="flex flex-wrap justify-center gap-3">
          <TrackedAffiliateLink
            href={getGoHref(entry.offerA, { country, placement: "lp_end" })}
            placement="lp_end"
            country={country}
            offerName={entry.nameA}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="inline-flex rounded-full bg-[#ff2d87] px-5 py-3 text-sm font-bold"
          >
            Visit {entry.nameA}
          </TrackedAffiliateLink>
          <TrackedAffiliateLink
            href={getGoHref(entry.offerB, { country, placement: "lp_end" })}
            placement="lp_end"
            country={country}
            offerName={entry.nameB}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="inline-flex rounded-full border border-white/20 px-5 py-3 text-sm font-bold"
          >
            Visit {entry.nameB}
          </TrackedAffiliateLink>
        </div>
      </section>

      <SeoRelatedBlock
        hubHref={entry.hubHref}
        hubLabel={entry.hubLabel}
        reviews={entry.relatedReviews}
      />
    </SeoArticleChrome>
  );
}
