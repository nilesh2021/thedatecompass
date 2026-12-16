import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SeoAlternativesPage from "@/components/seo/SeoAlternativesPage";
import {
  getSeoAlternative,
  seoAlternatives,
} from "@/data/seo/seoAlternatives";
import { seoRobots } from "@/lib/seoReady";

const SITE_URL = "https://www.thedatecompass.com";

export function generateStaticParams() {
  return seoAlternatives.map((entry) => ({ offer: entry.offerSlug }));
}

export function generateMetadata({
  params,
}: {
  params: { offer: string };
}): Metadata {
  const entry = getSeoAlternative(params.offer);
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

export default function AlternativesOfferPage({
  params,
}: {
  params: { offer: string };
}) {
  const entry = getSeoAlternative(params.offer);
  if (!entry) notFound();
  return <SeoAlternativesPage entry={entry} />;
}
