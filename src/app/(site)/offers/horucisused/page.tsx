import type { Metadata } from "next";

import HoruciSusedLanding from "@/components/landing/HoruciSusedLanding";
import JsonLd from "@/components/seo/JsonLd";
import {
  horucisusedAreaServedCities,
  horucisusedFaqs,
  horucisusedSeoKeywords,
  horucisusedVisuals,
} from "@/data/horucisusedOffers";
import { breadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = "https://www.thedatecompass.com/offers/horucisused";

const TITLE =
  "Horúci Sused Slovakia: Casual & Online Dating Site | TheDateCompass";

const DESCRIPTION =
  "Explore Horúci Sused (HotNeighbor) among Slovakia dating sites for adults 18+. Meet singles in Bratislava, Košice & Žilina with free registration.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  keywords: horucisusedSeoKeywords,
  category: "Online Dating",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_GB",
    url: PAGE_URL,
    siteName: "TheDateCompass",
    type: "website",
    images: [
      {
        url: horucisusedVisuals.ogImage,
        width: 1200,
        height: 630,
        alt: "Horúci Sused Slovakia — casual and online dating sites for adults 18+",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [horucisusedVisuals.ogImage],
  },
  other: {
    "geo.region": "SK",
    "geo.placename": "Slovakia",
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

export default function HoruciSusedPage() {
  return (
    <div className="pb-20 font-sans lg:pb-0">
      <HoruciSusedLanding />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "https://www.thedatecompass.com" },
          { name: "Offers", url: "https://www.thedatecompass.com/top-offers" },
          { name: "Horúci Sused Slovakia", url: PAGE_URL },
        ])}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: TITLE,
          description: DESCRIPTION,
          url: PAGE_URL,
          inLanguage: "en",
          datePublished: "2026-12-15",
          dateModified: "2026-12-15",
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: horucisusedVisuals.ogImage,
            width: 1200,
            height: 630,
          },
          audience: {
            "@type": "PeopleAudience",
            suggestedMinAge: 18,
          },
          about: [
            { "@type": "Thing", name: "Slovakia dating sites" },
            { "@type": "Thing", name: "Online dating Slovakia" },
            { "@type": "Thing", name: "Casual dating Slovakia" },
            { "@type": "Thing", name: "Zoznamka Slovensko" },
          ],
          areaServed: [
            {
              "@type": "Country",
              name: "Slovakia",
            },
            ...horucisusedAreaServedCities.map((city) => ({
              "@type": "City",
              name: city,
              containedInPlace: {
                "@type": "Country",
                name: "Slovakia",
              },
            })),
          ],
          isPartOf: {
            "@type": "WebSite",
            name: "TheDateCompass",
            url: "https://www.thedatecompass.com",
          },
        }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: horucisusedFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }}
      />
    </div>
  );
}
