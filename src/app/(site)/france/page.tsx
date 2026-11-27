import type { Metadata } from "next";
import FranceLandingPage from "@/components/country/france/FranceLandingPage";
import {
  FRANCE_PAGE_LAST_UPDATED,
  franceFaqs,
  franceOffers,
  getFranceReviewHref,
} from "@/data/countries/france";
import { getHubSeo } from "@/lib/pageSeo";
import { hubAlternates } from "@/lib/countryHubs";
import CountryHubLinks from "@/components/country/common/CountryHubLinks";

const SITE_URL = "https://www.thedatecompass.com";
const PAGE_URL = `${SITE_URL}/france`;
const OG_IMAGE = `${SITE_URL}/images/og/default.jpg`;
const hub = getHubSeo("france")!;

/**
 * France route metadata.
 */
export const metadata: Metadata = {
  title: { absolute: hub.title },
  description: hub.description,
  alternates: hubAlternates("france"),
  openGraph: {
    title: hub.title,
    description: hub.description,
    url: PAGE_URL,
    siteName: "TheDateCompass",
    locale: hub.locale,
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "France dating offers comparison preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: hub.title,
    description: hub.description,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const META_DESCRIPTION = hub.description;

const collectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: hub.headline,
  description: META_DESCRIPTION,
  url: PAGE_URL,
  dateModified: FRANCE_PAGE_LAST_UPDATED.iso,
  isPartOf: {
    "@type": "WebSite",
    name: "TheDateCompass",
    url: SITE_URL,
  },
  audience: {
    "@type": "PeopleAudience",
    suggestedMinAge: 18,
  },
  about: [
    "Adult dating sites in France",
    "Gay dating",
    "Mature dating",
    "Adult social",
  ],
  mainEntity: {
    "@type": "ItemList",
    itemListElement: franceOffers.map((offer, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: offer.name,
      url: `${SITE_URL}${offer.guideHref ?? getFranceReviewHref(offer) ?? "/france"}`,
    })),
  },
};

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
      item: PAGE_URL,
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: franceFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function FrancePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <FranceLandingPage />
      <CountryHubLinks hub="france" countryName="France" />
    </>
  );
}
