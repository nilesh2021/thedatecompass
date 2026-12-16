import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SeoGuidePage from "@/components/seo/SeoGuidePage";
import { getSeoGuide, seoGuides } from "@/data/seo/seoGuides";
import { seoRobots } from "@/lib/seoReady";

const SITE_URL = "https://www.thedatecompass.com";

export function generateStaticParams() {
  return seoGuides.map((entry) => ({ slug: entry.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const entry = getSeoGuide(params.slug);
  if (!entry) return {};
  const url = `${SITE_URL}${entry.path}`;
  return {
    title: { absolute: entry.title },
    description: entry.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: entry.title,
      description: entry.metaDescription,
      url,
      siteName: "TheDateCompass",
      type: "article",
    },
    robots: seoRobots(entry.ready),
  };
}

export default function GuideSlugPage({
  params,
}: {
  params: { slug: string };
}) {
  const entry = getSeoGuide(params.slug);
  if (!entry) notFound();
  return <SeoGuidePage entry={entry} />;
}
