import type { Metadata } from "next";

import WannaHookupLanding from "@/components/landing/WannaHookupLanding";
import JsonLd from "@/components/seo/JsonLd";
import {
  wannahookupAreaServedCities,
  wannahookupFaqs,
  wannahookupSeoKeywords,
  wannahookupVisuals,
} from "@/data/wannahookupOffers";
import { breadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = "https://www.thedatecompass.com/offers/wannahookup";

const TITLE =
  "WannaHookup USA: Casual Chat & Hookup Dating | TheDateCompass";

const DESCRIPTION =
  "Explore WannaHookup in the United States for adults 18+. Join free for exciting casual chats and local singles in NYC, LA, Miami, Chicago & nationwide.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  keywords: wannahookupSeoKeywords,
  category: "Online Dating",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    url: PAGE_URL,
    siteName: "TheDateCompass",
    type: "website",
    images: [
      {
        url: wannahookupVisuals.ogImage,
        width: 1200,
        height: 630,
        alt: "WannaHookup USA — casual chat and adult dating sites for US singles 18+",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [wannahookupVisuals.ogImage],
  },
  other: {
    "geo.region": "US",
    "geo.placename": "United States",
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

export default function WannaHookupPage() {
  return (
    <div className="pb-20 font-sans lg:pb-0">
      <WannaHookupLanding />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "https://www.thedatecompass.com" },
          { name: "Offers", url: "https://www.thedatecompass.com/top-offers" },
          { name: "WannaHookup USA", url: PAGE_URL },
        ])}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: TITLE,
          description: DESCRIPTION,
          url: PAGE_URL,
          inLanguage: "en-US",
          datePublished: "2026-12-15",
          dateModified: "2026-12-15",
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: wannahookupVisuals.ogImage,
            width: 1200,
            height: 630,
          },
          audience: {
            "@type": "PeopleAudience",
            suggestedMinAge: 18,
          },
          about: [
            { "@type": "Thing", name: "US hookup sites" },
            { "@type": "Thing", name: "Casual dating sites USA" },
            { "@type": "Thing", name: "Online hookup chat USA" },
            { "@type": "Thing", name: "Adult dating sites United States" },
          ],
          areaServed: [
            {
              "@type": "Country",
              name: "United States",
            },
            ...wannahookupAreaServedCities.map((city) => ({
              "@type": "City",
              name: city,
              containedInPlace: {
                "@type": "Country",
                name: "United States",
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
          mainEntity: wannahookupFaqs.map((faq) => ({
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
