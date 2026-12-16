import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SeoBestListPage from "@/components/seo/SeoBestListPage";
import {
  getSeoBestList,
  seoBestLists,
} from "@/data/seo/seoBestLists";
import { seoRobots } from "@/lib/seoReady";

const SITE_URL = "https://www.thedatecompass.com";

export function generateStaticParams() {
  return seoBestLists.map((entry) => {
    const match = entry.path.match(/^\/([^/]+)\/best-(.+)-sites$/);
    return {
      country: match?.[1] ?? entry.country,
      niche: match?.[2] ?? entry.niche,
    };
  });
}

export function generateMetadata({
  params,
}: {
  params: { country: string; niche: string };
}): Metadata {
  const path = `/${params.country}/best-${params.niche}-sites`;
  const entry = getSeoBestList(path);
  if (!entry) return { robots: seoRobots(false) };
  const url = `${SITE_URL}${entry.path}`;
  return {
    title: { absolute: entry.title },
    description: entry.metaDescription,
    alternates: { canonical: url },
    robots: seoRobots(entry.ready),
  };
}

export default function BestNicheSitesPage({
  params,
}: {
  params: { country: string; niche: string };
}) {
  const path = `/${params.country}/best-${params.niche}-sites`;
  const entry = getSeoBestList(path);
  if (!entry) notFound();
  return <SeoBestListPage entry={entry} />;
}
