import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SeoNicheHubPage from "@/components/seo/SeoNicheHubPage";
import { getSeoNicheHub } from "@/data/seo/seoNicheHubs";
import { seoRobots } from "@/lib/seoReady";

const PATH = "/australia/hookup-dating";
const SITE_URL = "https://www.thedatecompass.com";

export function generateMetadata(): Metadata {
  const entry = getSeoNicheHub(PATH);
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

export default function AustraliaHookupDatingPage() {
  const entry = getSeoNicheHub(PATH);
  if (!entry) notFound();
  return <SeoNicheHubPage entry={entry} />;
}
