import type { Metadata } from "next";

import BeijosQuentesPtLanding from "@/components/portugal/BeijosQuentesPtLanding";
import JsonLd from "@/components/seo/JsonLd";
import {
  beijosquentesPtAreaServedCities,
  beijosquentesPtFaqs,
  beijosquentesPtSeoKeywords,
  beijosquentesPtVisuals,
} from "@/data/portugal/beijosquentesPt";
import { breadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = "https://www.thedatecompass.com/pt/beijosquentes";
const EN_URL = "https://www.thedatecompass.com/offers/beijosquentes";

const TITLE =
  "BeijosQuentes Portugal: Sites de Encontros 18+ | TheDateCompass";

const DESCRIPTION =
  "Descobre o BeijosQuentes em Portugal para maiores de 18 anos. Registo gratuito para chat e encontros casuais em Lisboa, Porto, Braga, Coimbra e Faro.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  keywords: beijosquentesPtSeoKeywords,
  category: "Online Dating",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      "pt-PT": PAGE_URL,
      en: EN_URL,
      "x-default": PAGE_URL,
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    locale: "pt_PT",
    alternateLocale: ["en_US"],
    url: PAGE_URL,
    siteName: "TheDateCompass",
    type: "website",
    images: [
      {
        url: beijosquentesPtVisuals.ogImage,
        width: 1200,
        height: 630,
        alt: "BeijosQuentes Portugal — sites de encontros casuais e chat para maiores de 18 anos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [beijosquentesPtVisuals.ogImage],
  },
  other: {
    "geo.region": "PT",
    "geo.placename": "Portugal",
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

export default function BeijosQuentesPortugalPage() {
  return (
    <div className="pb-20 font-sans lg:pb-0">
      <BeijosQuentesPtLanding />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Início", url: "https://www.thedatecompass.com" },
          { name: "Ofertas", url: "https://www.thedatecompass.com/top-offers" },
          { name: "BeijosQuentes Portugal", url: PAGE_URL },
        ])}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: TITLE,
          description: DESCRIPTION,
          url: PAGE_URL,
          inLanguage: "pt-PT",
          datePublished: "2026-12-15",
          dateModified: "2026-12-15",
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: beijosquentesPtVisuals.ogImage,
            width: 1200,
            height: 630,
          },
          audience: {
            "@type": "PeopleAudience",
            suggestedMinAge: 18,
          },
          about: [
            { "@type": "Thing", name: "Sites de encontros Portugal" },
            { "@type": "Thing", name: "Encontros casuais Portugal" },
            { "@type": "Thing", name: "Namoro online Portugal" },
            { "@type": "Thing", name: "BeijosQuentes Portugal" },
          ],
          areaServed: [
            {
              "@type": "Country",
              name: "Portugal",
            },
            ...beijosquentesPtAreaServedCities.map((city) => ({
              "@type": "City",
              name: city,
              containedInPlace: {
                "@type": "Country",
                name: "Portugal",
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
          mainEntity: beijosquentesPtFaqs.map((faq) => ({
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
