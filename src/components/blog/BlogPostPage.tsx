import Link from "next/link";
import AffiliateCta from "@/components/affiliate/AffiliateCta";
import BlogComparisonTable from "@/components/blog/BlogComparisonTable";
import BlogCountrySwitcher from "@/components/blog/BlogCountrySwitcher";
import BlogRichText from "@/components/blog/BlogRichText";
import CountryOffersBox from "@/components/blog/CountryOffersBox";
import CountryFaqSection from "@/components/country/common/CountryFaqSection";
import JsonLd from "@/components/seo/JsonLd";
import SeoArticleChrome, {
  SeoBreadcrumbs,
  SeoLastUpdatedLine,
  seoLinkClass,
} from "@/components/seo/SeoArticleChrome";
import {
  blogClickCountry,
  getAffiliateOffer,
} from "@/data/affiliateOfferRegistry";
import { BLOG_UI } from "@/data/blog/ui";
import type { BlogPost } from "@/data/blog/types";
import { getGoHref } from "@/lib/affiliateUrl";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/jsonLd";
import { SITE_URL } from "@/lib/sitemap";

export default function BlogPostPage({ post }: { post: BlogPost }) {
  const copy = BLOG_UI[post.locale];
  const pageUrl = `${SITE_URL}/blog/${post.slug}`;
  const country = post.geos[0]?.toLowerCase();
  const bottomOffer = post.featuredSlugs
    .map((slug) => getAffiliateOffer(slug))
    .find(Boolean);

  return (
    <SeoArticleChrome>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: copy.home, url: SITE_URL },
          { name: copy.blog, url: `${SITE_URL}/blog` },
          { name: post.h1, url: pageUrl },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.h1,
          description: post.description,
          datePublished: post.datePublished,
          dateModified: post.lastUpdated.iso,
          inLanguage: post.locale,
          author: { "@type": "Organization", name: "TheDateCompass" },
          publisher: {
            "@type": "Organization",
            name: "TheDateCompass",
            url: SITE_URL,
          },
          mainEntityOfPage: pageUrl,
          url: pageUrl,
        }}
      />
      {post.faqs.length > 0 ? (
        <JsonLd data={faqPageJsonLd(post.faqs, post.locale)} />
      ) : null}

      <article lang={post.locale}>
        <section className="px-6 pb-10 pt-12 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl space-y-6">
            <SeoBreadcrumbs
              items={[
                { href: "/", label: copy.home },
                { href: "/blog", label: copy.blog },
                { href: `/blog/${post.slug}`, label: post.h1 },
              ]}
            />
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#d4af87]">
              {post.kicker}
            </p>
            <SeoLastUpdatedLine
              lastUpdated={post.lastUpdated}
              label={copy.lastUpdated}
            />
            <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl">
              {post.h1}
            </h1>
            {post.geos.length > 1 ? (
              <div className="flex flex-wrap gap-2">
                {post.geos.map((geo) => (
                  <span
                    key={geo}
                    className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-semibold tracking-wide text-white/75"
                  >
                    {geo}
                  </span>
                ))}
              </div>
            ) : null}
            {post.intro.map((paragraph) => (
              <p
                key={paragraph.slice(0, 48)}
                className="text-lg leading-relaxed text-white/75"
              >
                <BlogRichText text={paragraph} />
              </p>
            ))}
            <p className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-white/65">
              {copy.disclosure}{" "}
              <Link href="/affiliate-disclosure" className={seoLinkClass}>
                {copy.disclosureLink}
              </Link>
              . {copy.adultsOnly}
            </p>
          </div>
        </section>

        {post.showCountrySwitcher ? (
          <section className="px-6 pb-12 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-3xl">
              <BlogCountrySwitcher copy={copy} />
            </div>
          </section>
        ) : null}

        {post.featuredSlugs.length > 0 ? (
          <section className="border-t border-white/10 px-6 py-12 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-5xl space-y-10">
              <CountryOffersBox
                countries={post.geos}
                slugs={post.featuredSlugs}
                page={post.pageSlug}
                copy={copy}
                locale={post.locale}
                placement="hero-card"
              />
              <BlogComparisonTable
                slugs={post.featuredSlugs}
                geos={post.geos}
                page={post.pageSlug}
                copy={copy}
                locale={post.locale}
                country={country}
              />
            </div>
          </section>
        ) : null}

        {post.sections.map((section) => (
          <section
            key={section.heading}
            className="border-t border-white/10 px-6 py-12 sm:px-8 lg:px-12"
          >
            <div className="mx-auto max-w-3xl">
              <h2 className="font-serif text-3xl font-bold">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 48)}
                  className="mt-4 leading-relaxed text-white/70"
                >
                  <BlogRichText text={paragraph} />
                </p>
              ))}
            </div>
          </section>
        ))}

        <section className="border-t border-white/10 px-6 py-12 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl space-y-6">
            <h2 className="font-serif text-3xl font-bold">
              {copy.prosHeading} & {copy.consHeading}
            </h2>
            {post.prosCons.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <h3 className="font-serif text-xl font-bold text-white">
                  {item.name}
                </h3>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm font-semibold text-[#7dffc3]">
                      {copy.prosHeading}
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/70">
                      {item.pros.map((pro) => (
                        <li key={pro}>{pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#ff8aa8]">
                      {copy.consHeading}
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/70">
                      {item.cons.map((con) => (
                        <li key={con}>{con}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <CountryFaqSection
          variant="usa"
          eyebrow="FAQ"
          title={copy.faqHeading}
          items={post.faqs}
        />

        {bottomOffer ? (
          <section className="border-t border-white/10 px-6 py-12 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h2 className="font-serif text-3xl font-bold text-white">
                {copy.bottomHeading}
              </h2>
              <p className="mt-3 leading-relaxed text-white/70">
                {copy.bottomBody}
              </p>
              <div className="mt-6">
                <AffiliateCta
                  href={getGoHref(bottomOffer.slug)}
                  placement="bottom-cta"
                  offerName={bottomOffer.name}
                  country={blogClickCountry(bottomOffer, post.geos) ?? country}
                  page={post.pageSlug}
                  className="tdc-btn-primary"
                >
                  {copy.bottomCta}: {bottomOffer.name}
                </AffiliateCta>
              </div>
            </div>
          </section>
        ) : null}

        <section className="border-t border-white/10 px-6 py-12 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-serif text-2xl font-bold text-white">
              {copy.relatedHeading}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {post.related.map((link) => (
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
