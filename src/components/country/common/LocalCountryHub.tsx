import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Home/Header";
import Footer from "@/components/Home/Footer";
import NoiseOverlay from "@/components/theme/NoiseOverlay";
import TrackedAffiliateLink from "@/components/affiliate/TrackedAffiliateLink";
import { localCountryHubs, type LocalHubContent } from "@/data/localCountryHubs";
import { getGoHref } from "@/lib/affiliateUrl";
import {
  HUB_COUNTRY_LINKS,
  LOCAL_HUBS,
  hubAlternates,
  type HubLink,
  type LocalHubSlug,
} from "@/lib/countryHubs";

const SITE_URL = "https://www.thedatecompass.com";
const OG_IMAGE = `${SITE_URL}/images/og/default.jpg`;
const PLACEMENT = "card";

const chipClass =
  "inline-flex rounded-full border border-[#ff2d87]/35 bg-[#141a3d] px-4 py-2.5 text-sm font-bold tracking-wide text-cream transition hover:bg-[#ff2d87] hover:text-white";

export function localHubMetadata(slug: LocalHubSlug): Metadata {
  const hub = localCountryHubs[slug];
  const info = LOCAL_HUBS[slug];
  const url = `${SITE_URL}/${slug}`;
  return {
    title: { absolute: hub.title },
    description: hub.description,
    alternates: hubAlternates(slug),
    openGraph: {
      title: hub.title,
      description: hub.description,
      url,
      siteName: "TheDateCompass",
      locale: info.ogLocale,
      type: "website",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: hub.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: hub.title,
      description: hub.description,
      images: [OG_IMAGE],
    },
    robots: { index: true, follow: true },
  };
}

function jsonLd(hub: LocalHubContent, lang: string) {
  const url = `${SITE_URL}/${hub.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: hub.h1,
      description: hub.description,
      url,
      inLanguage: lang,
      isPartOf: { "@type": "WebSite", name: "TheDateCompass", url: SITE_URL },
      audience: { "@type": "PeopleAudience", suggestedMinAge: 18 },
      about: hub.about,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: hub.offers.map((offer, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: offer.name,
          ...(offer.guideHref ? { url: `${SITE_URL}${offer.guideHref}` } : {}),
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: hub.breadcrumbHome, item: SITE_URL },
        { "@type": "ListItem", position: 2, name: hub.breadcrumbCountry, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: lang,
      mainEntity: hub.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];
}

function LinkGroup({ title, links }: { title: string; links: HubLink[] }) {
  if (links.length === 0) return null;
  return (
    <div className="mt-8">
      <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-cream/70">{title}</h3>
      <ul className="mt-4 flex flex-wrap gap-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={chipClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function LocalCountryHub({ slug }: { slug: LocalHubSlug }) {
  const hub = localCountryHubs[slug];
  const info = LOCAL_HUBS[slug];
  const lang = info.hreflang.split("-")[0];
  const otherCountries: HubLink[] = [
    ...HUB_COUNTRY_LINKS.filter((link) => link.slug !== info.englishHub),
    ...Object.values(LOCAL_HUBS)
      .filter((other) => other.slug !== slug)
      .map((other) => ({ href: `/${other.slug}`, label: other.label })),
  ];

  return (
    <>
      {jsonLd(hub, lang).map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
      <Header tone="home" />
      <div className="relative bg-[#0c1230]">
        <NoiseOverlay />
        <main className="relative font-display text-cream">
          <section className="px-6 pb-14 pt-24 sm:pt-28">
            <div className="mx-auto max-w-4xl">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#ff2d87]">
                {hub.eyebrow}
              </p>
              <h1 className="mt-5 text-5xl font-extrabold leading-[0.95] tracking-[-0.045em] md:text-6xl">
                {hub.h1}
                <span className="mt-2 block font-serif-accent text-[0.6em] font-normal italic text-[#ff8aa8]">
                  {hub.h1Accent}
                </span>
              </h1>
              {hub.intro.map((paragraph) => (
                <p key={paragraph} className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/75">
                  {paragraph}
                </p>
              ))}
              <p className="mt-6 text-sm">
                <Link
                  href={hub.englishPath}
                  hrefLang={`en-${info.hreflang.split("-")[1]}`}
                  className="font-bold text-[#ff2d87] underline-offset-4 hover:underline"
                >
                  {hub.englishVersionLabel}
                </Link>
              </p>
              <p className="mt-4 max-w-2xl text-xs leading-6 text-cream/50">{hub.disclosure}</p>
            </div>
          </section>

          <section id="offers" className="border-t border-white/10 px-6 py-16">
            <div className="mx-auto max-w-7xl">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#ff2d87]">
                {hub.offersEyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
                {hub.offersHeading}
              </h2>
              <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {hub.offers.map((offer) => (
                  <article
                    key={offer.slug}
                    className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#ff2d87]/35 bg-[#141a3d]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={offer.image}
                        alt={offer.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover object-top"
                      />
                      {offer.sponsored ? (
                        <span className="absolute right-3 top-3 rounded-full bg-[#0c1230]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                          {hub.sponsoredLabel}
                        </span>
                      ) : null}
                    </div>
                    <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#ff2d87]">
                        {offer.category}
                      </p>
                      <h3 className="mt-2 text-2xl font-extrabold tracking-tight">{offer.name}</h3>
                      <p className="mt-2 flex-1 text-sm leading-6 text-white/75">{offer.text}</p>
                      <TrackedAffiliateLink
                        href={getGoHref(offer.slug)}
                        placement={PLACEMENT}
                        country={hub.goCountry}
                        target="_blank"
                        rel="sponsored nofollow noopener noreferrer"
                        className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#ff2d87] px-6 text-[0.78rem] font-bold uppercase tracking-[0.1em] text-white transition hover:brightness-110"
                      >
                        {hub.visitLabel(offer.name)}
                        <ArrowUpRight size={16} />
                      </TrackedAffiliateLink>
                      {offer.guideHref ? (
                        <Link
                          href={offer.guideHref}
                          className="mt-3 text-center text-sm font-semibold text-white/70 underline-offset-4 hover:text-[#ff2d87] hover:underline"
                        >
                          {hub.guideLabel}
                        </Link>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="border-t border-white/10 px-6 py-14">
            <div className="mx-auto max-w-7xl">
              <LinkGroup title={hub.guidesHeading} links={hub.guides} />
              <LinkGroup title={hub.reviewsHeading} links={hub.reviews} />
              <LinkGroup title={hub.otherCountriesHeading} links={otherCountries} />
            </div>
          </section>

          <section className="border-t border-white/10 px-6 py-14">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{hub.safetyHeading}</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {hub.safety.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-relaxed text-white/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="faq" className="border-t border-white/10 px-6 py-14">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{hub.faqHeading}</h2>
              <div className="mt-6 space-y-3">
                {hub.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    <summary className="cursor-pointer font-bold">{faq.question}</summary>
                    <p className="mt-3 text-sm leading-relaxed text-white/75">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
      <Footer tone="home" />
    </>
  );
}
