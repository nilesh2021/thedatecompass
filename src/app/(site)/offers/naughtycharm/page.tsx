import NaughtyCharmLanding from "@/components/landing/NaughtyCharmLanding";
import JsonLd from "@/components/seo/JsonLd";
import type { Metadata } from "next";
import { naughtycharmVisuals } from "@/data/naughtycharmOffers";
import { getBrandSeo } from "@/lib/pageSeo";
import { breadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_PATH = "/offers/naughtycharm";
const PAGE_URL = `https://www.thedatecompass.com${PAGE_PATH}`;
const seo = getBrandSeo(PAGE_PATH)!;

export const metadata: Metadata = {
  title: {
    absolute: seo.title,
  },
  description: seo.description,
  keywords: [
    "NaughtyCharm",
    "casual dating",
    "USA dating",
    "discreet chat",
    "online dating",
    "adults 18+",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: seo.title,
    description: seo.description,
    locale: "en_US",
    url: PAGE_URL,
    siteName: "TheDateCompass",
    type: "website",
    images: [
      {
        url: naughtycharmVisuals.hero,
        width: 1200,
        height: 630,
        alt: "NaughtyCharm casual dating for USA adults",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [naughtycharmVisuals.hero],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function NaughtyCharmOfferPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "https://www.thedatecompass.com" },
          { name: "NaughtyCharm", url: PAGE_URL },
        ])}
      />
      <NaughtyCharmLanding />
    </>
  );
}