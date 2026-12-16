import Link from "next/link";
import CountryFaqSection from "@/components/country/common/CountryFaqSection";
import JsonLd from "@/components/seo/JsonLd";
import SeoArticleChrome, {
  SeoBreadcrumbs,
  SeoLastUpdatedLine,
  seoLinkClass,
} from "@/components/seo/SeoArticleChrome";
import type { SeoGuideEntry } from "@/data/seo/seoGuides";
import { breadcrumbJsonLd } from "@/lib/jsonLd";

const SITE_URL = "https://www.thedatecompass.com";

export default function SeoGuidePage({ entry }: { entry: SeoGuideEntry }) {
  const pageUrl = `${SITE_URL}${entry.path}`;

  return (
    <SeoArticleChrome>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: SITE_URL },
          { name: "Guides", url: `${SITE_URL}/guides` },
          { name: entry.h1, url: pageUrl },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: entry.h1,
          description: entry.metaDescription,
          dateModified: entry.lastUpdated.iso,
          author: { "@type": "Organization", name: "TheDateCompass" },
          publisher: { "@type": "Organization", name: "TheDateCompass" },
          mainEntityOfPage: pageUrl,
        }}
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

      <article>
        <section className="px-6 pb-10 pt-12 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl space-y-6">
            <SeoBreadcrumbs
              items={[
                { href: "/", label: "Home" },
                { href: "/guides", label: "Guides" },
                { href: entry.path, label: entry.h1 },
              ]}
            />
            <SeoLastUpdatedLine lastUpdated={entry.lastUpdated} />
            <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl">
              {entry.h1}
            </h1>
            <p className="text-lg leading-relaxed text-white/75">{entry.intro}</p>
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
          title="Common questions"
          items={entry.faqs}
        />

        <section className="border-t border-white/10 px-6 py-12 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-serif text-2xl font-bold">Related reviews</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {entry.relatedReviews.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={seoLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-8 font-serif text-2xl font-bold">Related hubs</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {entry.relatedHubs.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={seoLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </article>
    </SeoArticleChrome>
  );
}
