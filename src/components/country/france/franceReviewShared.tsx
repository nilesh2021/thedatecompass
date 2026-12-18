import type { Metadata } from "next";
import Footer from "@/components/Home/Footer";
import Header from "@/components/Home/Header";
import type { CountryFaqItem } from "@/components/country/common/CountryFaqSection";
import UsaProviderReviewPage, {
  type ProviderReviewCountry,
} from "@/components/country/usa/UsaProviderReviewPage";
import { getAbsoluteOfferImageUrl } from "@/data/adultOfferImages";
import {
  getExpandedReviewExtras,
  getExpandedReviewFaqExtras,
} from "@/data/countries/expandedReviewContent";
import {
  FRANCE_PAGE_LAST_UPDATED,
  franceOffers,
  type FranceOffer,
} from "@/data/countries/france";
import { getBrandSeo, SITE_NAME } from "@/lib/pageSeo";

const SITE_URL = "https://www.thedatecompass.com";

export const FRANCE_REVIEW_COUNTRY: ProviderReviewCountry = {
  slug: "france",
  label: "France",
  lastUpdated: FRANCE_PAGE_LAST_UPDATED,
  inventoryLabel: "France inventory",
  audiencePhrase: "adults in France",
  backHref: "/france",
  backLabel: "Back to France comparison",
  compareOtherLabel: "Compare other adult dating sites in France",
  safetyHref: "/france#france-dating-guide",
  safetyLabel: "France dating guide",
  heroPlacement: "lp_hero",
  footerPlacement: "lp_end",
};

export function getFranceReviewOffer(slug: string): FranceOffer | undefined {
  return franceOffers.find((entry) => entry.slug === slug);
}

export function franceReviewPageUrl(slug: string): string {
  return `${SITE_URL}/france/${slug}-review`;
}

export function buildFranceReviewFaqs(offer: FranceOffer): CountryFaqItem[] {
  return [
    {
      question: `Is ${offer.name} listed for visitors in France?`,
      answer: `Yes. ${offer.name} appears on our France comparison page in the ${offer.category} category for eligible adults 18+.`,
    },
    {
      question: `What category is ${offer.name} in on TheDateCompass?`,
      answer: `${offer.name} is categorized as ${offer.category.toLowerCase()} on the France comparison page.`,
    },
    {
      question: `What is ${offer.name}’s main focus in your data?`,
      answer: `Our France listing describes the focus as: ${offer.keyFocus}. Confirm live details on the provider site.`,
    },
    {
      question: `Does this page include ${offer.name} pricing?`,
      answer: `No. TheDateCompass does not publish pricing for ${offer.name}. Any fees or subscriptions are shown only on the provider’s website after you follow an outbound link.`,
    },
    {
      question: `What features does TheDateCompass mention for ${offer.name}?`,
      answer: `Listed points on our France page include: ${offer.points.join("; ")}. We have not independently verified each item on the live product.`,
    },
    {
      question: `How do I sign up for ${offer.name} from this site?`,
      answer: `Use the “Visit ${offer.name}” buttons on this page. They open the provider’s site in a new tab via our affiliate tracking link. Registration and account management happen entirely on that external platform.`,
    },
  ];
}

export function franceReviewMetadata(slug: string, displayName: string): Metadata {
  const path = `/france/${slug}-review`;
  const pageUrl = franceReviewPageUrl(slug);
  const seo = getBrandSeo(path);
  const title = seo?.title ?? `${displayName} Review – France | ${SITE_NAME}`;
  const description =
    seo?.description ??
    `Read the ${displayName} review for visitors in France. See what this listing covers before you visit the provider site. Offers are third-party listings.`;
  const reviewReady =
    franceOffers.find((entry) => entry.slug === slug)?.reviewReady ?? false;
  const expanded = getExpandedReviewExtras(path);
  const modified = expanded?.lastUpdated.iso ?? FRANCE_PAGE_LAST_UPDATED.iso;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: "TheDateCompass",
      locale: seo?.locale ?? "en_US",
      type: "article",
      publishedTime: FRANCE_PAGE_LAST_UPDATED.iso,
      modifiedTime: modified,
      images: [
        {
          url: getAbsoluteOfferImageUrl(slug, SITE_URL),
          width: 1200,
          height: 630,
          alt: `${displayName} adult dating listing for France visitors`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [getAbsoluteOfferImageUrl(slug, SITE_URL)],
    },
    robots: {
      index: reviewReady,
      follow: true,
      googleBot: {
        index: reviewReady,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function FranceReviewDocument({
  offer,
  faqs,
}: {
  offer: FranceOffer;
  faqs: CountryFaqItem[];
}) {
  const path = `/france/${offer.slug}-review`;
  const pageUrl = franceReviewPageUrl(offer.slug);
  const expanded = getExpandedReviewExtras(path);
  const mergedFaqs = [...faqs, ...getExpandedReviewFaqExtras(path)];
  const lastUpdated = expanded?.lastUpdated ?? FRANCE_PAGE_LAST_UPDATED;
  const countryForPage: ProviderReviewCountry = expanded?.lastUpdated
    ? { ...FRANCE_REVIEW_COUNTRY, lastUpdated: expanded.lastUpdated }
    : FRANCE_REVIEW_COUNTRY;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "France",
        item: `${SITE_URL}/france`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${offer.name} Review`,
        item: pageUrl,
      },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      getBrandSeo(path)?.headline ?? `${offer.name} Review – France`,
    description:
      getBrandSeo(path)?.description ??
      `Read the ${offer.name} review for visitors in France.`,
    url: pageUrl,
    dateModified: lastUpdated.iso,
    datePublished: FRANCE_PAGE_LAST_UPDATED.iso,
    inLanguage: "en-FR",
    author: {
      "@type": "Organization",
      name: "TheDateCompass",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "TheDateCompass",
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: mergedFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const reviewJsonLd = expanded
    ? {
        "@context": "https://schema.org",
        "@type": "Review",
        itemReviewed: {
          "@type": "Organization",
          name: offer.name,
        },
        author: {
          "@type": "Organization",
          name: "TheDateCompass",
          url: SITE_URL,
        },
        datePublished: lastUpdated.iso,
        dateModified: lastUpdated.iso,
        reviewBody: expanded.verdictSummary,
        ...(typeof expanded.reviewRating === "number"
          ? {
              reviewRating: {
                "@type": "Rating",
                ratingValue: expanded.reviewRating,
                bestRating: 5,
                worstRating: 1,
              },
            }
          : {}),
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {reviewJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewJsonLd) }}
        />
      ) : null}

      <Header />
      <main className="min-h-screen bg-ink text-white antialiased selection:bg-brand-rose/40 selection:text-white">
        <UsaProviderReviewPage
          offer={offer}
          extras={{
            listedHighlights: offer.points,
            pros: offer.pros,
            cons: offer.cons,
            expansion: expanded,
          }}
          faqs={mergedFaqs}
          country={countryForPage}
        />
        <Footer />
      </main>
    </>
  );
}
