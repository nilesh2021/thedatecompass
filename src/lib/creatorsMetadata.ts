import type { Metadata } from "next";
import type { CreatorPageMeta } from "@/data/creators/types";
import { SITE_URL } from "@/lib/sitemap";

const OG_IMAGE = `${SITE_URL}/images/og/default.jpg`;

export function creatorPageUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

/** Title, description, canonical and OpenGraph for a /creators page. */
export function buildCreatorMetadata(
  page: CreatorPageMeta,
  type: "website" | "article",
): Metadata {
  const url = creatorPageUrl(page.path);
  const german = page.locale === "de";

  return {
    title: { absolute: page.title },
    description: page.metaDescription,
    alternates: {
      canonical: url,
      ...(german
        ? {
            languages: {
              "de-DE": url,
              "de-AT": url,
              "de-CH": url,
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
