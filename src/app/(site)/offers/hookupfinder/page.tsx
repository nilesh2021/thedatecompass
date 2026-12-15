import type { Metadata } from "next";

import HookUpFinderLanding from "@/components/landing/HookUpFinderLanding";
import JsonLd from "@/components/seo/JsonLd";
import {
  hookupfinderAreaServedCities,
  hookupfinderFaqs,
  hookupfinderSeoKeywords,
  hookupfinderVisuals,
} from "@/data/hookupfinderOffers";
import { breadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = "https://www.thedatecompass.com/offers/hookupfinder";

const TITLE =
  "HookUpFinder South Africa: Free Casual Dating Site | TheDateCompass";

const DESCRIPTION =
  "Explore HookUpFinder among South Africa dating sites for adults 18+. Meet singles in Cape Town, Johannesburg, Durban & Pretoria for free casual chat.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  keywords: hookupfinderSeoKeywords,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_ZA",
    url: PAGE_URL,
    siteName: "TheDateCompass",
    type: "website",
    images: [
      {
        url: hookupfinderVisuals.ogImage,
        width: 1200,
        height: 630,
        alt: "HookUpFinder South Africa — casual and online dating sites for adults 18+",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [hookupfinderVisuals.ogImage],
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

export default function HookUpFinderPage() {
  return (
    <div className="pb-20 font-sans lg:pb-0">
      <HookUpFinderLanding />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "https://www.thedatecompass.com" },
          { name: "Offers", url: "https://www.thedatecompass.com/top-offers" },
          { name: "HookUpFinder South Africa", url: PAGE_URL },
        ])}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: TITLE,
          description: DESCRIPTION,
          url: PAGE_URL,
          inLanguage: "en-ZA",
          about: [
            { "@type": "Thing", name: "South Africa dating sites" },
            { "@type": "Thing", name: "Online dating South Africa" },
            { "@type": "Thing", name: "Casual dating South Africa" },
            { "@type": "Thing", name: "Adult dating South Africa" },
          ],
          areaServed: [
            {
              "@type": "Country",
              name: "South Africa",
            },
            ...hookupfinderAreaServedCities.map((city) => ({
              "@type": "City",
              name: city,
              containedInPlace: {
                "@type": "Country",
                name: "South Africa",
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
          mainEntity: hookupfinderFaqs.map((faq) => ({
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
