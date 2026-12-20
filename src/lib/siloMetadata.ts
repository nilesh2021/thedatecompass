import type { Metadata } from "next";
import type { SiloLocale, SiloPageMeta } from "@/data/silo/types";
import { SITE_URL } from "@/lib/sitemap";

const OG_IMAGE = `${SITE_URL}/images/og/default.jpg`;

/** hreflang regions for pages written in a language other than English. */
const HREFLANG_REGIONS: Partial<Record<SiloLocale, string[]>> = {
  de: ["de-DE", "de-AT", "de-CH"],
  fr: ["fr-FR", "fr-BE", "fr-CH"],
};

export function siloPageUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

/** Title, description, canonical and OpenGraph for a review silo page. */
export function buildSiloMetadata(
  page: SiloPageMeta,
  type: "website" | "article",
): Metadata {
  const url = siloPageUrl(page.path);
  const regions = HREFLANG_REGIONS[page.locale];

  return {
    title: { absolute: page.title },
    description: page.metaDescription,
    alternates: {
      canonical: url,
      ...(regions
        ? {
            languages: {
              ...Object.fromEntries(regions.map((region) => [region, url])),
              "x-default": url,
            },
          }
        : {}),
    },
    openGraph: {
      title: page.title,
      description: page.metaDescription,
      url,
      siteName: "TheDateCompass",
      locale: page.ogLocale,
      type,
      ...(type === "article"
        ? {
            publishedTime: page.lastUpdated.iso,
            modifiedTime: page.lastUpdated.iso,
          }
        : {}),
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: "TheDateCompass",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.metaDescription,
      images: [OG_IMAGE],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  };
}
