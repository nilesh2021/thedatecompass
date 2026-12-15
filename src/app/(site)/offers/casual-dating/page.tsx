import OnInteractionScript from "@/components/common/OnInteractionScript";
import CasualDatingLanding from "@/components/landing/CasualDatingLanding";
import FixedOfferCta from "@/components/landing/FixedOfferCta";
import type { Metadata } from "next";
import {
  casualDatingFaqs,
  casualDatingOffer,
} from "@/data/casualDatingOffers";
import { getAbsoluteOfferImageUrl } from "@/data/adultOfferImages";
import { fuckFinderLanguageAlternates } from "@/data/fuckFinderCountryPages";
import { getBrandSeo } from "@/lib/pageSeo";

const seo = getBrandSeo("/offers/casual-dating")!;

const PAGE_URL = "https://www.thedatecompass.com/offers/casual-dating";

const OG_IMAGE = getAbsoluteOfferImageUrl(
  "fuckfinder",
  "https://www.thedatecompass.com",
);

export const metadata: Metadata = {
  title: {
    absolute: seo.title,
  },
  description: seo.description,
  keywords: [
    "casual dating",
    "casual dating online",
    "local connections",
    "FuckFinder",
    "adult casual dating",
    "casual encounters",
    "meet people online",
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: fuckFinderLanguageAlternates(),
  },
  openGraph: {
    title: seo.title,
    description: seo.description,
    locale: seo.locale,
    url: PAGE_URL,
    siteName: "TheDateCompass",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Casual dating online",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function CasualDatingPage() {
  return (
    <div className="pb-24 font-sans lg:pb-0">

      <CasualDatingLanding />

      <FixedOfferCta
        offer={casualDatingOffer}
        placement="lp_end"
        ctaLabel="Visit FuckFinder →"
      />

      {/* Ad popup script loads only after the first real interaction. */}
      <OnInteractionScript
        src="https://a.magsrv.com/popup.js"
        inline={`var ad_idzone = "3589177346", ad_popup_fallback = false, ad_popup_force = false;`}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.thedatecompass.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Casual Dating",
                item: "https://www.thedatecompass.com/top-offers",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Casual Dating Online",
                item: PAGE_URL,
              },
            ],
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: casualDatingFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </div>
  );
}
