import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SeoVersusPage from "@/components/seo/SeoVersusPage";
import { getSeoVersus, seoVersus } from "@/data/seo/seoVersus";
import { seoRobots } from "@/lib/seoReady";

const SITE_URL = "https://www.thedatecompass.com";

export function generateStaticParams() {
  return seoVersus.map((entry) => ({ slug: entry.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const entry = getSeoVersus(params.slug);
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
      type: "website",
    },
    robots: seoRobots(entry.ready),
  };
}

export default function CompareSlugPage({
  params,
}: {
  params: { slug: string };
}) {
  const entry = getSeoVersus(params.slug);
  if (!entry) notFound();
  return <SeoVersusPage entry={entry} />;
}
