import type { Metadata } from "next";
import ManFinderLandingV2 from "@/components/landing/ManFinderLandingV2";
import { getBrandSeo } from "@/lib/pageSeo";

const PAGE_PATH = "/offers/manfinder-v2";
const seo = getBrandSeo(PAGE_PATH)!;

export const metadata: Metadata = {
  title: {
    absolute: seo.title,
  },
  description: seo.description,
  keywords: [
    "ManFinder",
    "gay dating",
    "gay dating sites",
    "dating for men",
    "men seeking men",
    "gay dating platform",
    "gay singles",
  ],
  alternates: {
    canonical: "https://www.thedatecompass.com/offers/manfinder",
  },
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: "https://www.thedatecompass.com/offers/manfinder",
    siteName: "TheDateCompass",
    type: "website",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function ManFinderV2Page() {
  return <ManFinderLandingV2 />;
}